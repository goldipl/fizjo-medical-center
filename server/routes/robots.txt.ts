import { site } from "#shared/site";

export default defineEventHandler((event) => {
  setResponseHeader(event, "content-type", "text/plain; charset=utf-8");
  return ["User-Agent: *", "Allow: /", "", `Host: ${site.url}`, `Sitemap: ${site.url}/sitemap.xml`, ""].join("\n");
});
