# Project Todo

## Recently Completed

### SM3 Unit 7 What is a Fever? From PDF ✅

- [x] Created `sm3/unit7/what-is-a-fever.html` from `Superminds 3 Unit 7-4.pdf`.
- [x] Included all 9 past-simple dialogue lines, 15 fever vocabulary entries, language summary, and the “What is a Fever?” reading with 6 open-ended Q&A cards.
- [x] Added the lesson to the Unit 7 homepage group, shared SM3 dropdowns, browser workflow checks, and documentation.

### SM3 Unit 7 In the Hospital Lesson From PDF ✅

- [x] Created `sm3/unit7/in-the-hospital-vocabulary.html` from `Superminds 3 Unit 7-3.pdf`.
- [x] Added all 23 numbered phrases, the extra “Thanks so much” phrase, usage notes, and speech playback.
- [x] Added both 23-item exercises with space to type answers, “显示答案” / “隐藏答案” controls, and a saved study checklist.
- [x] Added the lesson to the Unit 7 homepage group and shared SM3 dropdowns.
- [x] Updated the README, TESTING guide, and AGENTS inventory, with regression checks for the worksheet answers, navigation, and checklist.

### SM3 Unit 7 Sophia Saves the Day From PDF ✅

- [x] Added a separate lesson page for the newer Unit 7-3 PDF, keeping the earlier In the Hospital lesson intact.
- [x] Included all 51 vocabulary entries, the 79-gap story cloze, past simple reminders, and the Leo reading with five interactive questions.
- [x] Added the lesson to the Unit 7 homepage group and shared SM3 dropdowns.
- [x] Updated the course inventory and manual testing notes.

### Homepage Course and Unit Groups ✅

- [x] Grouped lessons in expandable SM2 and SM3 course sections with unit headings and item counts.
- [x] Removed the duplicate quick-link list and updated homepage browser checks for click and keyboard navigation.

### SM3 Unit 5 Lesson 2 Was / Were Lesson From PDF ✅

- [x] Created `sm3/unit5/past-was-were.html` from `Superminds 3 Unit 5-2.pdf`.
- [x] Added was / were and there was / there were grammar, time-expression practice, the kitchen story, translations, quiz feedback, and todo tracking.
- [x] Added the lesson to the homepage and the Unit 5 group in the shared SM3 dropdown.
- [x] Updated project documentation and SM3 regression coverage.

### SM3 Unit 5 The Trap Lesson From PDF ✅

- [x] Created `sm3/unit5/the-trap-vocabulary.html` from `Superminds 3 Unit 5-3.pdf`.
- [x] Added story vocabulary, key sentences, grammar notes, ordinal practice, apostrophe-s examples, and todo tracking.
- [x] Added the lesson to the homepage and shared SM3 dropdown.
- [x] Updated course documentation and SM3 regression coverage.

### SM3 Unit 6 Comparatives Lesson From PDF ✅

- [x] Created `sm3/unit6/comparatives-superlatives.html` from the Unit 6 PDF.
- [x] Included both image-only PDF comic pages, bilingual panel dialogue, story adjective forms, and comprehension practice.
- [x] Added adjective forms, comparative examples, quizzes, worksheet practice, and interactive answer feedback.
- [x] Added the lesson to the homepage and shared SM3 dropdown.
- [x] Updated course documentation and SM3 regression coverage.

### SM3 Unit 6 Numbers Vocabulary From PDF ✅

- [x] Created `sm3/unit6/numbers-and-gadgets.html` from the Unit 6-3 PDF.
- [x] Added vocabulary, grammar notes, ordinals, and the full bilingual translation homework with answer reveals.
- [x] Added the lesson to the Unit 6 homepage group and shared dropdown.
- [x] Kept the baseball Unit 7 menus within the screen with a desktop SM3 dropdown and mobile scrolling.
- [x] Updated course documentation and focused regression coverage.

### SM3 Unit 3 Daily Routines Lesson From PDF ✅

