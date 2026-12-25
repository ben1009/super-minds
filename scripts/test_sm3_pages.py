#!/usr/bin/env python3
"""Unit tests for SM3 pages, folder restructure, nav system, and index page."""

import re
import unittest
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COMMON_JS = ROOT / 'js' / 'common.js'
INDEX_HTML = ROOT / 'index.html'
SM3_U0 = ROOT / 'sm3' / 'unit0' / 'explorers-be-good-at.html'
SM3_U1 = ROOT / 'sm3' / 'unit1' / 'school-subjects-like-doing.html'
SM3_U1_STORY = ROOT / 'sm3' / 'unit1' / 'story-part.html'
SM3_U2 = ROOT / 'sm3' / 'unit2' / 'there-is-there-are-picnic.html'
SM3_U2_BREAKFAST = ROOT / 'sm3' / 'unit2' / 'breakfast-foods-simple-present.html'
SM3_U3_ROUTINES = ROOT / 'sm3' / 'unit3' / 'daily-routines-frequency-adverbs.html'
SM3_U3_WATER = ROOT / 'sm3' / 'unit3' / 'saving-water.html'
SM3_U5_PAST = ROOT / 'sm3' / 'unit5' / 'past-was-were.html'
SM3_U6_COMPARATIVES = ROOT / 'sm3' / 'unit6' / 'comparatives-superlatives.html'
SM3_U6_NUMBERS = ROOT / 'sm3' / 'unit6' / 'numbers-and-gadgets.html'
SM3_U7_HOSPITAL = ROOT / 'sm3' / 'unit7' / 'in-the-hospital-vocabulary.html'
SM3_U7_SOPHIA = ROOT / 'sm3' / 'unit7' / 'sophia-saves-the-day.html'
SM3_U7_FEVER = ROOT / 'sm3' / 'unit7' / 'what-is-a-fever.html'
SM3_U5_TRAP = ROOT / 'sm3' / 'unit5' / 'the-trap-vocabulary.html'

# SM2 sample pages for cross-ref checks
SM2_U7_COURSE = ROOT / 'sm2' / 'unit7' / 'present-continuous-course.html'
SM2_U8_SPORTS = ROOT / 'sm2' / 'unit8' / 'gerunds-ball-sports.html'
SM2_U9_GRAMMAR = ROOT / 'sm2' / 'unit9' / 'holiday-plans-grammar-review.html'
SM2_REVIEW = ROOT / 'sm2' / 'review' / 'review-units-1-3.html'
SM2_BASEBALL_U8 = ROOT / 'sm2' / 'baseball' / 'unit8' / 'baseball-gerunds-ball-sports.html'


def read(path):
    return path.read_text(encoding='utf-8')


class PracticeParser(HTMLParser):
    """Read translation prompts and answers separately from their button labels."""

    def __init__(self):
        super().__init__()
        self.items = []
        self.in_item = self.in_button = self.in_answer = False

    def handle_starttag(self, tag, attrs):
        if tag == 'li':
            self.in_item = True
            self.prompt, self.answer = [], []
        elif tag == 'button':
            self.in_button = True
        elif tag == 'span' and 'answer' in dict(attrs).get('class', '').split():
            self.in_answer = True

    def handle_endtag(self, tag):
        if tag == 'li':
            self.items.append((''.join(self.prompt).strip(), ''.join(self.answer).lstrip('：')))
            self.in_item = False
        elif tag == 'button':
            self.in_button = False
        elif tag == 'span':
            self.in_answer = False

    def handle_data(self, data):
        if self.in_item and self.in_answer:
            self.answer.append(data)
        elif self.in_item and not self.in_button:
            self.prompt.append(data)


# ============================================================
# File Existence & Folder Structure
# ============================================================

class TestFolderStructure(unittest.TestCase):
    """Verify the sm2/ and sm3/ folder separation."""

    def test_sm2_dir_exists(self):
        self.assertTrue((ROOT / 'sm2').is_dir())

    def test_sm3_dir_exists(self):
        self.assertTrue((ROOT / 'sm3').is_dir())

    def test_sm2_unit_dirs(self):
        for d in ['unit7', 'unit8', 'unit9', 'review', 'baseball']:
            with self.subTest(dir=d):
                self.assertTrue((ROOT / 'sm2' / d).is_dir())

    def test_sm3_unit_dirs(self):
        for d in ['unit0', 'unit1', 'unit2', 'unit3', 'unit5', 'unit6', 'unit7']:
            with self.subTest(dir=d):
                self.assertTrue((ROOT / 'sm3' / d).is_dir())

    def test_no_old_dirs(self):
        """Old flat directories should not exist."""
        for d in ['unit7', 'unit8', 'unit9', 'review', 'super-minds-baseball',
                   'sm3-unit0', 'sm3-unit1']:
            with self.subTest(dir=d):
                self.assertFalse((ROOT / d).is_dir(), f'Old dir {d} should not exist')

    def test_all_sm2_html_files_exist(self):
        files = [
            SM2_U7_COURSE, ROOT / 'sm2' / 'unit7' / 'present-continuous-homework.html',
            SM2_U8_SPORTS, ROOT / 'sm2' / 'unit8' / 'amazing-vehicles-reading.html',
            ROOT / 'sm2' / 'unit8' / 'fun-things-we-do-reading.html',
            ROOT / 'sm2' / 'unit8' / 'question-words-grammar-homework.html',
            SM2_U9_GRAMMAR, ROOT / 'sm2' / 'unit9' / 'fairy-tales-reading.html',
            SM2_REVIEW, ROOT / 'sm2' / 'review' / 'review-unit-4.html',
            ROOT / 'sm2' / 'review' / 'review-unit-5.html',
            ROOT / 'sm2' / 'review' / 'review-unit-5-lecture2.html',
            ROOT / 'sm2' / 'baseball' / 'index.html',
            ROOT / 'sm2' / 'baseball' / 'unit7' / 'baseball-present-continuous-course.html',
            ROOT / 'sm2' / 'baseball' / 'unit7' / 'baseball-present-continuous-homework.html',
            SM2_BASEBALL_U8,
        ]
        for f in files:
            with self.subTest(file=str(f.relative_to(ROOT))):
                self.assertTrue(f.exists())

    def test_all_sm3_html_files_exist(self):
        self.assertTrue(SM3_U0.exists())
        self.assertTrue(SM3_U1.exists())
        self.assertTrue(SM3_U1_STORY.exists())
        self.assertTrue(SM3_U2.exists())
        self.assertTrue(SM3_U2_BREAKFAST.exists())
        self.assertTrue(SM3_U3_ROUTINES.exists())
        self.assertTrue(SM3_U3_WATER.exists())
        self.assertTrue(SM3_U5_PAST.exists())
        self.assertTrue(SM3_U5_TRAP.exists())
        self.assertTrue(SM3_U6_COMPARATIVES.exists())
        self.assertTrue(SM3_U6_NUMBERS.exists())
        self.assertTrue(SM3_U7_HOSPITAL.exists())
        self.assertTrue(SM3_U7_SOPHIA.exists())
        self.assertTrue(SM3_U7_FEVER.exists())


# ============================================================
# SM3 Unit 0 Page Tests
# ============================================================

class TestSM3Unit0Structure(unittest.TestCase):
    """Test basic HTML structure of sm3/unit0/explorers-be-good-at.html."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U0)

    def test_doctype(self):
        self.assertTrue(self.html.startswith('<!DOCTYPE html>'))

    def test_lang_zh_CN(self):
        self.assertIn('lang="zh-CN"', self.html)

    def test_title(self):
        self.assertIn('Super Minds 3 Unit 0', self.html)
        self.assertIn('Explorers', self.html)

    def test_favicon_depth(self):
        self.assertIn('../../favicon.svg', self.html)

    def test_ga_js_depth(self):
        self.assertIn('../../ga.js', self.html)

    def test_common_js_depth(self):
        self.assertIn('../../js/common.js', self.html)

    def test_css_depth(self):
        self.assertIn('../../css/baseball-theme.css', self.html)

    def test_nav_config(self):
        self.assertIn("active:'sm3-unit0'", self.html)
        self.assertIn("brandIcon: 'fa-compass'", self.html)
        self.assertIn('id="site-nav"', self.html)

    def test_section_tags_balanced(self):
        opens = len(re.findall(r'<section[\s>]', self.html))
        closes = len(re.findall(r'</section>', self.html))
        self.assertEqual(opens, closes)


class TestSM3Unit0Vocabulary(unittest.TestCase):
    """Test vocabulary section content."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U0)

    def test_all_12_vocab_words(self):
        words = ['meet', 'explorers', 'find lost treasure', 'museums',
                 'exciting', 'start', 'new adventure', 'castle', 'look for',
                 'tells the secret', 'some lost treasure', 'only people']
        for w in words:
            with self.subTest(word=w):
                self.assertIn(w, self.html)

    def test_story_paragraphs(self):
        self.assertIn('Meet Ben and Lucy', self.html)
        self.assertIn('they are the explorers', self.html)
        self.assertIn('find lost treasure', self.html)

    def test_translation_toggle(self):
        self.assertIn('toggleTranslation(this)', self.html)
        self.assertIn('class="translation"', self.html)


