import type { Metadata } from "next";
import AllToolsBrowser from "@/components/tools/AllToolsBrowser";
import { DashPage } from "@/components/dashboard/shell/DashAside";
import { PageHead } from "@/components/dashboard/shell/dash-ui";
import { ALL_TOOLS, GROUPS } from "@/lib/all-tools";
import { TOOL_COUNT } from "@/lib/constants";
import { dashHref } from "@/lib/dashboard/dash-href";

export const metadata: Metadata = { title: "All tools | SammaPix", robots: { index: false, follow: false } };

export default async function DashboardToolsPage({ searchParams }: { searchParams: Promise<{ g?: string }> }) {
  const { g } = await searchParams;
  const start = GROUPS.some((x) => x.key === g) ? g : "all";
  return (
    <DashPage>
      <PageHead crumb="Tools" title={`All ${TOOL_COUNT} tools`} sub="Search in your own words, or go by what you want to do." />
      <AllToolsBrowser key={start} start={start} items={ALL_TOOLS.map((t) => ({ ...t, href: dashHref(t.href) }))} />
    </DashPage>
  );
}
