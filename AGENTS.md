# Super Minds - Agent Guide

## Project Overview

Super Minds 是一个面向儿童的互动式英语学习网站，涵盖 Super Minds 2 和 Super Minds 3 的语法、词汇、阅读、故事和作业练习。项目是纯静态站点，托管在 GitHub Pages 上，无需后端服务器。

- 在线访问: https://ben1009.github.io/super-minds/
- 源码仓库: https://github.com/ben1009/super-minds
- 目标用户: 儿童英语学习者
- 课程来源: Super Minds 2 / Super Minds 3 教材与 PDF 资料

## Technology Stack

- HTML5 + CSS3 + 原生 JavaScript
- Tailwind CSS CDN
- Lucide Icons CDN
- Font Awesome CDN on baseball-themed pages
- Google Fonts
- Google Analytics via shared `ga.js`
- GitHub Pages

## Project Structure

```text
<project-root>/
├── index.html
├── ga.js
├── favicon.svg
├── css/
│   ├── common.css
│   ├── baseball-theme.css
│   └── baseball-unit7.css
├── js/
│   └── common.js
├── scripts/
│   ├── generate-baseball.py
│   ├── test_generate_baseball.py
│   ├── test_review_unit5_lecture2.py
│   └── test_sm3_pages.py
├── sm2/
│   ├── unit7/
│   ├── unit8/
│   ├── unit9/
│   ├── review/
│   └── baseball/
├── sm3/
│   ├── unit0/
│   ├── unit1/
│   ├── unit2/
│   ├── unit3/
│   ├── unit5/
│   ├── unit6/
│   │   └── assets/
│   └── unit7/
├── README.md
├── TESTING.md
├── todo.md
└── AGENTS.md
```

## Page Inventory

| File | Description |
|------|-------------|
| `index.html` | 主页，按 SM2/SM3 和单元分组展示课程，保留复习和棒球版入口 |
| `sm2/unit7/present-continuous-course.html` | SM2 Unit 7 现在进行时课程 |
| `sm2/unit7/present-continuous-homework.html` | SM2 Unit 7 作业页面 |
| `sm2/unit8/gerunds-ball-sports.html` | SM2 Unit 8 球类运动与动名词作主语 |
| `sm2/unit8/amazing-vehicles-reading.html` | SM2 Unit 8 交通工具阅读与 There be |
| `sm2/unit8/fun-things-we-do-reading.html` | SM2 Unit 8 兴趣爱好阅读 |
| `sm2/unit8/question-words-grammar-homework.html` | SM2 Unit 8 疑问词语法作业 |
| `sm2/unit9/holiday-plans-grammar-review.html` | SM2 Unit 9 假期计划语法复习 |
| `sm2/unit9/fairy-tales-reading.html` | SM2 Unit 9 Fairy Tales 阅读 |
| `sm2/review/review-units-1-3.html` | SM2 Units 1-3 复习 |
| `sm2/review/review-unit-4.html` | SM2 Unit 4 复习 |
| `sm2/review/review-unit-5.html` | SM2 Unit 5 复习 |
| `sm2/review/review-unit-5-lecture2.html` | SM2 Unit 5 第二讲复习 |
| `sm2/baseball/index.html` | 棒球主题首页 |
| `sm2/baseball/unit7/baseball-present-continuous-course.html` | 棒球版 SM2 Unit 7 课程 |
| `sm2/baseball/unit7/baseball-present-continuous-homework.html` | 棒球版 SM2 Unit 7 作业 |
| `sm2/baseball/unit8/baseball-gerunds-ball-sports.html` | 棒球版 SM2 Unit 8，由脚本生成 |
| `sm3/unit0/explorers-be-good-at.html` | SM3 Unit 0 Explorers 与 `be good at` |
| `sm3/unit1/school-subjects-like-doing.html` | SM3 Unit 1 school subjects 与 like doing |
| `sm3/unit1/story-part.html` | SM3 Unit 1 story part，基于新增 PDF |
| `sm3/unit2/there-is-there-are-picnic.html` | SM3 Unit 2 picnic / food / `There is` / `There are`，基于新增 PDF |
| `sm3/unit2/breakfast-foods-simple-present.html` | SM3 Unit 2 breakfast foods / pizza ordering / simple present，基于新增 PDF |
| `sm3/unit3/daily-routines-frequency-adverbs.html` | SM3 Unit 3 frequency adverbs / daily routines / Helping Hands，基于新增 PDF |
| `sm3/unit3/saving-water.html` | SM3 Unit 3 节水词汇、比较级与阅读，基于新增 PDF |
| `sm3/unit5/past-was-were.html` | SM3 Unit 5 Lesson 2 was/were、there was/there were 与厨房故事，基于新增 PDF |
| `sm3/unit5/the-trap-vocabulary.html` | SM3 Unit 5 The Trap 词汇、语言点与句子练习，基于新增 PDF |
| `sm3/unit6/comparatives-superlatives.html` | SM3 Unit 6 比较级/最高级、家庭照片与 Friendly Farm 漫画、例句与练习，基于新增 PDF |
| `sm3/unit6/numbers-and-gadgets.html` | SM3 Unit 6 数字词汇、Hindu-Arabic numbers、序数词与 Gadgets 作业，基于新增 PDF |
| `sm3/unit7/in-the-hospital-vocabulary.html` | SM3 Unit 7 Lesson 3 In the Hospital 习惯用语、翻译与填空练习，基于新增 PDF |
| `sm3/unit7/sophia-saves-the-day.html` | SM3 Unit 7 Sophia 故事词汇、79 题过去时完形填空与 Leo 阅读理解，基于新增 PDF |
| `sm3/unit7/what-is-a-fever.html` | SM3 Unit 7 What is a Fever? 过去时对话、发烧词汇、要点总结与阅读问答，基于新增 PDF |

