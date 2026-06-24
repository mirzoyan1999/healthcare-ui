import { useState } from "react";
import { Flex, Text, Image, Box } from "@chakra-ui/react";
import { Link as ChakraLink } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import Medical from "../../assets/images/OurServiceLinks/medical.png";
import HeartMedical from "../../assets/images/OurServiceLinks/heartmedical.png";
import MedicineIcon from "../../assets/images/OurServiceLinks/medicineIcon.png";
import BloodBankIcon from "../../assets/images/OurServiceLinks/bloodBankIcon.png";
import ServiceDoctor from "../../assets/images/OurServiceImages/serviceDoctor.png";
import ThreeWomenDoctors from "../../assets/images/OurServiceImages/threewomendoctors.png";

const services = [
  { image: Medical, title: "Free Checkup" },
  { image: HeartMedical, title: "Cardiogram" },
  { image: MedicineIcon, title: "DNA Testing" },
  { image: BloodBankIcon, title: "Blood Bank" },
];

function OurServices() {
  const [activeService, setActiveService] = useState("Cardiogram");
  return (
    <Flex w="80%" justify="center" direction="column" pt="40px">
      <Flex direction="column" align="center">
        <Text
          color="#159EEC"
          fontFamily="'Work Sans', serif"
          fontWeight="700"
          fontSize="18px"
          letterSpacing="0.16em"
          textTransform="uppercase"
        >
          Care you can believe in
        </Text>
        <Text
          color="#1F2B6C"
          fontFamily="'Yeseva One', serif"
          fontWeight="400"
          fontSize="32px"
          textTransform="capitalize"
        >
          our services
        </Text>
      </Flex>
      <Flex gap="32px" align="stretch">
        <Flex
          direction="column"
          w="157px"
          h="484px"
          borderRadius="5px"
          border="1px solid #E2E8F0"
          overflow="hidden"
          flexShrink="0"
        >
          {services.map((service) => {
            const isActive = activeService === service.title;
            return (
              <Flex
                key={service.title}
                pt="24px"
                w="100%"
                h="106px"
                direction="column"
                alignItems="center"
                bg={isActive ? "#1F2B6C" : "white"}
                cursor="pointer"
                transition="0.3s"
                _hover={{ bg: "#1F2B6C" }}
                onClick={() => setActiveService(service.title)}
              >
                <Image
                  w="32px"
                  h="32px"
                  src={service.image}
                  alt={service.title}
                />
                <ChakraLink
                  as={RouterLink}
                  to="/"
                  mt="8px"
                  color={isActive ? "#BFD2F8" : "#212124"}
                  fontFamily="'Work Sans', sans-serif"
                  fontWeight="400"
                  lineHeight="140%"
                  fontSize="16px"
                  _hover={{ color: "#BFD2F8", textDecoration: "none" }}
                >
                  {service.title}
                </ChakraLink>
              </Flex>
            );
          })}
          <Flex
            w="100%"
            h="60px"
            alignItems="center"
            justifyContent="center"
            cursor="pointer"
            transition="0.3s"
            bg={activeService === "View All" ? "#1F2B6C" : "white"}
            _hover={{ bg: "#1F2B6C" }}
            onClick={() => setActiveService("View All")}
          >
            <ChakraLink
              as={RouterLink}
              to="/"
              color={activeService === "View All" ? "#BFD2F8" : "#212124"}
              fontFamily="'Work Sans', sans-serif"
              fontWeight="500"
              fontSize="14px"
              _hover={{ color: "#BFD2F8", textDecoration: "none" }}
            >
              View All
            </ChakraLink>
          </Flex>
        </Flex>
        <Flex flex="1" align="stretch">
          <Flex direction="column" flex="1" mt="27px">
            <Text
              color="#000000"
              fontFamily="'Work Sans', sans-serif"
              fontWeight="500"
              fontSize="26px"
              mb="16px"
            >
              A passion for putting patients first.
            </Text>
            <Flex gap="54px">
              {/* Left Column */}
              <Flex direction="column" gap="12px">
                <Flex align="center" gap="10px">
                  <Box bg="#159EEC" borderRadius="50%" w="16px" h="16px" />
                  <Text
                    color="#000000"
                    fontFamily="'Work Sans', sans-serif"
                    fontWeight="400"
                    fontSize="18px"
                    lineHeight="140%"
                  >
                    A Passion for Healing
                  </Text>
                </Flex>

                <Flex align="center" gap="10px">
                  <Box bg="#159EEC" borderRadius="50%" w="16px" h="16px" />
                  <Text
                    color="#000000"
                    fontFamily="'Work Sans', sans-serif"
                    fontWeight="400"
                    fontSize="18px"
                    lineHeight="140%"
                  >
                    All our best
                  </Text>
                </Flex>

                <Flex align="center" gap="10px">
                  <Box bg="#159EEC" borderRadius="50%" w="16px" h="16px" />
                  <Text
                    color="#000000"
                    fontFamily="'Work Sans', sans-serif"
                    fontWeight="400"
                    fontSize="18px"
                    lineHeight="140%"
                  >
                    A Legacy of Excellence
                  </Text>
                </Flex>
              </Flex>

              {/* Right Column */}
              <Flex direction="column" gap="12px">
                <Flex align="center" gap="10px">
                  <Box bg="#159EEC" borderRadius="50%" w="16px" h="16px" />
                  <Text
                    color="#000000"
                    fontFamily="'Work Sans', sans-serif"
                    fontWeight="400"
                    fontSize="18px"
                    lineHeight="140%"
                  >
                    5-Star Care
                  </Text>
                </Flex>

                <Flex align="center" gap="10px">
                  <Box bg="#159EEC" borderRadius="50%" w="16px" h="16px" />
                  <Text
                    color="#000000"
                    fontFamily="'Work Sans', sans-serif"
                    fontWeight="400"
                    fontSize="18px"
                    lineHeight="140%"
                  >
                    Believe in Us
                  </Text>
                </Flex>

                <Flex align="center" gap="10px">
                  <Box bg="#159EEC" borderRadius="50%" w="16px" h="16px" />
                  <Text
                    color="#000000"
                    fontFamily="'Work Sans', sans-serif"
                    fontWeight="400"
                    fontSize="18px"
                    lineHeight="140%"
                  >
                    Always Caring
                  </Text>
                </Flex>
              </Flex>
            </Flex>
            <Flex direction="column" gap="16px" mt="32px">
              <Text
                color="#000000"
                fontFamily="'Work Sans', sans-serif"
                fontWeight="400"
                fontSize="16px"
                lineHeight="140%"
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.<br />
                Quisque placerat scelerisque tortor ornare ornare. Quisque<br/>
                placerat scelerisque tortor ornare ornare. Convallis felis<br />
                vitae tortor augue. Velit nascetur proin massa in.  <br />
                Consequat faucibus porttitor enim et.
              </Text>
              <Text
                color="#000000"
                fontFamily="'Work Sans', sans-serif"
                fontWeight="400"
                fontSize="16px"
                lineHeight="140%"
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                <br /> Quisque placerat scelerisque. Convallis felis vitae
                tortor <br /> augue. Velit nascetur proin massa in.
              </Text>
            </Flex>
          </Flex>

          <Flex direction="column" gap="21px" flexShrink="0">
            <Image src={ServiceDoctor} alt="servicedoctor" />
            <Image src={ThreeWomenDoctors} alt="threewomendoctors" />
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}
export default OurServices;
