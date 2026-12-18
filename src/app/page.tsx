import homepageData from "@/data/homepage.json";
import type { HomepageData } from "@/types";
import HeroSlider from "@/components/hero/HeroSlider";
import AnnouncementTicker from "@/components/sections/AnnouncementTicker";
import AboutCollegeSection from "@/components/sections/AboutCollegeSection";
import FounderSection from "@/components/sections/FounderSection";
import BoardOfManagementSection from "@/components/sections/BoardOfManagementSection";
import PrincipalMessageSection from "@/components/sections/PrincipalMessageSection";
import BeyondClassroomsSection from "@/components/sections/BeyondClassroomsSection";
import VisionMissionEvents from "@/components/sections/VisionMissionEvents";
import ReasonsSection from "@/components/sections/ReasonsSection";
import CoursesSection from "@/components/sections/CoursesSection";
import StatsSection from "@/components/sections/StatsSection";
import AccreditationsSection from "@/components/sections/AccreditationsSection";
import RecruitersSection from "@/components/sections/RecruitersSection";
import HodsSection from "@/components/sections/HodsSection";
import LifeAtSeacetSection from "@/components/sections/LifeAtSeacetSection";
import GalleryShowcaseSection from "@/components/sections/GalleryShowcaseSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import RecentEventsAndEnquiry from "@/components/sections/RecentEventsAndEnquiry";

const data = homepageData as HomepageData;

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={data.heroSlides} />
      <AnnouncementTicker announcements={data.announcements} />
      <VisionMissionEvents
        vision={data.vision}
        missions={data.missions}
        upcomingEvents={data.upcomingEvents}
      />
      <AboutCollegeSection about={data.about} />
      <FounderSection />
      <BoardOfManagementSection />
      <PrincipalMessageSection principal={data.principalMessage} />
      <BeyondClassroomsSection stats={data.stats} />
      <ReasonsSection reasons={data.reasons} />
      <CoursesSection
        coursesOffered={data.coursesOffered}
        popularCourses={data.popularCourses}
      />
      <StatsSection stats={data.stats} />
      <AccreditationsSection />
      <RecruitersSection recruiters={data.recruiters} />
      <HodsSection hods={data.hods} />
      <LifeAtSeacetSection />
      <GalleryShowcaseSection />
      <TestimonialsSection testimonials={data.testimonials} />
      <RecentEventsAndEnquiry recentEvents={data.recentEvents} />
    </>
  );
}
