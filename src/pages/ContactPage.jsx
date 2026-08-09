import Hero from "../components/Contact/Hero";
import ColorBar from "../components/ColorBar";
import Map from "../components/Map";
import News from "../components/News";
import ContactSection from "../components/Contact/ContactSection";
import Contact from "../components/Contact";
import { Flex } from "@chakra-ui/react";
function ContactPage() {
  return (
    <Flex w="100%" direction="column">
      <Hero />
      <ColorBar />
      <Map />
      <Flex
        w="100%"
        justify="center"
        align="center"
        gap="20px"
      >
        <ContactSection />
        <Contact grid showHeader={false} />
      </Flex>

      <Flex w="100%" justify="center">
        <Flex w="80%" justify="center" mb="65px" align="center">
          <News />
        </Flex>
      </Flex>
    </Flex>
  );
}

export default ContactPage;
