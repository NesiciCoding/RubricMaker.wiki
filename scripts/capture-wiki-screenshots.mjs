#!/usr/bin/env node
/**
 * capture-wiki-screenshots.mjs
 * ---------------------------------------------------------------------------
 * Captures the screenshots listed in the wiki's Screenshots.md against a running
 * Rubric Maker dev server and saves them as PNGs into the wiki's `images/`
 * folder. It parses the checklist so the two never drift, skips rows already
 * marked ✅, seeds the app's dev sample data where needed, and reports which
 * captures still need to be done by hand.
 *
 * Usage (from the Rubric Maker app repository checkout, dev server running):
 *
 *   npm run dev                                   # terminal 1 — http://localhost:5173
 *   node ../RubricMaker.wiki/scripts/capture-wiki-screenshots.mjs
 *
 * Options:
 *   --out <dir>        where to write PNGs   (default: <wiki>/images)
 *   --base <url>       dev server URL        (default: http://localhost:5173)
 *   --only a,b,c       only these filenames (comma-separated)
 *   --no-seed          don't load the app's dev sample data
 *   --no-update-md     don't flip captured rows to ✅ in Screenshots.md
 *   --headed           run the browser headed (default: headless)
 *   --force-manual     also attempt recipes marked manual
 *   --check-pending    print `pending=N` (rows not ✅ that have an automatable
 *                      recipe, i.e. not marked manual) and exit — used by the
 *                      CI schedule pre-check to skip runs with nothing new
 *   --check-embeds     browser-free: exit non-zero listing every captured (✅)
 *                      screenshot that is NOT embedded in at least one wiki
 *                      page — the CI guard that keeps the docs in sync with
 *                      the captured images
 *
 * Notes
 * - Requires the app's dev build (npm run dev), because the sample-data seeder
 *   is gated behind import.meta.env.DEV.
 * - Playwright is resolved from the current working directory's node_modules
 *   first (run from the app repo), then from the script's own directory.
 * - "Manual" recipes need a human: microphone permission, an open native
 *   <select>, a live Supabase session, or data that can't be seeded locally.
 * ---------------------------------------------------------------------------
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WIKI_ROOT = path.resolve(__dirname, '..');
const CHECKLIST = path.join(WIKI_ROOT, 'Screenshots.md');
const DEFAULT_OUT = path.join(WIKI_ROOT, 'images');

// ── CLI flags ────────────────────────────────────────────────────────────────
const argv = process.argv.slice(2);
const flag = (name, fallback) => {
    const i = argv.indexOf(name);
    return i === -1 ? fallback : argv[i + 1];
};
const has = (name) => argv.includes(name);

const OUT_DIR = path.resolve(flag('--out', DEFAULT_OUT));
const BASE = flag('--base', 'http://localhost:5173');
const ONLY = has('--only')
    ? flag('--only', '').split(',').map((s) => s.trim().replace(/\.png$/, '')).filter(Boolean)
    : null;
const SEED = !has('--no-seed');
const UPDATE_MD = !has('--no-update-md');
const HEADED = has('--headed');
const FORCE_MANUAL = has('--force-manual');

// ── Resolve Playwright from the CWD first (the app repo has it installed) ──
function loadPlaywright() {
    const tryRequire = (fromDir) => {
        try {
            return createRequire(path.join(fromDir, 'package.json'))('playwright');
        } catch {
            try {
                return createRequire(path.join(fromDir, 'package.json'))('@playwright/test');
            } catch {
                return null;
            }
        }
    };
    return tryRequire(process.cwd()) ?? tryRequire(__dirname);
}

// ── Parse the checklist from Screenshots.md ─────────────────────────────────
// Row: | 1 | `images/landing-page.png` | Home | What to show | ⬜ |
const ROW_RE = /^\|\s*(\d+)\s*\|\s*`images\/([a-z0-9-]+\.png)`\s*\|([^|]*)\|([^|]*)\|\s*(⬜|✅|✏️)\s*\|/;
function parseChecklist() {
    const lines = fs.readFileSync(CHECKLIST, 'utf8').split('\n');
    const specs = [];
    for (const line of lines) {
        const m = line.match(ROW_RE);
        if (!m) continue;
        specs.push({ num: Number(m[1]), file: m[2], page: m[3].trim(), what: m[4].trim(), status: m[5] });
    }
    return { specs, lines };
}

// ── Seeding & state ─────────────────────────────────────────────────────────
// Runs inside the page. `mode` is one of:
//   fresh        — nothing stored (landing page shows)
//   onboarding   — settings only, needsOnboarding: true (landing page shows)
//   onboarding-wizard — local mode + needsOnboarding (role-picker wizard shows)
//   seeded       — rm_local_mode + dev sample data + capture-friendly settings
//   seeded-admin — seeded with userRole 'admin'
//   seeded-student — seeded with a student-linked account (portal)
//
// `extras` is an array of collection names to seed on top of the demo data, for
// screenshots whose default state is an empty page (question bank, flashcards,
// news flashes, messages). Each renders with realistic local content so the
// capture shows the populated UI instead of the empty state.
const EXTRA_SEED = (extras) => {
    const has = (name) => extras.includes(name);
    const parts = [];
    if (has('questionBank')) {
        parts.push(`
        // ── Question Bank ────────────────────────────────────────────────────
        {
            const { nanoid } = await import('/src/utils/nanoid.ts');
            const { saveQuestionBank } = await import('/src/store/storage.ts');
            const now = Date.now();
            const daysAgo = (n) => new Date(now - n * 86400000).toISOString();
            const q = (prompt, type, points, opts, correct) => ({
                id: nanoid(),
                prompt,
                type,
                points,
                options: opts.map((text, i) => ({ id: nanoid(), text, isCorrect: i === correct })),
            });
            saveQuestionBank([
                {
                    id: nanoid(),
                    kind: 'question',
                    cefrLevel: 'B1',
                    cefrSkill: 'reading',
                    question: q('What does \"persuade\" mean?', 'multiple-choice', 5,
                        ['To convince', 'To ignore', 'To delay', 'To forget'], 0),
                    tags: ['vocabulary', 'unit-4'],
                    createdAt: daysAgo(12),
                },
                {
                    id: nanoid(),
                    kind: 'question',
                    cefrLevel: 'A2',
                    cefrSkill: 'grammar',
                    question: q('\"The train leaves at eight.\" is an example of which tense?', 'multiple-choice', 5,
                        ['Present simple', 'Past continuous', 'Future perfect', 'Present perfect'], 0),
                    tags: ['grammar', 'tenses'],
                    createdAt: daysAgo(10),
                },
                {
                    id: nanoid(),
                    kind: 'question',
                    cefrLevel: 'B2',
                    cefrSkill: 'reading',
                    question: q('The main idea of the text is that urban gardens…', 'multiple-choice', 5,
                        ['improve local food security', 'increase property taxes', 'are expensive to maintain', 'only work in warm climates'], 0),
                    tags: ['reading', 'environment'],
                    createdAt: daysAgo(7),
                },
                {
                    id: nanoid(),
                    kind: 'section',
                    cefrLevel: 'B1',
                    cefrSkill: 'reading',
                    section: {
                        title: 'City Life Reading Passage',
                        content: '<p>In many cities, small green spaces are becoming more important…</p>',
                        questions: [
                            q('According to the passage, green spaces help…', 'multiple-choice', 5,
                                ['cool the city in summer', 'block traffic', 'raise rent prices', 'attract tourists only'], 0),
                            q('The writer\\'s tone is best described as…', 'multiple-choice', 5,
                                ['supportive', 'sceptical', 'neutral', 'angry'], 0),
                        ],
                    },
                    tags: ['reading', 'passage'],
                    createdAt: daysAgo(5),
                },
            ]);
        }`);
    }
    if (has('flashcards')) {
        parts.push(`
        // ── Flashcards: decks + assignments + review history ────────────────
        // Assignments make the deck editor's "Student progress" section render;
        // the reviews' FSRS card states give the insights panel real numbers
        // (New/Learning/Known/Mastered stages, due count, focus words).
        {
            const { nanoid } = await import('/src/utils/nanoid.ts');
            const { saveFlashcardDecks, saveFlashcardAssignments, saveFlashcardReviews } = await import('/src/store/storage.ts');
            const students = JSON.parse(localStorage.getItem('rm_students') ?? '[]');
            const now = Date.now();
            const daysAgo = (n) => new Date(now - n * 86400000).toISOString();
            const daysAhead = (n) => new Date(now + n * 86400000).toISOString();

            const vocabCards = [
                { id: nanoid(), front: 'persuade', back: 'to convince someone to do or believe something', example: 'She persuaded me to join the club.', phonetic: '/pərˈsweɪd/', partOfSpeech: 'verb', cefrLevel: 'B1' },
                { id: nanoid(), front: 'argument', back: 'a reason or set of reasons given to support an idea', example: 'He presented a strong argument.', phonetic: '/ˈɑːrɡjəmənt/', partOfSpeech: 'noun', cefrLevel: 'B1' },
                { id: nanoid(), front: 'convince', back: 'to make someone believe something is true', example: 'The evidence convinced the jury.', phonetic: '/kənˈvɪns/', partOfSpeech: 'verb', cefrLevel: 'B1' },
                { id: nanoid(), front: 'evidence', back: 'facts or information that show something is true', example: 'There was no evidence against him.', phonetic: '/ˈevɪdəns/', partOfSpeech: 'noun', cefrLevel: 'A2' },
            ];
            const vocabDeck = {
                id: nanoid(),
                name: 'Unit 4 — Vocabulary',
                description: 'Key words from the Unit 4 reading texts',
                deckKind: 'vocabulary',
                createdAt: daysAgo(8),
                cards: vocabCards,
            };
            const grammarCards = [
                { id: nanoid(), front: 'go — went — ?', back: 'gone' },
                { id: nanoid(), front: 'write — wrote — ?', back: 'written' },
                { id: nanoid(), front: 'take — took — ?', back: 'taken' },
                { id: nanoid(), front: 'see — saw — ?', back: 'seen' },
            ];
            const grammarDeck = {
                id: nanoid(),
                name: 'Irregular Verbs',
                description: 'Common irregular verb forms for the writing task',
                deckKind: 'grammar',
                createdAt: daysAgo(6),
                cards: grammarCards,
            };
            saveFlashcardDecks([vocabDeck, grammarDeck]);

            if (students.length > 0) {
                const s0 = students[0];
                const s1 = students[1] || s0;
                saveFlashcardAssignments([
                    { deckId: vocabDeck.id, studentId: s0.id, deckName: vocabDeck.name, cardCount: vocabCards.length, createdAt: daysAgo(5) },
                    { deckId: vocabDeck.id, studentId: s1.id, deckName: vocabDeck.name, cardCount: vocabCards.length, createdAt: daysAgo(4) },
                    { deckId: grammarDeck.id, studentId: s0.id, deckName: grammarDeck.name, cardCount: grammarCards.length, createdAt: daysAgo(3) },
                ]);

                // FSRS card states keyed by card id — state: 0=New, 1=Learning,
                // 2=Review, 3=Relearning. Mastered = Review with stability >= 21.
                const mastered = (stability, diff, reps, due) => ({ due, stability, difficulty: diff, elapsed_days: 20, scheduled_days: 30, learning_steps: 0, reps, lapses: 0, state: 2, last_review: daysAgo(2) });
                const known = (stability, diff, reps, due) => ({ due, stability, difficulty: diff, elapsed_days: 10, scheduled_days: 14, learning_steps: 0, reps, lapses: 1, state: 2, last_review: daysAgo(3) });
                const learning = (diff, due) => ({ due, stability: 1, difficulty: diff, elapsed_days: 0, scheduled_days: 1, learning_steps: 1, reps: 1, lapses: 0, state: 1, last_review: daysAgo(1) });
                const reviewRow = (deckId, studentId, cardStates) => ({ id: deckId + ':' + studentId, deckId, studentId, cardStates, updatedAt: daysAgo(1) });

                // Student A: mixed progress — one mastered, one known (due, with a
                // lapse so it lands in "Words to focus on"), one learning, and one
                // card with no state (counts as New).
                const cardStatesA = {};
                cardStatesA[vocabCards[0].id] = mastered(28, 4.5, 8, daysAhead(9));
                cardStatesA[vocabCards[1].id] = known(11, 5.8, 5, daysAgo(1));
                cardStatesA[vocabCards[2].id] = learning(6.2, daysAhead(1));

                // Student B: just started — a single learning card, rest New.
                const cardStatesB = {};
                cardStatesB[vocabCards[0].id] = learning(5.5, daysAhead(1));

                // Grammar deck: one mastered card, rest New.
                const cardStatesG = {};
                cardStatesG[grammarCards[0].id] = mastered(25, 4, 7, daysAhead(5));

                saveFlashcardReviews([
                    reviewRow(vocabDeck.id, s0.id, cardStatesA),
                    reviewRow(vocabDeck.id, s1.id, cardStatesB),
                    reviewRow(grammarDeck.id, s0.id, cardStatesG),
                ]);
            }
        }`);
    }
    if (has('newsFlashes')) {
        parts.push(`
        // ── News Flashes ──────────────────────────────────────────────────────
        {
            const { nanoid } = await import('/src/utils/nanoid.ts');
            const { saveNewsFlashes } = await import('/src/store/storage.ts');
            const now = Date.now();
            const daysAgo = (n) => new Date(now - n * 86400000).toISOString();
            saveNewsFlashes([
                {
                    id: nanoid(),
                    title: 'Teenagers and sleep: what the science says',
                    summary: 'A closer look at why later school start times are being debated across Europe.',
                    url: 'https://example.com/teen-sleep',
                    kind: 'article',
                    tags: ['health', 'school'],
                    cefrLevel: 'B1',
                    createdAt: daysAgo(3),
                },
                {
                    id: nanoid(),
                    title: 'The Boy Who Harnessed the Wind',
                    summary: 'A true story about a young inventor in Malawi — great for our energy unit.',
                    kind: 'book',
                    tags: ['biography', 'energy'],
                    cefrLevel: 'B2',
                    createdAt: daysAgo(6),
                },
                {
                    id: nanoid(),
                    title: 'How to give a better presentation',
                    summary: 'Five short tips students can apply to their next group presentation.',
                    url: 'https://example.com/presentations',
                    kind: 'video',
                    tags: ['speaking'],
                    cefrLevel: 'A2',
                    createdAt: daysAgo(1),
                },
            ]);
        }`);
    }
    if (has('messages')) {
        parts.push(`
        // ── Student messages (thread, one unread by teacher) ────────────────
        {
            const { nanoid } = await import('/src/utils/nanoid.ts');
            const { saveMessages } = await import('/src/store/storage.ts');
            const students = JSON.parse(localStorage.getItem('rm_students') ?? '[]');
            const rubrics = JSON.parse(localStorage.getItem('rm_rubrics') ?? '[]');
            const s = students[0];
            const r = rubrics[0];
            const now = Date.now();
            const daysAgo = (n) => new Date(now - n * 86400000).toISOString();
            if (s && r) {
                saveMessages([
                    {
                        id: nanoid(),
                        studentId: s.id,
                        contextType: 'rubric',
                        contextId: r.id,
                        contextLabel: r.name,
                        sender: 'student',
                        body: 'Hi! Could you explain what counts as “developing” for the Task Response criterion?',
                        createdAt: daysAgo(2),
                        readByTeacher: false,
                        readByStudent: true,
                    },
                    {
                        id: nanoid(),
                        studentId: s.id,
                        contextType: 'rubric',
                        contextId: r.id,
                        contextLabel: r.name,
                        sender: 'teacher',
                        body: 'Good question — “developing” means the main idea is present but not yet supported with evidence. Have a look at the level descriptions again.',
                        createdAt: daysAgo(1),
                        readByTeacher: true,
                        readByStudent: false,
                    },
                ]);
            }
        }`);
    }
    return parts.join('\n');
};

const SEED_SCRIPT = (mode, extras = []) => `
    (async () => {
        const rmKeys = Object.keys(localStorage).filter((k) => k.startsWith('rm_'));
        rmKeys.forEach((k) => localStorage.removeItem(k));
        if (${mode !== 'fresh'}) {
            if (${mode === 'seeded' || mode === 'seeded-admin' || mode === 'seeded-student'}) {
                const { seedDemoData } = await import('/src/utils/seedDemoData.ts');
                seedDemoData();
                ${EXTRA_SEED(extras)}
            }
            const settings = {
                theme: 'light',
                language: 'en',
                accentColor: '',
                hasSeenTutorial: true,
                ${mode === 'onboarding' || mode === 'onboarding-wizard' ? "needsOnboarding: true," : 'needsOnboarding: false,'}
                ${mode === 'seeded-admin' ? "userRole: 'admin'," : ''}
                ${mode === 'seeded-student' ? `
                userRole: 'student',
                userEmail: (() => {
                    const students = JSON.parse(localStorage.getItem('rm_students') ?? '[]');
                    const withEmail = students.map((s, i) => ({
                        ...s,
                        email: (s.name || 'student-' + i).toLowerCase().replace(/\\s+/g, '.') + '@school.example',
                    }));
                    localStorage.setItem('rm_students', JSON.stringify(withEmail));
                    // The portal has its own guided tour — mark it seen so the
                    // overlay doesn't cover the page.
                    localStorage.setItem('rm_portal_tour_seen_' + withEmail[0].id, 'true');
                    return withEmail[0].email;
                })(),` : ''}
            };
            localStorage.setItem('rm_settings', JSON.stringify(settings));
            if (${mode !== 'onboarding' && mode !== 'onboarding-wizard'}) localStorage.setItem('rm_local_mode', 'true');
            // The wizard shows when local mode is on AND onboarding is pending.
            if (${mode === 'onboarding-wizard'}) localStorage.setItem('rm_local_mode', 'true');
        }
        return true;
    })()
`;

// Collect stable ids from the seeded data (used to build deep links).
const COLLECT_IDS = () => `
    (() => {
        const j = (k) => { try { return JSON.parse(localStorage.getItem(k) ?? '[]'); } catch { return []; } };
        const byName = (arr, name) => arr.find((x) => x.name === name) ?? arr[0];
        const rubrics = j('rm_rubrics');
        const students = j('rm_students');
        const classes = j('rm_classes');
        const tests = j('rm_tests');
        const studentTests = j('rm_student_tests');
        const essays = j('rm_essay_assignments');
        const decks = j('rm_flashcard_decks');
        return {
            rubric: byName(rubrics, 'Persuasive Essay Writing')?.id,
            singlePointRubric: byName(rubrics, 'Speaking Interaction B1')?.id,
            readingRubric: byName(rubrics, 'Reading Comprehension A2')?.id,
            student: students[0]?.id,
            student2: students[1]?.id,
            studentName: students[0]?.name,
            klass: byName(classes, 'HAVO 4A')?.id,
            test: byName(tests, 'Vocabulary Quiz — Unit 4')?.id,
            studentTest: (studentTests.find((st) => st.status === 'graded') ?? studentTests[0])?.id,
            teacherKey: essays[0]?.teacherKey,
            deck: byName(decks, 'Unit 4 — Vocabulary')?.id,
            students: students.slice(0, 4).map((s) => s.id),
        };
    })()
`;

// ── Recipes ──────────────────────────────────────────────────────────────────
// Each entry: filename -> { state, route (string or fn(ids)), ready (selector
// string or array of candidates), steps, fullPage, settle, manual? }
// Steps are executed in order before the ready-wait. A failed soft step is
// recorded but doesn't abort; a failed ready-wait aborts the spec.
const R = {
    'landing-page': {
        state: 'fresh',
        route: '',
        ready: ['text=Continue without account', '.landing'],
    },
    'onboarding-welcome': {
        // local mode + needsOnboarding shows the role-picker wizard — a distinct
        // screenshot from the landing page (captured separately).
        state: 'onboarding-wizard',
        route: '',
        ready: ['text=Teacher', 'text=Student', 'text=role'],
    },
    'two-tier-navigation': {
        state: 'seeded',
        route: '/',
        ready: ['.sidebar'],
    },
    'dashboard-overview': {
        state: 'seeded',
        route: '/',
        ready: ['.main-area'],
        settle: 900,
    },
    'rubric-builder-criteria': {
        state: 'seeded',
        route: (ids) => `/rubrics/${ids.rubric}`,
        // Criterion titles are editable <input value>s, so match by display value.
        ready: ['value=Task Response', '.main-area'],
    },
    'rubric-builder-level-options': {
        state: 'seeded',
        route: (ids) => `/rubrics/${ids.rubric}`,
        ready: ['value=Task Response'],
        steps: [{ clickText: 'Sub-items' }],
        manualReason: 'Expand a level’s options panel (Sub-items / point range) if the auto-click misses.',
    },
    'standards-picker': {
        state: 'seeded',
        route: (ids) => `/rubrics/${ids.rubric}`,
        ready: ['text=Learning Goals / Standards Integration'],
        steps: [{ clickText: 'Link Learning Goal / Standard' }, { wait: 'text=Learning Goals / Standards Integration' }],
    },
    'cefr-framework-link': {
        state: 'seeded',
        route: (ids) => `/rubrics/${ids.rubric}`,
        ready: ['text=Assessment Framework Descriptors'],
        steps: [{ clickText: 'Link Descriptor' }],
        manualReason: 'Open the CEFR descriptor picker for a criterion if the auto-click misses.',
    },
    'grading-interface': {
        state: 'seeded',
        route: (ids) => `/rubrics/${ids.rubric}/grade/${ids.student}`,
        ready: ['[title="Open Comment Bank"]', '.main-area'],
        settle: 700,
    },
    'grading-grid-layout': {
        state: 'seeded',
        route: (ids) => `/rubrics/${ids.rubric}/grade/${ids.student}`,
        // Grid view replaces the row layout, so the comment-bank button is hidden
        // after the toggle — wait for the grid table itself instead.
        ready: ['.grading-grid-table', '[title="Open Comment Bank"]'],
        steps: [{ clickButton: 'Grid' }],
        settle: 600,
        manualReason: 'The Grid layout applies to multi-level rubrics only — if the toggle is missing, capture manually.',
    },
    'grading-single-point': {
        state: 'seeded',
        route: (ids) => `/rubrics/${ids.singlePointRubric}/grade/${ids.student}`,
        ready: ['[title="Open Comment Bank"]'],
        settle: 700,
    },
    'comment-bank-modal': {
        state: 'seeded',
        route: (ids) => `/rubrics/${ids.rubric}/grade/${ids.student}`,
        ready: ['[title="Open Comment Bank"]'],
        steps: [{ click: '[title="Open Comment Bank"]' }, { wait: '.modal, [role="dialog"]' }],
        settle: 500,
    },
    'keyboard-shortcuts': {
        state: 'seeded',
        route: (ids) => `/rubrics/${ids.rubric}/grade/${ids.student}`,
        ready: ['text=Keyboard Shortcuts'],
        steps: [{ key: '?' }],
        manualReason: 'Press ? on the grading page if the overlay doesn’t appear automatically.',
    },
    'comparative-grading': {
        state: 'seeded',
        route: (ids) => `/grade-comparative/${ids.klass}/${ids.rubric}`,
        ready: ['.main-area'],
        settle: 900,
    },
    'group-grading-selector': {
        state: 'seeded',
        route: '/rubrics',
        ready: ['text=Group grade'],
        steps: [
            { clickButton: 'Group grade' },
            { wait: 'text=Grade as a group' },
            { clickText: 'Anna Jansen' },
            { clickText: 'Liam de Vries' },
            { wait: 'text=Start group grading' },
        ],
        manualReason: 'Open the rubric list → Group grade → select two students if the auto-click misses.',
    },
    'voice-grading': {
        manual: true,
        manualReason: 'Requires microphone permission — capture by hand.',
    },
    'test-builder-question-types': {
        manual: true,
        manualReason: 'Needs the native question-type <select> open in a headed browser — capture by hand.',
    },
    'test-builder-cloze-gap': {
        manual: true,
        manualReason: 'Requires the rich-text editor gap-pill interaction — capture by hand.',
    },
    'test-builder-placement-mode': {
        state: 'seeded',
        route: (ids) => `/tests/${ids.test}`,
        ready: ['#test-mode'],
        steps: [{ select: ['#test-mode', 'placement'] }],
        settle: 500,
    },
    'student-test-taking': {
        manual: true,
        manualReason: 'Requires a live share-link flow (Supabase) — capture by hand.',
    },
    'test-results-overview': {
        state: 'seeded',
        route: (ids) => `/tests/${ids.test}/results/${ids.studentTest}`,
        ready: ['.main-area'],
        settle: 900,
    },
    'live-monitor': {
        manual: true,
        manualReason: 'Needs an in-progress session with presence — capture by hand.',
    },
    'question-bank-page': {
        state: 'seeded',
        route: '/question-bank',
        ready: ['text=What does "persuade" mean?', '.main-area'],
        extraSeed: ['questionBank'],
        settle: 700,
    },
    'flashcards-list': {
        state: 'seeded',
        route: '/flashcards',
        ready: ['text=Unit 4 — Vocabulary', '.main-area'],
        extraSeed: ['flashcards'],
        settle: 700,
    },
    'flashcard-deck-editor': {
        manual: true,
        manualReason: 'Needs an existing deck — capture by hand after creating one.',
    },
    'student-flashcard-study': {
        manual: true,
        manualReason: 'Needs an assigned deck + portal session — capture by hand.',
    },
    'flashcard-insights': {
        state: 'seeded',
        route: (ids) => `/flashcards/${ids.deck}`,
        // The Student progress section (with the per-student insights panel) only
        // renders when the deck has assignments — extraSeed creates those plus
        // FSRS review history so the panel shows real New/Known/Mastered counts.
        ready: ['text=Student progress', 'text=Mastered'],
        extraSeed: ['flashcards'],
        settle: 900,
        fullPage: true,
    },
    'news-flashes': {
        state: 'seeded',
        route: '/news-flashes',
        ready: ['text=Teenagers and sleep', '.main-area'],
        extraSeed: ['newsFlashes'],
        settle: 700,
    },
    'students-roster': {
        state: 'seeded',
        route: '/students',
        ready: ['text=Anna Jansen'],
        fullPage: true,
    },
    'student-profile': {
        state: 'seeded',
        route: (ids) => `/students/${ids.student}`,
        ready: ['text=Anna Jansen'],
        fullPage: true,
    },
    'cefr-overview': {
        state: 'seeded',
        route: '/cefr-overview',
        ready: ['.main-area'],
        settle: 900,
        fullPage: true,
    },
    'student-cefr-detail': {
        state: 'seeded',
        route: (ids) => `/students/${ids.student}/cefr-overview`,
        ready: ['.main-area'],
        settle: 800,
    },
    'learning-path': {
        state: 'seeded',
        route: (ids) => `/students/${ids.student}/learning-path`,
        ready: ['.main-area'],
        settle: 800,
    },
    'statistics-dashboard': {
        state: 'seeded',
        route: '/statistics',
        ready: ['.main-area'],
        settle: 1000,
        fullPage: true,
    },
    'statistics-compare': {
        state: 'seeded',
        route: '/statistics',
        ready: ['.main-area'],
        steps: [{ clickButton: 'Compare' }],
        settle: 1000,
        manualReason: 'The Compare view needs classes selected — check the capture shows the compare tab.',
    },
    'activity-dashboard': {
        state: 'seeded',
        route: '/activity-dashboard',
        ready: ['.main-area'],
        settle: 900,
        fullPage: true,
    },
    'admin-users': {
        manual: true,
        manualReason: 'Requires a connected Supabase with user data — capture by hand.',
    },
    'admin-audit': {
        manual: true,
        manualReason: 'Requires a connected Supabase with audit entries — capture by hand.',
    },
    'messages-inbox': {
        state: 'seeded',
        route: '/messages',
        ready: ['text=developing', '.main-area'],
        extraSeed: ['messages'],
        settle: 700,
    },
    'notification-center': {
        state: 'seeded',
        route: '/notifications',
        // Seeded data already yields overdue-grading + moderation entries;
        // the extra message thread adds the Messages category.
        ready: ['.main-area'],
        extraSeed: ['messages'],
        settle: 900,
    },
    'marketplace': {
        manual: true,
        manualReason: 'Requires a school + cloud sync — capture by hand.',
    },
    'moderation-queue': {
        state: 'seeded',
        route: '/moderation',
        ready: ['.main-area'],
        settle: 900,
    },
    'student-portal-overview': {
        state: 'seeded-student',
        route: (ids) => `/portal/${ids.student}`,
        // The portal's home tab shows grades from seeded local data; the
        // Assignments tab's My work section needs live Supabase rows.
        ready: ['text=Rubrics graded', 'text=Average score', '.main-area'],
        settle: 1000,
        manualReason: 'The Assignments tab (My work / messages) needs live Supabase rows — capture that tab by hand with a linked student.',
    },
    'student-essay-focus-mode': {
        manual: true,
        manualReason: 'Requires the share-link essay flow (Supabase) — capture by hand.',
    },
    'student-share-code': {
        state: 'seeded',
        route: '/essays',
        ready: ['.main-area'],
        steps: [{ clickAny: ['[title*="QR"]', '[aria-label*="QR"]', 'text=QR code', 'text=Share'] }],
        settle: 600,
        manualReason: 'Open a share-link / QR dialog (e.g. from Essays or a student row) if the auto-click misses.',
    },
    'export-page': {
        state: 'seeded',
        route: '/export',
        ready: ['.main-area'],
        settle: 800,
        fullPage: true,
    },
    'export-pdf-report': {
        manual: true,
        manualReason: 'Needs a generated PDF open in a viewer — capture by hand.',
    },
    'settings-general': {
        state: 'seeded',
        route: '/settings',
        ready: ['.main-area'],
        settle: 800,
        fullPage: true,
    },
    'settings-theme-bundles': {
        state: 'seeded',
        route: '/settings',
        ready: ['.main-area'],
        steps: [{ clickText: 'Theme bundles' }],
        settle: 600,
        fullPage: true,
    },
    'settings-database-connected': {
        manual: true,
        manualReason: 'Requires a connected Supabase instance — capture by hand.',
    },
    'privacy-page': {
        state: 'seeded',
        route: '/privacy',
        ready: ['.main-area'],
        settle: 500,
    },
};

// ── Runner helpers ───────────────────────────────────────────────────────────
async function tryReady(page, candidates, timeout = 25000) {
    for (const sel of candidates) {
        try {
            if (sel.startsWith('value=')) {
                // React-controlled <input value> — the value attribute is kept in
                // sync, so a plain attribute selector works.
                const v = sel.slice(6).replace(/"/g, '\\"');
                await page.waitForSelector(`input[value="${v}"]`, { timeout });
            } else {
                await page.waitForSelector(sel, { timeout });
            }
            return sel;
        } catch {
            /* try next */
        }
    }
    return null;
}

