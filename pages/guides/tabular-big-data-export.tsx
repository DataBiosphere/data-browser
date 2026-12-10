import { Nav } from "@databiosphere/findable-ui/lib/components/Layout/components/Nav/nav";
import { ContentView } from "@databiosphere/findable-ui/lib/views/ContentView/contentView";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import { MDXRemote } from "next-mdx-remote";
import type { JSX } from "react";
import { Content } from "../../app/components/Layout/components/Content/content";
import { MDX_COMPONENTS } from "../../app/content/common/constants";
import { getContentStaticProps } from "../../app/content/common/contentPages";
import { TABULAR_BIG_DATA_EXPORT } from "../../site-config/anvil-cmg/dev/layout/navigationItem";
import { getGuidesNavigation } from "../../site-config/anvil-cmg/dev/layout/utils";
const slug = ["guides", "tabular-big-data-export"];

export const getStaticProps: GetStaticProps = async () => {
  return getContentStaticProps({ params: { slug } });
};

const Page = ({
  layoutStyle,
  mdxSource,
}: InferGetStaticPropsType<typeof getStaticProps>): JSX.Element => {
  return (
    <ContentView
      content={
        <Content>
          <MDXRemote {...mdxSource} components={MDX_COMPONENTS} />
        </Content>
      }
      navigation={
        <Nav navigation={getGuidesNavigation(TABULAR_BIG_DATA_EXPORT)} />
      }
      layoutStyle={layoutStyle ?? undefined}
    />
  );
};

export default Page;
