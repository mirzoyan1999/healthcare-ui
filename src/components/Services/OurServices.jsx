import { Flex, Text } from "@chakra-ui/react";
import ServicesHeroDoctor from "../../assets/images/Services/services-hero-doctor.png";
import AppBreadcrumb from "../Breadcrumb/AppBreadcrumb";

function OurServices() {
  return (
    <Flex
      bgImage={`linear-gradient(rgba(255,255,255,0.5), rgba(255,255,255,0.5)), url(${ServicesHeroDoctor})`}
      bgSize="cover"
      bgPosition="center"
      bgRepeat="no-repeat"
      w="100%"
      h="250px"
      direction="column"
      justify="center"
      pl="180px"
      gap="8px"
    >
      <AppBreadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Services", path: "/services" },
        ]}
      />

      <Text
        color="#1F2B6C"
        fontSize="48px"
        fontWeight="700"
        mt="0px"
      >
        Our Services
      </Text>
    </Flex>
  );
}

export default OurServices;
