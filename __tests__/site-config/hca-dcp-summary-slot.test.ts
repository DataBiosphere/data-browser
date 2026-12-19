import { ReactElement } from "react";
import { ENTITIES } from "../../site-config/hca-dcp/ma-dev/entities/entities";

interface SummaryProps {
  apiPath: string;
  entityListType: string;
}

describe("HCA summary slots", () => {
  it.each(ENTITIES.map((entity) => [entity.route, entity]))(
    "%s has a summary slot for its own route",
    (_route, entity) => {
      const slot = entity.ui?.slots?.summarySlot as ReactElement<SummaryProps>;
      expect(slot.props.entityListType).toBe(entity.route);
      expect(slot.props.apiPath).toBe("index/summary");
    }
  );
});
