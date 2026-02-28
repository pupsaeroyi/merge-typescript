import { merge } from "../src/merge";

describe("merge function", () => {

  test("merge normal arrays", () => {
    const c1 = [1, 4, 7];
    const c2 = [2, 5, 8];
    const c3 = [9, 6, 3];

    expect(merge(c1, c2, c3))
      .toEqual([1,2,3,4,5,6,7,8,9]);
  });

  test("empty arrays", () => {
    expect(merge([], [], []))
      .toEqual([]);
  });

  test("negative numbers", () => {
    const c1 = [-5, -1];
    const c2 = [-3, 2];
    const c3 = [4, 0, -2];

    expect(merge(c1, c2, c3))
      .toEqual([-5,-3,-2,-1,0,2,4]);
  });

  test("different lengths", () => {
  expect(merge([1], [2,3,4], [5]))
    .toEqual([1,2,3,4,5]);
  });

  test("duplicate values", () => {
  expect(merge([1,2], [2,3], [1]))
    .toEqual([1,1,2,2,3]);
  });

  test("one empty array", () => {
  expect(merge([1,2], [], [3]))
    .toEqual([1,2,3]);
  });

});