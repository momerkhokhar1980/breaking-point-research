import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/** Brand marks may recur; every other picture appears once across the site. */
const MARKS = new Set(["logo", "wfMark"]);

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? sources(join(dir, e.name)) : /\.tsx$/.test(e.name) ? [join(dir, e.name)] : [],
  );
}

describe("site pictures", () => {
  it("never shows the same picture twice", () => {
    const uses = new Map<string, number>();
    for (const file of [...sources("src/routes"), ...sources("src/components")]) {
      for (const m of readFileSync(file, "utf8").matchAll(/IMAGES\.(\w+)\b(?!\.)/g)) {
        const key = m[1] ?? "";
        if (!MARKS.has(key)) uses.set(key, (uses.get(key) ?? 0) + 1);
      }
    }
    const repeated = [...uses].filter(([, n]) => n > 1).map(([k]) => k);
    expect(repeated).toEqual([]);
  });
});
