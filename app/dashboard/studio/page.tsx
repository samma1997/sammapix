import type { Metadata } from "next";
import StudioClientWrapper from "@/components/tools/studio/StudioClientWrapper";
import { PageHead } from "@/components/dashboard/shell/dash-ui";

export const metadata: Metadata = {
  title: "Node Studio | SammaPix",
  description: "Put image tools in a row and run them on all your photos in one go.",
  robots: { index: false, follow: false },
};

export default async function StudioPage({ searchParams }: { searchParams: Promise<{ chain?: string | string[] }> }) {
  const { chain } = await searchParams;
  const start = typeof chain === "string" ? chain : undefined;
  return (
    <div className="flex flex-col">
      <div className="px-[18px] pt-[22px] md:px-8 md:pb-6 md:pt-7 xl:px-11">
        <PageHead crumb="Node Studio" title="Node Studio" sub="Connect tools into a chain. The output of one block feeds the next." />
      </div>
      <StudioClientWrapper key={start ?? ""} chain={start} />
    </div>
  );
}