class TestSM3Unit0Grammar(unittest.TestCase):
    """Test be good at + verb-ing grammar section."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U0)

    def test_verb_ing_table(self):
        pairs = [('ride', 'riding'), ('fly', 'flying'), ('climb', 'climbing'),
                 ('swim', 'swimming'), ('do', 'doing'), ('play', 'playing'),
                 ('skate', 'skating'), ('run', 'running')]
        for base, ing in pairs:
            with self.subTest(verb=base):
                self.assertIn(base, self.html)
                self.assertIn(ing, self.html)

    def test_fill_blanks_exist(self):
        self.assertIn('riding', self.html)
        self.assertIn('swimming', self.html)
        self.assertIn('running', self.html)

    def test_rewrite_sentences(self):
        self.assertIn('She is not good at playing chess', self.html)
        self.assertIn('They are good at climbing trees', self.html)

    def test_unscramble(self):
        self.assertIn('I\'m good at riding bikes', self.html)

    def test_word_quiz_section(self):
        self.assertIn('汉译英', self.html)
        self.assertIn('英译汉', self.html)

    def test_todo_section(self):
        self.assertIn('Today\'s Todo', self.html)
        self.assertIn('progressBar', self.html)
        self.assertIn('sm3Unit0Todos', self.html)


# ============================================================
# SM3 Unit 1 Page Tests
# ============================================================

class TestSM3Unit1Structure(unittest.TestCase):
    """Test basic HTML structure of sm3/unit1/school-subjects-like-doing.html."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U1)

    def test_doctype(self):
        self.assertTrue(self.html.startswith('<!DOCTYPE html>'))

    def test_title(self):
        self.assertIn('Super Minds 3 Unit 1', self.html)
        self.assertIn('School Subjects', self.html)

    def test_favicon_depth(self):
        self.assertIn('../../favicon.svg', self.html)

    def test_nav_config(self):
        self.assertIn("active:'sm3-unit1'", self.html)
        self.assertIn("brandIcon: 'fa-graduation-cap'", self.html)

    def test_section_tags_balanced(self):
        opens = len(re.findall(r'<section[\s>]', self.html))
        closes = len(re.findall(r'</section>', self.html))
        self.assertEqual(opens, closes)


class TestSM3Unit1Subjects(unittest.TestCase):
    """Test school subjects vocabulary."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U1)

    def test_all_7_subjects(self):
        subjects = ['English', 'geography', 'music', 'history', 'dance', 'art', 'PE']
        for s in subjects:
            with self.subTest(subject=s):
                self.assertIn(s, self.html)


class TestSM3Unit1Grammar(unittest.TestCase):
    """Test like/love/hate/dislike + doing grammar section."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U1)

    def test_four_patterns(self):
        self.assertIn('like + doing', self.html)
        self.assertIn('likes + doing', self.html)
        self.assertIn("don't like + doing", self.html)
        self.assertIn("doesn't like + doing", self.html)

    def test_summary_table(self):
        self.assertIn('I / You / We / They', self.html)
        self.assertIn('He / She / 单个人名', self.html)

    def test_common_mistakes_table(self):
        self.assertIn('I likes', self.html)
        self.assertIn('danceing', self.html)
        self.assertIn('runing', self.html)
        self.assertIn('studing', self.html)

    def test_mcq_section_exists(self):
        self.assertIn('likes watching', self.html)
        self.assertIn('like playing', self.html)

    def test_auxiliary_mcq_section_exists(self):
        self.assertIn('Does / playing', self.html)
        self.assertIn("don't / dancing", self.html)


class TestSM3Unit1StoryStructure(unittest.TestCase):
    """Test basic HTML structure of sm3/unit1/story-part.html."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U1_STORY)

    def test_doctype(self):
        self.assertTrue(self.html.startswith('<!DOCTYPE html>'))

    def test_title(self):
        self.assertIn('Super Minds 3 Unit 1', self.html)
        self.assertIn('Story Part', self.html)

    def test_asset_paths(self):
        self.assertIn('../../favicon.svg', self.html)
        self.assertIn('../../ga.js', self.html)
        self.assertIn('../../css/common.css', self.html)
        self.assertIn('../../css/baseball-theme.css', self.html)
        self.assertIn('../../js/common.js', self.html)

    def test_nav_config(self):
        self.assertIn("active:'sm3-unit1-story'", self.html)
        self.assertIn("brandIcon: 'fa-book-open'", self.html)
        self.assertIn('id="site-nav"', self.html)

    def test_pdf_derived_content(self):
        for text in [
            'When + 句子, 句子.',
            'show a film about China',
            'the lifecycle of butterflies',
            'Miss Burton shows a film about China.',
            'Johnny flies along the Great Wall.',
            'sm3Unit1StoryTodos',
        ]:
            with self.subTest(text=text):
                self.assertIn(text, self.html)

    def test_pdf_source_images_exist(self):
        for asset in ['assets/unit2-source-000.jpg', 'assets/unit2-source-001.jpg']:
            with self.subTest(asset=asset):
                self.assertTrue((SM3_U2.parent / asset).is_file())

    def test_section_tags_balanced(self):
        opens = len(re.findall(r'<section[\s>]', self.html))
        closes = len(re.findall(r'</section>', self.html))
        self.assertEqual(opens, closes)


class TestSM3Unit2Structure(unittest.TestCase):
    """Test basic HTML structure of sm3/unit2/there-is-there-are-picnic.html."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U2)

    def test_doctype(self):
        self.assertTrue(self.html.startswith('<!DOCTYPE html>'))

    def test_title(self):
        self.assertIn('Super Minds 3 Unit 2', self.html)
        self.assertIn('There Is / There Are', self.html)

    def test_asset_paths(self):
        self.assertIn('../../favicon.svg', self.html)
        self.assertIn('../../ga.js', self.html)
        self.assertIn('../../css/common.css', self.html)
        self.assertIn('../../css/baseball-theme.css', self.html)
        self.assertIn('../../js/common.js', self.html)

    def test_nav_config(self):
        self.assertIn("active:'sm3-unit2'", self.html)
        self.assertIn("brandIcon: 'fa-basket-shopping'", self.html)
        self.assertIn('id="site-nav"', self.html)

    def test_lesson_actions_do_not_shadow_mobile_nav(self):
        self.assertNotIn('data-action=', self.html)
        self.assertIn('data-lesson-action="toggle-translation"', self.html)
        self.assertRegex(
            self.html,
            r"(?s)addEventListener\('click'.*?closest\('\[data-lesson-action\]'\)",
        )
        self.assertRegex(
            self.html,
            r"(?s)addEventListener\('keydown'.*?closest\('\[data-lesson-action\]'\)",
        )

    def test_pdf_derived_content(self):
        for text in [
            'assets/unit2-source-000.jpg',
            'assets/unit2-source-001.jpg',
            'Source Pictures',
            'There is + 可数名词单数',
            'D. A shopping list',
            'D. us',
            'D. Drinks',
            'Look at our picnic basket! It is so big.',
            'They are red and sweet.',
            'They are my favourite.',
            "Let's eat it!",
            'A Picnic Song',
            'A Supermarket Food Adventure',
            'four happy friends are ready for an adventure',
            'broccoli soldiers',
            'vegetable aisle',
            'shiny glaze',
            'casting spells',
            'rows of fizzy soda cans',
            'every flavor of juice',
            'bag like a treasure',
            'eyes sparkling',
            'There are four hungry friends ready for a big picnic',
            'they find a king, fairies, and dancing strawberries',
            'cook a big feast together',
            'laughter, friendship, and endless imagination',
            'There are some apples in the picnic basket.',
            'How much bread is there?',
            '复述故事 26-27 页',
            'sm3Unit2ThereBeTodos',
        ]:
            with self.subTest(text=text):
                self.assertIn(text, self.html)

    def test_section_tags_balanced(self):
        opens = len(re.findall(r'<section[\s>]', self.html))
        closes = len(re.findall(r'</section>', self.html))
        self.assertEqual(opens, closes)


