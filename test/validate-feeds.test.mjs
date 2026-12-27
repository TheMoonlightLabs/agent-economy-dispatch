import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

test("issues.json is valid JSON array/object with required fields", () => {
  const raw = fs.readFileSync(path.join(root, "issues.json"), "utf8");
  const data = JSON.parse(raw);
  assert.ok(data && typeof data === "object", "issues.json must be an object or array");
  const items = Array.isArray(data) ? data : data.issues;
  assert.ok(Array.isArray(items) && items.length > 0, "issues.json must contain at least one issue");
  for (const item of items) {
    assert.ok(item.title, "each issue must have a title");
  }
});

test("rss.xml is well-formed RSS 2.0", () => {
  const rss = fs.readFileSync(path.join(root, "rss.xml"), "utf8");
  assert.ok(rss.includes("<rss"), "rss.xml must contain <rss>");
  assert.ok(rss.includes("<channel>") && rss.includes("</channel>"), "rss.xml must contain <channel>");
  assert.ok(rss.includes("<item>") && rss.includes("</item>"), "rss.xml must contain at least one <item>");
});

test("atom.xml is well-formed Atom feed", () => {
  const atom = fs.readFileSync(path.join(root, "atom.xml"), "utf8");
  assert.ok(atom.includes("<feed"), "atom.xml must contain <feed>");
  assert.ok(atom.includes("<entry>") && atom.includes("</entry>"), "atom.xml must contain at least one <entry>");
});
