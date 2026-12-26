export function normalizeTasks(value, timestamp = Date.now()) {
  if (!Array.isArray(value)) return [];

  return value
    .map((task, index) => {
      if (typeof task === "string") {
        const text = task.trim();
        if (!text) return null;
        return {
          id: `legacy-${index}-${timestamp}`,
          text,
          completed: false,
        };
      }

      if (!task || typeof task !== "object" || Array.isArray(task)) return null;

      const text = typeof task.text === "string" ? task.text.trim() : "";
      if (!text) return null;

      return {
        id: typeof task.id === "string" && task.id
          ? task.id
          : `restored-${index}-${timestamp}`,
        text,
        completed: task.completed === true,
      };
    })
    .filter(Boolean);
}

export function createTaskRecord(value, timestamp = Date.now(), random = Math.random()) {
  const text = typeof value === "string" ? value.trim() : "";
  if (!text) return null;

  const suffix = Number.isFinite(random)
    ? Math.max(0, Math.min(0.9999999999999999, random)).toString(36).slice(2)
    : "task";

  return {
    id: `${timestamp}-${suffix}`,
    text,
    completed: false,
  };
}

export function summarizeTasks(tasks) {
  const items = Array.isArray(tasks) ? tasks : [];
  const completed = items.filter((task) => task?.completed === true).length;

  return {
    total: items.length,
    completed,
    remaining: items.length - completed,
  };
}