class TestSM3Unit2BreakfastStructure(unittest.TestCase):
    """Test basic HTML structure of sm3/unit2/breakfast-foods-simple-present.html."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U2_BREAKFAST)

    def test_doctype(self):
        self.assertTrue(self.html.startswith('<!DOCTYPE html>'))

    def test_title(self):
        self.assertIn('Super Minds 3 Unit 2', self.html)
        self.assertIn('Breakfast &amp; Simple Present', self.html)

    def test_asset_paths(self):
        self.assertIn('../../favicon.svg', self.html)
        self.assertIn('../../ga.js', self.html)
        self.assertIn('../../css/common.css', self.html)
        self.assertIn('../../css/baseball-theme.css', self.html)
        self.assertIn('../../js/common.js', self.html)

    def test_nav_config(self):
        self.assertIn("active:'sm3-unit2-breakfast'", self.html)
        self.assertIn("brandIcon: 'fa-utensils'", self.html)
        self.assertIn('id="site-nav"', self.html)

    def test_lesson_actions_do_not_shadow_mobile_nav(self):
        self.assertNotIn('data-action=', self.html)
        self.assertIn('data-lesson-action="toggle-translation"', self.html)
        self.assertRegex(
            self.html,
            r"(?s)addEventListener\('click'.*?closest\('\[data-lesson-action\]'\)",
        )
        self.assertRegex(
            self.html,
            r"(?s)addEventListener\('keydown'.*?closest\('\[data-lesson-action\]'\)",
        )

    def test_pdf_derived_content(self):
        for text in [
            'Breakfast Around the World',
            'Britain',
            'Brazil',
            'Mexico',
            'make',
            'a special breakfast',
            'have breakfast',
            'have lunch',
            'call',
            'café-da-manhã',
            'scrambled eggs',
            'special cake',
            'eat',
            'fried tomatoes',
            'tortillas',
            'sausage',
            'bacon',
            'beans',
            'fried eggs',
            'toast',
            'tea',
            'orange juice',
            'bread',
            'cheese',
            'mango',
            'watermelon',
            'olives',
            'honey',
            'black tea',
            'At the Pizza Place (order pizza)',
            'Waiter</strong>（服务员）：Student A',
            'Customer</strong>（顾客）：Student B',
            "I'd like a pizza with chicken and mushrooms.",
            "Have you got any onions?",
            'Can I have...?',
            'Customer:</strong> Thank you!',
            "We haven't got any yellow ones. How about a red one?",
            'A Busy Saturday at Home',
            'Dad does the shopping at the supermarket.',
            'She sweeps the floor and tidies up the living room.',
            'He is very happy today because he gets a big bone!',
            'What does Dad do on Saturday?',
            'What does Lucy do after she sweeps the floor?',
            'A Helping Hand at Home',
            "What is the problem at the Johnson family's house every Sunday?",
            "Because she doesn't tidy her room.",
            'Because she gives chocolate cake to the dog.',
            'Who does the shopping?',
            "Lucy's feeling about chores changes",
            'dogs cannot eat chocolate',
            'Lucy feels sorry and quickly gives him his dog food instead.',
            'She buys vegetables, meat and bread.',
            'They also dry all the dishes and put them away.',
            'Dad feels very proud.',
            'Finally, the house is clean, the dog is happy, and the family enjoys a wonderful meal.',
            'fun when doing them together',
            'Simple Present Grammar',
            'do → does',
            'tidy → tidies',
            'Everyone',
            '11. (shout)',
            '12. (feel)',
            '13. (give)',
            '16. (return)',
            '17. (see)',
            '21. (say)',
            '27. (think)',
            "Can I have...?, How about...?",
            'sm3Unit2BreakfastTodos',
        ]:
            with self.subTest(text=text):
                self.assertIn(text, self.html)

    def test_section_tags_balanced(self):
        opens = len(re.findall(r'<section[\s>]', self.html))
        closes = len(re.findall(r'</section>', self.html))
        self.assertEqual(opens, closes)


class TestSM3Unit3RoutinesStructure(unittest.TestCase):
    """Test the PDF-derived SM3 Unit 3 daily-routines lesson."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U3_ROUTINES)

    def test_document_and_shared_assets(self):
        self.assertTrue(self.html.startswith('<!DOCTYPE html>'))
        for text in ['Super Minds 3 Unit 3', '../../favicon.svg', '../../ga.js',
                     '../../css/common.css', '../../css/baseball-theme.css',
                     '../../js/common.js']:
            with self.subTest(text=text):
                self.assertIn(text, self.html)

    def test_nav_and_safe_lesson_actions(self):
        self.assertIn("active:'sm3-unit3-routines'", self.html)
        self.assertIn("brandIcon: 'fa-clock'", self.html)
        self.assertIn('id="site-nav"', self.html)
        self.assertNotIn('data-action=', self.html)
        self.assertIn('data-lesson-action="toggle-translation"', self.html)
        self.assertRegex(self.html, r"(?s)addEventListener\('click'.*?closest\('\[data-lesson-action\]'\)")
        self.assertRegex(self.html, r"(?s)addEventListener\('keydown'.*?closest\('\[data-lesson-action\]'\)")

    def test_pdf_derived_content(self):
        for text in [
            'always', 'usually', 'often', 'sometimes', 'seldom / hardly ever', 'never',
            'My Weekday Routine', 'half past six', 'quarter to eight', 'quarter to ten',
            'Our Daily Search', 'the next clue', 'look for', 'after dark', 'What a mess!',
            'helping hands', 'quarter past nine', 'half past ten', 'have to',
            'scientist', 'do their housework', 'keep ... clean and tidy', 'press a button',
            'wash dishes', 'tidy rooms', 'sleep on the floor', 'teach sb how to do sth',
            'difficult work', 'fill the bucket with water', 'throw the water over the floor',
            'press another button', "doesn't know what to do", 'go over to',
            'in this village', 'tomorrow morning', 'the next letter', "Let's wait for dark",
            'half past ten', 'remember the clue', 'maybe this is what we have to do',
            'the horrible jobs', "I've got something to show you", 'have an idea',
            'She sometimes has only a glass of milk for breakfast.', 'I always sleep for 24 hours a day.',
            'He always helps me with heavy boxes.', 'wash up (do the dishes)', "That's my daily life!",
            'Arnold is a scientist. He works in a lab.', 'Helping Hands Vocabulary in Context',
            'sm3Unit3RoutinesTodos',
        ]:
            with self.subTest(text=text):
                self.assertIn(text, self.html)

    def test_section_tags_balanced(self):
        self.assertEqual(len(re.findall(r'<section[\s>]', self.html)),
                         len(re.findall(r'</section>', self.html)))

    def test_disclosures_expose_state_and_answers_start_hidden(self):
        self.assertIn('aria-controls="routine-translation-1"', self.html)
        self.assertIn('aria-controls="search-translation-1"', self.html)
        self.assertIn('aria-controls="helper-answer"', self.html)
        self.assertIn('.comp-a { display: none; }', self.html)
        self.assertIn('.comp-a.show { display: block; }', self.html)

    def test_quiz_feedback_matches_selected_answer(self):
        self.assertEqual(self.html.count('class="quiz-feedback" aria-live="polite"'), 10)
        self.assertEqual(len(re.findall(
            r'data-lesson-action="show-quiz-answer"[^>]*aria-pressed="false"',
            self.html,
        )), 20)
        self.assertIn("selectQuizAnswer(trigger, trigger.dataset.correct === 'true')", self.html)
        js = read(COMMON_JS)
        self.assertIn("feedback.textContent = isCorrect ? 'Correct! ' : 'Not quite. ';", js)

    def test_baseball_unit7_nav_includes_unit3_at_both_pages(self):
        js = read(COMMON_JS)
        course = re.search(r"'baseball-unit7-course': \{.*?\n        \},\n        'baseball-unit7-homework'", js, re.DOTALL)
        homework = re.search(r"'baseball-unit7-homework': \{.*?\n        \}\n    \}", js, re.DOTALL)
        self.assertIsNotNone(course)
        self.assertIsNotNone(homework)
        self.assertIn("path: 'unit3/daily-routines-frequency-adverbs.html'", js)
        self.assertIn("...buildSm3CompactLinks('../../../sm3/')", course.group(0))
        self.assertIn("...buildSm3CompactLinks('../../../sm3/')", homework.group(0))

    def test_desktop_nav_supports_keyboard_focus_within(self):
        js = read(COMMON_JS)
        self.assertIn('group-focus-within:grid', js)
        self.assertIn('group-focus-within:block', js)
        self.assertIn('aria-haspopup="true"', js)


