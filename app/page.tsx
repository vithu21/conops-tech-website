import HomePage from "@/components/HomePage";
import {
  JsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  webPageJsonLd,
} from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteDescription, siteTitle } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: siteTitle,
  description: siteDescription,
  path: "/",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: "/",
          name: siteTitle,
          description: siteDescription,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Home", path: "/" }])}
      />
      <JsonLd data={faqPageJsonLd()} />
      <HomePage />
    </>
  );
}
