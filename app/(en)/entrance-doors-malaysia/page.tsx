import type { Metadata } from "next";

import { GuideBody } from "@/components/pages/GuideBody";
import { JsonLd } from "@/components/site/JsonLd";
import { guide } from "@/lib/guides";
import { guideGraph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

/** A product guide. The copy and the reason these pages exist are in
    lib/guides.ts; the layout is GuideBody. */
const GUIDE = guide("entrance");

export const metadata: Metadata = pageMetadata(GUIDE.seo);

export default function Page() {
  return (
    <>
      <JsonLd data={guideGraph(GUIDE)} />
      <GuideBody guide={GUIDE} />
    </>
  );
}