class TestSM3Unit3SavingWaterStructure(unittest.TestCase):
    """Test the PDF-derived SM3 Unit 3 saving-water lesson."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U3_WATER)

    def test_document_and_shared_assets(self):
        self.assertTrue(self.html.startswith('<!DOCTYPE html>'))
        for text in ['Super Minds 3 Unit 3', 'Saving Water', '../../favicon.svg', '../../ga.js',
                     '../../css/common.css', '../../css/baseball-theme.css',
                     '../../js/common.js']:
            with self.subTest(text=text):
                self.assertIn(text, self.html)

    def test_nav_and_safe_lesson_actions(self):
        self.assertIn("active:'sm3-unit3-saving-water'", self.html)
        self.assertIn("brandIcon: 'fa-tint'", self.html)
        self.assertIn('id="site-nav"', self.html)
        self.assertNotIn('data-action=', self.html)
        self.assertIn('data-lesson-action="toggle-translation"', self.html)
        self.assertRegex(self.html, r"(?s)addEventListener\('click'.*?closest\('\[data-lesson-action\]'")
        self.assertRegex(self.html, r"(?s)addEventListener\('keydown'.*?closest\('\[data-lesson-action\]'")

    def test_pdf_derived_content(self):
        for text in [
            'a lot of', 'on the Earth', 'have much water', 'waste water', 'are not using',
            'because', 'mean / means', 'less', 'fewer', 'more', 'have to', 'save water',
            'dirty', 'rain', 'Turn the tap off', 'Brush your teeth', 'Have a shower',
            'Have a bath', 'Use a bucket of water', 'Wash your bike', 'Put a cup under a dripping tap',
            'wait for', 'measure', 'Wasted water', "Let's Save Water!", 'hose-pipe',
            'there are more people who need water', 'sm3Unit3SavingWaterTodos',
        ]:
            with self.subTest(text=text):
                self.assertIn(text, self.html)

    def test_pdf_worksheet_has_all_25_prompts(self):
        english = [
            'Turn the tap off', 'Brush your teeth', 'Have a shower', 'Have a bath',
            'Use a bucket of water', 'Wash your bike', 'Tap',
            'Put a cup under a dripping tap', 'Wait for', 'Measure', 'Wasted water',
            'Dripping tap', 'Save water', 'Waste water', 'A lot of', 'On the earth',
            'Have much water', 'Are not using', 'Because', 'Mean / Means',
            'Less / Fewer / More', 'Have to', 'Dirty', 'Rain', 'Drip',
        ]
        chinese = [
            '关掉水龙头', '刷牙', '洗淋浴', '洗盆浴', '用一桶水', '洗自行车',
            '水龙头（英式）', '在滴水的水龙头下放个杯子', '等待', '测量',
            '浪费掉的水；废水', '滴水的水龙头', '节约用水', '浪费水',
            '许多，大量', '在地球上', '有许多水', '没有在使用', '因为', '意味着',
            '更少（不可数）/ 更少（可数）/ 更多', '必须，不得不', '脏的',
            '下雨；雨', '滴水',
        ]
        for worksheet, prompts in [
            ('english-to-chinese', english),
            ('chinese-to-english', chinese),
        ]:
            match = re.search(
                rf'<div[^>]*data-worksheet="{worksheet}"[^>]*>(.*?)</div>',
                self.html,
                re.DOTALL,
            )
            self.assertIsNotNone(match, worksheet)
            content = match.group(1)
            self.assertEqual(len(re.findall(r'<p>\d+\.', content)), 25)
            for prompt in prompts:
                with self.subTest(worksheet=worksheet, prompt=prompt):
                    self.assertIn(prompt, content)
        self.assertIn('data-answer="are not using"', self.html)

    def test_todo_controls_expose_pressed_state(self):
        self.assertEqual(
            len(re.findall(
                r'data-lesson-action="toggle-todo"[^>]*aria-pressed="false"',
                self.html,
            )),
            5,
        )
        js = read(COMMON_JS)
        self.assertIn("setAttribute('aria-pressed'", js)

    def test_todo_restore_matches_saved_ids_without_building_selectors(self):
        self.assertIn("Array.from(document.querySelectorAll('[data-todo]')).find", self.html)
        self.assertIn("candidate.getAttribute('data-todo') === id", self.html)
        self.assertNotIn("document.querySelector('[data-todo=\"' + id + '\"]')", self.html)
        self.assertIn("updateTodoProgress('sm3Unit3SavingWaterTodos')", self.html)

    def test_revealable_answers_expose_pressed_state(self):
        self.assertIn(
            'querySelectorAll(\'[data-lesson-action="reveal-answer"]\')',
            self.html,
        )
        js = read(COMMON_JS)
        self.assertIn("element.setAttribute('aria-pressed', 'true')", js)
        self.assertIn("element.setAttribute('aria-pressed', 'false')", js)

    def test_quiz_answer_selection_is_scoped_to_one_card(self):
        self.assertEqual(
            len(re.findall(
                r'data-lesson-action="show-quiz-answer"[^>]*aria-pressed="false"',
                self.html,
            )),
            12,
        )
        self.assertIn("selectQuizAnswer(trigger, trigger.dataset.correct === 'true')", self.html)
        js = read(COMMON_JS)
        self.assertIn("card.querySelectorAll('.quiz-option')", js)
        self.assertIn("card.querySelector('.quiz-answer-box')", js)
        self.assertNotIn("lesson.querySelectorAll('.reading-card')", js)
        self.assertIn("option.classList.remove('correct', 'wrong')", js)
        self.assertIn("option.setAttribute('aria-pressed', 'false')", js)
        self.assertIn("element.classList.add(isCorrect ? 'correct' : 'wrong')", js)
        self.assertIn("card.classList.add('revealed')", js)
        self.assertIn("feedback.textContent = isCorrect ? 'Correct! ' : 'Not quite. ';", js)

    def test_interactive_reading_and_quiz_content(self):
        self.assertIn('aria-controls="water-translation-1"', self.html)
        self.assertIn('aria-controls="water-translation-2"', self.html)
        self.assertIn('aria-controls="water-translation-3"', self.html)
        self.assertIn('quiz-answer-box', self.html)
        self.assertIn('data-correct="true"', self.html)
        self.assertIn('data-lesson-action="reveal-answer"', self.html)

    def test_quiz_feedback_matches_selected_answer(self):
        self.assertEqual(self.html.count('class="quiz-feedback" aria-live="polite"'), 4)
        js = read(COMMON_JS)
        self.assertIn("feedback.textContent = isCorrect ? 'Correct! ' : 'Not quite. ';", js)

    def test_speaker_icons_are_hidden_from_screen_readers(self):
        speakers = re.findall(r'<span class="speaker-icon"', self.html)
        aria_hidden = re.findall(r'<span class="speaker-icon" aria-hidden="true"', self.html)
        self.assertEqual(len(speakers), len(aria_hidden))

    def test_section_tags_balanced(self):
        self.assertEqual(len(re.findall(r'<section[\s>]', self.html)),
                         len(re.findall(r'</section>', self.html)))


class TestSM3Unit5PastWasWereStructure(unittest.TestCase):
    """Test the PDF-derived SM3 Unit 5 Lesson 2 lesson."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U5_PAST)

    def test_document_and_shared_assets(self):
        self.assertTrue(self.html.startswith('<!DOCTYPE html>'))
        for text in ['Super Minds 3 · Unit 5', 'Lesson 2', 'Was / Were',
                     '../../favicon.svg', '../../ga.js', '../../css/common.css',
                     '../../css/baseball-theme.css', '../../js/common.js']:
            with self.subTest(text=text):
                self.assertIn(text, self.html)

    def test_nav_and_safe_lesson_actions(self):
        self.assertIn("active:'sm3-unit5-past'", self.html)
        self.assertIn("brandIcon: 'fa-clock-rotate-left'", self.html)
        self.assertIn('id="site-nav"', self.html)
        self.assertNotIn('data-action=', self.html)
        self.assertIn('data-lesson-action="toggle-translation"', self.html)
        self.assertIn('data-lesson-action="show-quiz-answer"', self.html)
        self.assertRegex(self.html, r"(?s)addEventListener\('click'.*?closest\('\[data-lesson-action\]'")
        self.assertRegex(self.html, r"(?s)addEventListener\('keydown'.*?closest\('\[data-lesson-action\]'")

    def test_pdf_derived_grammar_practice_and_reading(self):
        for text in ['am / is / are', 'There was / There were', 'was not = wasn\'t',
                     'were not = weren\'t', 'yesterday', 'last night', 'two days ago',
                     'just now', 'The Kitchen Mess Last Night', 'There was a big fish',
                     'There were three small fish', 'There were no fish on the floor',
                     'sm3Unit5PastWasWereTodos']:
            with self.subTest(text=text):
                self.assertIn(text, self.html)

    def test_translation_quiz_and_todo_controls(self):
        self.assertIn('class="translation', self.html)
        self.assertIn('class="quiz-answer-box', self.html)
        self.assertEqual(self.html.count('class="quiz-feedback" aria-live="polite"'), 4)
        self.assertIn('data-answer="not"', self.html)
        self.assertIn('data-lesson-action="toggle-todo"', self.html)
        self.assertIn('data-lesson-action="reset-todos"', self.html)
        self.assertIn('function toggleUnit5TodoItem(item)', self.html)
        self.assertIn('localStorage.getItem(todoStorageKey)', self.html)
        self.assertIn("event.key === todoStorageKey", self.html)


class TestSM3Unit5TrapStructure(unittest.TestCase):
    """Test the PDF-derived Unit 5 story vocabulary and language page."""

    @classmethod
    def setUpClass(cls):
        """Load the lesson and shared navigation source for structural assertions."""
        cls.html = read(SM3_U5_TRAP)
        cls.js = read(COMMON_JS)

    def test_document_and_shared_navigation(self):
        """Check document metadata and all shared navigation paths for the lesson."""
        for text in ['Super Minds 3 · Unit 5', 'The Trap', '../../favicon.svg',
                     '../../ga.js', '../../css/common.css', '../../css/baseball-theme.css',
                     '../../js/common.js', 'id="site-nav"', "active:'sm3-unit5-trap'"]:
            with self.subTest(text=text):
                self.assertIn(text, self.html)
        self.assertNotIn('data-action=', self.html)
        self.assertIn("{ key: 'sm3-unit5-trap', path: 'unit5/the-trap-vocabulary.html'", self.js)
        self.assertIn("sm3: buildSm3Menu('../')", self.js)
        self.assertIn("sm3: buildSm3Menu('../../sm3/')", self.js)

    def test_pdf_vocabulary_and_language_points(self):
        """Check the required story vocabulary and language points from the source PDF."""
        for text in ['letter', "I can't see a letter", 'giant shell', 'have a look', 'hurry up', 'think so',
                     'different place', 'stuck', 'scared', 'be happy with',
                     'Get the children!', "I don't think he was happy in Horax's cage.",
                     'Horax', "I don't think the shark is very happy with us.",
                     '我看不见一个字母。', '我们来找那个字母吧。',
                     'I don\'t think', 'Many fish, one fish, a fish.',
                     'There were', 'What sort of bird is that?', 'be good at',
                     'look for', 'look at', 'the first', 'the second', 'the third',
                     'the fourth', 'the fifth', 'my mom', 'She\'s got',
                     "He<strong>'s</strong> got two sisters", "Let<strong>'s</strong> go", 'sm3Unit5TheTrapTodos']:
            with self.subTest(text=text):
                self.assertIn(text, self.html)
        self.assertEqual(
            self.js.count("key: 'sm3-unit5-trap'"),
            self.js.count("key: 'sm3-unit5-past'"),
        )

    def test_translation_practice_and_todo_controls(self):
        """Check accessible lesson controls, translation practice, and checklist persistence."""
        self.assertGreaterEqual(self.html.count('data-lesson-action="speak"'), 16)
        self.assertEqual(self.html.count('data-lesson-action="toggle-translation"'), 7)
        self.assertGreaterEqual(self.html.count('data-lesson-action="reveal-answer"'), 8)
        self.assertIn('class="translation', self.html)
        self.assertIn('data-lesson-action="toggle-todo"', self.html)
        self.assertIn('data-lesson-action="reset-todos"', self.html)
        reveal_controls = re.findall(r'<span\b[^>]*data-lesson-action="reveal-answer"[^>]*>', self.html)
        self.assertTrue(reveal_controls)
        self.assertTrue(all('aria-label=' in control for control in reveal_controls))
        self.assertIn('id="trap-answer-announcer" class="sr-only" aria-live="polite"', self.html)
        self.assertRegex(self.html, r"(?s)event\.preventDefault\(\);\s*if \(event\.repeat\) return;")
        self.assertIn('role="progressbar"', self.html)
        self.assertIn('aria-valuenow="0"', self.html)
        self.assertIn("progressBar.setAttribute('aria-valuenow'", self.html)
        self.assertIn('localStorage.getItem(todoStorageKey)', self.html)
        self.assertIn('event.key === todoStorageKey', self.html)
        self.assertRegex(self.html, r"(?s)addEventListener\('click'.*?closest\('\[data-lesson-action\]'")
        self.assertRegex(self.html, r"(?s)addEventListener\('keydown'.*?closest\('\[data-lesson-action\]'")

    def test_revealed_answer_text_meets_normal_text_contrast(self):
        """Ensure revealed quiz answers meet WCAG's normal-text contrast threshold."""
        css = read(ROOT / 'css' / 'baseball-theme.css')
        rule = re.search(r'\.word-quiz-blank\.revealed\s*\{([^}]+)\}', css, re.S)
        self.assertIsNotNone(rule)
        color_match = re.search(r'color:\s*(#[0-9a-fA-F]{6})', rule.group(1))
        background_match = re.search(r'background:\s*(#[0-9a-fA-F]{6})', rule.group(1))
        self.assertIsNotNone(color_match)
        self.assertIsNotNone(background_match)

        def luminance(hex_color):
            """Convert a hexadecimal sRGB color to relative luminance."""
            channels = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
            linear = [value / 12.92 if value <= 0.04045 else ((value + 0.055) / 1.055) ** 2.4
                      for value in channels]
            return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]

        luminances = sorted((luminance(color_match.group(1)), luminance(background_match.group(1))), reverse=True)
        contrast = (luminances[0] + 0.05) / (luminances[1] + 0.05)
        self.assertGreaterEqual(contrast, 4.5)


