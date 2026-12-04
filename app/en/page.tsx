import { Home } from "@/app/components/home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en");

export default function Page() {
  return <Home locale="en" />;
}
