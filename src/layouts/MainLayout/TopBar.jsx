import { Flex, Text, Box, Image, Link, HStack } from "@chakra-ui/react";
import Emergency from "../../assets/images/icons/emergency.png";
import Workhour from "../../assets/images/icons/workhour.png";
import Location from "../../assets/images/icons/location.png";
import LogoDark from "../../assets/images/LogoLight.svg";

function TopBar() {
  return (
    <Flex w="100%" justify="center" mt="19px" mb="19px" bg="white">
      <Flex
        w="1200px"
        align="center"
        justify="space-between"
        gap="20px"
        px="20px"
      >
        <Image src={LogoDark} alt="Logo" draggable={false} />

        <HStack gap={5}>
          <Flex align="center" gap="2">
            <Image src={Emergency} alt="Emergency" />
            <Flex direction="column">
              <Text
                fontFamily="Work Sans"
                fontWeight="500"
                fontSize="16px"
                color="#1F2B6C"
                textTransform="uppercase"
              >
                Emergency
              </Text>

              <Link
                fontFamily="Work Sans"
                fontWeight="500"
                fontSize="16px"
                color="#159EEC"
                href="tel:+237681812255"
                textDecoration="none"
              >
                (237) 681-812-255
              </Link>
            </Flex>
          </Flex>

          <Flex align="center" gap="2">
            <Image src={Workhour} alt="Workhour" />
            <Flex direction="column">
              <Text
                fontFamily="Work Sans"
                fontWeight="500"
                fontSize="16px"
                color="#1F2B6C"
                textTransform="uppercase"
              >
                Work Hour
              </Text>
              <Link
                href="#"
                textDecoration="none"
                fontFamily="Work Sans"
                fontWeight="500"
                fontSize="16px"
                color="#159EEC"
              >
                09:00 - 20:00 Everyday
              </Link>
            </Flex>
          </Flex>

          <Flex align="center" gap="2">
            <Image src={Location} alt="Location" />
            <Flex direction="column">
              <Text
                fontFamily="Work Sans"
                fontWeight="500"
                fontSize="16px"
                color="#1F2B6C"
                textTransform="uppercase"
              >
                Location
              </Text>
              <Link
                href="https://www.google.com/maps/search/?api=1&query=0123+Some+Place"
                target="_blank"
                textDecoration="none"
                color="#159EEC"
                fontFamily="Work Sans"
                fontWeight="500"
                fontSize="16px"
              >
                0123 Some Place
              </Link>
            </Flex>
          </Flex>
        </HStack>
      </Flex>
    </Flex>
  );
}

export default TopBar;
