import { Flex, Text } from "@chakra-ui/react";
import Appointment from "../../assets/images/Appointment/appointment-hero-doctor.png";
import AppBreadcrumb from "../Breadcrumb/AppBreadcrumb";

function Hero() {
  return (
    <Flex
      direction="column"
      w="100%"
      h="250px"
      bgImage={`linear-gradient(rgba(255,255,255,0.5), rgba(255,255,255,0.5)), url(${Appointment})`}
      bgRepeat="no-repeat"
      bgPosition="center"
      bgSize="cover"
      pl="187px"
      pt="76px"
    >
      <AppBreadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Appointment", path: "/appointment" },
        ]}
      />
      <Text
        fontFamily="Yeseva One, serif"
        fontWeight="400"
        fontSize="48px"
        color="#1F2B6C"
      >
        Book an Appointment
      </Text>
    </Flex>
  );
}

export default Hero;
