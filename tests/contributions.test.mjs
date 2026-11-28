import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { parseContributions } from "../api/contributions.js";

const fixture = await readFile(
  new URL("./fixtures/github-contributions.html", import.meta.url),
  "utf8"
);

test("saved GitHub markup parses to the days, counts and levels GitHub showed", () => {
  assert.deepEqual(
    parseContributions(fixture).map((day) => [day.date, day.count, day.level]),
    [
      ["2026-11-22", 7, 2],
      ["2026-11-23", 6, 2],
      ["2026-11-24", 4, 1],
      ["2026-11-25", 15, 3],
      ["2026-11-26", 21, 4],
      ["2026-11-27", 12, 3],
      ["2026-11-28", 0, 0],
    ]
  );
});

test("counts of a thousand and over drop GitHub's thousands separator", () => {
  const days = parseContributions(
    '<td data-date="2024-02-29" id="day-0" data-level="4"></td>' +
      '<tool-tip for="day-0">1,204 contributions on February 29th.</tool-tip>'
  );

  assert.deepEqual(days, [{ date: "2024-02-29", count: 1204, level: 4 }]);
});

// Renamed or dropped attributes would otherwise parse as an empty calendar: the
// function throws its MIN_DAYS guard, answers 502, and the page falls back to
// the public mirror. Keeping that drift visible here is the point of the test.
test("renamed attributes are not read as a calendar of zeros", () => {
  assert.deepEqual(parseContributions(fixture.replaceAll("data-date=", "data-day=")), []);
});

test("changed tooltip wording is not read as zero contributions", () => {
  const renamed = fixture.replaceAll(" contributions on ", " commits on ");
  const counts = parseContributions(renamed).map((day) => day.count);

  assert.notDeepEqual(counts, [7, 6, 4, 15, 21, 12, 0]);
});
