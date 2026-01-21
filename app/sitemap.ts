import { MetadataRoute } from "next";
import { services } from "@/content/services";
import { locations } from "@/content/locations";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://svbo-kfz.de";

  const routes = [
    "",
    "/leistungen",
    "/standorte",
    "/ueber-uns",
    "/kontakt",
    "/karriere",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/leistungen/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const locationRoutes = locations.map((location) => ({
    url: `${baseUrl}/standorte/${location.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...routes, ...serviceRoutes, ...locationRoutes];
}

