import { LandingPage } from "@/components/LandingPage";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <LandingPage />
    </SmoothScroll>
  );
}
