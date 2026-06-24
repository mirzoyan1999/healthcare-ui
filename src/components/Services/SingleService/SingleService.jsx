import { Flex, Text } from "@chakra-ui/react";
import ServiceHero from "../../../assets/images/Services/SingleService/hero-image.png";

function SingleService() {
  return (
    <Flex
      w="100%"
      minH="250px"
      bgImage={`url(${ServiceHero})`}
      bgSize="cover"
      bgPosition="center"
      bgRepeat="no-repeat"
    >
      <Flex direction="column" m="0" pt="76px" pl="187px">
        <Text
          fontFamily="'Work Sans', sans-serif"
          fontWeight="400"
          fontSize="18px"
          lineHeight="140%"
          color="#1F2B6C"
        >
          Home / Services
        </Text>
        <Text
          fontFamily="'Yeseva One', serif"
          fontWeight="400"
          fontSize="48px"
          color="#1F2B6C"
        >
          Free Checkup
        </Text>
      </Flex>
    </Flex>
  );
}

export default SingleService;
