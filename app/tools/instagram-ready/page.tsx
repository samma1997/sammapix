import { COMBOS, buildComboMetadata } from "@/lib/combos";
import ComboLanding from "@/components/tools/ComboLanding";

const def = COMBOS["instagram-ready"];

export const metadata = buildComboMetadata(def);

export default function Page() {
  return <ComboLanding def={def} />;
}