class TestSM3Unit6Comparatives(unittest.TestCase):
    """Verify the PDF-derived Unit 6 comparison lesson and its integration."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U6_COMPARATIVES)
        cls.js = read(COMMON_JS)
        cls.index = read(INDEX_HTML)

    def test_lesson_has_complete_practice_material(self):
        self.assertIn('Comparatives and Superlatives', self.html)
        examples = self.html.split('id="comparison-examples"', 1)[1].split('</section>', 1)[0]
        worksheet = self.html.split('id="comparative-worksheet"', 1)[1].split('</section>', 1)[0]
        cloze = self.html.split('id="comparison-cloze"', 1)[1].split('</section>', 1)[0]
        self.assertEqual(examples.count('<li>'), 50)
        self.assertEqual(examples.count('I get up earlier than my sister.'), 1)
        self.assertIn('The sun is farther from Earth than the moon.', examples)
        self.assertIn('太阳比月亮离地球更远。</span></li>', examples)
        self.assertIn('Their family is poorer than ours.', examples)
        self.assertIn('further/furthest', self.html)
        self.assertIn('elder/eldest', self.html)
        self.assertEqual(worksheet.count('<li '), 50)
        self.assertEqual(cloze.count('class="reading-card'), 15)


    def test_lesson_appears_in_shared_navigation_and_homepage(self):
        self.assertIn("active:'sm3-unit6-comparatives'", self.html)
        self.assertEqual(self.js.count("key: 'sm3-unit6-comparatives'"),
                         self.js.count("key: 'sm3-unit5-past'"))
        self.assertIn('sm3/unit6/comparatives-superlatives.html', self.index)

    def test_image_only_pdf_story_pages_are_preserved(self):
        for filename in ('unit6-source-000.jpg', 'unit6-source-001.jpg'):
            with self.subTest(image=filename):
                self.assertIn('src="assets/' + filename + '"', self.html)
                asset = SM3_U6_COMPARATIVES.parent / 'assets' / filename
                self.assertTrue(asset.is_file())
                self.assertTrue(asset.read_bytes().startswith(b'\xff\xd8\xff'))

    def test_both_comics_have_bilingual_panel_dialogue(self):
        for story_id in ('family-photo-story', 'friendly-farm-story'):
            with self.subTest(story=story_id):
                story = self.html.split('id="' + story_id + '"', 1)[1].split('</section>', 1)[0]
                self.assertEqual(story.count('data-lesson-action="toggle-translation"'), 6)
                self.assertEqual(story.count('class="translation"'), 6)
        self.assertIn('We must all be nicer to everyone.', self.html)
        self.assertIn('the longest tail.', self.html)
        self.assertIn('the naughtiest animal in this barn!', self.html)
        self.assertIn('原图第 3 格左侧的气泡文字被裁切', self.html)


class TestSM3Unit6NumbersAndGadgets(unittest.TestCase):
    """Verify the Unit 6 vocabulary lesson, PDF content, and course links."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U6_NUMBERS)
        cls.js = read(COMMON_JS)
        cls.index = read(INDEX_HTML)

    def test_pdf_vocabulary_and_grammar_are_present(self):
        for phrase in ('imagine', 'a world with no numbers', 'no counting', 'no money',
                       'no maths', 'important', 'the numbers we use today', 'are called',
                       'Hindu-Arabic numbers', 'the 12th century', 'professor', 'travels',
                       'soon', 'easier to use', 'all over the world'):
            with self.subTest(phrase=phrase):
                self.assertIn(phrase, self.html)
        self.assertIn('When I came back, my mom cooked a lot of delicious food for me.', self.html)
        self.assertIn('Math is easier to learn than physics.', self.html)
        self.assertIn('the tenth', self.html)

    def test_translation_practice_covers_all_pdf_items(self):
        practice = self.html.split('4. Vocabulary practice', 1)[1].split('5. Homework', 1)[0]
        pairs = [
            ('imagine', '想象'),
            ('a world with no numbers', '一个没有数字的世界'),
            ('no counting', '没有计数'),
            ('no money', '没有金钱'),
            ('no maths', '没有数学'),
            ('important', '重要的'),
            ('the numbers we use today', '我们今天使用的数字'),
            ('are called', '被称为'),
            ('Hindu-Arabic numbers', '印度-阿拉伯数字'),
            ('the 12th century', '12 世纪'),
            ('professor', '教授'),
            ('travels', '旅行（动词第三人称单数）'),
            ('easier to use', '更容易使用'),
            ('all over the world', '全世界'),
        ]
        parser = PracticeParser()
        parser.feed(practice)
        self.assertEqual(parser.items, pairs + [(zh, en) for en, zh in pairs])

    def test_page_is_linked_from_unit6_navigation_and_homepage(self):
        self.assertIn("active:'sm3-unit6-numbers'", self.html)
        self.assertIn("key: 'sm3-unit6-numbers', path: 'unit6/numbers-and-gadgets.html'", self.js)
        self.assertIn("sm3: buildSm3Menu('../')", self.js)
        hrefs = re.findall(r'\bhref="([^"]+)"', self.index)
        self.assertEqual(hrefs.count('sm3/unit6/numbers-and-gadgets.html'), 1)

    def test_tailwind_fallback_keeps_lesson_layout_and_table_scrollable(self):
        for text in (
            'class="numbers-lesson text-gray-800"',
            '.numbers-lesson main#main-content',
            '.numbers-lesson .grid { display: grid;',
            '.numbers-lesson .ordinal-grid',
            '.numbers-lesson .overflow-x-auto { max-width: 100%; overflow-x: auto;',
            '.numbers-lesson table { width: 100%; min-width: 42rem;',
            'class="grid ordinal-grid',
        ):
            with self.subTest(text=text):
                self.assertIn(text, self.html)


class TestSM3Unit7Hospital(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U7_HOSPITAL)

    def test_phrases_and_homework(self):
        phrases = re.findall(r'<button[^>]+data-lesson-action="speak"[^>]*>([^<]+)</button>', self.html)
        self.assertEqual(len(phrases), 24)
        self.assertEqual(phrases[2:5], ['see you later', 'Thanks so much.', "There's no answer."])
        self.assertIn('in hospital', phrases)
        self.assertIn("Student's Book 第 85 页", self.html)
        self.assertIn('In the Hospital', self.html)
        self.assertNotIn('data-action=', self.html)

    def test_cloze_prompts_keep_blanks_in_source_order(self):
        cloze = self.html.split('aria-labelledby="cloze-heading"', 1)[1].split('</section>', 1)[0]
        prompts = re.findall(r'<span[^>]*>([^<]*________[^<]*)</span>', cloze)
        self.assertEqual(prompts, [
            'Here we ________.', 'Go ________ in.', 'See you ________.',
            'There ________ no answer.', 'Go in ________.', '________ you all right?',
            'Get a text ________.', 'In ________.', 'Something ________ right.',
            "It's a ________!", 'Play a ________ on sb.', "It's so nice ________ you to...",
            'What do you want ________...?', 'Leave us ________!', 'You know what I ________.',
            'No ________.', 'Go ________.', '________ a moment.', 'Need an ________.',
            'I ________...', 'Lie ________ on the bed.', 'Have ________.', 'Get ________.',
        ])

    def test_worksheet_answers_in_source_order(self):
        translations = [
            'Here we are.', 'No way.', 'get a text message', 'Leave us alone!',
            'Are you all right?', 'in hospital', 'for a moment', 'Go right in.',
            'I mean...', "It's a trap!", "Something isn't right.", 'have to',
            'See you later.', 'play a trick on somebody', 'need an injection',
            'You know what I want.', 'Go in quietly.', 'Lie down on the bed.',
            'Go outside.', 'What do you want from us?', 'get better',
            "It's so nice of you to...", "There's no answer.",
        ]
        cloze = [
            'are', 'right', 'later', 'is', 'quietly', 'Are', 'message', 'hospital',
            "isn't", 'trap', 'trick', 'of', 'from', 'alone', 'want', 'way', 'outside',
            'For', 'injection', 'mean', 'down', 'to', 'better',
        ]
        for section, answers in [('translation', translations), ('cloze', cloze)]:
            with self.subTest(section=section):
                items = re.findall(rf'<span id="({section}-answer-\d+)"[^>]*>([^<]+)</span>', self.html)
                self.assertEqual(items, [(f'{section}-answer-{i:02}', answer)
                                         for i, answer in enumerate(answers, 1)])


