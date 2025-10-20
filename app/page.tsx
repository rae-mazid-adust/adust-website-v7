import HeroSlider from "@/components/HeroSlider";
import AboutSplit from "@/components/AboutSplit";
import InfoCards from "@/components/InfoCards";
import OnlineServices from "@/components/OnlineServices";
import NewsSection from "@/components/NewsSection";
import AdmissionHighlight from "@/components/AdmissionHighlight";
import ResearchAchievements from "@/components/ResearchAchievements";
import YouTubeGrid from "@/components/YouTubeGrid";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <AboutSplit />
      <section className="section">
        <div className="container grid md:grid-cols-[1fr_320px] gap-8">
          <InfoCards />
          <OnlineServices />
        </div>
      </section>
      <NewsSection />
      <AdmissionHighlight />
      <ResearchAchievements />
      <YouTubeGrid />
    </>
  );
}