async function runSteps(page, steps, notes) {
    for (const step of steps) {
        try {
            if (step.key) {
                await page.keyboard.press(step.key);
            } else if (step.click) {
                await page.locator(step.click).first().click({ timeout: 8000 });
            } else if (step.clickText) {
                await page.getByText(step.clickText, { exact: false }).first().click({ timeout: 8000 });
            } else if (step.clickButton) {
                await page.getByRole('button', { name: step.clickButton, exact: false }).first().click({ timeout: 8000 });
            } else if (step.clickAny) {
                let done = false;
                for (const sel of step.clickAny) {
                    try {
                        const loc = sel.startsWith('text=')
                            ? page.getByText(sel.slice(5), { exact: false }).first()
                            : page.locator(sel).first();
                        await loc.click({ timeout: 3000 });
                        done = true;
                        break;
                    } catch {
                        /* try next candidate */
                    }
                }
                if (!done) notes.push(`  · soft step "${step.clickAny.join(' / ')}" not found — continuing`);
            } else if (step.select) {
                await page.selectOption(step.select[0], step.select[1], { timeout: 8000 });
            } else if (step.wait) {
                await page.waitForSelector(step.wait, { timeout: 10000 });
            } else if (step.sleep) {
                await page.waitForTimeout(step.sleep);
            }
        } catch (e) {
            notes.push(`  · step failed (${JSON.stringify(step)}): ${e.message?.split('\n')[0]}`);
        }
    }
}

