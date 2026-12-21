# Changelog

## [3.9.1](https://github.com/DataBiosphere/data-browser/compare/v3.9.0...v3.9.1) (2026-12-21)


### Bug Fixes

* drop zero-count analytics rows, merge trailing-slash pages and fix empty engagement ([#5174](https://github.com/DataBiosphere/data-browser/issues/5174)) ([#5184](https://github.com/DataBiosphere/data-browser/issues/5184)) ([dc4a6ca](https://github.com/DataBiosphere/data-browser/commit/dc4a6ca6678b96e01cee3e8ab18915dfdeae75b6))
* group analytics outbound links that differ only in letter case into one row ([#5181](https://github.com/DataBiosphere/data-browser/issues/5181)) ([#5182](https://github.com/DataBiosphere/data-browser/issues/5182)) ([37f8f7b](https://github.com/DataBiosphere/data-browser/commit/37f8f7b902537152d8ebf32c9f8e78a5d102a2eb))


### Chores

* **deps-dev:** bump semver from 7.7.4 to 7.8.6 ([#5192](https://github.com/DataBiosphere/data-browser/issues/5192)) ([79061ad](https://github.com/DataBiosphere/data-browser/commit/79061addf6e8f9fd42de05736ea1295825acbeab))
* move to Node 26 and upgrade `eslint-plugin-sonarjs` to v4 ([#5178](https://github.com/DataBiosphere/data-browser/issues/5178)) ([#5187](https://github.com/DataBiosphere/data-browser/issues/5187)) ([b46295f](https://github.com/DataBiosphere/data-browser/commit/b46295fd66af8b670a923bcc574495531d7d8308))
* upgrade findable-ui to v65 and MUI to v9 ([#5177](https://github.com/DataBiosphere/data-browser/issues/5177)) ([#5185](https://github.com/DataBiosphere/data-browser/issues/5185)) ([853d252](https://github.com/DataBiosphere/data-browser/commit/853d2525abba55417cb2364baf37ce92e2e38307))
* upgrade findable-ui to v66 ([#5190](https://github.com/DataBiosphere/data-browser/issues/5190)) ([#5191](https://github.com/DataBiosphere/data-browser/issues/5191)) ([2d44b1b](https://github.com/DataBiosphere/data-browser/commit/2d44b1b978dafcd217d453795de83467fe2ae201))
* upgrade findable-ui to v67 ([#5193](https://github.com/DataBiosphere/data-browser/issues/5193)) ([#5194](https://github.com/DataBiosphere/data-browser/issues/5194)) ([1b5032f](https://github.com/DataBiosphere/data-browser/commit/1b5032fc4845bb71ae236b10d43244a5f6e7c7d9))


### Tests

* move the AnVIL export alignment check into a `toHaveAlignedExportSections` matcher ([#5186](https://github.com/DataBiosphere/data-browser/issues/5186)) ([#5189](https://github.com/DataBiosphere/data-browser/issues/5189)) ([6013842](https://github.com/DataBiosphere/data-browser/commit/6013842986b0ad53fe8d49547085360e020223cd))

## [3.9.0](https://github.com/DataBiosphere/data-browser/compare/v3.8.1...v3.9.0) (2026-12-10)


### Features

* add the "Working with tabular big data" guide to the AnVIL Data Explorer ([#5158](https://github.com/DataBiosphere/data-browser/issues/5158)) ([#5159](https://github.com/DataBiosphere/data-browser/issues/5159)) ([173b999](https://github.com/DataBiosphere/data-browser/commit/173b99912ce70b5af17e3bbeef455b8bd533b2da))
* build the explore breadcrumbs from findable-ui's explore list ([#5046](https://github.com/DataBiosphere/data-browser/issues/5046)) ([#5047](https://github.com/DataBiosphere/data-browser/issues/5047)) ([dd36ae7](https://github.com/DataBiosphere/data-browser/commit/dd36ae7e5747cff3a92e7a3e7afb322eae5166fd))
* display warning when exporting large AnVIL datasets ([#4953](https://github.com/DataBiosphere/data-browser/issues/4953)) ([#4992](https://github.com/DataBiosphere/data-browser/issues/4992)) ([123b167](https://github.com/DataBiosphere/data-browser/commit/123b16762cb79fbb6e6d59c0847432218e7b2101))


### Bug Fixes

* apply `click_url_regex` to the analytics event charts ([#5167](https://github.com/DataBiosphere/data-browser/issues/5167)) ([#5170](https://github.com/DataBiosphere/data-browser/issues/5170)) ([d856d83](https://github.com/DataBiosphere/data-browser/commit/d856d832ce337db63311f0757022ea6bbcaae31a))
* clear the `glob` security alert with scoped overrides on jest 29 ([#5162](https://github.com/DataBiosphere/data-browser/issues/5162)) ([#5176](https://github.com/DataBiosphere/data-browser/issues/5176)) ([6970d3b](https://github.com/DataBiosphere/data-browser/commit/6970d3b11012e36a3b0145f75f8ad2427609c0a2))
* clear the `minimatch` alert by re-locking two copies to 11.0.12 ([#5161](https://github.com/DataBiosphere/data-browser/issues/5161)) ([#5179](https://github.com/DataBiosphere/data-browser/issues/5179)) ([6629cc7](https://github.com/DataBiosphere/data-browser/commit/6629cc7d7671b0af7e8b6250d34deb0717a56d68))
* clear the `minimatch` and `esbuild` security alerts with scoped overrides ([#5116](https://github.com/DataBiosphere/data-browser/issues/5116)) ([e13fca0](https://github.com/DataBiosphere/data-browser/commit/e13fca0d7c4f610d599fd3576b8fb72ccdb60e49))
* fail the analytics run on a GA4 query error instead of reporting 0 ([#5150](https://github.com/DataBiosphere/data-browser/issues/5150)) ([#5153](https://github.com/DataBiosphere/data-browser/issues/5153)) ([03b163d](https://github.com/DataBiosphere/data-browser/commit/03b163d2d879be21f33a763ad589bdb702666359))
* pad the "Export" and "Download" sections on AnVIL export pages at mobile width ([#5164](https://github.com/DataBiosphere/data-browser/issues/5164)) ([#5165](https://github.com/DataBiosphere/data-browser/issues/5165)) ([ccc6ec5](https://github.com/DataBiosphere/data-browser/commit/ccc6ec5caaa374d734c2e7cbb01d7dbf444a3631))
* remove the doubled gap before the analytics toggletip and escape quotes in `escapeHtml` ([#5034](https://github.com/DataBiosphere/data-browser/issues/5034)) ([#5169](https://github.com/DataBiosphere/data-browser/issues/5169)) ([597ef1a](https://github.com/DataBiosphere/data-browser/commit/597ef1a347456c53de00f6558a6345e6c4d41175))
* show "N/A" on analytics event cards with no prior month, and list each outbound link once ([#5175](https://github.com/DataBiosphere/data-browser/issues/5175)) ([0f0a11c](https://github.com/DataBiosphere/data-browser/commit/0f0a11c2dd15165db55f74861d3e4e373bbd4b7e))
* update `cross-spawn`, `ws` and `terser` to clear their security alerts ([#5156](https://github.com/DataBiosphere/data-browser/issues/5156)) ([ee3956f](https://github.com/DataBiosphere/data-browser/commit/ee3956fc691c10e3694530a4fdbcbb01b04ed998))
* update `csv-parse` to 7.0.3 to clear its security alert ([#5115](https://github.com/DataBiosphere/data-browser/issues/5115)) ([f33e8fb](https://github.com/DataBiosphere/data-browser/commit/f33e8fb13c3f4e124b82f379295de93b03deed3d))


### Chores

* move Dependabot to monthly updates, one per pull request ([#5060](https://github.com/DataBiosphere/data-browser/issues/5060)) ([a64d2e9](https://github.com/DataBiosphere/data-browser/commit/a64d2e91b050c5dca40c06fb85a87b19363afe47))
* point Dependabot npm updates at the repo root and add other manifests ([#4979](https://github.com/DataBiosphere/data-browser/issues/4979)) ([#5052](https://github.com/DataBiosphere/data-browser/issues/5052)) ([e9f07c0](https://github.com/DataBiosphere/data-browser/commit/e9f07c0b6e22892f089edb6052e20a7723597fd5))
* raise the Dependabot pull request limit to 100 and drop the default assignee ([#5138](https://github.com/DataBiosphere/data-browser/issues/5138)) ([#5146](https://github.com/DataBiosphere/data-browser/issues/5146)) ([9e4d574](https://github.com/DataBiosphere/data-browser/commit/9e4d574932b89fb267a81a93044bddf7cb9d8d30))
* remove six unused npm dependencies and replace `@testing-library/jest-dom` ([#5166](https://github.com/DataBiosphere/data-browser/issues/5166)) ([#5168](https://github.com/DataBiosphere/data-browser/issues/5168)) ([174c48e](https://github.com/DataBiosphere/data-browser/commit/174c48e89df6092ac4b599102a09b653d2d521bc))
* replace `esrun` with `tsx` ([#5136](https://github.com/DataBiosphere/data-browser/issues/5136)) ([#5160](https://github.com/DataBiosphere/data-browser/issues/5160)) ([3fa87c9](https://github.com/DataBiosphere/data-browser/commit/3fa87c9ed4744103ec254a318ddea8d9086f0834))
* spell Dependabot's assignee as `NoopDog` in `.github/dependabot.yml` ([#5118](https://github.com/DataBiosphere/data-browser/issues/5118)) ([#5119](https://github.com/DataBiosphere/data-browser/issues/5119)) ([41960ed](https://github.com/DataBiosphere/data-browser/commit/41960ed7ae341fc6373a95a32272a5f21c9c0a6f))
* update certifi, pyasn1 and oauthlib in the analytics environment ([#5037](https://github.com/DataBiosphere/data-browser/issues/5037)) ([#5053](https://github.com/DataBiosphere/data-browser/issues/5053)) ([2933f24](https://github.com/DataBiosphere/data-browser/commit/2933f24c0f29ba0bed68bb3249dfab157e79c0f7))
* update the anvil explorer and hca data explorer analytics reports to november 2026 ([#5147](https://github.com/DataBiosphere/data-browser/issues/5147)) ([#5148](https://github.com/DataBiosphere/data-browser/issues/5148)) ([3786443](https://github.com/DataBiosphere/data-browser/commit/3786443ce7ae4a05bf5ecb391aa31b6eefbc7949))
* upgrade @databiosphere/findable-ui to v63.0.0 ([#5043](https://github.com/DataBiosphere/data-browser/issues/5043)) ([#5045](https://github.com/DataBiosphere/data-browser/issues/5045)) ([f1261d1](https://github.com/DataBiosphere/data-browser/commit/f1261d1f1b54126a156208a8b14cd930fba58d30))
* upgrade findable-ui to v64 ([#5137](https://github.com/DataBiosphere/data-browser/issues/5137)) ([#5163](https://github.com/DataBiosphere/data-browser/issues/5163)) ([f4a441b](https://github.com/DataBiosphere/data-browser/commit/f4a441b75f9fb429e7b0aa2362e299bcc0e4992e))


### Code Refactoring

* build the hca cookie banner's dark-background outline button locally ([#5038](https://github.com/DataBiosphere/data-browser/issues/5038)) ([5b967fa](https://github.com/DataBiosphere/data-browser/commit/5b967fae95a29970c5a9599dcbd6005cc09c79b3))
* build the HCA cookie banner's dark-background outline button locally ([#5038](https://github.com/DataBiosphere/data-browser/issues/5038)) ([#5044](https://github.com/DataBiosphere/data-browser/issues/5044)) ([5b967fa](https://github.com/DataBiosphere/data-browser/commit/5b967fae95a29970c5a9599dcbd6005cc09c79b3))


### Tests

* fix the flaky webkit run of the anvil filter navigation playwright test ([#5054](https://github.com/DataBiosphere/data-browser/issues/5054)) ([#5055](https://github.com/DataBiosphere/data-browser/issues/5055)) ([c671d4c](https://github.com/DataBiosphere/data-browser/commit/c671d4c5492855260cb2d3eaa997ffb8d1240629))
* make the AnVIL e2e tests assert where `sonarjs/assertions-in-tests` can see it ([#5151](https://github.com/DataBiosphere/data-browser/issues/5151)) ([#5157](https://github.com/DataBiosphere/data-browser/issues/5157)) ([bd9d209](https://github.com/DataBiosphere/data-browser/commit/bd9d2096e7a8428a8f4a13ffdae03975ac41339e))


### Continuous Integration

* read the Node version from `.nvmrc` in GitHub workflows and deploy scripts ([#4919](https://github.com/DataBiosphere/data-browser/issues/4919)) ([#4921](https://github.com/DataBiosphere/data-browser/issues/4921)) ([76a157e](https://github.com/DataBiosphere/data-browser/commit/76a157e07e5ebc296d485b568ae9cac24fd993e3))

## [3.8.1](https://github.com/DataBiosphere/data-browser/compare/v3.8.0...v3.8.1) (2026-11-18)


### Bug Fixes

* draw analytics charts in inter and fetch their data without waiting for chart.js ([#5033](https://github.com/DataBiosphere/data-browser/issues/5033)) ([#5035](https://github.com/DataBiosphere/data-browser/issues/5035)) ([e7ab773](https://github.com/DataBiosphere/data-browser/commit/e7ab7739c0ae3cda630e57e52e8af8398155df88))


### Chores

* update default catalog to anvil16 ([#5040](https://github.com/DataBiosphere/data-browser/issues/5040)) ([#5041](https://github.com/DataBiosphere/data-browser/issues/5041)) ([14e229e](https://github.com/DataBiosphere/data-browser/commit/14e229e853e2c45213d64e5b311ccd643104b1ef))

## [3.8.0](https://github.com/DataBiosphere/data-browser/compare/v3.7.0...v3.8.0) (2026-11-11)


### Features

* [anvil dx] add nih ras ial2 account linking recertification banner ([#5012](https://github.com/DataBiosphere/data-browser/issues/5012)) ([#5013](https://github.com/DataBiosphere/data-browser/issues/5013)) ([6456e79](https://github.com/DataBiosphere/data-browser/commit/6456e79adea8b8e123e410192ce41a2b3893f576))
* link the BDC-SB export page to Velsera behind a feature flag ([#5027](https://github.com/DataBiosphere/data-browser/issues/5027)) ([#5030](https://github.com/DataBiosphere/data-browser/issues/5030)) ([67c9b30](https://github.com/DataBiosphere/data-browser/commit/67c9b30dac7eff803e344f07361cf2fbd7317804))
* move the floating support button under the help & documentation header menu ([#5018](https://github.com/DataBiosphere/data-browser/issues/5018)) ([#5019](https://github.com/DataBiosphere/data-browser/issues/5019)) ([164118c](https://github.com/DataBiosphere/data-browser/commit/164118c05ec3e2060091cbabfb2128276668a911))
* retry azul apis only when retry-after value is specified ([#4561](https://github.com/DataBiosphere/data-browser/issues/4561)) ([#4993](https://github.com/DataBiosphere/data-browser/issues/4993)) ([de5424c](https://github.com/DataBiosphere/data-browser/commit/de5424cefcddcc479191896c61bc4fbf7ea9d8ff))


### Bug Fixes

* analytics pages: render header logo in html, fix anvil logo, load released css ([#5003](https://github.com/DataBiosphere/data-browser/issues/5003)) ([#5010](https://github.com/DataBiosphere/data-browser/issues/5010)) ([e584d3a](https://github.com/DataBiosphere/data-browser/commit/e584d3aa85cc75341cd8f2c82640a4f15c2b8f0b))
* move analytics stat-card tooltips to findable-ui 60's tooltip and toggletip patterns ([#5020](https://github.com/DataBiosphere/data-browser/issues/5020)) ([#5024](https://github.com/DataBiosphere/data-browser/issues/5024)) ([67ddf1e](https://github.com/DataBiosphere/data-browser/commit/67ddf1ea8464b25d13993d3e512e2cfcf6352fd1))


### Chores

* playwright ci fails on ubuntu-latest (now ubuntu 26.04) ([#4996](https://github.com/DataBiosphere/data-browser/issues/4996)) ([#4997](https://github.com/DataBiosphere/data-browser/issues/4997)) ([905f040](https://github.com/DataBiosphere/data-browser/commit/905f0402fb29dbe7274b391a1133a09a2133db73))
* remove the unused supportrequest re-export from app/components/index.tsx ([#5015](https://github.com/DataBiosphere/data-browser/issues/5015)) ([#5016](https://github.com/DataBiosphere/data-browser/issues/5016)) ([a7af4bc](https://github.com/DataBiosphere/data-browser/commit/a7af4bc7a513dc48d4f2b61237a0583834dfc2f5))
* upgrade @databiosphere/findable-ui to v58.0.0 ([#5008](https://github.com/DataBiosphere/data-browser/issues/5008)) ([#5009](https://github.com/DataBiosphere/data-browser/issues/5009)) ([4c2cb7a](https://github.com/DataBiosphere/data-browser/commit/4c2cb7aa4baf79b725396f70c5347d50440f1c27))
* upgrade @databiosphere/findable-ui to v60.0.0 and remove react-dropzone ([#5017](https://github.com/DataBiosphere/data-browser/issues/5017)) ([#5021](https://github.com/DataBiosphere/data-browser/issues/5021)) ([8ebc978](https://github.com/DataBiosphere/data-browser/commit/8ebc978ef95583c57d7894ef78639b157c0cbd08))
* upgrade @databiosphere/findable-ui to v61.0.0 ([#5031](https://github.com/DataBiosphere/data-browser/issues/5031)) ([#5032](https://github.com/DataBiosphere/data-browser/issues/5032)) ([0dad587](https://github.com/DataBiosphere/data-browser/commit/0dad58713b0d1fa96e73f833cd775ad82c103ba7))
* upgrade next.js and its packages to a release with the security fix ([#5002](https://github.com/DataBiosphere/data-browser/issues/5002)) ([#5007](https://github.com/DataBiosphere/data-browser/issues/5007)) ([31a0575](https://github.com/DataBiosphere/data-browser/commit/31a057570c81c7d0f00db3ca5ed23a4916067b23))


### Code Refactoring

* replace findable button wrappers with mui button ([#4994](https://github.com/DataBiosphere/data-browser/issues/4994)) ([#4995](https://github.com/DataBiosphere/data-browser/issues/4995)) ([3ce7c89](https://github.com/DataBiosphere/data-browser/commit/3ce7c896f888bfee9da1dac9e956377e1ba81434))


### Performance Improvements

* defer chart.js and load inter without blocking first paint on analytics pages ([#5025](https://github.com/DataBiosphere/data-browser/issues/5025)) ([#5026](https://github.com/DataBiosphere/data-browser/issues/5026)) ([764167a](https://github.com/DataBiosphere/data-browser/commit/764167a9f94282d9b64e3932324a410e2c23edd1))

## [3.7.0](https://github.com/DataBiosphere/data-browser/compare/v3.6.0...v3.7.0) (2026-10-13)


### Features

* reorganize anvil activities index columns with consolidated identity column ([#4965](https://github.com/DataBiosphere/data-browser/issues/4965)) ([#4982](https://github.com/DataBiosphere/data-browser/issues/4982)) ([cc3ffd4](https://github.com/DataBiosphere/data-browser/commit/cc3ffd4a0b9d2bbe06aab5e36dc645ae441912f7))
* reorganize anvil biosamples index columns with consolidated identity column ([#4964](https://github.com/DataBiosphere/data-browser/issues/4964)) ([#4981](https://github.com/DataBiosphere/data-browser/issues/4981)) ([bffac41](https://github.com/DataBiosphere/data-browser/commit/bffac418094d743b73831788b37a2bad0415b36f))
* reorganize anvil datasets index columns with consolidated identity column ([#4962](https://github.com/DataBiosphere/data-browser/issues/4962)) ([#4976](https://github.com/DataBiosphere/data-browser/issues/4976)) ([de7439e](https://github.com/DataBiosphere/data-browser/commit/de7439ee3e19fcfea6a1416b40c9d8d11661a1b7))
* reorganize anvil donors index columns with consolidated identity column ([#4963](https://github.com/DataBiosphere/data-browser/issues/4963)) ([#4980](https://github.com/DataBiosphere/data-browser/issues/4980)) ([d23a34e](https://github.com/DataBiosphere/data-browser/commit/d23a34ee029fee7d73b256a0713ca7cee369fb95))
* reorganize anvil files index columns with consolidated identity column ([#4966](https://github.com/DataBiosphere/data-browser/issues/4966)) ([#4983](https://github.com/DataBiosphere/data-browser/issues/4983)) ([d80530d](https://github.com/DataBiosphere/data-browser/commit/d80530d824027289db2a0e53b2fc346b9793b6fd))
* restore a sortable size column on the anvil files index ([#4986](https://github.com/DataBiosphere/data-browser/issues/4986)) ([#4989](https://github.com/DataBiosphere/data-browser/issues/4989)) ([8a18356](https://github.com/DataBiosphere/data-browser/commit/8a1835678608a6a1b570066a4b4891d1380f74df))


### Bug Fixes

* generalize access-request service classification and stat cards in analytics template ([#4922](https://github.com/DataBiosphere/data-browser/issues/4922)) ([#4930](https://github.com/DataBiosphere/data-browser/issues/4930)) ([8f16702](https://github.com/DataBiosphere/data-browser/commit/8f16702a2d38143271b279adaf744061253abe22))
* list each value once in aggregated cells such as anvil data modality ([#4961](https://github.com/DataBiosphere/data-browser/issues/4961)) ([#4968](https://github.com/DataBiosphere/data-browser/issues/4968)) ([85b1078](https://github.com/DataBiosphere/data-browser/commit/85b107885a42e0d263816c7e53e84784559ebae1))
* list each value once in hca aggregated donor organism age cells ([#4969](https://github.com/DataBiosphere/data-browser/issues/4969)) ([#4985](https://github.com/DataBiosphere/data-browser/issues/4985)) ([de29da4](https://github.com/DataBiosphere/data-browser/commit/de29da47e2282544c5dfbda938703aff02248e91))
* point AnVIL dev and tempdev BROWSER_URL at the hosts that serve them ([#4937](https://github.com/DataBiosphere/data-browser/issues/4937)) ([#4938](https://github.com/DataBiosphere/data-browser/issues/4938)) ([2820f37](https://github.com/DataBiosphere/data-browser/commit/2820f37c6b0a3916f88ab10875e33c15ef9c6512))
* refresh anvil diagnosis term names and name orphanet ids ([#4971](https://github.com/DataBiosphere/data-browser/issues/4971)) ([#4972](https://github.com/DataBiosphere/data-browser/issues/4972)) ([6bf5852](https://github.com/DataBiosphere/data-browser/commit/6bf5852591795bf3fa3ee0e4533fa6fd2df78f5a))
* remove nih ras banner from the anvil data explorer ([#4940](https://github.com/DataBiosphere/data-browser/issues/4940)) ([#4941](https://github.com/DataBiosphere/data-browser/issues/4941)) ([4a3b783](https://github.com/DataBiosphere/data-browser/commit/4a3b783159ce38ccc12e0ba0d0d5426415633644))
* request projects with size 50 to satisfy Azul's cap ([#4955](https://github.com/DataBiosphere/data-browser/issues/4955)) ([#4956](https://github.com/DataBiosphere/data-browser/issues/4956)) ([69a2d14](https://github.com/DataBiosphere/data-browser/commit/69a2d1452d96e21b2731a3369401e5a444527237))


### Chores

* cap static analytics detail exports at top-n rows ([#4924](https://github.com/DataBiosphere/data-browser/issues/4924)) ([#4932](https://github.com/DataBiosphere/data-browser/issues/4932)) ([96ae008](https://github.com/DataBiosphere/data-browser/commit/96ae008ae7c7be455376676708475c6b978b8447))
* **deps-dev:** bump picomatch from 2.3.1 to 2.3.2 in /files ([#4730](https://github.com/DataBiosphere/data-browser/issues/4730)) ([3edc29b](https://github.com/DataBiosphere/data-browser/commit/3edc29b57ca2b4fd928d608a0cd89e30d3c2391d))
* **deps:** bump urllib3 from 2.7.0 to 2.8.0 in /analytics ([#4957](https://github.com/DataBiosphere/data-browser/issues/4957)) ([b8051f3](https://github.com/DataBiosphere/data-browser/commit/b8051f3bdbeaa80c65ec9fecbadb9b7c07f90a7d))
* **deps:** bump yaml from 2.2.2 to 2.8.3 in /.gitlab ([#4732](https://github.com/DataBiosphere/data-browser/issues/4732)) ([013532c](https://github.com/DataBiosphere/data-browser/commit/013532c99228131763cad50633b69c03cd454ce2))
* extend ruff rule selection for the analytics package ([#4942](https://github.com/DataBiosphere/data-browser/issues/4942)) ([#4943](https://github.com/DataBiosphere/data-browser/issues/4943)) ([9c96747](https://github.com/DataBiosphere/data-browser/commit/9c96747f16f46159308891d643664009ac8b404f))
* override eslint-plugin-sonarjs minimatch to clear high alert ([#4977](https://github.com/DataBiosphere/data-browser/issues/4977)) ([#4978](https://github.com/DataBiosphere/data-browser/issues/4978)) ([dac1883](https://github.com/DataBiosphere/data-browser/commit/dac1883638cc85a130b2e0003f93213b0051f1e8))
* upgrade @databiosphere/findable-ui to v57.0.0 ([#4970](https://github.com/DataBiosphere/data-browser/issues/4970)) ([#4973](https://github.com/DataBiosphere/data-browser/issues/4973)) ([ef048dc](https://github.com/DataBiosphere/data-browser/commit/ef048dcb7ba65379ca40bd344ec2421f99da19d8))
* use uv and ruff for analytics reporting ([#4934](https://github.com/DataBiosphere/data-browser/issues/4934)) ([#4936](https://github.com/DataBiosphere/data-browser/issues/4936)) ([e738381](https://github.com/DataBiosphere/data-browser/commit/e738381daa79d18f0eb34732bfde525abf6f90b9))


### Code Refactoring

* consolidate stat-card markup in static analytics template ([#4923](https://github.com/DataBiosphere/data-browser/issues/4923)) ([#4931](https://github.com/DataBiosphere/data-browser/issues/4931)) ([9caac18](https://github.com/DataBiosphere/data-browser/commit/9caac18b7b591e164e89fb38ed59e9cfb13fee2f))

## [3.6.0](https://github.com/DataBiosphere/data-browser/compare/v3.5.0...v3.6.0) (2026-08-20)


### Features

* limit analytics package to static site reports and remove unnecessary requirements ([#4912](https://github.com/DataBiosphere/data-browser/issues/4912)) ([#4926](https://github.com/DataBiosphere/data-browser/issues/4926)) ([e49d6f6](https://github.com/DataBiosphere/data-browser/commit/e49d6f6b0e201fc5af29ae562dc83ab24f9f4bde))
* support excluding anomalous dates from static analytics reports ([#4907](https://github.com/DataBiosphere/data-browser/issues/4907)) ([#4908](https://github.com/DataBiosphere/data-browser/issues/4908)) ([a8f1fb3](https://github.com/DataBiosphere/data-browser/commit/a8f1fb398205213aa661ae208ea86a1099c84d28))


### Bug Fixes

* drop stale samples id from schema.org project fixture ([#4928](https://github.com/DataBiosphere/data-browser/issues/4928)) ([4e3a131](https://github.com/DataBiosphere/data-browser/commit/4e3a1318ca57004143440c5c43d6fa5ca044159d))
* remove references to sampleId field removed from Azul backend ([eff6b5a](https://github.com/DataBiosphere/data-browser/commit/eff6b5ab9ac36e2d915f4fef29b22a6decfd3280))
* remove stale specimens id from aggregated response type ([#4928](https://github.com/DataBiosphere/data-browser/issues/4928)) ([9f2f3df](https://github.com/DataBiosphere/data-browser/commit/9f2f3dffc5a030fc083070761b41cbbf9cf80078))


### Chores

* retire legacy analytics generators ([#4910](https://github.com/DataBiosphere/data-browser/issues/4910), [#4911](https://github.com/DataBiosphere/data-browser/issues/4911)) ([#4925](https://github.com/DataBiosphere/data-browser/issues/4925)) ([37ef4e2](https://github.com/DataBiosphere/data-browser/commit/37ef4e26c2124e141754258e34b925a1026a7e49))
* track .nvmrc in the repo (follow-up from [#4876](https://github.com/DataBiosphere/data-browser/issues/4876)) ([#4917](https://github.com/DataBiosphere/data-browser/issues/4917)) ([#4918](https://github.com/DataBiosphere/data-browser/issues/4918)) ([0eb97ee](https://github.com/DataBiosphere/data-browser/commit/0eb97ee1a657d149d22d6005879a1ddcc6a306e5))
* update analytics to July 2026 ([#4905](https://github.com/DataBiosphere/data-browser/issues/4905)) ([#4906](https://github.com/DataBiosphere/data-browser/issues/4906)) ([f51b1f1](https://github.com/DataBiosphere/data-browser/commit/f51b1f12033802431bbd79945af534757cf40e01))
* update default catalog to anvil15 ([#4902](https://github.com/DataBiosphere/data-browser/issues/4902)) ([#4935](https://github.com/DataBiosphere/data-browser/issues/4935)) ([f92dc58](https://github.com/DataBiosphere/data-browser/commit/f92dc586ed0a9f9fbd84518aeb4eb9b36c889368))


### Code Refactoring

* avoid star-imports in analytics package ([#4927](https://github.com/DataBiosphere/data-browser/issues/4927)) ([#4933](https://github.com/DataBiosphere/data-browser/issues/4933)) ([4909c28](https://github.com/DataBiosphere/data-browser/commit/4909c2879a42bd38dfb5ed163ad871bf6011aebe))


### Continuous Integration

* pin github actions by commit sha at current versions ([#4893](https://github.com/DataBiosphere/data-browser/issues/4893)) ([fe39abd](https://github.com/DataBiosphere/data-browser/commit/fe39abd1628742d9cda8d549b15883e8acf483b5))
* pin github actions by commit sha at current versions ([#4894](https://github.com/DataBiosphere/data-browser/issues/4894)) ([fe39abd](https://github.com/DataBiosphere/data-browser/commit/fe39abd1628742d9cda8d549b15883e8acf483b5))
* upgrade release-please-action from v4 to v5 ([#4890](https://github.com/DataBiosphere/data-browser/issues/4890)) ([c824f63](https://github.com/DataBiosphere/data-browser/commit/c824f6339c545be751499004c24e9eea1a510b69))
* upgrade release-please-action from v4 to v5 ([#4891](https://github.com/DataBiosphere/data-browser/issues/4891)) ([c824f63](https://github.com/DataBiosphere/data-browser/commit/c824f6339c545be751499004c24e9eea1a510b69))

## [3.5.0](https://github.com/DataBiosphere/data-browser/compare/v3.4.1...v3.5.0) (2026-07-01)


### Features

* add access metrics section to HCA analytics report ([#4880](https://github.com/DataBiosphere/data-browser/issues/4880)) ([15813b6](https://github.com/DataBiosphere/data-browser/commit/15813b6fd3d0eb407a8637f96502720e5ac0047d))


### Chores

* prettier-ignore tsconfig.json so next build reformatting doesn't fail check-format ([#4885](https://github.com/DataBiosphere/data-browser/issues/4885)) ([#4886](https://github.com/DataBiosphere/data-browser/issues/4886)) ([afa4f46](https://github.com/DataBiosphere/data-browser/commit/afa4f469f87660d2551817b015aa5fd1f2fd4754))
* replace Zendesk FAB with help page link for HCA DCP ([#4882](https://github.com/DataBiosphere/data-browser/issues/4882)) ([9de27e3](https://github.com/DataBiosphere/data-browser/commit/9de27e347b66ee02284c94cacd2c0424ceb42d36))
* replace zendesk support form with anvil portal help link ([#4873](https://github.com/DataBiosphere/data-browser/issues/4873)) ([ae4261a](https://github.com/DataBiosphere/data-browser/commit/ae4261ace6afd2dd29d6e4dad0322243098c1b4a))
* replace zendesk support form with anvil portal help link [#4872](https://github.com/DataBiosphere/data-browser/issues/4872) ([ae4261a](https://github.com/DataBiosphere/data-browser/commit/ae4261ace6afd2dd29d6e4dad0322243098c1b4a))
* update default catalog to anvil14 ([#4887](https://github.com/DataBiosphere/data-browser/issues/4887)) ([915dc1c](https://github.com/DataBiosphere/data-browser/commit/915dc1c3357e3fd46f55b04e0f491830762c3c40))
* update default catalog to anvil14 [#4883](https://github.com/DataBiosphere/data-browser/issues/4883) ([915dc1c](https://github.com/DataBiosphere/data-browser/commit/915dc1c3357e3fd46f55b04e0f491830762c3c40))
* upgrade to next.js 16 + new findable-ui major (phase 2 from findable-ui[#952](https://github.com/DataBiosphere/data-browser/issues/952)) ([#4876](https://github.com/DataBiosphere/data-browser/issues/4876)) ([#4878](https://github.com/DataBiosphere/data-browser/issues/4878)) ([4044a02](https://github.com/DataBiosphere/data-browser/commit/4044a02196dd502830c94733b97e1c1c4d3913da))


### Code Refactoring

* render view-builder components as jsx elements instead of plain function calls (rules-of-hooks) ([#4877](https://github.com/DataBiosphere/data-browser/issues/4877)) ([#4884](https://github.com/DataBiosphere/data-browser/issues/4884)) ([7c33510](https://github.com/DataBiosphere/data-browser/commit/7c335107029ad56824f7ed50515935e2272afd2e))

## [3.4.1](https://github.com/DataBiosphere/data-browser/compare/v3.4.0...v3.4.1) (2026-06-25)


### Chores

* make dcp60 the default catalog on hca ([#4871](https://github.com/DataBiosphere/data-browser/issues/4871)) ([a0e9d87](https://github.com/DataBiosphere/data-browser/commit/a0e9d874549e471e31114989252a888a61df086b))
* make dcp60 the default catalog on hca [#4869](https://github.com/DataBiosphere/data-browser/issues/4869) ([a0e9d87](https://github.com/DataBiosphere/data-browser/commit/a0e9d874549e471e31114989252a888a61df086b))
* update analytics to May 2026 ([#4860](https://github.com/DataBiosphere/data-browser/issues/4860)) ([310ff43](https://github.com/DataBiosphere/data-browser/commit/310ff43971f3e9b979e969c8636e3d53b26ee549))

## [3.4.0](https://github.com/DataBiosphere/data-browser/compare/v3.3.0...v3.4.0) (2026-06-04)


### Features

* add bot traffic filtering and engaged sessions metric to static analytics ([#4838](https://github.com/DataBiosphere/data-browser/issues/4838)) ([3950183](https://github.com/DataBiosphere/data-browser/commit/3950183e786d636b387228c4be4be9879627da9f))


### Bug Fixes

* hca-dcp matrices tab honours project access gating ([#4858](https://github.com/DataBiosphere/data-browser/issues/4858)) ([#4859](https://github.com/DataBiosphere/data-browser/issues/4859)) ([aaaddc5](https://github.com/DataBiosphere/data-browser/commit/aaaddc510034f703fce93409787f60aa64712ef3))


### Chores

* disable duos access request option for anvil datasets ([#4855](https://github.com/DataBiosphere/data-browser/issues/4855)) ([#4856](https://github.com/DataBiosphere/data-browser/issues/4856)) ([4d15705](https://github.com/DataBiosphere/data-browser/commit/4d15705a3aaa83bdd99ddee7133ee317ed8f1a64))

## [3.3.0](https://github.com/DataBiosphere/data-browser/compare/v3.2.0...v3.3.0) (2026-05-26)


### Features

* [anvil dx] add anvil datasets to google datasets catalog ([#4807](https://github.com/DataBiosphere/data-browser/issues/4807)) ([#4831](https://github.com/DataBiosphere/data-browser/issues/4831)) ([4087b5c](https://github.com/DataBiosphere/data-browser/commit/4087b5c2cda49d340572c43b8c3694fd517fb71f))
* [lungmap] add lungmap projects to google datasets catalog ([#4808](https://github.com/DataBiosphere/data-browser/issues/4808)) ([#4832](https://github.com/DataBiosphere/data-browser/issues/4832)) ([646bea7](https://github.com/DataBiosphere/data-browser/commit/646bea7a0b388fcb6284d0d66e29ddb03ce5f41b))
* implement authorization code flow for anvil prod (anvil-cmg/prod) ([#4851](https://github.com/DataBiosphere/data-browser/issues/4851)) ([#4852](https://github.com/DataBiosphere/data-browser/issues/4852)) ([690bd78](https://github.com/DataBiosphere/data-browser/commit/690bd78c802f92bfc9ea613d28c2f7f809089fdc))
* implement authorization code flow for hca prod (ma-prod) ([#4850](https://github.com/DataBiosphere/data-browser/issues/4850)) ([#4853](https://github.com/DataBiosphere/data-browser/issues/4853)) ([381848c](https://github.com/DataBiosphere/data-browser/commit/381848c95317c296784bbb05434d7b1015c60af5))


### Chores

* [hca dcp] clean up unused dev/cc-ma-dev site-configs, relocate makeconfig to ma-dev ([#4820](https://github.com/DataBiosphere/data-browser/issues/4820)) ([#4826](https://github.com/DataBiosphere/data-browser/issues/4826)) ([4aee494](https://github.com/DataBiosphere/data-browser/commit/4aee494f4ebf4f4351a2450fdba2744a5cebad28))
* [hca dcp] refresh cellxgene → hca project mapping ([#4847](https://github.com/DataBiosphere/data-browser/issues/4847)) ([#4849](https://github.com/DataBiosphere/data-browser/issues/4849)) ([b8be871](https://github.com/DataBiosphere/data-browser/commit/b8be87149c10c1d6474201eb0adec399e6c21102))

## [3.2.0](https://github.com/DataBiosphere/data-browser/compare/v3.1.0...v3.2.0) (2026-05-21)


### Features

* [anvil explorer] collapsible registration completion reminder ([#4816](https://github.com/DataBiosphere/data-browser/issues/4816)) ([#4845](https://github.com/DataBiosphere/data-browser/issues/4845)) ([2332675](https://github.com/DataBiosphere/data-browser/commit/233267588bf5275aaf68f1760a7f51abfda8e9ba))
* [hca dcp] add hca projects to google datasets catalog ([#4806](https://github.com/DataBiosphere/data-browser/issues/4806)) ([#4829](https://github.com/DataBiosphere/data-browser/issues/4829)) ([d6d2b4c](https://github.com/DataBiosphere/data-browser/commit/d6d2b4c517880b4b7e4c7b7b77d30526e5837240))
* [hca dcp] implement authorization code flow with azul for hca dcp dev ([#4805](https://github.com/DataBiosphere/data-browser/issues/4805)) ([#4819](https://github.com/DataBiosphere/data-browser/issues/4819)) ([3735659](https://github.com/DataBiosphere/data-browser/commit/3735659cfad093cef95524d41086324d1789234b))
* [lungmap] add open graph and twitter meta tags ([#4798](https://github.com/DataBiosphere/data-browser/issues/4798)) ([#4827](https://github.com/DataBiosphere/data-browser/issues/4827)) ([8712bb3](https://github.com/DataBiosphere/data-browser/commit/8712bb3eea28eb0391e78e0638a9baeb7462eb24))
* add monthly trend charts for export events in static analytics ([#4842](https://github.com/DataBiosphere/data-browser/issues/4842)) ([2b00f8e](https://github.com/DataBiosphere/data-browser/commit/2b00f8e782ca25afe0086b760a3bb29c60b2cdc4))
* add monthly trend charts for export events in static analytics [#4825](https://github.com/DataBiosphere/data-browser/issues/4825) ([2b00f8e](https://github.com/DataBiosphere/data-browser/commit/2b00f8e782ca25afe0086b760a3bb29c60b2cdc4))
* add open graph and twitter meta tags for anvil-cmg ([#4797](https://github.com/DataBiosphere/data-browser/issues/4797)) ([#4799](https://github.com/DataBiosphere/data-browser/issues/4799)) ([f09c38b](https://github.com/DataBiosphere/data-browser/commit/f09c38beddd93962558c8feaec0efbdd5b1c1a6f))
* add static analytics site generator for all data-browser apps ([#4789](https://github.com/DataBiosphere/data-browser/issues/4789)) ([85eb817](https://github.com/DataBiosphere/data-browser/commit/85eb817f9f11105006208b1d5aef097130bdefe2))
* replace file download lists with counts in static analytics pages ([#4834](https://github.com/DataBiosphere/data-browser/issues/4834)) ([f8d0eee](https://github.com/DataBiosphere/data-browser/commit/f8d0eee31e2b5b2efefe101f1bfbae869bc7955e))


### Bug Fixes

* anvil-dataset e2e times out on firefox ([#4840](https://github.com/DataBiosphere/data-browser/issues/4840)) ([#4841](https://github.com/DataBiosphere/data-browser/issues/4841)) ([7b21226](https://github.com/DataBiosphere/data-browser/commit/7b21226346f7f4c74527a75bec3617ba9b08b163))
* flaky download file manifest e2e — wait for nav ([#4828](https://github.com/DataBiosphere/data-browser/issues/4828)) ([#4835](https://github.com/DataBiosphere/data-browser/issues/4835)) ([80deb3a](https://github.com/DataBiosphere/data-browser/commit/80deb3abe07abd5cb7365b491eb50bf0a9f4d48e))
* rewrite flaky anvil pagination e2e to test-id locators ([#4830](https://github.com/DataBiosphere/data-browser/issues/4830)) ([#4836](https://github.com/DataBiosphere/data-browser/issues/4836)) ([0e3c442](https://github.com/DataBiosphere/data-browser/commit/0e3c442ccb65aed2b1012b2c88beff072b8b871f))


### Chores

* deploy analytics sites with trend charts ([#4846](https://github.com/DataBiosphere/data-browser/issues/4846)) ([6e296c0](https://github.com/DataBiosphere/data-browser/commit/6e296c0633146567d9c86439bea3b591f3f82e54))
* **deps:** bump next from 15.5.15 to 15.5.18 ([#4822](https://github.com/DataBiosphere/data-browser/issues/4822)) ([8c4566a](https://github.com/DataBiosphere/data-browser/commit/8c4566af725c4965b47055281a30c622407e7c19))
* update analytics to April 2026, add HCA hostname filter ([#4814](https://github.com/DataBiosphere/data-browser/issues/4814)) ([e25e581](https://github.com/DataBiosphere/data-browser/commit/e25e5811a8c3a47e605cbab242dff9397030b8e3))
* update analytics to April 2026, add HCA hostname filter [#4809](https://github.com/DataBiosphere/data-browser/issues/4809) ([e25e581](https://github.com/DataBiosphere/data-browser/commit/e25e5811a8c3a47e605cbab242dff9397030b8e3))
* upgrade @databiosphere/findable-ui to v53.1.0 ([#4843](https://github.com/DataBiosphere/data-browser/issues/4843)) ([#4844](https://github.com/DataBiosphere/data-browser/issues/4844)) ([007d537](https://github.com/DataBiosphere/data-browser/commit/007d5376c277375e0fd7d7462730c572c501425e))
* upgrade findable-ui to v52.2.0 ([#4824](https://github.com/DataBiosphere/data-browser/issues/4824)) ([3f78aa6](https://github.com/DataBiosphere/data-browser/commit/3f78aa669bb0ee69b9911fccebec4d64464e92fb))
* upgrade findable-ui to v52.2.0 [#4823](https://github.com/DataBiosphere/data-browser/issues/4823) ([3f78aa6](https://github.com/DataBiosphere/data-browser/commit/3f78aa669bb0ee69b9911fccebec4d64464e92fb))

## [3.1.0](https://github.com/DataBiosphere/data-browser/compare/v3.0.1...v3.1.0) (2026-05-05)


### Features

* implement authorization code flow with azul and data browser ([#4793](https://github.com/DataBiosphere/data-browser/issues/4793)) ([#4796](https://github.com/DataBiosphere/data-browser/issues/4796)) ([bc517c8](https://github.com/DataBiosphere/data-browser/commit/bc517c894635e1d808e369e8fe5eca816979b53d))


### Tests

* stabilize and rewrite anvil-cmg filter e2e suite ([#4800](https://github.com/DataBiosphere/data-browser/issues/4800)) ([#4801](https://github.com/DataBiosphere/data-browser/issues/4801)) ([c09bb88](https://github.com/DataBiosphere/data-browser/commit/c09bb881dc43923ec6fb0ad1e1d12f1e28397c0e))

## [3.0.1](https://github.com/DataBiosphere/data-browser/compare/v3.0.0...v3.0.1) (2026-04-30)


### Bug Fixes

* revert providers outside ErrorBoundary and upgrade findable-ui to v51.1.0 ([#4786](https://github.com/DataBiosphere/data-browser/issues/4786)) ([922c8a5](https://github.com/DataBiosphere/data-browser/commit/922c8a50585a07afb43a5056320676f46c7320a0))
* revert providers outside ErrorBoundary and upgrade findable-ui to v51.1.0 ([#4787](https://github.com/DataBiosphere/data-browser/issues/4787)) ([922c8a5](https://github.com/DataBiosphere/data-browser/commit/922c8a50585a07afb43a5056320676f46c7320a0))


### Tests

* add e2e anvil-cmg test for filter persistence across navigation ([#4791](https://github.com/DataBiosphere/data-browser/issues/4791)) ([#4792](https://github.com/DataBiosphere/data-browser/issues/4792)) ([4eb9a6e](https://github.com/DataBiosphere/data-browser/commit/4eb9a6ef444bdc891e8a4cef0c36d47cc5f63534))

## [3.0.0](https://github.com/DataBiosphere/data-browser/compare/v2.34.0...v3.0.0) (2026-04-23)


### ⚠ BREAKING CHANGES

* upgrade findable-ui to v51.0.0 and remove next-auth ([#4780](https://github.com/DataBiosphere/data-browser/issues/4780))

### Features

* make dcp59 the default catalog for HCA ([#4785](https://github.com/DataBiosphere/data-browser/issues/4785)) ([dcaeb35](https://github.com/DataBiosphere/data-browser/commit/dcaeb3531203b1a3fdf8f3dec9860908a8494e87))
* make dcp59 the default catalog for HCA [#4782](https://github.com/DataBiosphere/data-browser/issues/4782) ([dcaeb35](https://github.com/DataBiosphere/data-browser/commit/dcaeb3531203b1a3fdf8f3dec9860908a8494e87))


### Bug Fixes

* move providers inside ErrorBoundary to prevent crash loop ([#4783](https://github.com/DataBiosphere/data-browser/issues/4783)) ([31b2e80](https://github.com/DataBiosphere/data-browser/commit/31b2e80a43c737fadd11f679457fb28146875455))


### Chores

* `enable prettier-plugin-organize-imports` ([#4774](https://github.com/DataBiosphere/data-browser/issues/4774)) ([#4775](https://github.com/DataBiosphere/data-browser/issues/4775)) ([dfd3d1a](https://github.com/DataBiosphere/data-browser/commit/dfd3d1a89fe0fe2356ff845fe34b729da26f6bb0))
* upgrade findable-ui to v51.0.0 and remove next-auth ([#4780](https://github.com/DataBiosphere/data-browser/issues/4780)) ([c43b1b8](https://github.com/DataBiosphere/data-browser/commit/c43b1b8af33beac1049f8698b7e49bcd19acac31))

## [2.34.0](https://github.com/DataBiosphere/data-browser/compare/v2.33.0...v2.34.0) (2026-04-15)


### Features

* always show curl export option in non-production environments ([#4768](https://github.com/DataBiosphere/data-browser/issues/4768)) ([d7324b4](https://github.com/DataBiosphere/data-browser/commit/d7324b49c756d4dccfa338e70e997f97453305e0))


### Bug Fixes

* rewrite flaky anvil catalog filter e2e test ([#4763](https://github.com/DataBiosphere/data-browser/issues/4763)) ([7f9fd4e](https://github.com/DataBiosphere/data-browser/commit/7f9fd4ecab441ee6e5ab8431c35b363e9dc4ec46))


### Chores

* upgrade findable-ui to v50.7.0 and run npm audit fix ([#4769](https://github.com/DataBiosphere/data-browser/issues/4769)) ([75ee9c4](https://github.com/DataBiosphere/data-browser/commit/75ee9c4d691df531ee908e3a644db4ac41a348aa))
* upgrade findable-ui to v50.7.0 and run npm audit fix ([#4772](https://github.com/DataBiosphere/data-browser/issues/4772)) ([75ee9c4](https://github.com/DataBiosphere/data-browser/commit/75ee9c4d691df531ee908e3a644db4ac41a348aa))

## [2.33.0](https://github.com/DataBiosphere/data-browser/compare/v2.32.0...v2.33.0) (2026-04-08)


### Features

* add dataset titles to anvil analytics report ([#3909](https://github.com/DataBiosphere/data-browser/issues/3909)) ([aed9256](https://github.com/DataBiosphere/data-browser/commit/aed92565ffcc99ddd27aba0d3e84f6816de7159f))
* add dataset titles to anvil analytics report (anvilproject/anvil-portal[#3909](https://github.com/DataBiosphere/data-browser/issues/3909)) ([#4746](https://github.com/DataBiosphere/data-browser/issues/4746)) ([aed9256](https://github.com/DataBiosphere/data-browser/commit/aed92565ffcc99ddd27aba0d3e84f6816de7159f))

## [2.32.0](https://github.com/DataBiosphere/data-browser/compare/v2.31.0...v2.32.0) (2026-04-07)


### Features

* add download guide pages for anvil-cmg ([#4758](https://github.com/DataBiosphere/data-browser/issues/4758)) ([9ae6192](https://github.com/DataBiosphere/data-browser/commit/9ae6192bf7603a8a5214c0e03ea419a0f47a57f5))

## [2.31.0](https://github.com/DataBiosphere/data-browser/compare/v2.30.0...v2.31.0) (2026-04-02)


### Features

* add tooltip to direct file download ([#4742](https://github.com/DataBiosphere/data-browser/issues/4742)) ([#4745](https://github.com/DataBiosphere/data-browser/issues/4745)) ([7cf193a](https://github.com/DataBiosphere/data-browser/commit/7cf193abdc440e18cbf1303ac7fbaf662eebe6cd))
* map diagnosis facet term values to display value ([#4722](https://github.com/DataBiosphere/data-browser/issues/4722)) ([#4723](https://github.com/DataBiosphere/data-browser/issues/4723)) ([8417a5b](https://github.com/DataBiosphere/data-browser/commit/8417a5ba365cf9791561b6f4bb64c7c29bd1a242))
* optionally add logos on exports list ([#4741](https://github.com/DataBiosphere/data-browser/issues/4741)) ([#4752](https://github.com/DataBiosphere/data-browser/issues/4752)) ([d9d4175](https://github.com/DataBiosphere/data-browser/commit/d9d417585d277ef896be295c5a857754b33ab6e6))
* show ncpi exports, as disabled with coming soon ([#4754](https://github.com/DataBiosphere/data-browser/issues/4754)) ([#4755](https://github.com/DataBiosphere/data-browser/issues/4755)) ([bee7eff](https://github.com/DataBiosphere/data-browser/commit/bee7eff38888c95a3bdfa18b9ceff5c4c37e9e89))
* update curl download export text ([#4735](https://github.com/DataBiosphere/data-browser/issues/4735)) ([#4736](https://github.com/DataBiosphere/data-browser/issues/4736)) ([451482d](https://github.com/DataBiosphere/data-browser/commit/451482d59107f7e32f79c9319755e8594c666d5f))
* update ordering and wording of cohort and dataset export options ([#4744](https://github.com/DataBiosphere/data-browser/issues/4744)) ([#4748](https://github.com/DataBiosphere/data-browser/issues/4748)) ([0959188](https://github.com/DataBiosphere/data-browser/commit/0959188937a3bf7adcc5cb8e2f73c77b033dfc1b))


### Bug Fixes

* fix flaky deselect filters e2e test ([#4751](https://github.com/DataBiosphere/data-browser/issues/4751)) ([#4753](https://github.com/DataBiosphere/data-browser/issues/4753)) ([ec6aae6](https://github.com/DataBiosphere/data-browser/commit/ec6aae67b901cb6c23ef301337c291d54b193a9f))


### Chores

* update HCA catalog to dcp58 ([#4747](https://github.com/DataBiosphere/data-browser/issues/4747)) ([91219c3](https://github.com/DataBiosphere/data-browser/commit/91219c348af3480afac364db9abcdb546793fde1))
* update HCA catalog to dcp58 [#4724](https://github.com/DataBiosphere/data-browser/issues/4724) ([91219c3](https://github.com/DataBiosphere/data-browser/commit/91219c348af3480afac364db9abcdb546793fde1))

## [2.30.0](https://github.com/DataBiosphere/data-browser/compare/v2.29.0...v2.30.0) (2026-03-26)


### Features

* enable curl download for anvil-cmg cohort export ([#4727](https://github.com/DataBiosphere/data-browser/issues/4727)) ([71a71f7](https://github.com/DataBiosphere/data-browser/commit/71a71f7e7776b377331d19c28f90cb7dfc77080e))
* enable curl download for anvil-cmg datasets ([#4725](https://github.com/DataBiosphere/data-browser/issues/4725)) ([6f6ada2](https://github.com/DataBiosphere/data-browser/commit/6f6ada2e6515fd876503a848c4ea200e19379573))

## [2.29.0](https://github.com/DataBiosphere/data-browser/compare/v2.28.1...v2.29.0) (2026-03-23)


### Features

* track dataset exports for anvil-cmg and hca-dcp ([#4717](https://github.com/DataBiosphere/data-browser/issues/4717)) ([a9f9695](https://github.com/DataBiosphere/data-browser/commit/a9f9695bee96a76d13f52a0dc766de5d3ee81498))
* track dataset exports for anvil-cmg and hca-dcp [#4711](https://github.com/DataBiosphere/data-browser/issues/4711) ([a9f9695](https://github.com/DataBiosphere/data-browser/commit/a9f9695bee96a76d13f52a0dc766de5d3ee81498))


### Chores

* update findable-ui to latest version ([#4721](https://github.com/DataBiosphere/data-browser/issues/4721)) ([c01bb77](https://github.com/DataBiosphere/data-browser/commit/c01bb77742f92f94f557a58c00258fc3494586d3))
* update findable-ui to latest version [#4720](https://github.com/DataBiosphere/data-browser/issues/4720) ([c01bb77](https://github.com/DataBiosphere/data-browser/commit/c01bb77742f92f94f557a58c00258fc3494586d3))

## [2.28.1](https://github.com/DataBiosphere/data-browser/compare/v2.28.0...v2.28.1) (2026-03-20)


### Chores

* update findable-ui to latest version ([#4712](https://github.com/DataBiosphere/data-browser/issues/4712)) ([#4713](https://github.com/DataBiosphere/data-browser/issues/4713)) ([09b7174](https://github.com/DataBiosphere/data-browser/commit/09b7174201b6db64e65adeeba32b4e40e813fb73))

## [2.28.0](https://github.com/DataBiosphere/data-browser/compare/v2.27.0...v2.28.0) (2026-03-18)


### Features

* decouple anvil-cmg summary mapping from shared constants ([#4529](https://github.com/DataBiosphere/data-browser/issues/4529)) ([#4697](https://github.com/DataBiosphere/data-browser/issues/4697)) ([7538049](https://github.com/DataBiosphere/data-browser/commit/7538049ff1a27101309e15b5ec7f8bd010064493))
* decouple hca-dcp summary mapping from shared constants ([#4530](https://github.com/DataBiosphere/data-browser/issues/4530)) ([#4698](https://github.com/DataBiosphere/data-browser/issues/4698)) ([db0864f](https://github.com/DataBiosphere/data-browser/commit/db0864fa0155dda4bd4146c94276745130d084e5))
* decouple lungmap summary mapping from shared constants ([#4531](https://github.com/DataBiosphere/data-browser/issues/4531)) ([#4699](https://github.com/DataBiosphere/data-browser/issues/4699)) ([5856fd4](https://github.com/DataBiosphere/data-browser/commit/5856fd40caea06ee9181d1ec8764cc371966cf0a))


### Chores

* update findable-ui to latest version ([#4704](https://github.com/DataBiosphere/data-browser/issues/4704)) ([#4705](https://github.com/DataBiosphere/data-browser/issues/4705)) ([decdce3](https://github.com/DataBiosphere/data-browser/commit/decdce35b1509cde7194b4ef74ef78f5be71e77c))

## [2.27.0](https://github.com/DataBiosphere/data-browser/compare/v2.26.1...v2.27.0) (2026-03-12)


### Features

* update anvil cmg auth config to use ecm endpoint ([#4694](https://github.com/DataBiosphere/data-browser/issues/4694)) ([#4696](https://github.com/DataBiosphere/data-browser/issues/4696)) ([ed2262a](https://github.com/DataBiosphere/data-browser/commit/ed2262aecda61eb9377c950ae206d05c05e684b1))


### Chores

* upgrade findable-ui to 49.4.1 ([#4693](https://github.com/DataBiosphere/data-browser/issues/4693)) ([e7176c6](https://github.com/DataBiosphere/data-browser/commit/e7176c6b420de7515b4d6563fb236cbd6b2a4924))

## [2.26.1](https://github.com/DataBiosphere/data-browser/compare/v2.26.0...v2.26.1) (2026-03-05)


### Chores

* update hca-dcp catalog to dcp57 ([#4688](https://github.com/DataBiosphere/data-browser/issues/4688)) ([b69ac23](https://github.com/DataBiosphere/data-browser/commit/b69ac239a8db165fa295d915c68285f38d38229f))
* update hca-dcp catalog to dcp57 [#4685](https://github.com/DataBiosphere/data-browser/issues/4685) ([b69ac23](https://github.com/DataBiosphere/data-browser/commit/b69ac239a8db165fa295d915c68285f38d38229f))

## [2.26.0](https://github.com/DataBiosphere/data-browser/compare/v2.25.0...v2.26.0) (2026-02-27)


### Features

* add conditional file download for anvil-cmg ([#4635](https://github.com/DataBiosphere/data-browser/issues/4635)) ([#4679](https://github.com/DataBiosphere/data-browser/issues/4679)) ([90b3cff](https://github.com/DataBiosphere/data-browser/commit/90b3cff6acad1bf1b8175e1ab72bc9dbf74f28e0))


### Bug Fixes

* add deadline date to RAS banner ([#4681](https://github.com/DataBiosphere/data-browser/issues/4681)) ([#4682](https://github.com/DataBiosphere/data-browser/issues/4682)) ([8e4aa01](https://github.com/DataBiosphere/data-browser/commit/8e4aa012275c6b04b383360c55296101935e1654))


### Chores

* update anvil-cmg catalog to anvil13 ([#4683](https://github.com/DataBiosphere/data-browser/issues/4683)) ([7699401](https://github.com/DataBiosphere/data-browser/commit/76994014f6d2c0bce3e30c0ebf4c53e7cb4cb5c5))
* update anvil-cmg catalog to anvil13 ([#4684](https://github.com/DataBiosphere/data-browser/issues/4684)) ([7699401](https://github.com/DataBiosphere/data-browser/commit/76994014f6d2c0bce3e30c0ebf4c53e7cb4cb5c5))

## [2.25.0](https://github.com/DataBiosphere/data-browser/compare/v2.24.0...v2.25.0) (2026-02-19)


### Features

* add lungmap analysis portals ([#4669](https://github.com/DataBiosphere/data-browser/issues/4669)) ([#4675](https://github.com/DataBiosphere/data-browser/issues/4675)) ([f34bd3b](https://github.com/DataBiosphere/data-browser/commit/f34bd3b836854af78de46d1377f03eb8d89af7a1))
* add ras banner ([#4674](https://github.com/DataBiosphere/data-browser/issues/4674)) ([#4677](https://github.com/DataBiosphere/data-browser/issues/4677)) ([cd71aff](https://github.com/DataBiosphere/data-browser/commit/cd71aff489528fbeb0bcc12eb97fb29fd6ab8c84))

## [2.24.0](https://github.com/DataBiosphere/data-browser/compare/v2.23.2...v2.24.0) (2026-02-12)


### Features

* export cohort to biodata catalyst ([#4640](https://github.com/DataBiosphere/data-browser/issues/4640)) ([#4653](https://github.com/DataBiosphere/data-browser/issues/4653)) ([2b49367](https://github.com/DataBiosphere/data-browser/commit/2b4936701c4f504b4a2657b67dce299b1196122a))
* export cohort to cancer genomics cloud ([#4644](https://github.com/DataBiosphere/data-browser/issues/4644)) ([#4660](https://github.com/DataBiosphere/data-browser/issues/4660)) ([f4f6aba](https://github.com/DataBiosphere/data-browser/commit/f4f6aba28946c703657b7c26bae2315457a9543d))
* export cohot to cavatica ([#4642](https://github.com/DataBiosphere/data-browser/issues/4642)) ([#4661](https://github.com/DataBiosphere/data-browser/issues/4661)) ([1920876](https://github.com/DataBiosphere/data-browser/commit/19208765080d7fdca4be5dc80ee3f577dad65d6f))
* export dataset to biodata catalyst ([#4641](https://github.com/DataBiosphere/data-browser/issues/4641)) ([#4662](https://github.com/DataBiosphere/data-browser/issues/4662)) ([8f5c21b](https://github.com/DataBiosphere/data-browser/commit/8f5c21bfd9d9838130f18d20cf017ccc3f110721))
* export dataset to cancer genomics cloud (cgc) ([#4645](https://github.com/DataBiosphere/data-browser/issues/4645)) ([#4664](https://github.com/DataBiosphere/data-browser/issues/4664)) ([03b1dc0](https://github.com/DataBiosphere/data-browser/commit/03b1dc05f2519f1a379c210cd5d7c53e712223b8))
* export dataset to cavatica ([#4643](https://github.com/DataBiosphere/data-browser/issues/4643)) ([#4663](https://github.com/DataBiosphere/data-browser/issues/4663)) ([573571c](https://github.com/DataBiosphere/data-browser/commit/573571ccd4b62e17cde422979521a77f079cd3d1))


### Bug Fixes

* flaky filter deselection tests - add wait states and replace css selector race conditions ([#4656](https://github.com/DataBiosphere/data-browser/issues/4656)) ([#4657](https://github.com/DataBiosphere/data-browser/issues/4657)) ([1fc0b45](https://github.com/DataBiosphere/data-browser/commit/1fc0b45e00223ca9f9937f8c8b5b16ac2120649a))


### Chores

* update LungMAP default catalog to lm10 ([#4668](https://github.com/DataBiosphere/data-browser/issues/4668)) ([#4670](https://github.com/DataBiosphere/data-browser/issues/4670)) ([13a0184](https://github.com/DataBiosphere/data-browser/commit/13a0184aa64c431d53de4a3dc08e701505001a36))


### Documentation

* describe correct installation location in readme ([#4654](https://github.com/DataBiosphere/data-browser/issues/4654)) ([b85cba6](https://github.com/DataBiosphere/data-browser/commit/b85cba61858a00478666f61ffddf4c10c75d31b7))

## [2.23.2](https://github.com/DataBiosphere/data-browser/compare/v2.23.1...v2.23.2) (2026-01-23)


### Bug Fixes

* allow errors from file manifest state provider to be caught by error boundary ([#4601](https://github.com/DataBiosphere/data-browser/issues/4601)) ([#4607](https://github.com/DataBiosphere/data-browser/issues/4607)) ([328ad08](https://github.com/DataBiosphere/data-browser/commit/328ad08c7f0e0f70d769e9937703cee3d04a334e))
* move file manifest state provider to be inside error boundary ([#4601](https://github.com/DataBiosphere/data-browser/issues/4601)) ([328ad08](https://github.com/DataBiosphere/data-browser/commit/328ad08c7f0e0f70d769e9937703cee3d04a334e))


### Chores

* update findable-ui to latest ([#4651](https://github.com/DataBiosphere/data-browser/issues/4651)) ([#4652](https://github.com/DataBiosphere/data-browser/issues/4652)) ([ffd92e1](https://github.com/DataBiosphere/data-browser/commit/ffd92e1a09e46f122e0c4d4cdcf90b33e3800a88))

## [2.23.1](https://github.com/DataBiosphere/data-browser/compare/v2.23.0...v2.23.1) (2025-12-20)


### Bug Fixes

* hca download matrices and copy to clipboard buttons not working ([#4628](https://github.com/DataBiosphere/data-browser/issues/4628)) ([#4630](https://github.com/DataBiosphere/data-browser/issues/4630)) ([c68d8d3](https://github.com/DataBiosphere/data-browser/commit/c68d8d30e7aaf722556cc1b76dec36e66c71d357))

## [2.23.0](https://github.com/DataBiosphere/data-browser/compare/v2.22.2...v2.23.0) (2025-12-19)


### Features

* anvil explorer - add files.data_modality to the facets and tables ([#4618](https://github.com/DataBiosphere/data-browser/issues/4618)) ([#4623](https://github.com/DataBiosphere/data-browser/issues/4623)) ([9e44bb3](https://github.com/DataBiosphere/data-browser/commit/9e44bb30c3a94531c56b9164cd49b546238acf9c))


### Chores

* update findable-ui to latest 47.0.2 ([#4613](https://github.com/DataBiosphere/data-browser/issues/4613)) ([#4614](https://github.com/DataBiosphere/data-browser/issues/4614)) ([19f089d](https://github.com/DataBiosphere/data-browser/commit/19f089dbdbc16729a0a5820ade07c6602b05b9f1))
* update findable-ui to latest version v46.1.3 ([#4603](https://github.com/DataBiosphere/data-browser/issues/4603)) ([#4604](https://github.com/DataBiosphere/data-browser/issues/4604)) ([184cd4e](https://github.com/DataBiosphere/data-browser/commit/184cd4e8100e1179e5b2374b518db1d3e59022c3))


### Continuous Integration

* update release-please workflow to use default github token and allow manual triggering ([#4597](https://github.com/DataBiosphere/data-browser/issues/4597)) ([#4598](https://github.com/DataBiosphere/data-browser/issues/4598)) ([93b247c](https://github.com/DataBiosphere/data-browser/commit/93b247c45ecb3126e738f474340113df23616d0e))

## [2.22.2](https://github.com/DataBiosphere/data-browser/compare/v2.22.1...v2.22.2) (2025-11-21)


### Chores

* update default catalog from dcp54 to dcp55 (4594) ([#4595](https://github.com/DataBiosphere/data-browser/issues/4595)) ([2355368](https://github.com/DataBiosphere/data-browser/commit/2355368a36968a595196b466f384a34604068161))

## [2.22.1](https://github.com/DataBiosphere/data-browser/compare/v2.22.0...v2.22.1) (2025-11-20)


### Chores

* bump anvil catalog to anvil12 [#4590](https://github.com/DataBiosphere/data-browser/issues/4590) ([#4591](https://github.com/DataBiosphere/data-browser/issues/4591)) ([b65f85c](https://github.com/DataBiosphere/data-browser/commit/b65f85c5a5e1f5abbe954f22cb3dff3acc6e0c12))

## [2.22.0](https://github.com/DataBiosphere/data-browser/compare/v2.21.1...v2.22.0) (2025-11-03)


### Features

* switch from files.url to files.azul_url ([#4575](https://github.com/DataBiosphere/data-browser/issues/4575)) ([#4581](https://github.com/DataBiosphere/data-browser/issues/4581)) ([dbaa7a1](https://github.com/DataBiosphere/data-browser/commit/dbaa7a13a55bc35c52dd8bf09ce516dad26d5109))

## [2.21.1](https://github.com/DataBiosphere/data-browser/compare/v2.21.0...v2.21.1) (2025-10-27)


### Bug Fixes

* error exporting datasets with 'unspecified' organism_type in anvil explorer ([#4579](https://github.com/DataBiosphere/data-browser/issues/4579)) ([#4580](https://github.com/DataBiosphere/data-browser/issues/4580)) ([a0e58cc](https://github.com/DataBiosphere/data-browser/commit/a0e58cc9d56fe1d5121d1d25767d627fc960cc31))


### Chores

* set default catalog to dcp54 for HCA [#4576](https://github.com/DataBiosphere/data-browser/issues/4576) ([#4577](https://github.com/DataBiosphere/data-browser/issues/4577)) ([02f1cc7](https://github.com/DataBiosphere/data-browser/commit/02f1cc77a005e247c6232abcc027a47b80e91bd0))

## [2.21.0](https://github.com/DataBiosphere/data-browser/compare/v2.20.4...v2.21.0) (2025-10-07)


### Features

* add a total file size summary to the summary statistics line for the anvil explorer ([#4495](https://github.com/DataBiosphere/data-browser/issues/4495)) ([#4571](https://github.com/DataBiosphere/data-browser/issues/4571)) ([cd8b42e](https://github.com/DataBiosphere/data-browser/commit/cd8b42edb3faf7ed928a72efc815b06071bb23df))


### Bug Fixes

* build error due to oversized response ([#4570](https://github.com/DataBiosphere/data-browser/issues/4570)) ([#4572](https://github.com/DataBiosphere/data-browser/issues/4572)) ([417aa7d](https://github.com/DataBiosphere/data-browser/commit/417aa7d37308537ae21b9ed06095e15f6efc91a3))


### Chores

* set default catalog to dcp53 for HCA [#4567](https://github.com/DataBiosphere/data-browser/issues/4567) ([#4568](https://github.com/DataBiosphere/data-browser/issues/4568)) ([48864a1](https://github.com/DataBiosphere/data-browser/commit/48864a1c53365885fad54add5a7fa907feb1099f))

## [2.20.4](https://github.com/DataBiosphere/data-browser/compare/v2.20.3...v2.20.4) (2025-08-25)


### Chores

* bump anvil catalog to anvil11 [#4558](https://github.com/DataBiosphere/data-browser/issues/4558) ([#4559](https://github.com/DataBiosphere/data-browser/issues/4559)) ([f295ca9](https://github.com/DataBiosphere/data-browser/commit/f295ca98a45b3bb4ae00532477925c2bcc151fd0))

## [2.20.3](https://github.com/DataBiosphere/data-browser/compare/v2.20.2...v2.20.3) (2025-08-22)


### Chores

* set default catalog to dcp52 for HCA [#4556](https://github.com/DataBiosphere/data-browser/issues/4556) ([#4557](https://github.com/DataBiosphere/data-browser/issues/4557)) ([82f30e9](https://github.com/DataBiosphere/data-browser/commit/82f30e9973054a3bd100053c38ac9171d3221958))
* update findable-ui to latest version 42.1.0 ([#4553](https://github.com/DataBiosphere/data-browser/issues/4553)) ([#4554](https://github.com/DataBiosphere/data-browser/issues/4554)) ([f31fb80](https://github.com/DataBiosphere/data-browser/commit/f31fb8049653e7a74c853ec82cd59e7f334cefb0))

## [2.20.2](https://github.com/DataBiosphere/data-browser/compare/v2.20.1...v2.20.2) (2025-08-11)


### Chores

* set default catalog to dcp51 for HCA [#4549](https://github.com/DataBiosphere/data-browser/issues/4549) ([#4551](https://github.com/DataBiosphere/data-browser/issues/4551)) ([8d224cf](https://github.com/DataBiosphere/data-browser/commit/8d224cf2f5f5ad58fafd5b421d9fd47e453c643b))

## [2.20.1](https://github.com/DataBiosphere/data-browser/compare/v2.20.0...v2.20.1) (2025-08-01)


### Bug Fixes

* fix data dictionary table overflow on smaller viewports ([#4542](https://github.com/DataBiosphere/data-browser/issues/4542)) ([#4545](https://github.com/DataBiosphere/data-browser/issues/4545)) ([ba438c6](https://github.com/DataBiosphere/data-browser/commit/ba438c6ca2e988a4f3722486af9c8dd3f1aa3ece))


### Chores

* update findable-ui to latest version 41.2.0 ([#4547](https://github.com/DataBiosphere/data-browser/issues/4547)) ([#4548](https://github.com/DataBiosphere/data-browser/issues/4548)) ([9b1966b](https://github.com/DataBiosphere/data-browser/commit/9b1966bb18771ebef34032cee6e454070f8b518f))

## [2.20.0](https://github.com/DataBiosphere/data-browser/compare/v2.19.2...v2.20.0) (2025-07-25)


### Features

* remove anvil from site config ([#4527](https://github.com/DataBiosphere/data-browser/issues/4527)) ([#4539](https://github.com/DataBiosphere/data-browser/issues/4539)) ([e6873ec](https://github.com/DataBiosphere/data-browser/commit/e6873ec3ba280e662169d818d07c27af2e81a2b7))


### Chores

* update findable-ui to latest version v40.0.0 ([#4538](https://github.com/DataBiosphere/data-browser/issues/4538)) ([#4540](https://github.com/DataBiosphere/data-browser/issues/4540)) ([58ac415](https://github.com/DataBiosphere/data-browser/commit/58ac415e9458650bf3a470e25891812e35cb6608))

## [2.19.2](https://github.com/DataBiosphere/data-browser/compare/v2.19.1...v2.19.2) (2025-07-09)


### Chores

* update analytics reports to specify time periods based on current month ([#4525](https://github.com/DataBiosphere/data-browser/issues/4525)) ([#4526](https://github.com/DataBiosphere/data-browser/issues/4526)) ([3a803fd](https://github.com/DataBiosphere/data-browser/commit/3a803fd9274a5703f4f04833fda2a485cd1cc74d))
* update findable to latest version v38.1.1 ([#4533](https://github.com/DataBiosphere/data-browser/issues/4533)) ([#4534](https://github.com/DataBiosphere/data-browser/issues/4534)) ([dca9e67](https://github.com/DataBiosphere/data-browser/commit/dca9e67f25b7b5ef5cf8662208f612dfccf2879d))
* update findable-ui to latest v38.0.0 ([#4528](https://github.com/DataBiosphere/data-browser/issues/4528)) ([#4532](https://github.com/DataBiosphere/data-browser/issues/4532)) ([50c56dd](https://github.com/DataBiosphere/data-browser/commit/50c56dd1ad329b4190c14b0d3be7df2bf31d60a5))


### Documentation

* updated GA announcement [#4521](https://github.com/DataBiosphere/data-browser/issues/4521) ([#4522](https://github.com/DataBiosphere/data-browser/issues/4522)) ([5531715](https://github.com/DataBiosphere/data-browser/commit/5531715febd6355cc3bf0a1f18f005ef6fb6b91a))

## [2.19.1](https://github.com/DataBiosphere/data-browser/compare/v2.19.0...v2.19.1) (2025-06-23)


### Bug Fixes

* file format filter dropped from curl manifest request ([#4481](https://github.com/DataBiosphere/data-browser/issues/4481)) ([#4512](https://github.com/DataBiosphere/data-browser/issues/4512)) ([3667ebd](https://github.com/DataBiosphere/data-browser/commit/3667ebd83e00cd7bcbf610f360bf81edf2390518))


### Chores

* update findable to 37.1.0 ([#441](https://github.com/DataBiosphere/data-browser/issues/441)) ([3667ebd](https://github.com/DataBiosphere/data-browser/commit/3667ebd83e00cd7bcbf610f360bf81edf2390518))

## [2.19.0](https://github.com/DataBiosphere/data-browser/compare/v2.18.0...v2.19.0) (2025-06-17)


### Features

* added LM portals [#4496](https://github.com/DataBiosphere/data-browser/issues/4496) ([#4500](https://github.com/DataBiosphere/data-browser/issues/4500)) ([39bcfcf](https://github.com/DataBiosphere/data-browser/commit/39bcfcfcfbf3b67c825d218672ee369db8ee096f))


### Bug Fixes

* temporarily disable test anvilcatalog-sort.spec.ts ([#4507](https://github.com/DataBiosphere/data-browser/issues/4507)) ([#4508](https://github.com/DataBiosphere/data-browser/issues/4508)) ([dd0f800](https://github.com/DataBiosphere/data-browser/commit/dd0f8003f8073f25da889b643dc8441ca42153ef))


### Chores

* set default catalog to dcp50 for HCA [#4498](https://github.com/DataBiosphere/data-browser/issues/4498) ([#4499](https://github.com/DataBiosphere/data-browser/issues/4499)) ([340a2c3](https://github.com/DataBiosphere/data-browser/commit/340a2c395e138b35309dd44007476bc05dd4ee1a))
* update findable to 35.2.0 ([#4510](https://github.com/DataBiosphere/data-browser/issues/4510)) ([#4511](https://github.com/DataBiosphere/data-browser/issues/4511)) ([68519c7](https://github.com/DataBiosphere/data-browser/commit/68519c7b77692d7805f57e20a02f61ab952db948))
* update LungMAP default catalog to lm9 [#4497](https://github.com/DataBiosphere/data-browser/issues/4497) ([#4504](https://github.com/DataBiosphere/data-browser/issues/4504)) ([2311f51](https://github.com/DataBiosphere/data-browser/commit/2311f51a04694715e127ed2cf4ab9bb34bef9090))
* upgrade findable to 35.1.0 ([#4502](https://github.com/DataBiosphere/data-browser/issues/4502)) ([#4505](https://github.com/DataBiosphere/data-browser/issues/4505)) ([5e42b25](https://github.com/DataBiosphere/data-browser/commit/5e42b25e6c35906471dae3f42df7ebeb91b2689f))


### Documentation

* updated AnVIL beta announcement [#4493](https://github.com/DataBiosphere/data-browser/issues/4493) ([#4503](https://github.com/DataBiosphere/data-browser/issues/4503)) ([e8268a6](https://github.com/DataBiosphere/data-browser/commit/e8268a6849895144c35e6965fa74f0fd90c5f23b))

## [2.18.0](https://github.com/DataBiosphere/data-browser/compare/v2.17.3...v2.18.0) (2025-06-02)


### Features

* remove 'beta' banner for anvil data explorer ([#4487](https://github.com/DataBiosphere/data-browser/issues/4487)) ([#4490](https://github.com/DataBiosphere/data-browser/issues/4490)) ([f3f6174](https://github.com/DataBiosphere/data-browser/commit/f3f61746a60547e9ee0780f320aa6d4fc2ad8c45))
* removed auth for exports [#4482](https://github.com/DataBiosphere/data-browser/issues/4482) ([#4483](https://github.com/DataBiosphere/data-browser/issues/4483)) ([6d0426f](https://github.com/DataBiosphere/data-browser/commit/6d0426f741a65d15a0216b732ed3d57e53d3ae07))


### Chores

* set default catalog to dcp49 for HCA [#4491](https://github.com/DataBiosphere/data-browser/issues/4491) ([#4494](https://github.com/DataBiosphere/data-browser/issues/4494)) ([67aae8e](https://github.com/DataBiosphere/data-browser/commit/67aae8edab132172cf7b9e0cb331252750cb85f2))

## [2.17.3](https://github.com/DataBiosphere/data-browser/compare/v2.17.2...v2.17.3) (2025-05-16)


### Chores

* set default catalog to dcp48 for HCA [#4478](https://github.com/DataBiosphere/data-browser/issues/4478) ([#4479](https://github.com/DataBiosphere/data-browser/issues/4479)) ([82f6a33](https://github.com/DataBiosphere/data-browser/commit/82f6a334e221c87477c71881fe5ca81972ffc6d5))

## [2.17.2](https://github.com/DataBiosphere/data-browser/compare/v2.17.1...v2.17.2) (2025-05-09)


### Bug Fixes

* corrected prod LM terra url [#4469](https://github.com/DataBiosphere/data-browser/issues/4469) ([#4476](https://github.com/DataBiosphere/data-browser/issues/4476)) ([0bc64ab](https://github.com/DataBiosphere/data-browser/commit/0bc64ab1361eed67b4dd59a3e1659d3dd73eaa51))

## [2.17.1](https://github.com/DataBiosphere/data-browser/compare/v2.17.0...v2.17.1) (2025-05-07)


### Bug Fixes

* corrected prod terra url [#4469](https://github.com/DataBiosphere/data-browser/issues/4469) ([#4470](https://github.com/DataBiosphere/data-browser/issues/4470)) ([57f883b](https://github.com/DataBiosphere/data-browser/commit/57f883b164db656dff0626514f139b28bad06632))


### Chores

* upgraded findable 29.0.2 [#4473](https://github.com/DataBiosphere/data-browser/issues/4473) ([#4474](https://github.com/DataBiosphere/data-browser/issues/4474)) ([7ea519c](https://github.com/DataBiosphere/data-browser/commit/7ea519c6bdef380e3504206205eb6b17bb93a675))

## [2.17.0](https://github.com/DataBiosphere/data-browser/compare/v2.16.0...v2.17.0) (2025-04-24)


### Features

* implement chart view for LungMAP ([#4463](https://github.com/DataBiosphere/data-browser/issues/4463)) ([#4464](https://github.com/DataBiosphere/data-browser/issues/4464)) ([274a498](https://github.com/DataBiosphere/data-browser/commit/274a498cbfcc5b25bf34f9cd74616a7ed6d4a986))


### Chores

* update findable-ui package to latest version v27.0.0 ([#4466](https://github.com/DataBiosphere/data-browser/issues/4466)) ([#4467](https://github.com/DataBiosphere/data-browser/issues/4467)) ([ee24206](https://github.com/DataBiosphere/data-browser/commit/ee24206b9c0c065474be251a8549f16cbe9037fe))

## [2.16.0](https://github.com/DataBiosphere/data-browser/compare/v2.15.0...v2.16.0) (2025-04-15)


### Features

* implement chart view ([#4454](https://github.com/DataBiosphere/data-browser/issues/4454)) ([#4458](https://github.com/DataBiosphere/data-browser/issues/4458)) ([c663da1](https://github.com/DataBiosphere/data-browser/commit/c663da18dc940e92f974e27afcfc771cd2ee8acd))
* implement chart view ([#4455](https://github.com/DataBiosphere/data-browser/issues/4455)) ([#4459](https://github.com/DataBiosphere/data-browser/issues/4459)) ([5199c30](https://github.com/DataBiosphere/data-browser/commit/5199c303e1c52a2dbb33f1b024c8b4dc2b024f1a))


### Chores

* set default catalog to dcp47 for HCA ([#4457](https://github.com/DataBiosphere/data-browser/issues/4457)) ([#4462](https://github.com/DataBiosphere/data-browser/issues/4462)) ([99210f9](https://github.com/DataBiosphere/data-browser/commit/99210f9d7b9b4b26ef52450653d1edb5e818d602))
* update findable-ui to latest v25.1.0 ([#4453](https://github.com/DataBiosphere/data-browser/issues/4453)) ([#4456](https://github.com/DataBiosphere/data-browser/issues/4456)) ([d820a28](https://github.com/DataBiosphere/data-browser/commit/d820a28867c6b1f3a1ccc4d39b8fdeb622845674))

## [2.15.0](https://github.com/DataBiosphere/data-browser/compare/v2.14.0...v2.15.0) (2025-03-26)


### Features

* added direct request access link to DUOS dataset [#4441](https://github.com/DataBiosphere/data-browser/issues/4441) ([#4442](https://github.com/DataBiosphere/data-browser/issues/4442)) ([b323967](https://github.com/DataBiosphere/data-browser/commit/b3239675e2a66683e471a05c667febc72d7f8b10))
* removed data modality [#4444](https://github.com/DataBiosphere/data-browser/issues/4444) ([#4447](https://github.com/DataBiosphere/data-browser/issues/4447)) ([c894a83](https://github.com/DataBiosphere/data-browser/commit/c894a831ee4ad7411c3d4716268e9f6512435717))


### Chores

* add playwright report to gitignore and prettierignore ([#4434](https://github.com/DataBiosphere/data-browser/issues/4434)) ([#4445](https://github.com/DataBiosphere/data-browser/issues/4445)) ([7f302b2](https://github.com/DataBiosphere/data-browser/commit/7f302b23ad7f28f80048c5f3b5ffef8b1f984a4c))

## [2.14.0](https://github.com/DataBiosphere/data-browser/compare/v2.13.0...v2.14.0) (2025-03-21)


### Features

* add anvil data dictionary ([#4416](https://github.com/DataBiosphere/data-browser/issues/4416)) ([#4435](https://github.com/DataBiosphere/data-browser/issues/4435)) ([25d8e30](https://github.com/DataBiosphere/data-browser/commit/25d8e3097be97b3c5b7e2376a98d21f30e099cfa))


### Chores

* bump anvil catalog to anvil9 ([#4437](https://github.com/DataBiosphere/data-browser/issues/4437)) ([#4440](https://github.com/DataBiosphere/data-browser/issues/4440)) ([4a7fe47](https://github.com/DataBiosphere/data-browser/commit/4a7fe4737ac80d3957e225c62a22c7c37e5d7ed3))


### Documentation

* udpated data dictionary [#4438](https://github.com/DataBiosphere/data-browser/issues/4438) ([#4439](https://github.com/DataBiosphere/data-browser/issues/4439)) ([7662161](https://github.com/DataBiosphere/data-browser/commit/7662161e6ea3e1844e722148d64d77834caf1fb3))

## [2.13.0](https://github.com/DataBiosphere/data-browser/compare/v2.12.1...v2.13.0) (2025-03-18)


### Features

* add predefined formatting options and function to get periods to analytics package ([#4430](https://github.com/DataBiosphere/data-browser/issues/4430)) ([#4431](https://github.com/DataBiosphere/data-browser/issues/4431)) ([873daa0](https://github.com/DataBiosphere/data-browser/commit/873daa0f382dd6bdc675220ead09735d411fdcef))
* remove download buttons from files tab ([#4429](https://github.com/DataBiosphere/data-browser/issues/4429)) ([#4432](https://github.com/DataBiosphere/data-browser/issues/4432)) ([782e46d](https://github.com/DataBiosphere/data-browser/commit/782e46dd91a8aaf744c4704b520019941748e5c2))


### Bug Fixes

* use up-to-date column names for formatting call in analytics reports ([#4421](https://github.com/DataBiosphere/data-browser/issues/4421)) ([#4422](https://github.com/DataBiosphere/data-browser/issues/4422)) ([d943aca](https://github.com/DataBiosphere/data-browser/commit/d943aca65eb905ab4ff9bd0817fe5457d1d4c222))


### Chores

* update finable-ui to latest v22.0.0 ([#4428](https://github.com/DataBiosphere/data-browser/issues/4428)) ([#4433](https://github.com/DataBiosphere/data-browser/issues/4433)) ([202eea8](https://github.com/DataBiosphere/data-browser/commit/202eea817f63e62231548eed81492b34312a78d8))

## [2.12.1](https://github.com/DataBiosphere/data-browser/compare/v2.12.0...v2.12.1) (2025-03-11)


### Bug Fixes

* poorly formatted markdown can cause an error rendering ([#4415](https://github.com/DataBiosphere/data-browser/issues/4415)) ([#4417](https://github.com/DataBiosphere/data-browser/issues/4417)) ([e7a9ad7](https://github.com/DataBiosphere/data-browser/commit/e7a9ad7b777c0c503e855fde805c2d648a32bf8e))

## [2.12.0](https://github.com/DataBiosphere/data-browser/compare/v2.11.0...v2.12.0) (2025-03-10)


### Features

* remove help link in footer ([#4405](https://github.com/DataBiosphere/data-browser/issues/4405)) ([#4410](https://github.com/DataBiosphere/data-browser/issues/4410)) ([d1e31bd](https://github.com/DataBiosphere/data-browser/commit/d1e31bdc50f454ae897f0c46da00a27da39e03f6))
* updated AnVIL guides PFB text [#4404](https://github.com/DataBiosphere/data-browser/issues/4404) ([#4412](https://github.com/DataBiosphere/data-browser/issues/4412)) ([accf9c7](https://github.com/DataBiosphere/data-browser/commit/accf9c79ca64eaf3352cb87e428057fae2684441))

## [2.11.0](https://github.com/DataBiosphere/data-browser/compare/v2.10.0...v2.11.0) (2025-03-03)


### Features

* add landing pages to analytics package ([#4378](https://github.com/DataBiosphere/data-browser/issues/4378)) ([#4384](https://github.com/DataBiosphere/data-browser/issues/4384)) ([5a7502f](https://github.com/DataBiosphere/data-browser/commit/5a7502f93d4b94ab58674d51f3e6b8adc47fdfb7))
* added anvil data dictionary [#4131](https://github.com/DataBiosphere/data-browser/issues/4131) ([#4382](https://github.com/DataBiosphere/data-browser/issues/4382)) ([9828592](https://github.com/DataBiosphere/data-browser/commit/9828592095704b5726a0553f8244206abeed96f2))
* added check login required for hca export/download [#4292](https://github.com/DataBiosphere/data-browser/issues/4292) ([#4394](https://github.com/DataBiosphere/data-browser/issues/4394)) ([b551e5b](https://github.com/DataBiosphere/data-browser/commit/b551e5b30b2577deecdfd45c25c1de5fc2b690ff))
* added lungmap analytics reports ([#4374](https://github.com/DataBiosphere/data-browser/issues/4374)) ([#4381](https://github.com/DataBiosphere/data-browser/issues/4381)) ([3a98b06](https://github.com/DataBiosphere/data-browser/commit/3a98b0606359d2795558aaa868c09cc19a7f5bcb))
* analytics sheets for anvil explorer ([#4373](https://github.com/DataBiosphere/data-browser/issues/4373)) ([#4380](https://github.com/DataBiosphere/data-browser/issues/4380)) ([e92c50d](https://github.com/DataBiosphere/data-browser/commit/e92c50d684d0b42bcc320cec7ca9daf5ebcfb25a))
* bulk export analytics ([#4386](https://github.com/DataBiosphere/data-browser/issues/4386)) ([#4395](https://github.com/DataBiosphere/data-browser/issues/4395)) ([6bfb92a](https://github.com/DataBiosphere/data-browser/commit/6bfb92a5109bd295e937aab98bb2aa491ca1ee89))
* explorer index tracking functions ([#4385](https://github.com/DataBiosphere/data-browser/issues/4385)) ([#4391](https://github.com/DataBiosphere/data-browser/issues/4391)) ([be8484e](https://github.com/DataBiosphere/data-browser/commit/be8484e4f2b6cc1174599a41b96f59090c9088b5))
* make dataset detail export to terra to select all in the initial view ([#4383](https://github.com/DataBiosphere/data-browser/issues/4383)) ([#4390](https://github.com/DataBiosphere/data-browser/issues/4390)) ([3c7e64d](https://github.com/DataBiosphere/data-browser/commit/3c7e64d9e762abc328701031bdfa49259f0eb247))


### Bug Fixes

* removed duped networks [#4399](https://github.com/DataBiosphere/data-browser/issues/4399) ([#4403](https://github.com/DataBiosphere/data-browser/issues/4403)) ([692cca1](https://github.com/DataBiosphere/data-browser/commit/692cca11c6dc9caee6657df2cfe4a19715e26e97))
* updated oral and craniofacial network key [#4400](https://github.com/DataBiosphere/data-browser/issues/4400) ([#4402](https://github.com/DataBiosphere/data-browser/issues/4402)) ([0a7d938](https://github.com/DataBiosphere/data-browser/commit/0a7d9389df94a6050043bdb4d9935a83a27532d5))


### Chores

* added event explore_data_clicked ([#4387](https://github.com/DataBiosphere/data-browser/issues/4387)) ([98cb089](https://github.com/DataBiosphere/data-browser/commit/98cb089c11c503943b349d25532ae182d5e413b5))
* added event for explore_data_clicked ([#4387](https://github.com/DataBiosphere/data-browser/issues/4387)) ([dde731c](https://github.com/DataBiosphere/data-browser/commit/dde731c3bf528e1ae5c39e73c7ed044b12b237fa))
* added example code for analytics package ([#4393](https://github.com/DataBiosphere/data-browser/issues/4393)) ([#4398](https://github.com/DataBiosphere/data-browser/issues/4398)) ([33c8a68](https://github.com/DataBiosphere/data-browser/commit/33c8a68852e0f502831474e8434d11fd27e7826a))
* analytics for explore data clicked ([#4396](https://github.com/DataBiosphere/data-browser/issues/4396)) ([dde731c](https://github.com/DataBiosphere/data-browser/commit/dde731c3bf528e1ae5c39e73c7ed044b12b237fa))
* support request created analytics ([#4388](https://github.com/DataBiosphere/data-browser/issues/4388)) ([#4397](https://github.com/DataBiosphere/data-browser/issues/4397)) ([98cb089](https://github.com/DataBiosphere/data-browser/commit/98cb089c11c503943b349d25532ae182d5e413b5))
* updated catalog to dcp46 [#4392](https://github.com/DataBiosphere/data-browser/issues/4392) ([#4401](https://github.com/DataBiosphere/data-browser/issues/4401)) ([460df97](https://github.com/DataBiosphere/data-browser/commit/460df97728abcbd4de641313344e7a92125e1fc5))

## [2.10.0](https://github.com/DataBiosphere/data-browser/compare/v2.9.0...v2.10.0) (2025-02-14)


### Features

* added anvil catalog analytics reports ([#4372](https://github.com/DataBiosphere/data-browser/issues/4372)) ([#4379](https://github.com/DataBiosphere/data-browser/issues/4379)) ([b648f9e](https://github.com/DataBiosphere/data-browser/commit/b648f9e923d565b02356588ac800d7b0cce312b6))
* added missing elements to hca dx analytics sheets ([#4371](https://github.com/DataBiosphere/data-browser/issues/4371)) ([#4377](https://github.com/DataBiosphere/data-browser/issues/4377)) ([3141f3e](https://github.com/DataBiosphere/data-browser/commit/3141f3e870170cc1be043b9d86ee53b49de96ef1))
* removed ncpi catalog ([#4375](https://github.com/DataBiosphere/data-browser/issues/4375)) ([fe23cfa](https://github.com/DataBiosphere/data-browser/commit/fe23cfaf6c2391689d4042e17ac70a7bfe72ef48))
* update anvil catalog content for 2025-02-08 ([#4241](https://github.com/DataBiosphere/data-browser/issues/4241)) ([#4369](https://github.com/DataBiosphere/data-browser/issues/4369)) ([4cf7fc6](https://github.com/DataBiosphere/data-browser/commit/4cf7fc67ee04cda4b209045f7ac0682c6b14efbf))

## [2.9.0](https://github.com/DataBiosphere/data-browser/compare/v2.8.0...v2.9.0) (2025-02-07)


### Features

* removed verbatim ff [#4350](https://github.com/DataBiosphere/data-browser/issues/4350) ([#4363](https://github.com/DataBiosphere/data-browser/issues/4363)) ([b8b37fb](https://github.com/DataBiosphere/data-browser/commit/b8b37fb986b1c7751901807026eb1ee6e16ea0cc))


### Bug Fixes

* get_change_df_over_time uses an inclusive range ([#4365](https://github.com/DataBiosphere/data-browser/issues/4365)) ([#4366](https://github.com/DataBiosphere/data-browser/issues/4366)) ([e2653f5](https://github.com/DataBiosphere/data-browser/commit/e2653f5605cc3220d28299bfc2cc48205c23067d))

## [2.8.0](https://github.com/DataBiosphere/data-browser/compare/v2.7.1...v2.8.0) (2025-02-04)


### Features

* add percent change to analytics package ([#4335](https://github.com/DataBiosphere/data-browser/issues/4335)) ([eef1cee](https://github.com/DataBiosphere/data-browser/commit/eef1cee33a84853c9e15b7dc958aa07feedacfb7))
* added pageviews analytics functions ([#4336](https://github.com/DataBiosphere/data-browser/issues/4336)) ([#4339](https://github.com/DataBiosphere/data-browser/issues/4339)) ([6d65fae](https://github.com/DataBiosphere/data-browser/commit/6d65fae358f74ca0c6f7fb817c4b0bf89336c5f8))
* analytics package total views users graphs [#4353](https://github.com/DataBiosphere/data-browser/issues/4353) ([#4360](https://github.com/DataBiosphere/data-browser/issues/4360)) ([8845dba](https://github.com/DataBiosphere/data-browser/commit/8845dba2b27f664f1160d4ac63db399a3d79b279))
* page view report for hca data explorer ([#4354](https://github.com/DataBiosphere/data-browser/issues/4354)) ([efc0ff8](https://github.com/DataBiosphere/data-browser/commit/efc0ff86db48524aba8a67c0190880463f326570))
* request access via duos in addition to dbgap ([#4127](https://github.com/DataBiosphere/data-browser/issues/4127)) ([#4362](https://github.com/DataBiosphere/data-browser/issues/4362)) ([97b8cdb](https://github.com/DataBiosphere/data-browser/commit/97b8cdb3095b4a3af0c6176b3fed54f29374ba64))
* unified export flow [#4102](https://github.com/DataBiosphere/data-browser/issues/4102) ([#4356](https://github.com/DataBiosphere/data-browser/issues/4356)) ([59d2d7b](https://github.com/DataBiosphere/data-browser/commit/59d2d7bcc598fdc2d7a38197c0159847f751e968))


### Bug Fixes

* analytics package issues ([#4352](https://github.com/DataBiosphere/data-browser/issues/4352)) ([e0ce2c7](https://github.com/DataBiosphere/data-browser/commit/e0ce2c7464107bbbc166f7e21fcc3c4426b6e553))


### Chores

* updated cellxgene portals ([#4355](https://github.com/DataBiosphere/data-browser/issues/4355)) ([#4361](https://github.com/DataBiosphere/data-browser/issues/4361)) ([60a7a6e](https://github.com/DataBiosphere/data-browser/commit/60a7a6eb92ed15d350131fbe85f213a65867938c))


### Tests

* upgraded to GH actions artifacts v4 [#4358](https://github.com/DataBiosphere/data-browser/issues/4358) ([#4359](https://github.com/DataBiosphere/data-browser/issues/4359)) ([ba3d866](https://github.com/DataBiosphere/data-browser/commit/ba3d866e05b9dcccb44dcfe1a9d82d3dbe715952))

## [2.7.1](https://github.com/DataBiosphere/data-browser/compare/v2.7.0...v2.7.1) (2025-01-17)


### Bug Fixes

* updated anvil catalog test timeout to match anvil cmg ([#4334](https://github.com/DataBiosphere/data-browser/issues/4334)) ([#4344](https://github.com/DataBiosphere/data-browser/issues/4344)) ([63948cf](https://github.com/DataBiosphere/data-browser/commit/63948cfd447b42a3f48eb5bf673059155243b91a))


### Chores

* update LungMAP default catalog to lm8 ([#4333](https://github.com/DataBiosphere/data-browser/issues/4333)) ([#4346](https://github.com/DataBiosphere/data-browser/issues/4346)) ([990e670](https://github.com/DataBiosphere/data-browser/commit/990e67090453ffc03b5f3b9f35478e3bb8872a86))

## [2.7.0](https://github.com/DataBiosphere/data-browser/compare/v2.6.1...v2.7.0) (2025-01-16)


### Features

* markdown in entity description [#4170](https://github.com/DataBiosphere/data-browser/issues/4170) ([#4342](https://github.com/DataBiosphere/data-browser/issues/4342)) ([5f3cfee](https://github.com/DataBiosphere/data-browser/commit/5f3cfee5074cecab5f4bba2a95d7623d64e73ef7))

## [2.6.1](https://github.com/DataBiosphere/data-browser/compare/v2.6.0...v2.6.1) (2025-01-15)


### Chores

* updated lungmap analytics portals ([#4338](https://github.com/DataBiosphere/data-browser/issues/4338)) ([#4340](https://github.com/DataBiosphere/data-browser/issues/4340)) ([4612db9](https://github.com/DataBiosphere/data-browser/commit/4612db925b2efccb01097eb5d058c20576ac6b1a))

## [2.6.0](https://github.com/DataBiosphere/data-browser/compare/v2.5.0...v2.6.0) (2025-01-13)


### Features

* update header to match new portal learn section ([#4323](https://github.com/DataBiosphere/data-browser/issues/4323)) ([#4324](https://github.com/DataBiosphere/data-browser/issues/4324)) ([a061e2f](https://github.com/DataBiosphere/data-browser/commit/a061e2fd286c12c9c0e19aa4cd502a93ef075e33))


### Chores

* set HCA default catalog to dcp45 ([#4328](https://github.com/DataBiosphere/data-browser/issues/4328)) ([#4332](https://github.com/DataBiosphere/data-browser/issues/4332)) ([5cf8704](https://github.com/DataBiosphere/data-browser/commit/5cf87048691e0b4e293c1e3b198d09e8c169b612))
* update findable-ui to latest v20.0.0 ([#4321](https://github.com/DataBiosphere/data-browser/issues/4321)) ([#4322](https://github.com/DataBiosphere/data-browser/issues/4322)) ([8925ed1](https://github.com/DataBiosphere/data-browser/commit/8925ed1d38b313f55068563878b1b6478e4f7823))
* update findable-ui to latest v21.0.0 ([#4326](https://github.com/DataBiosphere/data-browser/issues/4326)) ([#4327](https://github.com/DataBiosphere/data-browser/issues/4327)) ([111af56](https://github.com/DataBiosphere/data-browser/commit/111af569a60b36d254791102715914e12e542a5f))
* updated dev dependencies ([#4309](https://github.com/DataBiosphere/data-browser/issues/4309)) ([#4318](https://github.com/DataBiosphere/data-browser/issues/4318)) ([109465f](https://github.com/DataBiosphere/data-browser/commit/109465ff3c1bd1138bbab06b9f533c87eb6a5daf))


### Tests

* added test string to diagnose click failures ([#4329](https://github.com/DataBiosphere/data-browser/issues/4329)) ([#4330](https://github.com/DataBiosphere/data-browser/issues/4330)) ([e5b579e](https://github.com/DataBiosphere/data-browser/commit/e5b579e639e8f2b5d09957ea84edee3d01c73454))

## [2.5.0](https://github.com/DataBiosphere/data-browser/compare/v2.4.0...v2.5.0) (2025-01-04)


### Features

* 4305 added gspread analytics package ([#4314](https://github.com/DataBiosphere/data-browser/issues/4314)) ([e8c34c6](https://github.com/DataBiosphere/data-browser/commit/e8c34c67c345264f8817a84aff3b47d40686220b))


### Chores

* update findable-ui to latest v19.0.0 ([#4319](https://github.com/DataBiosphere/data-browser/issues/4319)) ([#4320](https://github.com/DataBiosphere/data-browser/issues/4320)) ([bc9c523](https://github.com/DataBiosphere/data-browser/commit/bc9c5237ad95e19c940ae19210649d01ca57ff1c))
* updated projectEdits for lungmap ([#4310](https://github.com/DataBiosphere/data-browser/issues/4310)) ([#4315](https://github.com/DataBiosphere/data-browser/issues/4315)) ([b37e1ba](https://github.com/DataBiosphere/data-browser/commit/b37e1ba628726ee024016340db257bfd7e8e11f9))

## [2.4.0](https://github.com/DataBiosphere/data-browser/compare/v2.3.0...v2.4.0) (2024-12-12)


### Features

* exports via main button don't include orphans ([#4296](https://github.com/DataBiosphere/data-browser/issues/4296)) ([#4306](https://github.com/DataBiosphere/data-browser/issues/4306)) ([58892a6](https://github.com/DataBiosphere/data-browser/commit/58892a6f080a800b61994c5c701f9e5dca7c7f84))

## [2.3.0](https://github.com/DataBiosphere/data-browser/compare/v2.2.0...v2.3.0) (2024-12-04)


### Features

* add data use restriction column to HCA Data Explorer ([#4136](https://github.com/DataBiosphere/data-browser/issues/4136)) ([#4294](https://github.com/DataBiosphere/data-browser/issues/4294)) ([0aa7b66](https://github.com/DataBiosphere/data-browser/commit/0aa7b66c964f1993608aa8ad2dd31e06180e5bf1))
* fix images on guides ([#4237](https://github.com/DataBiosphere/data-browser/issues/4237)) ([#4283](https://github.com/DataBiosphere/data-browser/issues/4283)) ([577f061](https://github.com/DataBiosphere/data-browser/commit/577f061bbc725b2bec322e9c00b87e75b5e14b53))


### Bug Fixes

* apply patch for prod deployment version fixes ([#4299](https://github.com/DataBiosphere/data-browser/issues/4299)) ([#4300](https://github.com/DataBiosphere/data-browser/issues/4300)) ([e9753b3](https://github.com/DataBiosphere/data-browser/commit/e9753b326f07e8ee0aef183fe674df337a191558))
* removed hca specific config from lungmap ([#4287](https://github.com/DataBiosphere/data-browser/issues/4287)) ([#4295](https://github.com/DataBiosphere/data-browser/issues/4295)) ([d167aa7](https://github.com/DataBiosphere/data-browser/commit/d167aa7adc392ef56a213b7254eb566513e15a0f))


### Chores

* added drs_uri constants ([#4271](https://github.com/DataBiosphere/data-browser/issues/4271)) ([#4293](https://github.com/DataBiosphere/data-browser/issues/4293)) ([8dc288d](https://github.com/DataBiosphere/data-browser/commit/8dc288d1737ca2605a353fc44d1763e59fee370e))
* ran cellxgene update script ([#4302](https://github.com/DataBiosphere/data-browser/issues/4302)) ([#4304](https://github.com/DataBiosphere/data-browser/issues/4304)) ([be67a34](https://github.com/DataBiosphere/data-browser/commit/be67a34bebdad01d08218419ded52413fa08a1c4))
* updated default hca catalog to dcp44 ([#4301](https://github.com/DataBiosphere/data-browser/issues/4301)) ([#4303](https://github.com/DataBiosphere/data-browser/issues/4303)) ([e53d7db](https://github.com/DataBiosphere/data-browser/commit/e53d7db7b8c1a4d2f9010c6faa3026f255efa10c))


### Build System

* add script to deploy all cc-dev sites ([#4289](https://github.com/DataBiosphere/data-browser/issues/4289)) ([#4290](https://github.com/DataBiosphere/data-browser/issues/4290)) ([6d0ee51](https://github.com/DataBiosphere/data-browser/commit/6d0ee514f7927f397dcb28f1e031893f9986e775))

## [2.2.0](https://github.com/DataBiosphere/data-browser/compare/v2.1.1...v2.2.0) (2024-11-20)


### Features

* add biological network to project detail page rhs ([#4145](https://github.com/DataBiosphere/data-browser/issues/4145)) ([#4220](https://github.com/DataBiosphere/data-browser/issues/4220)) ([188cd8b](https://github.com/DataBiosphere/data-browser/commit/188cd8b640044e33833406dd731239ab7e0e2d34))
* add version info to environment ([#4256](https://github.com/DataBiosphere/data-browser/issues/4256)) ([#4257](https://github.com/DataBiosphere/data-browser/issues/4257)) ([2a41e35](https://github.com/DataBiosphere/data-browser/commit/2a41e35738a6c48e7e6f27eec410394bbfc4a744))
* add version info to footer ([#4260](https://github.com/DataBiosphere/data-browser/issues/4260)) ([#4280](https://github.com/DataBiosphere/data-browser/issues/4280)) ([07ba9a8](https://github.com/DataBiosphere/data-browser/commit/07ba9a8325d4431383e97c01854971043bd346dc))
* add version info to footer ([#4264](https://github.com/DataBiosphere/data-browser/issues/4264)) ([c01e445](https://github.com/DataBiosphere/data-browser/commit/c01e445102e111b92e1f8812446dd04cab49ecab))
* add version info to footer for AnVIL Explorer ([#4259](https://github.com/DataBiosphere/data-browser/issues/4259)) ([#4279](https://github.com/DataBiosphere/data-browser/issues/4279)) ([48965a0](https://github.com/DataBiosphere/data-browser/commit/48965a0b6f4b1e1f17863f7eb237cc185b707c1f))
* add version info to footer for HCA Data Explorer ([#4261](https://github.com/DataBiosphere/data-browser/issues/4261)) ([#4282](https://github.com/DataBiosphere/data-browser/issues/4282)) ([e32d084](https://github.com/DataBiosphere/data-browser/commit/e32d084eb738dbaf52dd94616498ff95dec75a28))
* add version info to footer for LungMap Explorer ([#4264](https://github.com/DataBiosphere/data-browser/issues/4264)) ([#4284](https://github.com/DataBiosphere/data-browser/issues/4284)) ([c01e445](https://github.com/DataBiosphere/data-browser/commit/c01e445102e111b92e1f8812446dd04cab49ecab))
* add version info to footer for ncpi ([#4263](https://github.com/DataBiosphere/data-browser/issues/4263)) ([aec4a28](https://github.com/DataBiosphere/data-browser/commit/aec4a283f47ade77b57e91517462415eddaba46e))
* add version info to footer for NCPI catalog ([#4263](https://github.com/DataBiosphere/data-browser/issues/4263)) ([#4285](https://github.com/DataBiosphere/data-browser/issues/4285)) ([aec4a28](https://github.com/DataBiosphere/data-browser/commit/aec4a283f47ade77b57e91517462415eddaba46e))
* added tracking id to bulk download exportMethod ([#4225](https://github.com/DataBiosphere/data-browser/issues/4225)) ([#4232](https://github.com/DataBiosphere/data-browser/issues/4232)) ([e56bd89](https://github.com/DataBiosphere/data-browser/commit/e56bd896bb582b3be3cc084ecd2cf973b65beee2))
* allow user to filter by access facet ([#4133](https://github.com/DataBiosphere/data-browser/issues/4133)) ([#4221](https://github.com/DataBiosphere/data-browser/issues/4221)) ([ee87b40](https://github.com/DataBiosphere/data-browser/commit/ee87b409dfc49ae04ccef588b7fa124fce192cf5))
* update anvil catalog for 2024-11-13 ([#4269](https://github.com/DataBiosphere/data-browser/issues/4269)) ([#4270](https://github.com/DataBiosphere/data-browser/issues/4270)) ([da831d0](https://github.com/DataBiosphere/data-browser/commit/da831d07c048f77f83a5ec9c8c48f4fc5105f5f7))
* use dataset_id instead of title for dataset summary and file queries ([#4273](https://github.com/DataBiosphere/data-browser/issues/4273)) ([#4274](https://github.com/DataBiosphere/data-browser/issues/4274)) ([eec90b7](https://github.com/DataBiosphere/data-browser/commit/eec90b70177dd38b4d89729919807ca72f72b2f8))


### Bug Fixes

* append newline before adding version info to env file ([#4278](https://github.com/DataBiosphere/data-browser/issues/4278)) ([#4281](https://github.com/DataBiosphere/data-browser/issues/4281)) ([08c3638](https://github.com/DataBiosphere/data-browser/commit/08c3638059256bca80ef11440f9d9b659a8d0243))


### Chores

* move contents of explorer to top level ([#4230](https://github.com/DataBiosphere/data-browser/issues/4230)) ([#4242](https://github.com/DataBiosphere/data-browser/issues/4242)) ([c433541](https://github.com/DataBiosphere/data-browser/commit/c4335416e8d0f456e58f15d8419df5ab616ec309))
* ncpi data update ([#4267](https://github.com/DataBiosphere/data-browser/issues/4267)) ([#4268](https://github.com/DataBiosphere/data-browser/issues/4268)) ([445756f](https://github.com/DataBiosphere/data-browser/commit/445756f643792cf6472ae95b6dc4ebf1b3b57e9e))
* remove obsolete build scripts ([#4249](https://github.com/DataBiosphere/data-browser/issues/4249)) ([#4251](https://github.com/DataBiosphere/data-browser/issues/4251)) ([b52f7e3](https://github.com/DataBiosphere/data-browser/commit/b52f7e34a47ebc534e3f1fa3623af02af59e6956))
* uninstall storybook ([#4248](https://github.com/DataBiosphere/data-browser/issues/4248)) ([#4253](https://github.com/DataBiosphere/data-browser/issues/4253)) ([e2f7f9d](https://github.com/DataBiosphere/data-browser/commit/e2f7f9d075a419a9a177d874ca93bd611631762c))
* update anvil default catalog to anvil8 ([#4275](https://github.com/DataBiosphere/data-browser/issues/4275)) ([cc780a5](https://github.com/DataBiosphere/data-browser/commit/cc780a570205760df1ba41d05ae5ad3096189196))
* update anvil explorer default catalog to anvil8 ([#4275](https://github.com/DataBiosphere/data-browser/issues/4275)) ([#4276](https://github.com/DataBiosphere/data-browser/issues/4276)) ([cc780a5](https://github.com/DataBiosphere/data-browser/commit/cc780a570205760df1ba41d05ae5ad3096189196))
* update findable-ui to v14.0.0 ([#4235](https://github.com/DataBiosphere/data-browser/issues/4235)) ([#4255](https://github.com/DataBiosphere/data-browser/issues/4255)) ([e589a84](https://github.com/DataBiosphere/data-browser/commit/e589a842490bb7762b8c502ef0de043b69d46786))
* upgrade findable-ui to 15.0.0 ([#4262](https://github.com/DataBiosphere/data-browser/issues/4262)) ([#4277](https://github.com/DataBiosphere/data-browser/issues/4277)) ([bea4af2](https://github.com/DataBiosphere/data-browser/commit/bea4af2e10caddbe5e13cbf492eeaedda17e7994))


### Tests

* allowed empty filter options on testFilterPersistence ([#4211](https://github.com/DataBiosphere/data-browser/issues/4211)) ([#4243](https://github.com/DataBiosphere/data-browser/issues/4243)) ([fbd920f](https://github.com/DataBiosphere/data-browser/commit/fbd920f10f2c5ac6e38280e0dc308accc5141964))
* create tests for index export button ([#4117](https://github.com/DataBiosphere/data-browser/issues/4117)) ([#4217](https://github.com/DataBiosphere/data-browser/issues/4217)) ([71df859](https://github.com/DataBiosphere/data-browser/commit/71df859b443f09a3d02a23297800668ae64c305b))
* rationalized test timeouts ([#4213](https://github.com/DataBiosphere/data-browser/issues/4213)) ([#4266](https://github.com/DataBiosphere/data-browser/issues/4266)) ([22db235](https://github.com/DataBiosphere/data-browser/commit/22db23520eb248557c540e3e215393dc6302c444))
* reliability fixes to testsortAzul ([#4210](https://github.com/DataBiosphere/data-browser/issues/4210)) ([#4234](https://github.com/DataBiosphere/data-browser/issues/4234)) ([88717dd](https://github.com/DataBiosphere/data-browser/commit/88717dd3bb652ae11c08322ef4fcd0c639bbd5d2))
* removed assertion that cells would have text from testsortAzul ([#4210](https://github.com/DataBiosphere/data-browser/issues/4210)) ([88717dd](https://github.com/DataBiosphere/data-browser/commit/88717dd3bb652ae11c08322ef4fcd0c639bbd5d2))


### Continuous Integration

* update release please changelog types ([#4250](https://github.com/DataBiosphere/data-browser/issues/4250)) ([#4252](https://github.com/DataBiosphere/data-browser/issues/4252)) ([48cd3da](https://github.com/DataBiosphere/data-browser/commit/48cd3dad4cc35f144eb56c0b1fbdd67986b4d8a6))
