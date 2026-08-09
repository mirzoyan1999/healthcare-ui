import { Flex, Text } from "@chakra-ui/react";
import HeroImage from "../../assets/images/Contact/hero-image.png";
import AppBreadcrumb from "../Breadcrumb/AppBreadcrumb";
// import { label } from "framer-motion/client";
function Hero() {
  return (
    <Flex
      direction="column"
      w="100%"
      h="250px"
      bgSize="cover"
      bgPosition="center"
      bgRepeat="no-repeat"
      pt="76px"
      pl="187px"
      bg={`linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)), url(${HeroImage})`}
    >
      <AppBreadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Contact", path: "/contact" },
        ]}
      />
      <Text
        fontFamily="Yaseva-One, serif"
        fontWeight="400"
        fontSize="48px"
        color="#1F2B6C"
      >
        Our Contacts
      </Text>
    </Flex>
  );
}

export default Hero;
