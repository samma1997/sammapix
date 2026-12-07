import { COMBOS, buildComboMetadata } from "@/lib/combos";
import ComboLanding from "@/components/tools/ComboLanding";

const def = COMBOS["facebook-profile-picture"];

export const metadata = buildComboMetadata(def);

export default function Page() {
  return <ComboLanding def={def} />;
}
