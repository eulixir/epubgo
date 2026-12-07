import { KindleGuide, kindleGuideMetadata } from "@/app/guia/kindle-guide";

export const metadata = kindleGuideMetadata("en");

export default function Page() {
  return <KindleGuide locale="en" />;
}