async function captureSpec(page, spec, ids) {
    const recipe = R[spec.file.replace(/\.png$/, '')];
    const outFile = path.join(OUT_DIR, spec.file);
    const notes = [];

    if (recipe.manual && !FORCE_MANUAL) {
        return { status: 'manual', reason: recipe.manualReason };
    }

    // 1. Reset state (and seed) for this spec. The app must be *reloaded* after
    //    seeding: it reads localStorage once at boot, and because routing is
    //    hash-based a plain goto never reboots it.
    await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.evaluate(SEED_SCRIPT(recipe.state ?? 'seeded', recipe.extraSeed ?? []));
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 60000 });

    // 2. Collect ids when the recipe uses them.
    let route = recipe.route;
    if (typeof route === 'function') {
        const collected = await page.evaluate(COLLECT_IDS()); // note the () — evaluate runs the string
        route = route(collected);
    }

    // 3. Navigate by hash (the app is already booted with the seeded state).
    await page.evaluate((r) => { window.location.hash = `#/${String(r ?? '').replace(/^\//, '')}`; }, route);
    await page.waitForTimeout(500);

    // 4. Run interactions, then wait for the ready state.
    if (recipe.steps) await runSteps(page, recipe.steps, notes);
    const ready = await tryReady(page, recipe.ready ?? ['.main-area']);
    if (!ready) {
        if (process.env.CAPTURE_DEBUG) {
            const dbg = await page.evaluate(() => ({
                url: location.href,
                title: document.title,
                body: (document.body?.innerText ?? '').slice(0, 300).replace(/\n+/g, ' | '),
                rubrics: (localStorage.getItem('rm_rubrics') ?? '').length,
                students: (localStorage.getItem('rm_students') ?? '').length,
                localMode: localStorage.getItem('rm_local_mode'),
            })).catch((e) => ({ evalError: String(e) }));
            notes.push(`  · DEBUG ${JSON.stringify(dbg)}`);
            await page.screenshot({ path: path.join(OUT_DIR, `_debug-${spec.file}`) }).catch(() => {});
        }
        return {
            status: 'failed',
            reason: `Ready selector(s) never appeared: ${(recipe.ready ?? ['.main-area']).join(' / ')}`,
            notes,
        };
    }
    if (recipe.settle) await page.waitForTimeout(recipe.settle);

    // 5. Sanity checks: the page must not be the landing page (unless that's the
    //    target) and must not be the 404 page (means the route was malformed).
    if (recipe.state !== 'fresh' && !recipe.allowLanding) {
        const onLanding = await page.getByText('Continue without account').count();
        if (onLanding > 0) {
            return { status: 'failed', reason: 'Landing page still showing (local mode did not engage)', notes };
        }
    }
    const notFound = await page.getByText('Page not found', { exact: false }).count();
    if (notFound > 0) {
        return { status: 'failed', reason: `404 page rendered — route was malformed (${page.url()})`, notes };
    }

    // 6. Screenshot.
    await page.screenshot({ path: outFile, fullPage: recipe.fullPage ?? false });
    return {
        status: 'captured',
        empty: recipe.emptyState ?? false,
        emptyNote: recipe.emptyNote,
        notes,
        manualReason: recipe.manualReason,
    };
}

