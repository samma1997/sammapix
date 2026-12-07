import { COMBOS, buildComboMetadata } from "@/lib/combos";
import ComboLanding from "@/components/tools/ComboLanding";

const def = COMBOS["watermark-resize"];

export const metadata = buildComboMetadata(def);

export default function Page() {
  return <ComboLanding def={def} />;
}
