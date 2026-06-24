import { Flex, Box } from "@chakra-ui/react";
import OurServices from "../components/Services/OurServices";
import AboutColorBar from "../components/About/AboutColorBar";
import ServicesSection from "../components/Services/ServicesSection";
import Contact from "../components/Contact";
import AppBreadcrumb from "../components/Breadcrumb/AppBreadcrumb";

function ServicesPage() {
  return (
    <Flex direction="column" w="100%">
      <OurServices />
      <AboutColorBar />

      <Flex mx="auto" direction="column">
        <Box w="100%">
          <ServicesSection />
        </Box>
        <Contact />
      </Flex>
    </Flex>
  );
}

export default ServicesPage;
