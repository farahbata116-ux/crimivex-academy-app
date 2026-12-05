import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateCourseProgress } from '../src/utils/courseProgress';
import { boundedText, generateGeminiText, GeminiNotConfiguredError } from '../lib/gemini';
import { ACADEMY_COURSES, CADET_BADGES, COLD_CASES, UPCOMING_WORKSHOPS } from '../src/data/academyData';
import healthHandler from '../api/health';

test('course progress is derived from completed lessons, not fixed increments', () => {
  assert.equal(calculateCourseProgress([]), 0);
  assert.equal(calculateCourseProgress([{ lessons: [] }]), 0);
  assert.equal(calculateCourseProgress([{ lessons: [{}, { isCompleted: true }, {}] }]), 33);
  assert.equal(calculateCourseProgress([{ lessons: [{ isCompleted: true }, { isCompleted: true }] }]), 100);
});

test('the source catalogue contains exactly the six approved course records', () => {
  const expected = new Map([
    ['CRIM-101', [10, 11, 4]],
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
    assert.equal(course.totalModules, course.modules.length, course.id + ' totalModules metadata');
    const expectedHours = new Map([['CRIM-101', 6], ['CSI-101', 4], ['CRIM-202', 3.5]]).get(course.id);
    if (expectedHours !== undefined) assert.equal(course.durationHours, expectedHours, course.id + ' duration estimate');
    else {
      assert.equal(course.durationHours, undefined, course.id + ' must not invent a workload estimate');
      assert.match(course.duration, /workload not estimated/i, course.id + ' duration label');
    }
    assert.equal(course.enrolledCount, 0, course.id + ' must not invent enrolment counts');
    assert.equal(course.rating, 0, course.id + ' must not invent ratings');
    assert.equal(course.courseFee, undefined, course.id + ' must not publish an unapproved course fee');
    assert.equal(course.certificateFee, undefined, course.id + ' must not publish a certificate fee while issuance is unavailable');
    assert.ok(course.isEnrolled !== true, course.id + ' must not preload learner enrolment');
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
  assert.ok(COLD_CASES.every((caseFile) => caseFile.status === 'Training Simulation'));
  assert.ok(COLD_CASES.every((caseFile) => caseFile.location.toLowerCase().includes('fictional')));
  assert.ok(COLD_CASES.every((caseFile) => caseFile.suspects.every((suspect) => suspect.suspicionLevel === 'Unverified Lead')));
  assert.ok(COLD_CASES.every((caseFile) => caseFile.evidence.every((item) => item.chainOfCustodyVerified === false)));
});

test('boundedText trims and limits untrusted request values', () => {
  assert.equal(boundedText('  sample text  ', 20), 'sample text');
  assert.equal(boundedText('0123456789', 4), '0123');
  assert.equal(boundedText(42, 10, 'fallback'), 'fallback');
});

test('AI provider remains disabled unless explicit enablement is configured', async () => {
  const previous = process.env.CRIMIVEX_AI_ENABLED;
  delete process.env.CRIMIVEX_AI_ENABLED;
  try {
    await assert.rejects(
      () => generateGeminiText('This test must not call the external provider.'),
      GeminiNotConfiguredError
    );
  } finally {
    if (previous === undefined) delete process.env.CRIMIVEX_AI_ENABLED;
    else process.env.CRIMIVEX_AI_ENABLED = previous;
  }
});


test('inactive public campaign and pricing copy cannot imply an open offer', async () => {
  const { readFile } = await import('node:fs/promises');
  const [promo, homepage, admission, checkout, courses, faq, notice, registration, app, header, instructor] = await Promise.all([
    readFile(new URL('../src/components/PromoCampaignLanding.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/PublicHomepageView.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/AdmissionAidView.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/EnrollmentCheckoutModal.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/CoursesView.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/FaqSection.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/LawfulNoticeBanner.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/RegistrationModal.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/App.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/Header.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/InstructorDashboardView.tsx', import.meta.url), 'utf8')
  ]);
  assert.doesNotMatch(promo, /LEARNER CAMPAIGN IS OPEN|FIRST 10 ELIGIBLE LEARNERS/i);
  assert.match(promo, /CAMPAIGN INTAKE IS PAUSED/i);
  assert.doesNotMatch(homepage, /: 'KSh 3,000'/);
  assert.match(homepage, /Not published/);
  assert.doesNotMatch(admission, /KSh 3,000|100% FREE/);
  assert.match(admission, /REGISTRATION INTAKE PAUSED/);
  assert.match(checkout, /Not published/);
  assert.doesNotMatch(checkout, /courseFee \|\| 3000/);
  for (const [name, source] of Object.entries({ courses, faq, notice, registration, app })) {
    assert.doesNotMatch(source, /KSh 3,000|KSH 3,000|KSh 2,000|KSH 2,000|courseFee \|\| 3000|first-10 eligible learner/i, name + ' must not publish inactive fee or campaign offers');
  }
  assert.match(courses, /COURSE FEE:.*Not published/);
  assert.match(notice, /FEES NOT PUBLISHED/);
  assert.match(registration, /Application intake is paused/);
  assert.doesNotMatch(header, /100% Free Support|badge: 'LIVE'|Gemini 3\.6/i);
  assert.match(header, /badge: 'AI gated'/);
  assert.doesNotMatch(courses, /FREE STUDENT REGISTRATION|FINANCIAL ASSISTANCE REQUESTS/);
  assert.doesNotMatch(instructor, /courseFee: 3000|certificateFee: 2000|TUITION: KSh/);
  assert.match(instructor, /COURSE FEE:.*Not published/);
  assert.match(instructor, /totalModules: 0/);
  assert.match(instructor, /Workload not estimated/);
  assert.match(instructor, /SYLLABUS EDITOR NOT CONNECTED/);
  assert.doesNotMatch(faq, /M-PESA Mobile Money|Direct Bank Transfers|high-resolution PDF certificate|registration is completely free|70% or higher/i);
  assert.match(faq, /no official Android APK or iOS app is currently published/i);
  assert.match(faq, /New learner registration and application intake are currently paused/);
});


test('API health endpoint is read-only, cache-disabled and does not claim dependency checks', async () => {
  const headers: Record<string, string> = {};
  const res: any = {
    statusCode: 0,
    body: undefined,
    ended: false,
    setHeader(name: string, value: string) { headers[name] = value; return this; },
    status(code: number) { this.statusCode = code; return this; },
    json(value: unknown) { this.body = value; return this; },
    end() { this.ended = true; return this; }
  };

  healthHandler({ method: 'GET' }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.status, 'ok');
  assert.equal(res.body.dependencies, 'not_checked');
  assert.match(res.body.note, /does not test database, AI-provider, payment/i);
  assert.equal(headers['Cache-Control'], 'no-store, max-age=0');
  assert.equal(headers['X-Content-Type-Options'], 'nosniff');

  const denied: any = {
    statusCode: 0,
    body: undefined,
    setHeader() { return this; },
    status(code: number) { this.statusCode = code; return this; },
    json(value: unknown) { this.body = value; return this; }
  };
  healthHandler({ method: 'POST' }, denied);
  assert.equal(denied.statusCode, 405);
  assert.equal(denied.body.error, 'Method not allowed');
});
