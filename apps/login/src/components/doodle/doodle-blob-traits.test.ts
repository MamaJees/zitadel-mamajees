import { describe, expect, it } from "vitest";
import { getDoodleBlobTraits } from "./doodle-blob-traits";

describe("getDoodleBlobTraits", () => {
  it("is stable for a fixed loginName", () => {
    const a = getDoodleBlobTraits("jane.doe@mamajees.example");
    const b = getDoodleBlobTraits("jane.doe@mamajees.example");
    expect(a).toEqual(b);
    expect(a.path.length).toBeGreaterThan(10);
    expect(a.color[500]).toBeTruthy();
  });

  it("differs across identities", () => {
    const a = getDoodleBlobTraits("alice@example.com");
    const b = getDoodleBlobTraits("bob@example.com");
    expect(a.variant !== b.variant || a.eyeGap !== b.eyeGap || a.mouth !== b.mouth || a.color[500] !== b.color[500]).toBe(
      true,
    );
  });
});
