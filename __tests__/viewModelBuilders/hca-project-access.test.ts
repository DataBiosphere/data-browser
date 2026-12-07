import { STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/constants";
import type { ProjectsResponse } from "../../app/apis/azul/hca-dcp/common/responses";
import {
  buildProjectAccess,
  buildProjectAccessibilityBadge,
} from "../../app/viewModelBuilders/azul/hca-dcp/common/viewModelBuilders";

/**
 * Creates a mock ProjectsResponse for a project with the given accessibility.
 * @param accessible - Whether the project is accessible.
 * @returns Mock ProjectsResponse.
 */
const createMockProjectsResponse = (accessible: boolean): ProjectsResponse =>
  ({
    isLoading: false,
    projects: [{ accessible }],
  }) as unknown as ProjectsResponse;

describe("buildProjectAccess", () => {
  it.each([
    [true, STATUS_CHIP_PROPS.COLOR.SUCCESS, "Granted"],
    [false, STATUS_CHIP_PROPS.COLOR.WARNING, "Required"],
  ])(
    "builds the access status chip when accessible is %s",
    (accessible, color, label) => {
      expect(
        buildProjectAccess(createMockProjectsResponse(accessible))
      ).toEqual({ color, label });
    }
  );
});

describe("buildProjectAccessibilityBadge", () => {
  it.each([
    [true, STATUS_CHIP_PROPS.COLOR.SUCCESS, "Access Granted"],
    [false, STATUS_CHIP_PROPS.COLOR.WARNING, "Access Required"],
  ])(
    "builds the access status chip when accessible is %s",
    (accessible, color, label) => {
      const response = createMockProjectsResponse(accessible);
      expect(buildProjectAccessibilityBadge(response).badgeProps).toEqual({
        color,
        label,
      });
    }
  );
});
