import { test } from "node:test";
import assert from "node:assert/strict";
import { planJestFiles } from "../dist/scripts/testing_setup.js";
for (const nextjs of [false, true]) {
  test(`Jest config registers setup after environment (nextjs=${nextjs})`, () => {
    const files = planJestFiles("/tmp/project", {jest:true, nextjs, typescript:false});
    const config = files.find(([p]) => p.includes("jest.config"))[1];
    assert.match(config, /setupFilesAfterEnv/);
    assert.doesNotMatch(config, /setupFilesAfterEach/);
  });
}
