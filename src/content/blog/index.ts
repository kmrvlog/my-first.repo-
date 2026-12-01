import type { BlogArticle } from "./types";
import { batch01 } from "./batch-01";
import { batch02 } from "./batch-02";
import { batch03 } from "./batch-03";

/** Order matters: articles are published in this order (see src/config/blog.ts). */
export const articles: BlogArticle[] = [...batch01, ...batch02, ...batch03];
