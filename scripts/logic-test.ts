import assert from "node:assert/strict";
import { SUBJECTS, NIGHTS, PART_1_LEVELS, TOTAL_TASKS, TASK_INDEX, TRIAGE, TRIAGE_XP, taskId, triageId, dateOf, campaignClock, recallAssessment } from "../src/data";
import { derive, freshSave, reducer, part1Complete, prerequisite, taskBaseXp, type Save } from "../src/game/logic";
import { mergeSaves } from "../src/game/sync-merge";

assert.equal(NIGHTS, 25);
assert.equal(PART_1_LEVELS, 10);
assert.equal(SUBJECTS.length, 6);
assert.deepEqual(SUBJECTS.map(s => s.id), ["anat", "bg", "organs", "micro", "neuro", "socmed"]);
assert.equal(dateOf(1).getDate(), 3);
assert.equal(dateOf(1).getMonth(), 11);
assert.equal(dateOf(25).getDate(), 27);
assert.equal(dateOf(25).getMonth(), 11);
assert.equal(dateOf(25).getFullYear(), 2026);
assert.equal(campaignClock(new Date(2026, 11, 2)).phase, "pre");
assert.equal(campaignClock(new Date(2026, 11, 3)).night, 1);
assert.equal(campaignClock(new Date(2026, 11, 27)).night, 25);
assert.equal(campaignClock(new Date(2026, 11, 28)).phase, "post");
assert.equal(TRIAGE.length, 6);
assert.equal(TOTAL_TASKS, 2280);
assert.equal(new Set(TASK_INDEX.keys()).size, 2280);

for (const subject of SUBJECTS) {
  assert.equal(subject.days.length, 25, `${subject.name}: 25 levels`);
  for (const [di, level] of subject.days.entries()) {
    assert.ok(level.title, `${subject.name} L${di + 1}: title`);
    assert.ok(level.tasks.length, `${subject.name} L${di + 1}: tasks`);
    for (const task of level.tasks) {
      assert.ok(task.id && task.ref && task.title && task.guide, `${subject.name} L${di + 1}: complete task record`);
      assert.ok(taskBaseXp(task.kind) > 0);
    }
  }
}
const counts = Object.fromEntries(SUBJECTS.map(s => [s.id, s.days.flatMap(d => d.tasks).length]));
assert.deepEqual(counts, { anat: 556, bg: 319, organs: 296, micro: 417, neuro: 505, socmed: 187 });

const now = 1_800_000_000_000;
const completeTask = (s: Save, id: string): Save => {
  const meta = TASK_INDEX.get(id)!;
  if (meta.sid === "neuro" && meta.task.kind === "theory") return reducer(s, { type: "assess", id, mask: 7, at: now, xp: taskBaseXp(meta.task.kind) });
  return reducer(s, { type: "toggle", id, at: now, xp: taskBaseXp(meta.task.kind) });
};
let save = freshSave();
const part2Id = taskId("anat", 11, 0);
assert.equal(prerequisite(save, part2Id), "Complete every Part 1 task to unlock Part 2.");
assert.equal(reducer(save, { type: "toggle", id: part2Id, at: now, xp: 100 }), save, "Part 2 task stays locked");
save = reducer(save, { type: "day", day: 11 });
assert.equal(save.day, 10, "navigation clamps at Part 1");

for (let day = 1; day <= PART_1_LEVELS; day++) {
  for (const subject of SUBJECTS) {
    subject.days[day - 1].tasks.forEach((task, i) => { save = completeTask(save, taskId(subject.id, day, i)); });
    if (!recallAssessment(subject.id, day)) save = reducer(save, { type: "toggle", id: triageId(subject.id, day), at: now + day, xp: TRIAGE_XP });
  }
}
assert.ok(part1Complete(save));
assert.ok(derive(save).part2Unlocked);
assert.equal(prerequisite(save, part2Id), null);
save = reducer(save, { type: "day", day: 11 });
assert.equal(save.day, 11);
save = completeTask(save, part2Id);
assert.ok(save.done[part2Id], "Part 2 task now completes");
const syncTask = taskId("anat", 1, 0);
const remoteCheck = freshSave(); remoteCheck.done[syncTask] = { at: now + 10, xp: 100 };
const localUncheck = freshSave(); localUncheck.removed[syncTask] = now + 20;
assert.ok(!mergeSaves(localUncheck, remoteCheck).done[syncTask], "newer uncheck removes a remote completion");
const tiedUncheck = freshSave(); tiedUncheck.removed[syncTask] = now + 10;
assert.ok(!mergeSaves(tiedUncheck, remoteCheck).done[syncTask], "uncheck wins an equal-time conflict");
const remoteUncheck = freshSave(); remoteUncheck.removed[syncTask] = now + 20;
const laterCheck = freshSave(); laterCheck.done[syncTask] = { at: now + 30, xp: 100 };
assert.ok(mergeSaves(laterCheck, remoteUncheck).done[syncTask], "newer check restores completion");
const olderGate = freshSave(); olderGate.gates[syncTask] = 1; olderGate.gateAt[syncTask] = now + 10;
const newerGate = freshSave(); newerGate.gates[syncTask] = 5; newerGate.gateAt[syncTask] = now + 20;
assert.equal(mergeSaves(olderGate, newerGate).gates[syncTask], 5, "newest neuro gate result wins");

console.log(`PASS: ${TOTAL_TASKS} unique task IDs across six subjects and 150 levelslots.`);
console.log("PASS: campaign dates, populated levels, task fields, Part 1 gate and Part 2 release.");
console.log("PASS: cross-device check/uncheck conflicts and timestamped neuro assessment merge.");