- [x] Created `sm3/unit3/daily-routines-frequency-adverbs.html` from the Unit 3 PDF.
- [x] Added frequency adverbs, routine and story readings, time expressions, grammar practice, and todo tracking.
- [x] Updated homepage, shared navigation, documentation, and SM3 regression coverage.

### SM3 Unit 3 Saving Water Lesson From PDF ✅

- [x] Created `sm3/unit3/saving-water.html` from the new Saving Water PDF.
- [x] Added water-saving vocabulary, comparison grammar, `because`, `have to`, and present continuous negative practice.
- [x] Added the "Let's Save Water!" reading, translations, comprehension questions, action test, worksheet review, and todo tracking.
- [x] Updated homepage, shared navigation, documentation, and SM3 regression coverage.

### SM3 Unit 2 Lesson From PDF ✅

- [x] Created `sm3/unit2/there-is-there-are-picnic.html`.
- [x] Added the two missing source pictures at the top of the lesson:
  - `sm3/unit2/assets/unit2-source-000.jpg`
  - `sm3/unit2/assets/unit2-source-001.jpg`
- [x] Added food vocabulary, `There is` / `There are` grammar, picnic song, supermarket story, reading questions, translation practice, and todo tracking.
- [x] Updated homepage and shared navigation links.
- [x] Added SM3 regression coverage in `scripts/test_sm3_pages.py`.

### SM3 Unit 2 Breakfast Lesson From PDF ✅

- [x] Created `sm3/unit2/breakfast-foods-simple-present.html`.
- [x] Added breakfast vocabulary, pizza ordering dialogue, Saturday housework reading, extension reading, simple present cloze, and todo tracking.
- [x] Updated homepage and shared navigation links.
- [x] Updated README, TESTING, AGENTS, and SM3 regression coverage.

### Mobile Navigation Fixes ✅

- [x] Isolated SM3 Unit 2 lesson controls with `data-lesson-action`.
- [x] Kept shared navigation controls on `data-action`.
- [x] Added compact mobile nav sections for `SM2` and `SM3`.
- [x] Open the active course family by default on mobile.
- [x] Preserved desktop dropdown navigation.
- [x] Added regression coverage for compact mobile navigation.

### Documentation Sync ✅

- [x] Updated `README.md` for the current SM2/SM3 course inventory.
- [x] Updated `TESTING.md` for current paths, SM3 checks, and compact mobile nav behavior.
- [x] Updated `scripts/README.md` for the current baseball generator paths.
- [x] Updated `AGENTS.md` for the current repo structure and shared navigation rules.
- [x] Updated this todo/status file.

## Current Maintenance Notes

### Generated Files

- [x] `sm2/baseball/unit8/baseball-gerunds-ball-sports.html` is generated from `sm2/unit8/gerunds-ball-sports.html`.
- [ ] Run `python3 scripts/generate-baseball.py` after changing the SM2 Unit 8 ball sports source page.
- [ ] Run `python3 scripts/test_generate_baseball.py` after generator or source-path changes.

### Test Commands

- [x] Main validation command: `PYTHONDONTWRITEBYTECODE=1 ./test.sh`.
- [x] SM3 regression command: `PYTHONDONTWRITEBYTECODE=1 python3 -m unittest scripts/test_sm3_pages.py`.
- [x] JS syntax command: `node --check js/common.js`.

## Refactor Backlog

### Replace Remaining Inline `onclick` Handlers

- [ ] Continue reducing inline `onclick` handlers across legacy SM2 pages.
- [ ] Prioritize clickable `<div>` and `<span>` elements that still need keyboard accessibility.
- [ ] Keep page-specific actions on page-specific data attributes, not shared nav `data-action`.

### Shared CSS Cleanup

- [ ] Move repeated page-local visual patterns into shared CSS only when at least two pages need them.
- [ ] Keep single-page PDF-derived styling local when it is not reused.

### Review Pages

- [ ] Keep `sm2/review/` pages aligned with the shared nav and shared interaction helpers.
- [ ] Add focused regression tests when changing review-page todo state or answer reveals.
