import { APIEndpoints } from "@databiosphere/findable-ui/lib/apis/azul/common/entities";
import { FILTER_SORT } from "@databiosphere/findable-ui/lib/common/filters/sort/config/types";
import { ANCHOR_TARGET } from "@databiosphere/findable-ui/lib/components/Links/common/entities";
import { SystemStatusBindResponseFn } from "@databiosphere/findable-ui/lib/config/entities";
import { CATALOG_DEFAULT } from "../../../app/apis/azul/anvil-cmg/common/constants";
import * as C from "../../../app/components/index";
import { buildDataDictionary } from "../../../app/viewModelBuilders/azul/anvil-cmg/common/dataDictionaryMapper/dataDictionaryMapper";
import { TABLE_OPTIONS } from "../../../app/viewModelBuilders/azul/anvil-cmg/common/dataDictionaryMapper/tableOptions";
import { bindSystemStatusResponse } from "../../../app/viewModelBuilders/azul/common/systemStatusMapper/systemStatusMapper";
import {
  AZUL_KY_OPTIONS,
  FLATTEN,
  GIT_HUB_REPO_URL,
} from "../../common/constants";
import { SiteConfig } from "../../common/entities";
import { announcements } from "./announcements/announcements";
import { authenticationConfig } from "./authentication/authentication";
import dataDictionary from "./dataDictionary/data-dictionary.json";
import { exportConfig } from "./export/export";
import { activitiesEntityConfig } from "./index/activitiesEntityConfig";
import { allStudiesEntityConfig } from "./index/allStudiesEntityConfig";
import { biosamplesEntityConfig } from "./index/biosamplesEntityConfig";
import { MY_STUDIES_CATEGORY_GROUP_CONFIG } from "./index/common/categoryGroupConfig";
import { ENTITY_ROUTE } from "./index/constants";
import { datasetsEntityConfig } from "./index/datasetsEntityConfig";
import { donorsEntityConfig } from "./index/donorsEntityConfig";
import { filesEntityConfig } from "./index/filesEntityConfig";
import { getGuidesMenuItems } from "./layout/utils";

// Template constants
const APP_TITLE = "AnVIL Data Explorer";
const DESCRIPTION =
  "Explore datasets, donors, biosamples, and files in the AnVIL Data Explorer.";
const DATA_URL = "https://service.anvil.gi.ucsc.edu";
const BROWSER_URL = "https://anvil.gi.ucsc.edu";
const PORTAL_URL = "https://anvilproject.dev.clevercanary.com";

export function makeConfig(
  browserUrl: string,
  portalUrl: string,
  dataUrl: string,
  gitHubUrl: string,
  catalog: string = CATALOG_DEFAULT
): SiteConfig {
  return {
    analytics: {
      gtmAuth: "up3ucjProssPj7Iq59W45g", // GTM environment-specific
      gtmId: "GTM-KDZF5XS",
      gtmPreview: "env-3",
    },
    appTitle: APP_TITLE,
    authentication: authenticationConfig,
    browserURL: browserUrl,
    categoryGroupConfig: MY_STUDIES_CATEGORY_GROUP_CONFIG,
    contentDir: "anvil-cmg",
    dataDictionaries: [
      {
        dataDictionary: buildDataDictionary(dataDictionary),
        path: "anvil-findability-subset",
        tableOptions: TABLE_OPTIONS,
      },
    ],
    dataSource: {
      defaultListParams: {
        size: "25",
        // Explore lists send only `size`; `sort` still orders the build-time dataset fetch in `getStaticPaths`.
        sort: "entryId",
      },
      defaultParams: {
        catalog,
      },
      url: `${dataUrl}/`,
    },
    description: DESCRIPTION,
    enableEntitiesView: true,
    entities: [
      allStudiesEntityConfig,
      datasetsEntityConfig,
      donorsEntityConfig,
      biosamplesEntityConfig,
      activitiesEntityConfig,
      filesEntityConfig,
    ],
    export: exportConfig,
    exportToTerraUrl: "https://bvdp-saturn-dev.appspot.com/",
    filterSort: { sortBy: FILTER_SORT.COUNT },
    gitHubUrl,
    kyOptions: AZUL_KY_OPTIONS,
    layout: {
      footer: {
        Branding: C.ANVILBranding({ portalURL: portalUrl }),
        navLinks: [
          {
            label: "Privacy",
            url: `${browserUrl}/privacy`,
          },
        ],
        versionInfo: true,
      },
      header: {
        announcements,
        authenticationEnabled: true,
        logo: C.ANVILExplorer({ url: `/${ENTITY_ROUTE.ALL_STUDIES}` }),
        navigation: [
          [
            { label: "Find studies", url: `/${ENTITY_ROUTE.ALL_STUDIES}` },
            {
              label: "My studies",
              // My studies' other tabs, so the link stays highlighted on them.
              selectedPatterns: [
                `^/${ENTITY_ROUTE.DONORS}`,
                `^/${ENTITY_ROUTE.BIOSAMPLES}`,
                `^/${ENTITY_ROUTE.ACTIVITIES}`,
                `^/${ENTITY_ROUTE.FILES}`,
              ],
              url: `/${ENTITY_ROUTE.DATASETS}`,
            },
          ],
          undefined,
          [
            {
              flatten: FLATTEN.XS_ONLY,
              label: "Help & Documentation",
              menuItems: [
                {
                  label: "GA Announcement",
                  url: "/ga-announcement",
                },
                {
                  label: "Guides",
                  menuItems: getGuidesMenuItems(),
                  url: "/guides",
                },
                {
                  label: "Data Dictionary",
                  url: "/data-dictionary/anvil-findability-subset",
                },
                {
                  label: "Terms of service",
                  url: "/terms-of-service",
                },
                {
                  label: "Privacy Policy",
                  url: "/privacy",
                },
                {
                  label: C.LabelIconMenuItem({ label: "Help" }),
                  target: ANCHOR_TARGET.BLANK,
                  url: `${portalUrl}/help`,
                },
              ],
              url: "",
            },
          ],
        ],
        searchEnabled: false,
        searchURL: undefined,
      },
    },
    portalURL: portalUrl,
    redirectRootToPath: `/${ENTITY_ROUTE.ALL_STUDIES}`,
    systemStatus: {
      apiPath: `${dataUrl}${APIEndpoints.INDEX_STATUS}`,
      bindResponse: <SystemStatusBindResponseFn>bindSystemStatusResponse,
    },
    themeOptions: {
      palette: {
        primary: {
          dark: "#003E76",
          main: "#035C94",
        },
      },
    },
  };
}

const config: SiteConfig = makeConfig(
  BROWSER_URL,
  PORTAL_URL,
  DATA_URL,
  GIT_HUB_REPO_URL
);

export default config;