class TestSM3Unit7SophiaStory(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U7_SOPHIA)

    def test_source_vocabulary_and_cloze_order(self):
        phrases = re.findall(r'\{ phrase: "([^"]+)"', self.html)
        self.assertEqual(len(phrases), 51)
        self.assertEqual(phrases[23], 'look at the computer')
        gaps = re.findall(r'\[\[(\d+)\|([^|]+)\|', self.html)
        gap_numbers = [int(number) for number, _answer in gaps]
        self.assertEqual(gap_numbers, list(range(1, 80)))
        self.assertEqual([answer for _number, answer in gaps], [
            'was', 'was', 'in', 'kicked', 'shouted', 'was', 'in', 'were', 'was', 'was', 'had', 'in',
            'went', 'with', 'was', 'looked', 'at', 'said', 'checked', 'shouted', 'said', 'with', 'said',
            'said', 'went', 'of', 'helped', 'onto', 'was', 'took', 'go', 'asked', 'answered', 'came',
            'into', 'looked', 'for', 'said', 'is', 'with', 'stay', 'for', 'was', 'in', 'were', 'on',
            'came', 'gave', 'of', 'were', 'watched', 'on', 'on', 'watched', 'playing', 'in front of',
            'was', 'was', 'saw', 'in', 'was', 'got', 'was', 'of', 'took', 'of', 'interviewed', 'for',
            'came', 'gave', 'On', 'was', 'of', 'in', 'said', 'looked', 'at', 'looked', 'smiled',
        ])
        self.assertIn('The first two days [[44|in|', self.html)
        self.assertIn('[[79|smiled|smile]]', self.html)
        self.assertIn('[[3|in|搭配：在……前面]] front of the goalkeeper', self.html)
        self.assertIn('aria-expanded="false">显示答案</button>', self.html)
        self.assertIn("showAnswers ? '隐藏答案' : '显示答案'", self.html)
        self.assertNotIn('data-action=', self.html)

    def test_reading_and_navigation_entries(self):
        self.assertIn('Leo Saves the Shop', self.html)
        self.assertEqual(len(re.findall(r'\{ question: "', self.html)), 5)
        self.assertEqual(re.findall(r'answer: "([A-D])"', self.html), ['B', 'B', 'C', 'B', 'A'])
        common = read(COMMON_JS)
        self.assertIn("key: 'sm3-unit7-sophia'", common)
        self.assertIn("path: 'unit7/sophia-saves-the-day.html'", common)
        self.assertIn('sm3/unit7/sophia-saves-the-day.html', read(INDEX_HTML))


class TestSM3Unit7Fever(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U7_FEVER)

    def test_dialogue_and_vocabulary_order(self):
        dialogue_lines = re.findall(r'english: "([^"]+)"', self.html)
        self.assertEqual(dialogue_lines, [
            'When did you last feel ill?',
            'I felt ill last week!',
            'What was the matter?',
            'I had a headache.',
            'Did you feel hot?',
            'Yes, I felt hot!',
            'Did you have a high temperature?',
            'Yes, it was 39 degrees celsius.',
            'I had 37 degrees celsius. -ok',
        ])
        phrases = re.findall(r'\{ phrase: "([^"]+)"', self.html)
        self.assertEqual(phrases, [
            'fever.',
            'temperature',
            'body temperature',
            'perfect.',
            'makes us feel good.',
            'A virus makes us sick.',
            'dangerous.',
            'something wrong.',
            'helps us get better.',
            'get plenty of rest.',
            'body fights germs,',
            'dehydrated.',
            'not enough',
            'wear pyjamas.',
            'use a blanket.',
        ])
        self.assertIn('What is a Fever?', self.html)
        self.assertIn('时态重点', self.html)
        self.assertIn('体温表达', self.html)
        self.assertIn('健康护理表达', self.html)
        self.assertIn('aria-expanded="false">显示答案</button>', self.html)
        self.assertIn("showAnswer ? '隐藏答案' : '显示答案'", self.html)
        self.assertNotIn('data-action=', self.html)

    def test_reading_and_navigation_entries(self):
        self.assertIn('Our body likes to be at about 37°C.', self.html)
        questions = re.findall(r'question:\s*"([^"]+)"', self.html)
        self.assertEqual(questions, [
            'What temperature does our body like to be at?',
            '1. What gets into our body and makes us sick?',
            '2. Why does our body get hotter when we are sick?',
            '3. When does a small fever start?',
            '4. How do you feel when you have a fever?',
            '5. What temperature is very dangerous?',
        ])
        common = read(COMMON_JS)
        self.assertIn("key: 'sm3-unit7-fever'", common)
        self.assertIn("path: 'unit7/what-is-a-fever.html'", common)
        self.assertIn('sm3/unit7/what-is-a-fever.html', read(INDEX_HTML))


class TestSM3Unit1Cloze(unittest.TestCase):
    """Test the inline cloze passage section."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U1)

    def test_cloze_heading(self):
        self.assertIn('School Is Great', self.html)

    def test_inline_options(self):
        """Each blank should have quiz-option elements right after its sentence."""
        self.assertIn('playing', self.html)   # Q1 answer
        self.assertIn('having', self.html)    # Q2 answer
        self.assertIn('ends', self.html)      # Q4 answer
        self.assertIn('faces', self.html)     # Q10 answer

    def test_chorus_lines(self):
        self.assertIn("School is great. School's for everyone", self.html)
        self.assertIn("And it's lots of fun", self.html)


class TestSM3Unit1Homework(unittest.TestCase):
    """Test homework section."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U1)

    def test_homework_date(self):
        self.assertIn('7.11.2026', self.html)

    def test_homework_items(self):
        self.assertIn('复习 like/likes 语法', self.html)
        self.assertIn('Page 14-15', self.html)
        self.assertIn('Page 16-17', self.html)


# ============================================================
# Navigation System Tests (common.js)
# ============================================================

