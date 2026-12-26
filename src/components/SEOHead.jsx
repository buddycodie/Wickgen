import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  NOT_FOUND_SEO,
  ROUTE_SEO,
  SITE_NAME,
  SITE_URL,
} from "../config/seo";

const ROUTE_JSON_LD_ID = "wickgen-route-jsonld";

function upsertMeta(attrName, attrValue, content) {
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    if (link) link.remove();
    return;
  }
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function upsertRouteJsonLd(schema) {
  const existing = document.getElementById(ROUTE_JSON_LD_ID);
  if (!schema) {
    if (existing) existing.remove();
    return;
  }
  const script = existing || document.createElement("script");
  script.id = ROUTE_JSON_LD_ID;
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export default function SEOHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname !== "/" && pathname.endsWith("/")
        ? pathname.slice(0, -1)
        : pathname;
    const meta = ROUTE_SEO[normalizedPath] || NOT_FOUND_SEO;
    const canonicalUrl = meta.canonicalPath
      ? `${SITE_URL}${meta.canonicalPath}`
      : null;

    document.title = meta.title;

    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "keywords", meta.keywords);
    upsertMeta("name", "robots", meta.robots);

    // Open Graph
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:type", meta.ogType || "website");
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:image", DEFAULT_OG_IMAGE);
    upsertMeta("property", "og:image:alt", DEFAULT_OG_IMAGE_ALT);
    upsertMeta("property", "og:locale", "en_US");
    if (canonicalUrl) {
      upsertMeta("property", "og:url", canonicalUrl);
    }

    // Twitter / X Card
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:site", "@teamwickgen");
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
    upsertMeta("name", "twitter:image", DEFAULT_OG_IMAGE);
    upsertMeta("name", "twitter:image:alt", DEFAULT_OG_IMAGE_ALT);

    upsertCanonical(canonicalUrl);

    const graph = [];
    if (meta.breadcrumb && meta.breadcrumb.length > 0) {
      graph.push({
        "@type": "BreadcrumbList",
        itemListElement: meta.breadcrumb.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.name,
          item: `${SITE_URL}${item.path}`,
        })),
      });
    }
    if (meta.service) {
      graph.push({
        "@type": "Service",
        name: meta.service.name,
        serviceType: meta.service.serviceType,
        description: meta.service.description,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: "Worldwide",
        url: canonicalUrl,
      });
    }

    upsertRouteJsonLd(
      graph.length > 0
        ? { "@context": "https://schema.org", "@graph": graph }
        : null
    );
  }, [pathname]);

  return null;
}
