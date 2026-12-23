import { redirect } from "next/navigation";

// I regali fatti e ricevuti ora stanno in fondo alla pagina "Gift Pro".
export default function GiftsPage() {
  redirect("/dashboard/gift");
}
