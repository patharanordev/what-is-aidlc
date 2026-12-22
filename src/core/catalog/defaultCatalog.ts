import { catalogData } from "@/core/data";
import type { AidlcCatalog } from "./AidlcCatalog";
import { CatalogFactory } from "./CatalogFactory";

/** The app's catalog, validated once when the module loads. */
export const defaultCatalog: AidlcCatalog = CatalogFactory.create(catalogData);
