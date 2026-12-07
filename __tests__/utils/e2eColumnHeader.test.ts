import {
  columnHeaderName,
  stripSortText,
} from "../../e2e/features/common/utils";

describe("columnHeaderName", () => {
  it.each(["Dataset", "Dataset sorted ascending", "Datasetsorted descending"])(
    "matches %p",
    (text) => {
      expect(columnHeaderName("Dataset").test(text)).toBe(true);
    }
  );

  it.each(["Dataset Title", "My Dataset", "Dataset sorted"])(
    "does not match %p",
    (text) => {
      expect(columnHeaderName("Dataset").test(text)).toBe(false);
    }
  );

  it("escapes regex characters in the column name", () => {
    expect(columnHeaderName("Size (GB)").test("Size (GB)")).toBe(true);
    expect(columnHeaderName("Size (GB)").test("Size GB")).toBe(false);
  });
});

describe("stripSortText", () => {
  it.each([
    ["Dataset sorted ascending", "Dataset"],
    ["Datasetsorted descending", "Dataset"],
    ["Dataset", "Dataset"],
    ["  Dataset\nsorted ascending\n", "Dataset"],
  ])("turns %p into %p", (text, expected) => {
    expect(stripSortText(text)).toBe(expected);
  });
});
