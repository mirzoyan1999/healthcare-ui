import Appointment from "./Appointment";
import { Flex, Text, Button } from "@chakra-ui/react";
import Doktor from "../../assets/images/doktor-1.png";

function Hero() {
  return (
    <Flex
      h="100vh"
      backgroundImage={`url(${Doktor})`}
      backgroundSize="cover"
      backgroundPosition="right center"
      backgroundRepeat="no-repeat"
      align="center"
      pt="167px"
      pl="186px"
      pb="167px"
      pos={"relative"}
    >
      <Flex direction="column">
        <Text
          fontFamily="Work Sans"
          fontWeight="700"
          color="#159EEC"
          letterSpacing="0.16em"
          fontSize="18px"
          textTransform="uppercase"
        >
          Caring for Life
        </Text>
        <Text
          fontFamily="'Yeseva One', serif"
          fontWeight="400"
          fontSize="48px"
          color="#1F2B6C"
          lineHeight="1.1"
          mt="8px"
        >
          Leading the Way <br /> in Medical Excellence
        </Text>
        <Button
          fontFamily="'Work Sans', sans-serif"
          fontWeight="500"
          fontSize="16px"
          color="#1F2B6C"
          width="170px"
          height="45px"
          borderRadius="50px"
          bg="#BFD2F8"
          mt="32px"
        >
          Our Services
        </Button>
      </Flex>

      <Appointment />
    </Flex>
  );
}

export default Hero;
