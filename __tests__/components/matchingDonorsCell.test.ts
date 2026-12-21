import type { SummaryResponse } from "../../app/apis/azul/anvil-cmg/common/responses";
import { MATCHING_DONORS_KIND } from "../../app/components/Index/components/MatchingDonorsCell/constants";
import { getMatchingDonors } from "../../app/components/Index/components/MatchingDonorsCell/utils";

const TITLE = "ANVIL_Test_Dataset";

const SUMMARY = {
  donorDatasets: [
    { count: 42, dataset: TITLE },
    { count: 7, dataset: "ANVIL_Other_Dataset" },
  ],
} as SummaryResponse;

describe("getMatchingDonors", () => {
  it("returns the dataset's count for a dataset the user can open", () => {
    expect(getMatchingDonors(SUMMARY, TITLE, true)).toEqual({
      count: 42,
      kind: MATCHING_DONORS_KIND.COUNT,
    });
  });

  it("returns 0 for a dataset the user can open with no entry", () => {
    expect(getMatchingDonors(SUMMARY, "ANVIL_Missing", true)).toEqual({
      count: 0,
      kind: MATCHING_DONORS_KIND.COUNT,
    });
  });

  it("returns loading for a dataset the user can open before the summary arrives", () => {
    expect(getMatchingDonors(undefined, TITLE, true)).toEqual({
      kind: MATCHING_DONORS_KIND.LOADING,
    });
  });

  it("returns hidden for a dataset the user can't open, even with an entry", () => {
    expect(getMatchingDonors(SUMMARY, TITLE, false)).toEqual({
      kind: MATCHING_DONORS_KIND.HIDDEN,
    });
  });

  it("returns hidden for a dataset the user can't open before the summary arrives", () => {
    expect(getMatchingDonors(undefined, TITLE, false)).toEqual({
      kind: MATCHING_DONORS_KIND.HIDDEN,
    });
  });
});
