export const STATUS_LABELS = {
  planned: "დაგეგმილი",
  "in-progress": "მიმდინარე",
  completed: "დასრულებული",
};

export const LEVEL_LABELS = {
  beginner: "დამწყები",
  intermediate: "საშუალო",
};

// ასრულებული დავალებების პროცენტი
export function getProgress(plan) {
  const tasks = (plan.phases || []).flatMap((p) => p.tasks || []);
  if (tasks.length === 0) return { done: 0, total: 0, percent: 0 };
  const done = tasks.filter((t) => t.done).length;
  return { done, total: tasks.length, percent: Math.round((done / tasks.length) * 100) };
}
