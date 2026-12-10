import { test } from "node:test";
import assert from "node:assert/strict";
import { convertCase } from "../dist/utils/utils.js";
test("identifier case formats preserve word boundaries", () => {
  for (const input of ["DemoWidget", "demoWidget", "demo-widget", "demo_widget"]) {
    assert.equal(convertCase(input, "pascal"), "DemoWidget");
    assert.equal(convertCase(input, "camel"), "demoWidget");
    assert.equal(convertCase(input, "snake"), "demo_widget");
    assert.equal(convertCase(input, "kebab"), "demo-widget");
  }
  assert.equal(convertCase("HTTPClient", "pascal"), "HttpClient");
  assert.equal(convertCase("", "pascal"), "");
});