// ── Main ─────────────────────────────────────────────────────────────────────
async function main() {
    if (!fs.existsSync(CHECKLIST)) {
        console.error(`ERROR: ${CHECKLIST} not found — expected the wiki Screenshots.md next to this script.`);
        process.exit(1);
    }

    // --check-pending: cheap, browser-free — how many rows could the next run
    // actually capture? Manual rows and already-✅ rows don't count, so the CI
    // nightly sweep can exit early when nothing new landed in the checklist.
    if (has('--check-pending')) {
        const { specs } = parseChecklist();
        const pending = specs.filter((s) => {
            if (s.status === '✅') return false;
            const recipe = R[s.file.replace(/\.png$/, '')];
            return !!recipe && !recipe.manual;
        }).length;
        console.log(`pending=${pending}`);
        process.exit(0);
    }

    // --check-embeds: browser-free — every captured (✅) screenshot must be
    // embedded in at least one wiki page, so a captured image can't silently
    // sit in images/ without ever being shown in the documentation.
    if (has('--check-embeds')) {
        const { specs } = parseChecklist();
        const captured = specs.filter((s) => s.status === '✅').map((s) => s.file);
        const embedded = new Set();
        const pages = fs.readdirSync(WIKI_ROOT)
            .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
            .map((f) => path.join(WIKI_ROOT, f));
        for (const page of pages) {
            const text = fs.readFileSync(page, 'utf8');
            for (const m of text.matchAll(/\]\(images\/([a-z0-9-]+\.png)\)/g)) {
                embedded.add(m[1]);
            }
        }
        const missing = captured.filter((f) => !embedded.has(f));
        console.log(`captured=${captured.length} embedded=${embedded.size} missing=${missing.length}`);
        if (missing.length > 0) {
            console.error(`\nCaptured screenshots with no wiki-page embed (${missing.length}):`);
            for (const f of missing) console.error(`  - ${f}`);
            console.error(`\nEmbed each one in a page with ![alt text](images/<file>) — see Screenshots.md, "How to add a screenshot".`);
            process.exit(1);
        }
        console.log('OK — every captured screenshot is embedded in at least one wiki page.');
        process.exit(0);
    }

    const pw = loadPlaywright();
    if (!pw) {
        console.error('ERROR: Playwright not found. Run this from the Rubric Maker app repo (which has it installed),');
        console.error('       e.g.  node ../RubricMaker.wiki/scripts/capture-wiki-screenshots.mjs');
        process.exit(1);
    }

    // Dev server health check.
    try {
        const res = await fetch(BASE);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
    } catch {
        console.error(`ERROR: no dev server at ${BASE}. Start it first:`);
        console.error('       cd <RubricMaker app repo> && npm run dev');
        process.exit(1);
    }

    const { specs, lines } = parseChecklist();
    fs.mkdirSync(OUT_DIR, { recursive: true });

    console.log(`\nWiki:   ${WIKI_ROOT}`);
    console.log(`Output: ${OUT_DIR}`);
    console.log(`Base:   ${BASE}   (${HEADED ? 'headed' : 'headless'})`);
    if (ONLY) console.log(`Filter: only ${ONLY.join(', ')}`);
    console.log('');

    const browser = await pw.chromium.launch({ headless: !HEADED });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const page = await context.newPage();

    // Warm up (first dev-server request triggers dependency pre-bundling).
    await page.goto(`${BASE}/#/`, { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});

    const results = [];
    const candidates = specs.filter((s) => (ONLY ? ONLY.includes(s.file.replace(/\.png$/, '')) : true));
    for (const spec of candidates) {
        if (spec.status === '✅') {
            // Count as captured in the report — the PNG exists on disk.
            results.push({ ...spec, result: 'captured', reused: true, empty: R[spec.file.replace(/\.png$/, '')]?.emptyState ?? false, emptyNote: R[spec.file.replace(/\.png$/, '')]?.emptyNote, manualReason: R[spec.file.replace(/\.png$/, '')]?.manualReason, detail: 'already on disk (✅ in Screenshots.md)' });
            continue;
        }
        if (!R[spec.file.replace(/\.png$/, '')]) {
            results.push({ ...spec, result: 'no-recipe', detail: 'no capture recipe — capture by hand' });
            continue;
        }
        process.stdout.write(`  · ${spec.file.padEnd(36)} `);
        try {
            const res = await captureSpec(page, spec);
            results.push({ ...spec, result: res.status, detail: res.reason ?? '', notes: res.notes ?? [], empty: res.empty, emptyNote: res.emptyNote });
            const label = res.status === 'captured' ? (res.empty ? 'captured (empty state)' : 'captured') : res.status;
            process.stdout.write(`${label}\n`);
        } catch (e) {
            results.push({ ...spec, result: 'failed', detail: e.message?.split('\n')[0] ?? String(e) });
            process.stdout.write(`failed\n`);
        }
    }

    await browser.close();

    // ── Report ────────────────────────────────────────────────────────────────
    const captured = results.filter((r) => r.result === 'captured');
    const failed = results.filter((r) => r.result === 'failed');
    const manual = results.filter((r) => r.result === 'manual');
    const skipped = results.filter((r) => r.result === 'skipped');
    const noRecipe = results.filter((r) => r.result === 'no-recipe');
    const empty = captured.filter((r) => r.empty);

    console.log('\n' + '─'.repeat(64));
    console.log(`Captured: ${captured.length}/${candidates.length}   Failed: ${failed.length}   Manual: ${manual.length}   Skipped: ${skipped.length}`);
    console.log('─'.repeat(64));

    if (empty.length) {
        console.log('\n⚠ Empty states (verify content, may want a richer re-capture):');
        for (const r of empty) console.log(`  · ${r.file} — ${r.emptyNote ?? 'empty state'}`);
    }
    if (failed.length) {
        console.log('\n✖ Failed (attempted, did not produce a good image):');
        for (const r of failed) {
            console.log(`  · ${r.file} — ${r.detail}`);
            for (const n of r.notes ?? []) console.log(n);
        }
    }
    console.log('\n✋ Still needs manual capture:');
    const manualList = [...manual, ...noRecipe];
    for (const r of manualList) console.log(`  · ${r.file} — ${r.detail || (R[r.file.replace(/\.png$/, '')]?.manualReason ?? 'no recipe')}`);
    for (const r of captured) {
        if (r.manualReason) console.log(`  · (check) ${r.file} — ${r.manualReason}`);
    }

    // ── Update Screenshots.md statuses ─────────────────────────────────────────
    if (UPDATE_MD && captured.length) {
        const capturedSet = new Set(captured.map((r) => r.file));
        const updated = lines.map((line) => {
            const m = line.match(ROW_RE);
            if (m && capturedSet.has(m[2])) {
                return line.replace(/(\|\s*(⬜|✏️)\s*\|)$/, '| ✅ |');
            }
            return line;
        });
        fs.writeFileSync(CHECKLIST, updated.join('\n'), 'utf8');
        console.log(`\n✅ Screenshots.md: flipped ${captured.length} row(s) to ✅.`);
    }

    // ── Write a report file next to the images ────────────────────────────────
    const reportPath = path.join(OUT_DIR, '_capture-report.md');
    const lines2 = [];
    lines2.push('# Screenshot capture report', '');
    lines2.push(`Run: ${new Date().toISOString()} — base ${BASE}, seeded ${SEED}`);
    lines2.push('', `## Summary`, '');
    lines2.push(`- **Captured:** ${captured.length}`);
    lines2.push(`- **Failed:** ${failed.length}`);
    lines2.push(`- **Manual (still needed):** ${manualList.length}`);
    lines2.push('', '## Still needs manual capture', '');
    for (const r of manualList) lines2.push(`- [ ] ${r.file} — ${r.detail || (R[r.file]?.manualReason ?? '')}`);
    lines2.push('', '## Captured', '');
    for (const r of captured) lines2.push(`- [x] ${r.file}${r.empty ? ' _(empty state)_' : ''}`);
    if (failed.length) {
        lines2.push('', '## Failed', '');
        for (const r of failed) lines2.push(`- ${r.file} — ${r.detail}`);
    }
    fs.writeFileSync(reportPath, lines2.join('\n'), 'utf8');
    console.log(`Report: ${reportPath}`);
}

main().catch((e) => {
    console.error('\nFATAL:', e);
    process.exit(1);
});
