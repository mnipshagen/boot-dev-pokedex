import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

describe.each([
  {
    // test trimming
    input: " hello world  ",
    expected: ["hello", "world"],
  },
  {
    // test not empty, but functionally empty (only whitespace)
    input: "  ",
    expected: [],
  },
  {
    // test empty input
    input: "",
    expected: [],
  },
  {
    // test multi-line input
    input: `
    Hello,
    World!
    `,
    expected: ["hello,", "world!"],
  },
  {
    // test mixed case input
    input: "Hello! mY GreeTINGs.",
    expected: ["hello!", "my", "greetings."],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    // cleanInput should return an array of words, in lowercase
    const actual = cleanInput(input);
    // check correct length and then compare string primitives
    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});
