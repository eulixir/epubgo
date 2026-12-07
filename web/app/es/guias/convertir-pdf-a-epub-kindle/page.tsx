import { KindleGuide, kindleGuideMetadata } from "@/app/guia/kindle-guide";

export const metadata = kindleGuideMetadata("es");

export default function Page() {
  return <KindleGuide locale="es" />;
}
