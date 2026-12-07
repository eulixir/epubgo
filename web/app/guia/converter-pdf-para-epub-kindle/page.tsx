import { KindleGuide, kindleGuideMetadata } from "../kindle-guide";

export const metadata = kindleGuideMetadata("pt-BR");

export default function Page() {
  return <KindleGuide locale="pt-BR" />;
}
