import { Flex, Text } from "@chakra-ui/react";
import AboutDoctors from "../../assets/images/About-Images/about-doctors.png";
import AppBreadcrumb from "../Breadcrumb/AppBreadcrumb";

function AboutHero() {
  return (
    <Flex
      h="250px"
      w="100%"
      bgImage={`linear-gradient(rgba(255,255,255,0.5), rgba(255,255,255,0.5)), url(${AboutDoctors})`}
      bgSize="cover"
      bgPosition="center"
      bgRepeat="no-repeat"
      direction="column"
      position="relative"
      pt="76px"
      pl="187px"
    >
      <AppBreadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Services", path: "/services" },
        ]}
      />

      <Text
        fontFamily="'Yaseva One', serif"
        color="#1F2B6C"
        fontSize="48px"
        fontWeight="400"
        mt="0px"
      >
        About us
      </Text>
    </Flex>
  );
}

export default AboutHero;
