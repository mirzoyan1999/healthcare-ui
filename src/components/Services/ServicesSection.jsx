import { Flex, Image, Box, Text, Link, SimpleGrid } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

import DoktorCheckingPulse from "../../assets/images/Services/doctor-checking-pulse.png";
import ArrowRightIcon from "../../assets/images/Services/icon/arrow-right-icon.png";
import MedicinIcon from "../../assets/images/Services/icon/medicine-icon.png";

function ServicesSection() {
  const cards = Array(6).fill(0); // 3 + 3

  return (
    <SimpleGrid columns={3} spacing="20px" mt="64px">
      {cards.map((_, index) => (
        <Box key={index} role="group" w="317px" h="552px">
          <Box position="relative">
            {/* IMAGE */}
            <Image
              src={DoktorCheckingPulse}
              alt="DoktorCheckingPulse"
              transition="0.3s"
            />

            <Box
              position="absolute"
              top="0"
              left="0"
              w="100%"
              h="300px"
              bg="#1F2B6C"
              opacity="0"
              transition="0.3s"
              _groupHover={{
                opacity: "0.75",
              }}
            />

            <Box
              position="absolute"
              left="50%"
              top="50%"
              w={"48px"}
              h={"48px"}
              transform={"translate(-50%, -50%)"}
              display="none"
              alignItems="center"
              justifyContent="center"
              zIndex="10"
              _groupHover={{
                display: "flex",
              }}
            >
              <Image w={"full"} src={MedicinIcon} alt="MedicinIcon" />
            </Box>

            <Box
              position="absolute"
              right="20px"
              bottom="-35px"
              w="80px"
              h="80px"
              bg="#1F2B6C"
              borderRadius="50%"
              display="flex"
              alignItems="center"
              justifyContent="center"
              zIndex="10"
              _groupHover={{
                display: "none !important",
              }}
            >
              <Image
                src={MedicinIcon}
                w="26.62px"
                h="26.67px"
                alt="MedicinIcon"
              />
            </Box>
          </Box>

          {/* TEXT (UNCHANGED - NO MODIFICATIONS) */}
          <Flex
            pt="56px"
            pl="20px"
            direction="column"
            borderLeft="1px solid #E5E5E5"
            borderRight="1px solid #E5E5E5"
            borderBottom="1px solid #E5E5E5"
            borderRadius="5px"
            pb="32px"
          >
            <Text
              color="#1F2B6C"
              fontFamily="'Work Sans', sans-serif"
              fontWeight="500"
              fontSize="26px"
            >
              Free Checkup
            </Text>

            <Text
              color="#212124"
              fontFamily="'Work Sans', sans-serif"
              fontWeight="400"
              lineHeight="140%"
              fontSize="16px"
              pt="8px"
            >
              Lorem ipsum dolor sit amet, <br /> consectetur adipiscing Quisque{" "}
              <br />
              placerat Convallis felis vitae tortor <br /> augue. Velit nascetur
              massa in.
            </Text>

            <Flex align="center" gap="10px" pt="16px">
              <Link
                as={RouterLink}
                to="/single-service"
                color="#159EEC"
                fontFamily="'Work Sans', sans-serif"
                fontWeight="400"
                lineHeight="140%"
                fontSize="16px"
                textTransform="none"
                _groupHover={{ textTransform: "uppercase" }}
                transition="0.3s"
              >
                Learn More
              </Link>

              <Image src={ArrowRightIcon} alt="ArrowRightIcon" />
            </Flex>
          </Flex>
        </Box>
      ))}
    </SimpleGrid>
  );
}

export default ServicesSection;
