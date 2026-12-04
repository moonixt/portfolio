import { Home } from "@/app/components/home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("pt");

export default function Page() {
  return <Home locale="pt" />;
}
