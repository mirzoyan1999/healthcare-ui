import AboutHero from "../components/About/Hero";
import AboutColorBar from "../components/About/AboutColorBar";
import HeroSection from "../components/About/HeroSection";
import TestimonialsSection from "../components/About/TestimonialsSection";
import OurDoctors from "../components/OurDoctors";
import News from "../components/News";
import Contact from "../components/Contact";
import { Flex } from "@chakra-ui/react";
import AppBreadcrumb from "../components/Breadcrumb/AppBreadcrumb";

function AboutUsPage() {
  <AppBreadcrumb
    items={[
      { label: "Home", path: "/" },
      { label: "About", path: "/about" },
    ]}
  />;
  return (
    <Flex direction="column" w="100%">
      <AboutHero AppBreadcrumb={AppBreadcrumb} />
      <AboutColorBar />

      <Flex justifyContent="center" w="100%">
        <HeroSection />
      </Flex>

      <TestimonialsSection />

      <Flex justify="center">
        <Flex direction="column" align="center" w="80%">
          <OurDoctors />
          <News />
          <Contact />
        </Flex>
      </Flex>
    </Flex>
  );
}

export default AboutUsPage;
