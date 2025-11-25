// app/page.tsx
import { RUTAS } from "@/src/constants/rutas";
import { redirect } from "next/navigation";


export default function Home() {
  redirect(RUTAS.LOGIN);
}
