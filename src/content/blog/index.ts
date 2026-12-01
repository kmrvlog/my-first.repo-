import type { BlogArticle } from "./types";
import { batch01 } from "./batch-01";
import { batch02 } from "./batch-02";
import { batch03 } from "./batch-03";
import { batch04 } from "./batch-04";
import { batch05 } from "./batch-05";
import { batch06 } from "./batch-06";
import { batch07 } from "./batch-07";
import { batch08 } from "./batch-08";
import { batch09 } from "./batch-09";
import { batch10 } from "./batch-10";
import { batch11 } from "./batch-11";
import { batch12 } from "./batch-12";
import { batch13 } from "./batch-13";
import { batch14 } from "./batch-14";
import { batch15 } from "./batch-15";
import { batch16 } from "./batch-16";

/** Order matters: articles are published in this order (see src/config/blog.ts). */
export const articles: BlogArticle[] = [...batch01, ...batch02, ...batch03, ...batch04, ...batch05, ...batch06, ...batch07, ...batch08, ...batch09, ...batch10, ...batch11, ...batch12, ...batch13, ...batch14, ...batch15, ...batch16];