## Shared Architecture

### CSS

- Shared styles live in `css/common.css`.
- Baseball-themed shared styles live in `css/baseball-theme.css`.
- Baseball Unit 7 shared styles live in `css/baseball-unit7.css`.
- Page-specific styles may remain inline when they are tightly coupled to one page.

### JavaScript

`js/common.js` owns shared behavior:

- `renderNav(config)` renders shared nav when `window.NAV_CONFIG` and `<nav id="site-nav"></nav>` are present.
- `SM3_NAV_PAGES` defines the shared SM3 destinations; each navigation context supplies its relative path prefix.
- `toggleMobileMenu()` opens/closes the generated mobile menu.
- `buildNavPatternA()` and `buildNavPatternB()` generate desktop dropdown nav and compact mobile nav.
- Mobile nav uses native `<details>` sections for `SM2` and `SM3`; the active course family is open by default.
- Desktop `SM2` and `SM3` dropdowns open on hover or keyboard focus.
- `data-action` is reserved for shared nav actions such as `toggle-mobile-menu`.
- Page-specific delegated actions should use a separate attribute, such as `data-lesson-action`, to avoid nav conflicts.
- Shared lesson helpers include translation toggles, answer reveals, todo progress, copy helpers, speech, keyboard binding, and progress restore.

### Navigation Patterns

- Pattern A: SM2 Unit 7 pages with blue styling.
- Pattern B: SM2 Unit 8/9 and SM3 pages with green/baseball-themed styling.
- Pattern C: Baseball Unit 7 shortcuts with a grouped desktop SM3 dropdown and a mobile menu that scrolls within the viewport.
- Pattern D: Baseball Unit 8 generated page.

When adding a page, prefer `window.NAV_CONFIG` plus `<nav id="site-nav"></nav>` instead of copying nav HTML.

## SM3 Unit 2 Notes

`sm3/unit2/there-is-there-are-picnic.html` was generated from the newly added Unit 2 PDF.

Required content:

- Two source pictures at the top of the lesson:
  - `sm3/unit2/assets/unit2-source-000.jpg`
  - `sm3/unit2/assets/unit2-source-001.jpg`
- Food vocabulary for countable and uncountable nouns.
- `There is`, `There are`, question, and negative grammar cards.
- Picnic song with clickable translations.
- Reading comprehension with correct/wrong feedback.
- Picnic basket cloze and Chinese-to-English translation practice.
- Supermarket story reading and comprehension cards.
- Todo list using localStorage key `sm3Unit2ThereBeTodos`.

Implementation rule:

- Lesson controls on this page use `data-lesson-action`.
- Do not use `data-action` for lesson controls because `data-action` is used by shared mobile navigation.

## SM3 Unit 2 Breakfast Notes

`sm3/unit2/breakfast-foods-simple-present.html` was generated from the Unit 2 breakfast PDF before source cleanup.

Required content:

- Breakfast vocabulary for Britain, Brazil, Mexico, special breakfasts, and common food words.
- Pizza ordering dialogue using `I'd like...`, `Have you got any...?`, `We haven't got any...`, and `How about...?`.
- Required reading passage `A Busy Saturday at Home` with comprehension feedback.
- Extension reading `A Helping Hand at Home` with simple-present comprehension cards.
- Simple present grammar notes and cloze practice.
- Todo list using localStorage key `sm3Unit2BreakfastTodos`.

