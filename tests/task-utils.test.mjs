import test from "node:test";
import assert from "node:assert/strict";

import {
  createTaskRecord,
  normalizeTasks,
  summarizeTasks,
} from "../dashboard/task-utils.mjs";

test("normalizes legacy string tasks and modern task records", () => {
  const result = normalizeTasks([
    "  legacy task  ",
    { id: "task-2", text: " modern task ", completed: true },
    { text: "another task", completed: false },
  ], 123);

  assert.deepEqual(result, [
    { id: "legacy-0-123", text: "legacy task", completed: false },
    { id: "task-2", text: "modern task", completed: true },
    { id: "restored-2-123", text: "another task", completed: false },
  ]);
});

test("drops invalid and empty saved task records", () => {
  assert.deepEqual(
    normalizeTasks([null, 7, {}, { text: "  " }, ["bad"], "  "], 10),
    []
  );
  assert.deepEqual(normalizeTasks(null), []);
  assert.deepEqual(normalizeTasks({ tasks: [] }), []);
});

test("only restores an explicit boolean completed state", () => {
  const result = normalizeTasks([
    { id: "a", text: "A", completed: true },
    { id: "b", text: "B", completed: 1 },
    { id: "c", text: "C", completed: "true" },
  ]);

  assert.deepEqual(result.map((task) => task.completed), [true, false, false]);
});

test("creates trimmed tasks with deterministic IDs when inputs are supplied", () => {
  assert.deepEqual(createTaskRecord("  Read docs  ", 1700, 0.5), {
    id: "1700-i",
    text: "Read docs",
    completed: false,
  });
  assert.equal(createTaskRecord("   ", 1700, 0.5), null);
  assert.equal(createTaskRecord(null, 1700, 0.5), null);
});

test("summarizes total, completed, and remaining task counts", () => {
  const tasks = [
    { text: "one", completed: true },
    { text: "two", completed: false },
    { text: "three", completed: true },
  ];

  assert.deepEqual(summarizeTasks(tasks), {
    total: 3,
    completed: 2,
    remaining: 1,
  });
  assert.deepEqual(summarizeTasks([]), {
    total: 0,
    completed: 0,
    remaining: 0,
  });
  assert.deepEqual(summarizeTasks(null), {
    total: 0,
    completed: 0,
    remaining: 0,
  });
});