class TestCommonJSNavStructure(unittest.TestCase):
    """Verify the shared nav system supports SM2 and SM3."""

    @classmethod
    def setUpClass(cls):
        cls.js = read(COMMON_JS)

    def test_get_unit_from_active_has_sm3(self):
        self.assertIn("startsWith('sm3-unit0')", self.js)
        self.assertIn("startsWith('sm3-unit1')", self.js)
        self.assertIn("startsWith('sm3-unit2')", self.js)
        self.assertIn("startsWith('sm3-unit3')", self.js)
        self.assertIn("startsWith('sm3-unit5')", self.js)

    def test_nav_links_has_sm3_patterns(self):
        self.assertIn('B_sm3_unit0:', self.js)
        self.assertIn('B_sm3_unit1:', self.js)
        self.assertIn('B_sm3_unit2:', self.js)
        self.assertIn('NAV_LINKS.B_sm3_unit3', self.js)
        self.assertIn('NAV_LINKS.B_sm3_unit5', self.js)
        self.assertIn("daily-routines-frequency-adverbs.html", self.js)

    def test_sm3_unit5_nav_uses_page_local_href(self):
        self.assertIn("{ key: 'sm3-unit5-past', path: 'unit5/past-was-were.html'", self.js)
        self.assertIn("NAV_LINKS.B_sm3_unit5 = {\n    ...NAV_LINKS.B_sm3_unit3,\n    sm3: buildSm3Menu('../')", self.js)

    def test_sm3_patterns_have_sm2_cross_refs(self):
        """SM3 patterns should have sm2/ prefix in cross-refs."""
        self.assertIn('../../sm2/unit7/', self.js)
        self.assertIn('../../sm2/unit8/', self.js)
        self.assertIn('../../sm2/unit9/', self.js)
        self.assertIn('../../sm2/review/', self.js)

    def test_sm3_patterns_have_sibling_refs(self):
        """SM3 unit0 should link to ../unit1/ and vice versa."""
        self.assertIn("sm3: buildSm3Menu('../')", self.js)
        self.assertIn("path: 'unit0/explorers-be-good-at.html'", self.js)
        self.assertIn("path: 'unit1/school-subjects-like-doing.html'", self.js)
        self.assertIn("path: 'unit1/story-part.html'", self.js)
        self.assertIn("path: 'unit2/there-is-there-are-picnic.html'", self.js)

    def test_data_speak_has_keyboard_support(self):
        self.assertIn("closest('[data-speak]')", self.js)
        self.assertIn("e.key !== 'Enter'", self.js)
        self.assertIn("window.speak(text, el)", self.js)

    def test_sm2_patterns_have_sm3_section(self):
        """All SM2 NAV_LINKS patterns should have sm3: section."""
        self.assertEqual(self.js.count("buildSm3Menu('../../sm3/')"), 4)
        self.assertEqual(self.js.count("buildSm3Menu('../../../sm3/')"), 1)
        self.assertEqual(self.js.count("buildSm3CompactLinks('../../../sm3/')"), 2)
        sm3_units = {page.parent for page in (ROOT / 'sm3').glob('unit*/*.html')}
        self.assertEqual(self.js.count("buildSm3Menu('../')"), len(sm3_units))

    def test_build_pattern_b_has_sm3_rendering(self):
        self.assertIn('hasSm3', self.js)
        self.assertIn('isSm3', self.js)

    def test_build_pattern_a_has_sm3_rendering(self):
        self.assertIn('isSm2', self.js)
        self.assertIn('isSm3', self.js)

    def test_sm2_mega_dropdown(self):
        """Build functions should render SM2 mega-dropdown."""
        self.assertIn('sm2Group', self.js)
        self.assertIn('Unit 7', self.js)
        self.assertIn('复习 Review', self.js)

    def test_sm3_dropdown_matches_sm2_group_pattern(self):
        """SM3 dropdown should use grouped unit headings like SM2."""
        self.assertIn('var sm3Groups', self.js)
        self.assertIn("sm2Group('Unit 0'", self.js)
        self.assertIn("sm2Group('Unit 1'", self.js)
        self.assertIn("sm2Group('Unit 2'", self.js)
        self.assertIn('mobileSm3Groups', self.js)
        self.assertIn("sm2Group('Unit 5'", self.js)
        self.assertIn("mobileGroup('Unit 5'", self.js)

    def test_sm3_desktop_dropdown_is_right_aligned(self):
        """SM3 desktop dropdown should not clip at the right viewport edge."""
        self.assertIn('absolute right-0 top-full min-w-72', self.js)
        self.assertIn('whitespace-normal break-words leading-snug', self.js)

    def test_sm2_desktop_dropdown_uses_columns(self):
        """SM2 desktop dropdown should be compact enough to show all groups."""
        self.assertIn('w-[42rem] max-w-[calc(100vw-2rem)]', self.js)
        self.assertIn('group-hover:grid group-focus-within:grid grid-cols-2 lg:grid-cols-4', self.js)
        self.assertIn('gap-x-6', self.js)

    def test_desktop_dropdowns_are_height_constrained(self):
        """Long desktop dropdowns should scroll inside the menu."""
        self.assertIn('max-h-[calc(100vh-5rem)]', self.js)
        self.assertIn('overflow-y-auto', self.js)
        self.assertIn('overscroll-contain', self.js)

    def test_mobile_nav_uses_collapsible_sections(self):
        self.assertIn('function mobileSection', self.js)
        self.assertIn('<details class="rounded-lg bg-white/5"', self.js)
        self.assertIn('<summary class="cursor-pointer select-none px-3 py-2 text-sm font-bold text-white list-none">', self.js)
        self.assertIn("mobileSection('SM2', mobileSm2Content, isSm2)", self.js)
        self.assertIn("mobileSection('SM3', mobileSm3Groups, isSm3)", self.js)

    def test_mobile_nav_action_remains_common_only(self):
        self.assertIn('button[data-action="toggle-mobile-menu"]', self.js)
        self.assertNotIn('toggle-mobile-menu', read(SM3_U2))

    def test_brand_label(self):
        """Brand should be 'Super Minds' not 'Super Minds 2'."""
        self.assertIn('Super Minds', self.js)

    def test_home_href_depth(self):
        """SM2 patterns should use ../../index.html for home."""
        self.assertIn("../../index.html", self.js)


# ============================================================
# HTML Asset Path Depth Tests
# ============================================================

class TestAssetPathsDepth(unittest.TestCase):
    """Verify correct relative path depth for all page levels."""

    def test_sm2_unit_pages_depth2(self):
        """SM2 unit pages are at depth 2, use ../../ for root."""
        pages = [SM2_U7_COURSE, SM2_U8_SPORTS, SM2_U9_GRAMMAR, SM2_REVIEW]
        for p in pages:
            html = read(p)
            with self.subTest(file=p.name):
                self.assertIn('../../favicon.svg', html)
                self.assertIn('../../ga.js', html)
                self.assertIn('../../js/common.js', html)

    def test_sm3_pages_depth2(self):
        """SM3 pages are at depth 2, use ../../ for root."""
        for p in [SM3_U0, SM3_U1, SM3_U1_STORY, SM3_U2, SM3_U2_BREAKFAST,
                  SM3_U3_ROUTINES, SM3_U3_WATER, SM3_U5_PAST, SM3_U5_TRAP,
                  SM3_U6_COMPARATIVES, SM3_U6_NUMBERS, SM3_U7_HOSPITAL, SM3_U7_SOPHIA, SM3_U7_FEVER]:
            html = read(p)
            with self.subTest(file=p.name):
                self.assertIn('../../favicon.svg', html)
                self.assertIn('../../ga.js', html)
                self.assertIn('../../js/common.js', html)

    def test_baseball_index_depth2(self):
        """Baseball index at sm2/baseball/ is depth 2."""
        html = read(ROOT / 'sm2' / 'baseball' / 'index.html')
        self.assertIn('../../favicon.svg', html)
        self.assertIn('../../ga.js', html)

    def test_baseball_unit_pages_depth3(self):
        """Baseball unit pages at sm2/baseball/unit*/ are depth 3."""
        pages = [
            ROOT / 'sm2' / 'baseball' / 'unit7' / 'baseball-present-continuous-course.html',
            ROOT / 'sm2' / 'baseball' / 'unit7' / 'baseball-present-continuous-homework.html',
            SM2_BASEBALL_U8,
        ]
        for p in pages:
            html = read(p)
            with self.subTest(file=p.name):
                self.assertIn('../../../favicon.svg', html)
                self.assertIn('../../../ga.js', html)
                self.assertIn('../../../js/common.js', html)


# ============================================================
# Index Page Tests
# ============================================================