Implementation rule:

- Lesson controls on this page use `data-lesson-action`.
- Do not use `data-action` for lesson controls because `data-action` is used by shared mobile navigation.

## SM3 Unit 3 Daily Routines Notes

`sm3/unit3/daily-routines-frequency-adverbs.html` was generated from the Unit 3 PDF.

Required content:

- Frequency adverbs from `always` through `never`, including placement rules and time expressions.
- `My Weekday Routine` reading with clickable Chinese translations and true/false feedback.
- Page 38 story vocabulary and `Our Daily Search` reading with a cloze exercise.
- Frequency-adverb grammar practice and a Helping Hands story preview.
- Todo list using localStorage key `sm3Unit3RoutinesTodos`.

Implementation rule:

- Lesson controls on this page use `data-lesson-action`.
- Do not use `data-action` for lesson controls because `data-action` is used by shared mobile navigation.

`sm3/unit3/saving-water.html` was generated from the Unit 3 Saving Water PDF.

Required content:

- Water-saving vocabulary and action phrases from the PDF.
- `because`, `a lot of`, `There are ... who ...`, `much` / `many`, `mean` / `means`, and `less` / `fewer` / `more` grammar notes.
- Present continuous negative `are not using`, `have to`, and `don't have to` practice.
- "Let's Save Water!" reading with translations, comprehension questions, dripping-tap test, and vocabulary worksheet.
- Todo list using localStorage key `sm3Unit3SavingWaterTodos`.

Implementation rule:

- Lesson controls on this page use `data-lesson-action`.
- Do not use `data-action` for lesson controls because `data-action` is used by shared mobile navigation.

## SM3 Unit 5 Lesson 2 Notes

`sm3/unit5/past-was-were.html` is based on `Superminds 3 Unit 5-2.pdf`.

Required content:

- Past forms of `am / is / are`, with subject-to-form mapping and the `you` reminder.
- `There was / There were`, affirmative, negative, and question forms.
- Past time expressions, including `yesterday`, `last night`, `ago`, and `just now`.
- Fill-in, negative, question, and Chinese-to-English practice.
- `The Kitchen Mess Last Night` reading with translations, comprehension feedback, and a story cloze.
- Todo list using localStorage key `sm3Unit5PastWasWereTodos`.

Implementation rule:

- Lesson controls on this page use `data-lesson-action`.
- Do not use `data-action` for lesson controls because `data-action` is used by shared mobile navigation.

## SM3 Unit 5 The Trap Notes

`sm3/unit5/the-trap-vocabulary.html` is based on `Superminds 3 Unit 5-3.pdf`.

Required content:

- Story vocabulary and example sentences for `letter`, `giant shell`, `have a look`, `hurry up`, `think so`, `different place`, `stuck`, `scared`, `be happy with`, `get`, and `cage`.
- The target `I don't think…` pattern and the PDF's examples.
- `fish` singular/plural, the past-to-present `There were … but now there are not many` sentence, `What sort of…?`, and `be good at`.
- `look for` / `look at`, ordinal numbers from `first` to `fifth`, and the four uses of `'s` shown in the source.
- Key sentence translations and the homework directions from the PDF.
- Todo list using localStorage key `sm3Unit5TheTrapTodos`.

Implementation rule:

- Lesson controls on this page use `data-lesson-action`.
- Do not use `data-action` for lesson controls because `data-action` is used by shared mobile navigation.

## SM3 Unit 6 Comparatives Notes

`sm3/unit6/comparatives-superlatives.html` is based on `Superminds 3 Unit 6-2.pdf`.

Required content:

- Adjective comparative/superlative forms, spelling rules, and usage notes.
- Both embedded comic pages from PDF pages 6–7. Text extraction alone misses these pages:
  - `sm3/unit6/assets/unit6-source-000.jpg`
  - `sm3/unit6/assets/unit6-source-001.jpg`
- Bilingual panel dialogue for the family-photo comparison story and `The Friendly Farm` superlative story, with translation toggles and comprehension practice.
- Preserve the supplied first image's cropped left edge and identify the incomplete source line without inventing dialogue.
- Story adjective forms such as `curlier`, `thinner`, `nicer`, `angriest`, and `naughtiest`.
- The 50 comparison examples, 15 source cloze questions, and 50-question comparative worksheet.

Lesson controls use `data-lesson-action`, keeping shared navigation's `data-action` separate.

`sm3/unit6/numbers-and-gadgets.html` is based on `Superminds 3 unit 6-3.pdf`.

The displayed lesson title is Numbers / 数字词汇. The PDF mentions Gadgets only as the Student's Book page 81 writing assignment.

