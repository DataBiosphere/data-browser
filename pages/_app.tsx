import "@databiosphere/findable-ui";
import { AzulEntitiesStaticResponse } from "@databiosphere/findable-ui/lib/apis/azul/common/entities";
import { Error } from "@databiosphere/findable-ui/lib/components/Error/error";
import { ErrorBoundary } from "@databiosphere/findable-ui/lib/components/ErrorBoundary/errorBoundary";
import { Head } from "@databiosphere/findable-ui/lib/components/Head/head";
import { AppLayout } from "@databiosphere/findable-ui/lib/components/Layout/components/AppLayout/appLayout.styles";
import { Floating } from "@databiosphere/findable-ui/lib/components/Layout/components/Floating/floating";
import { Footer } from "@databiosphere/findable-ui/lib/components/Layout/components/Footer/footer";
import { Header } from "@databiosphere/findable-ui/lib/components/Layout/components/Header/header";
import { Main } from "@databiosphere/findable-ui/lib/components/Layout/components/Main/main";
import { GoogleSignInAuthenticationProvider } from "@databiosphere/findable-ui/lib/google/provider";
import { setFeatureFlags } from "@databiosphere/findable-ui/lib/hooks/useFeatureFlag/common/utils";
import { CatalogProvider } from "@databiosphere/findable-ui/lib/providers/catalog/provider";
import { ConfigProvider as DXConfigProvider } from "@databiosphere/findable-ui/lib/providers/config";
import { DataDictionaryStateProvider } from "@databiosphere/findable-ui/lib/providers/dataDictionaryState/provider";
import { ExploreListProvider } from "@databiosphere/findable-ui/lib/providers/exploreList/provider";
import { getAllowedLists } from "@databiosphere/findable-ui/lib/providers/exploreList/utils";
import { ExploreStateProvider } from "@databiosphere/findable-ui/lib/providers/exploreState";
import { FileManifestStateProvider } from "@databiosphere/findable-ui/lib/providers/fileManifestState";
import { LoginGuardProvider } from "@databiosphere/findable-ui/lib/providers/loginGuard/provider";
import { ServicesProvider } from "@databiosphere/findable-ui/lib/providers/services/provider";
import { SystemStatusProvider } from "@databiosphere/findable-ui/lib/providers/systemStatus";
import { TerraProfileProvider } from "@databiosphere/findable-ui/lib/terra/provider";
import { createAppTheme } from "@databiosphere/findable-ui/lib/theme/theme";
import { DataExplorerError } from "@databiosphere/findable-ui/lib/types/error";
import { ThemeProvider as EmotionThemeProvider } from "@emotion/react";
import { createTheme, CssBaseline, Theme, ThemeProvider } from "@mui/material";
import { AppCacheProvider } from "@mui/material-nextjs/v16-pagesRouter";
import { createBreakpoints } from "@mui/system";
import { deepmerge } from "@mui/utils";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { OgMeta } from "app/components/common/OgMeta/ogMeta";
import { config } from "app/config/config";
import { FEATURES } from "app/shared/entities";
import type { AppProps } from "next/app";
import { JSX, useEffect, useState } from "react";
import TagManager from "react-gtm-module";
import { BREAKPOINTS } from "../site-config/common/constants";

const FEATURE_FLAGS = Object.values(FEATURES);
const SESSION_TIMEOUT = 15 * 60 * 1000; // 15 minutes

export interface PageProps extends AzulEntitiesStaticResponse {
  pageDescription?: string | null;
  pageTitle?: string | null;
}

setFeatureFlags(FEATURE_FLAGS);

function MyApp(props: AppProps): JSX.Element {
  const { Component, pageProps } = props;
  // Set up the site configuration, layout and theme.
  const appConfig = config();
  const {
    analytics,
    appTitle,
    browserURL,
    description,
    layout,
    redirectRootToPath,
    themeOptions,
  } = appConfig;
  const { gtmAuth, gtmId, gtmPreview } = analytics || {};
  const { floating, footer, header } = layout || {};
  const theme = createAppTheme(themeOptions);
  const { entityListType, pageDescription, pageTitle } = pageProps as PageProps;
  const [queryClient] = useState(() => new QueryClient());

  // Initialize Google Tag Manager.
  useEffect(() => {
    if (gtmId) {
      TagManager.initialize({ auth: gtmAuth, gtmId, preview: gtmPreview });
    }
  }, [gtmAuth, gtmId, gtmPreview]);

  return (
    <AppCacheProvider {...props}>
      <QueryClientProvider client={queryClient}>
        <EmotionThemeProvider theme={theme}>
          <ThemeProvider theme={theme}>
            <DXConfigProvider
              config={appConfig}
              entityListType={entityListType}
            >
              <Head pageTitle={pageTitle ?? undefined} />
              <OgMeta
                appTitle={appTitle}
                browserURL={browserURL}
                defaultDescription={description}
                pageDescription={pageDescription}
                pageTitle={pageTitle}
              />
              <CssBaseline />
              <CatalogProvider>
                <ServicesProvider>
                  <SystemStatusProvider>
                    <GoogleSignInAuthenticationProvider
                      SessionController={TerraProfileProvider}
                      timeout={SESSION_TIMEOUT}
                    >
                      <LoginGuardProvider>
                        <AppLayout>
                          <ThemeProvider
                            theme={(theme: Theme): Theme => {
                              // eslint-disable-next-line @typescript-eslint/no-unused-vars -- MUI internal property 'vars' is automatically added when cssVariables is enabled.
                              const { vars, ...themeWithoutVars } = theme;
                              return createTheme(
                                deepmerge(themeWithoutVars, {
                                  breakpoints: createBreakpoints(BREAKPOINTS),
                                })
                              );
                            }}
                          >
                            <Header {...header} />
                          </ThemeProvider>
                          <ExploreListProvider
                            allowedLists={getAllowedLists(appConfig)}
                            initialList={
                              entityListType || redirectRootToPath.slice(1)
                            }
                          >
                            <ExploreStateProvider
                              entityListType={entityListType}
                            >
                              <DataDictionaryStateProvider>
                                <Main>
                                  <ErrorBoundary
                                    fallbackRender={({
                                      error,
                                      reset,
                                    }: {
                                      error: DataExplorerError;
                                      reset: () => void;
                                    }): JSX.Element => (
                                      <Error
                                        errorMessage={error.message}
                                        requestUrlMessage={
                                          error.requestUrlMessage
                                        }
                                        rootPath={redirectRootToPath}
                                        onReset={reset}
                                      />
                                    )}
                                  >
                                    <FileManifestStateProvider>
                                      <Component {...pageProps} />
                                      <Floating {...floating} />
                                    </FileManifestStateProvider>
                                  </ErrorBoundary>
                                </Main>
                              </DataDictionaryStateProvider>
                            </ExploreStateProvider>
                          </ExploreListProvider>
                          <Footer {...footer} />
                        </AppLayout>
                      </LoginGuardProvider>
                    </GoogleSignInAuthenticationProvider>
                  </SystemStatusProvider>
                </ServicesProvider>
              </CatalogProvider>
            </DXConfigProvider>
          </ThemeProvider>
        </EmotionThemeProvider>
      </QueryClientProvider>
    </AppCacheProvider>
  );
}

export default MyApp;
