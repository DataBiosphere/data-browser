import {
  ComponentConfig,
  ComponentsConfig,
} from "@databiosphere/findable-ui/lib/config/entities";
import { DatasetsResponse } from "../../../../../app/apis/azul/anvil-cmg/common/responses";
import * as C from "../../../../../app/components";
import { Stack } from "../../../../../app/components/Detail/components/AccessibilityBadge/components/Stack/stack";
import * as V from "../../../../../app/viewModelBuilders/azul/anvil-cmg/common/viewModelBuilders";

/**
 * Badge indicating dataset accessibility.
 */
export const DATASET_ACCESSIBILITY_BADGE = {
  children: [
    {
      component: C.AccessibilityBadge,
      viewBuilder: V.buildDatasetAccessibilityBadge,
    } as ComponentConfig<typeof C.AccessibilityBadge>,
  ],
  component: Stack,
} as ComponentConfig<typeof Stack>;

export const top: ComponentsConfig = [
  {
    children: [DATASET_ACCESSIBILITY_BADGE],
    component: C.ExploreBackPageHero,
    viewBuilder: V.buildDatasetHero,
  } as ComponentConfig<typeof C.ExploreBackPageHero, DatasetsResponse>,
];
