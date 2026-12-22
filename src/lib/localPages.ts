import { getContent } from "@/lib/content";
import { buildCatalog, priceFacts } from "@/data/services";
import { buildSite } from "@/data/site";
import { buildLocations } from "@/data/locations";

// What every Delhi NCR / city / area page needs from the saved content.
export async function loadLocalPage() {
  const content = await getContent();
  const catalog = buildCatalog(content.catalog);
  return {
    content,
    catalog,
    facts: priceFacts(catalog),
    site: buildSite(content.settings),
    locations: buildLocations(content.locations, content.subLocations),
  };
}
