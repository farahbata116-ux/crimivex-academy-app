export type ProgressLesson = { isCompleted?: boolean };
export type ProgressModule = { lessons: readonly ProgressLesson[] };

export function calculateCourseProgress(modules: readonly ProgressModule[]): number {
  const totalLessons = modules.reduce((total, module) => total + module.lessons.length, 0);
  if (totalLessons === 0) return 0;
  const completedLessons = modules.reduce(
    (total, module) => total + module.lessons.filter((lesson) => lesson.isCompleted === true).length,
    0
  );
  return Math.round((completedLessons / totalLessons) * 100);
}