Required content:

- The PDF vocabulary list, including `imagine`, number phrases, `are called`, `professor`, `travels`, and `easier to use`.
- Grammar notes for third-person singular `travels`, comparative adjective + infinitive, `When`, and passive `are called`.
- Ordinal numbers from `the first` through `the tenth`.
- All 14 English-to-Chinese and 14 Chinese-to-English vocabulary prompts with answer reveals.
- Homework directions for Student's Book pages 78 and 81 and Grammar Book Unit 6.

Lesson controls use `data-lesson-action`, keeping shared navigation's `data-action` separate.

## SM3 Unit 7 In the Hospital Notes

`sm3/unit7/in-the-hospital-vocabulary.html` is based on `Superminds 3 Unit 7-3.pdf`.

Required content:

- All 23 numbered phrases and the extra unnumbered `Thanks so much` phrase.
- The PDF usage notes, including `right` in `go right in`, `quietly`, `in hospital`, `get`, and `It's so nice of you to...`.
- Both 23-item source exercises: Chinese-to-English translation and missing-word cloze, preserving their order and blanks.
- Homework directions to read and retell the Student's Book page 85 story, without inventing story text absent from the PDF.
- Todo checklist using localStorage key `sm3Unit7HospitalTodos`.

Lesson controls use `data-lesson-action`, keeping shared navigation's `data-action` separate. Answer buttons display “显示答案” and “隐藏答案” and update `aria-expanded`.

`sm3/unit7/sophia-saves-the-day.html` is based on the newer `Superminds 3 unit 7-3.pdf`.

Required content:

- All 51 numbered vocabulary entries with their Chinese meanings and story examples.
- Sophia's 79-gap story cloze, split into Parts A–G and kept in PDF order.
- Past simple reminders for was / were, irregular verbs, verb forms after can and have to, and the listed fixed phrases.
- The full “Leo Saves the Shop” reading and all five multiple-choice comprehension questions.
- Answer controls that show model answers on the blanks and update “显示答案” / “隐藏答案” with `aria-expanded`.

Lesson controls use `data-lesson-action`, keeping shared navigation's `data-action` separate. Pronunciation uses the shared `window.speak` helper.

`sm3/unit7/what-is-a-fever.html` is based on `Superminds 3 Unit 7-4.pdf`.

Required content:

- All 9 past-simple medical dialogue sentences with Chinese translations, notes, and speech playback.
- All 15 numbered fever vocabulary entries in PDF order, marking highlighted items and notes.
- Language summary cards for past simple tense, temperature expressions, and health care phrases.
- The full “What is a Fever?” reading passage and all 6 open-ended comprehension questions with student input fields and independent “显示答案” / “隐藏答案” controls.

Lesson controls use `data-lesson-action`, keeping shared navigation's `data-action` separate. Pronunciation uses the shared `window.speak` helper.

## Baseball Generation

`sm2/baseball/unit8/baseball-gerunds-ball-sports.html` is generated from `sm2/unit8/gerunds-ball-sports.html`.

Run after changing the source page:

```bash
python3 scripts/generate-baseball.py
python3 scripts/test_generate_baseball.py
```

Do not directly edit the generated baseball Unit 8 page unless changing the generator or tests at the same time.

## Adding A New Lesson

1. Add the page under the right product folder, for example `sm3/unit3/`.
2. Reuse the closest existing lesson page as the template.
3. Use `window.NAV_CONFIG` and shared nav rendering.
4. Add homepage links in `index.html`.
5. Add or update focused tests, especially in `scripts/test_sm3_pages.py` for SM3 pages.
6. Update `README.md`, `TESTING.md`, `AGENTS.md`, and `todo.md` when the course inventory or workflow changes.
7. Run local checks before committing.

## Development Guidelines

- Use semantic HTML (`header`, `main`, `section`, `footer`).
- Keep class names kebab-case.
- Use Tailwind utility classes where practical.
- Keep custom CSS local unless it is clearly shared.
- Prefer event listeners and delegated handlers over inline `onclick`.
- Add `role="button"` and keyboard activation support for clickable non-button elements.
- Keep localStorage keys page-specific when progress state should not overlap.
- Preserve the bilingual English/Chinese lesson format.
- Avoid direct pushes to `master`; use feature branches and PRs.

## Local Testing

```bash
PYTHONDONTWRITEBYTECODE=1 ./test.sh
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest scripts/test_sm3_pages.py
python3 scripts/test_generate_baseball.py
node --check js/common.js
```

For browser preview:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deployment

GitHub Pages deploys from the protected branch after PR merge. Do not push directly to `master`.
