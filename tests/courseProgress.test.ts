import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateCourseProgress } from '../src/utils/courseProgress';
import { ACADEMY_COURSES, CADET_BADGES, COLD_CASES, UPCOMING_WORKSHOPS } from '../src/data/academyData';

test('course progress is derived from completed lessons, not fixed increments', () => {
  assert.equal(calculateCourseProgress([]), 0);
  assert.equal(calculateCourseProgress([{ lessons: [] }]), 0);
  assert.equal(calculateCourseProgress([{ lessons: [{}, { isCompleted: true }, {}] }]), 33);
  assert.equal(calculateCourseProgress([{ lessons: [{ isCompleted: true }, { isCompleted: true }] }]), 100);
});

test('the source catalogue contains exactly the six approved course records', () => {
  const expected = new Map([
    ['CRIM-101', [10, 11, 3]],
    ['CSI-101', [8, 8, 8]],
    ['CYBER-301', [10, 10, 10]],
    ['CYBER-302', [8, 8, 8]],
    ['FOR-401', [8, 8, 8]],
    ['CRIM-202', [6, 6, 6]]
  ]);
  assert.equal(ACADEMY_COURSES.length, expected.size);
  assert.deepEqual(new Set(ACADEMY_COURSES.map((course) => course.id)), new Set(expected.keys()));

  for (const course of ACADEMY_COURSES) {
    const lessons = course.modules.flatMap((module) => module.lessons);
    const quizzes = lessons.flatMap((lesson) => lesson.quiz || []);
    const actual = [course.modules.length, lessons.length, quizzes.length];
    assert.deepEqual(actual, expected.get(course.id), course.id);
    assert.ok(course.modules.every((module) => module.lessons.length > 0), `${course.id} contains an empty module`);
    assert.ok(lessons.every((lesson) => lesson.isCompleted !== true), `${course.id} contains pre-completed learner data`);
    for (const quiz of quizzes) {
      assert.ok(quiz.options.length >= 2, `${course.id} has a quiz without answer options`);
      assert.ok(Number.isInteger(quiz.correctAnswer), `${course.id} has a non-integer answer index`);
      assert.ok(quiz.correctAnswer >= 0 && quiz.correctAnswer < quiz.options.length, `${course.id} has an invalid answer index`);
    }
  }
});

test('course, module, lesson and quiz identifiers are unique', () => {
  const ids: string[] = [];
  for (const course of ACADEMY_COURSES) {
    ids.push(course.id);
    for (const module of course.modules) {
      ids.push(module.id);
      for (const lesson of module.lessons) {
        ids.push(lesson.id);
        for (const quiz of lesson.quiz || []) ids.push(quiz.id);
      }
    }
  }
  assert.equal(new Set(ids).size, ids.length);
});

test('no fictional learner achievements or unconfirmed workshops are preloaded', () => {
  assert.ok(CADET_BADGES.every((badge) => badge.unlocked === false));
  assert.equal(UPCOMING_WORKSHOPS.length, 0);
  assert.ok(COLD_CASES.every((caseFile) => caseFile.title.toLowerCase().includes('fictional')));
  assert.ok(COLD_CASES.every((caseFile) => caseFile.suspects.every((suspect) => suspect.suspicionLevel === 'Unverified Lead')));
});
