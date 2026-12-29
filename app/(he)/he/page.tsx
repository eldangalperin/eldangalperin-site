import { HomeContent } from "@/components/home/HomeContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ locale: "he", path: "/" });

export default function Home() {
  return <HomeContent />;
}
