import { useEffect } from "react";
import { siteConfig } from "../config/site";

function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${siteConfig.name}`
      : siteConfig.name;

    const metaDescription = document.querySelector('meta[name="description"]');

    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        description || siteConfig.description,
      );
    }
  }, [description, title]);

  return null;
}

export default PageMeta;