class TestIndexPage(unittest.TestCase):
    """Verify index.html organization."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(INDEX_HTML)

    def test_sm2_cards_exist(self):
        self.assertIn('SM2 · Unit 7', self.html)
        self.assertIn('SM2 · Unit 8', self.html)
        self.assertIn('SM2 · Unit 9', self.html)
        self.assertIn('SM2 · Review', self.html)

    def test_sm3_cards_exist(self):
        self.assertIn('SM3 · Unit 0', self.html)
        self.assertIn('SM3 · Unit 1', self.html)
        self.assertIn('SM3 · Unit 2', self.html)

    def test_sm3_links(self):
        self.assertIn('sm3/unit0/explorers-be-good-at.html', self.html)
        self.assertIn('sm3/unit1/school-subjects-like-doing.html', self.html)
        self.assertIn('sm3/unit1/story-part.html', self.html)
        self.assertIn('sm3/unit2/there-is-there-are-picnic.html', self.html)
        self.assertIn('sm3/unit2/breakfast-foods-simple-present.html', self.html)
        self.assertIn('sm3/unit3/daily-routines-frequency-adverbs.html', self.html)
        self.assertIn('sm3/unit3/saving-water.html', self.html)
        self.assertIn('sm3/unit5/past-was-were.html', self.html)
        self.assertIn('sm3/unit6/comparatives-superlatives.html', self.html)

    def test_course_lists_are_grouped_by_curriculum(self):
        """Check the homepage groups course cards under SM2 and SM3."""
        self.assertIn('<details id="sm2-course-list"', self.html)
        self.assertIn('<details id="sm3-course-list"', self.html)
        for course in ('sm2', 'sm3'):
            group = self.html.split(f'<details id="{course}-course-list"', 1)[1].split('</details>', 1)[0]
            summary = group.split('</summary>', 1)[0]
            badge_count = int(re.search(r'>(\d+) 项</span>', summary).group(1))
            lesson_links = re.findall(r'\bhref="([^"]+)"', group)
            self.assertEqual(badge_count, len(lesson_links), f'{course} summary count must match its cards')
        self.assertNotIn('快速链接', self.html)

        for href in (
            'sm2/unit7/present-continuous-course.html',
            'sm3/unit0/explorers-be-good-at.html',
        ):
            with self.subTest(href=href):
                self.assertEqual(self.html.count(f'href="{href}"'), 1)

    def test_course_cards_are_grouped_by_unit(self):
        """Check course cards stay grouped under the correct unit headings."""
        curricula = (
            ('sm2-course-list', (
                ('sm2-unit-7-heading', (
                    'sm2/unit7/present-continuous-course.html',
                    'sm2/unit7/present-continuous-homework.html',
                )),
                ('sm2-unit-8-heading', (
                    'sm2/unit8/gerunds-ball-sports.html',
                    'sm2/unit8/amazing-vehicles-reading.html',
                    'sm2/unit8/fun-things-we-do-reading.html',
                    'sm2/unit8/question-words-grammar-homework.html',
                )),
                ('sm2-unit-9-heading', (
                    'sm2/unit9/holiday-plans-grammar-review.html',
                    'sm2/unit9/fairy-tales-reading.html',
                )),
                ('sm2-review-units-1-3-heading', (
                    'sm2/review/review-units-1-3.html',
                )),
                ('sm2-review-unit-4-heading', (
                    'sm2/review/review-unit-4.html',
                )),
                ('sm2-review-unit-5-heading', (
                    'sm2/review/review-unit-5.html',
                    'sm2/review/review-unit-5-lecture2.html',
                )),
            )),
            ('sm3-course-list', (
                ('sm3-unit-0-heading', ('sm3/unit0/explorers-be-good-at.html',)),
                ('sm3-unit-1-heading', (
                    'sm3/unit1/school-subjects-like-doing.html',
                    'sm3/unit1/story-part.html',
                )),
                ('sm3-unit-2-heading', (
                    'sm3/unit2/there-is-there-are-picnic.html',
                    'sm3/unit2/breakfast-foods-simple-present.html',
                )),
                ('sm3-unit-3-heading', (
                    'sm3/unit3/daily-routines-frequency-adverbs.html',
                    'sm3/unit3/saving-water.html',
                )),
                ('sm3-unit-5-heading', (
                    'sm3/unit5/past-was-were.html',
                    'sm3/unit5/the-trap-vocabulary.html',
                )),
                ('sm3-unit-6-heading', (
                    'sm3/unit6/comparatives-superlatives.html',
                    'sm3/unit6/numbers-and-gadgets.html',
                )),
                ('sm3-unit-7-heading', (
                    'sm3/unit7/in-the-hospital-vocabulary.html',
                    'sm3/unit7/sophia-saves-the-day.html',
                    'sm3/unit7/what-is-a-fever.html',
                )),
            )),
        )

        for details_id, groups in curricula:
            details_start = self.html.index(f'<details id="{details_id}"')
            details_end = self.html.index('</details>', details_start)
            details = self.html[details_start:details_end]
            heading_positions = [details.index(f'id="{group_id}"') for group_id, _ in groups]
            self.assertEqual(heading_positions, sorted(heading_positions))

            for index, (group_id, expected_links) in enumerate(groups):
                start = heading_positions[index]
                end = heading_positions[index + 1] if index + 1 < len(groups) else len(details)
                group = details[start:end]
                with self.subTest(group=group_id):
                    self.assertEqual(
                        re.findall(r'href="((?:sm2|sm3)/[^"]+)"', group),
                        list(expected_links),
                    )
                    self.assertIn(f'{len(expected_links)} 项', group)

    def test_sm2_card_order(self):
        """SM2 cards should appear before SM3 cards."""
        sm2_start = self.html.index('<details id="sm2-course-list"')
        sm2_end = self.html.index('</details>', sm2_start)
        sm3_start = self.html.index('<details id="sm3-course-list"')
        self.assertLess(sm2_start, sm2_end)
        self.assertLess(sm2_end, sm3_start)
        self.assertLess(self.html.index('SM2 · Unit 7', sm2_start), sm2_end)
        self.assertLess(self.html.rindex('SM2 · Review', sm2_start, sm2_end), sm2_end)

    def test_sm2_links_use_sm2_prefix(self):
        self.assertIn('sm2/unit7/', self.html)
        self.assertIn('sm2/unit8/', self.html)
        self.assertIn('sm2/unit9/', self.html)
        self.assertIn('sm2/review/', self.html)


# ============================================================
# Cross-Page Navigation Tests
# ============================================================

class TestCrossPageNavigation(unittest.TestCase):
    """Verify pages can navigate between SM2 and SM3."""

    def test_sm3_u0_links_to_sm3_u1(self):
        """SM3 unit0 page should have a link to SM3 unit1."""
        html = read(SM3_U0)
        # The NAV_CONFIG will generate the link, so check NAV_LINKS in common.js
        js = read(COMMON_JS)
        self.assertIn("sm3: buildSm3Menu('../')", js)
        self.assertIn("path: 'unit1/school-subjects-like-doing.html'", js)

    def test_sm2_pages_have_sm3_in_navlinks(self):
        """Every SM2 B-pattern should have sm3 entries in NAV_LINKS."""
        js = read(COMMON_JS)
        self.assertIn("sm3: buildSm3Menu('../../sm3/')", js)
        self.assertIn("path: 'unit0/explorers-be-good-at.html'", js)
        self.assertIn("path: 'unit1/school-subjects-like-doing.html'", js)
        self.assertIn("path: 'unit1/story-part.html'", js)
        self.assertIn("path: 'unit2/there-is-there-are-picnic.html'", js)
        self.assertIn("path: 'unit2/breakfast-foods-simple-present.html'", js)

    def test_baseball_sm3_paths_at_depth_3(self):
        """B_baseball-unit8 SM3 paths must use ../../../sm3/ (depth 3)."""
        js = read(COMMON_JS)
        self.assertIn("sm3: buildSm3Menu('../../../sm3/')", js,
                      "B_baseball-unit8 SM3 paths must use ../../../sm3/ for depth 3")
        self.assertIn("compactLabel: '🍳 SM3 Unit 2 Breakfast'", js)

    def test_sm3_pages_have_sm2_in_navlinks(self):
        """SM3 patterns should have cross-references to SM2 pages."""
        js = read(COMMON_JS)
        self.assertIn('../../sm2/unit7/present-continuous-course.html', js)
        self.assertIn('../../sm2/unit8/gerunds-ball-sports.html', js)
        self.assertIn('../../sm2/review/review-units-1-3.html', js)


# ============================================================
# Accessibility Tests
# ============================================================

class TestAccessibility(unittest.TestCase):
    """Verify accessibility attributes on SM3 pages."""

    def test_sm3_u0_aria_hidden_on_speaker_icons(self):
        html = read(SM3_U0)
        # All speaker icons should have aria-hidden
        speakers = re.findall(r'<span class="speaker-icon"', html)
        aria_hidden = re.findall(r'<span class="speaker-icon" aria-hidden="true"', html)
        self.assertEqual(len(speakers), len(aria_hidden))

    def test_sm3_u0_aria_hidden_on_float_anims(self):
        html = read(SM3_U0)
        floats = re.findall(r'class="float-anim"', html)
        aria_floats = re.findall(r'class="float-anim".*aria-hidden="true"', html)
        self.assertEqual(len(floats), len(aria_floats))

    def test_sm3_u1_aria_hidden_on_speaker_icons(self):
        html = read(SM3_U1)
        speakers = re.findall(r'<span class="speaker-icon"', html)
        aria_hidden = re.findall(r'<span class="speaker-icon" aria-hidden="true"', html)
        self.assertEqual(len(speakers), len(aria_hidden))

    def test_sm3_u1_aria_hidden_on_float_anims(self):
        html = read(SM3_U1)
        floats = re.findall(r'class="float-anim"', html)
        aria_floats = re.findall(r'class="float-anim".*aria-hidden="true"', html)
        self.assertEqual(len(floats), len(aria_floats))

    def test_sm3_u1_story_aria_hidden_on_speaker_icons(self):
        html = read(SM3_U1_STORY)
        speakers = re.findall(r'<span class="speaker-icon"', html)
        aria_hidden = re.findall(r'<span class="speaker-icon" aria-hidden="true"', html)
        self.assertEqual(len(speakers), len(aria_hidden))

    def test_sm3_u1_story_aria_hidden_on_float_anims(self):
        html = read(SM3_U1_STORY)
        floats = re.findall(r'class="float-anim"', html)
        aria_floats = re.findall(r'class="float-anim".*aria-hidden="true"', html)
        self.assertEqual(len(floats), len(aria_floats))

    def test_sm3_u2_aria_hidden_on_speaker_icons(self):
        html = read(SM3_U2)
        speakers = re.findall(r'<span class="speaker-icon"', html)
        aria_hidden = re.findall(r'<span class="speaker-icon" aria-hidden="true"', html)
        self.assertEqual(len(speakers), len(aria_hidden))

    def test_sm3_u2_aria_hidden_on_float_anims(self):
        html = read(SM3_U2)
        floats = re.findall(r'class="float-anim"', html)
        aria_floats = re.findall(r'class="float-anim".*aria-hidden="true"', html)
        self.assertEqual(len(floats), len(aria_floats))

    def test_sm3_pages_have_tabindex_on_interactive(self):
        for p in [SM3_U0, SM3_U1, SM3_U1_STORY, SM3_U2]:
            html = read(p)
            with self.subTest(file=p.name):
                self.assertIn('tabindex="0"', html)
                self.assertIn('role="button"', html)


# ============================================================
# Cloze Inline Format Tests
# ============================================================

class TestClozeInlineFormat(unittest.TestCase):
    """Verify cloze passage uses inline quiz-option format."""

    @classmethod
    def setUpClass(cls):
        cls.html = read(SM3_U1)

    def test_quiz_options_in_cloze(self):
        """The cloze section should have quiz-option elements (not word-quiz-blank)."""
        # Find the cloze section between "School Is Great" and the next section
        cloze_start = self.html.find('School Is Great')
        cloze_end = self.html.find('Homework · 作业', cloze_start)
        cloze_section = self.html[cloze_start:cloze_end]

        # Should have quiz-option elements
        self.assertIn('quiz-option', cloze_section)
        self.assertIn('quiz-answer-box', cloze_section)

    def test_each_blank_has_inline_options(self):
        """Verify all 10 blanks have A/B/C/D options."""
        cloze_start = self.html.find('School Is Great')
        cloze_end = self.html.find('Homework · 作业', cloze_start)
        cloze_section = self.html[cloze_start:cloze_end]

        # Count quiz-answer-box elements (one per blank)
        answer_boxes = re.findall(r'quiz-answer-box', cloze_section)
        self.assertEqual(len(answer_boxes), 10)


if __name__ == '__main__':
    unittest.main()
