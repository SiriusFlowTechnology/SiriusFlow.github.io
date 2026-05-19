/* useSEO Hook
   Manages SEO meta tags, Open Graph, and Twitter Card data
   Usage: useSEO({ title, description, image, url, type }) */

import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: "website" | "article";
  twitterHandle?: string;
}

export function useSEO({
  title,
  description,
  image = "https://d2xsxph8kpxj0f.cloudfront.net/310519663674888440/597j3RPaCrTaSjC8XjVtPv/hero-sphere.png",
  url = "https://siriusflow.ai",
  type = "website",
  twitterHandle = "@SiriusFlowAI",
}: SEOProps) {
  useEffect(() => {
    // Title
    document.title = title;

    // Meta Description
    updateMetaTag("description", description);

    // Open Graph
    updateMetaTag("og:title", title, "property");
    updateMetaTag("og:description", description, "property");
    updateMetaTag("og:image", image, "property");
    updateMetaTag("og:url", url, "property");
    updateMetaTag("og:type", type, "property");
    updateMetaTag("og:site_name", "SiriusFlow", "property");

    // Twitter Card
    updateMetaTag("twitter:card", "summary_large_image");
    updateMetaTag("twitter:title", title);
    updateMetaTag("twitter:description", description);
    updateMetaTag("twitter:image", image);
    updateMetaTag("twitter:creator", twitterHandle);

    // Canonical URL
    updateCanonicalTag(url);
  }, [title, description, image, url, type, twitterHandle]);
}

function updateMetaTag(
  name: string,
  content: string,
  attribute: "name" | "property" = "name"
) {
  let tag = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, name);
    document.head.appendChild(tag);
  }

  tag.content = content;
}

function updateCanonicalTag(url: string) {
  let tag = document.querySelector("link[rel='canonical']") as HTMLLinkElement;

  if (!tag) {
    tag = document.createElement("link");
    tag.rel = "canonical";
    document.head.appendChild(tag);
  }

  tag.href = url;
}
