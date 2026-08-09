import { Flex, Image, Text, Box } from "@chakra-ui/react";
import SingleServiceDoktor from "../../../assets/images/Services/SingleServiceDoctor/doctor-pulse-pregnant.png";
import DnaTesting from "./Sections/DnaTestingSection";
import CardiogramSection from "./Sections/CardiogramSection";

function ServiceDetalis({ active }) {
  return (
    <>
      {active === "free_checkup" && (
        <Flex direction="column" flex="1">
          <Image
            maxW="731px"
            w="100%"
            h="454px"
            src={SingleServiceDoktor}
            alt="SingleServiceDoktor"
          />
          <Text
            fontFamily="'Yeseva One', serif"
            fontWeight="400"
            fontSize="32px"
            color="#1F2B6C"
            mt="20px"
          >
            A passion for putting patients first
          </Text>
          <Flex gap="60px" mt="10px">
            <Flex align="center" gap="10px" w="200px">
              <Box w="16px" h="16px" bg="#159EEC" borderRadius="50px" />
              <Text>A Passion for Healing</Text>
            </Flex>
            <Flex align="center" gap="10px" w="200px">
              <Box w="16px" h="16px" bg="#159EEC" borderRadius="50px" />
              <Text>5-Star Care</Text>
            </Flex>
            <Flex align="center" gap="10px" w="200px">
              <Box w="16px" h="16px" bg="#159EEC" borderRadius="50px" />
              <Text whiteSpace="nowrap"> A Legacy of Excellence</Text>
            </Flex>
          </Flex>
          <Flex gap="60px" mt="16px">
            <Flex align="center" gap="10px" w="200px">
              <Box w="16px" h="16px" bg="#159EEC" borderRadius="50px" />
              <Text>All our best</Text>
            </Flex>
            <Flex align="center" gap="10px" w="200px">
              <Box w="16px" h="16px" bg="#159EEC" borderRadius="50px" />
              <Text>Believe in Us</Text>
            </Flex>
            <Flex align="center" gap="10px" w="200px">
              <Box w="16px" h="16px" bg="#159EEC" borderRadius="50px" />
              <Text>Always Caring</Text>
            </Flex>
          </Flex>
          <Flex mt="24px" direction="column">
            <Text
              fontFamily="'Work Sans', sans-serif"
              fontWeight="400"
              lineHeight="140%"
              fontSize="16px"
              color="#000000"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
              placerat scelerisque tortor <br /> ornare ornare. Quisque placerat
              scelerisque tortor ornare ornare Convallis felis vitae tortor{" "}
              <br /> augue. Velit nascetur proin massa in. Consequat faucibus
              porttitor enim et.
            </Text>
            <Text
              fontFamily="'Work Sans', sans-serif"
              fontWeight="400"
              lineHeight="140%"
              fontSize="16px"
              color="#000000"
              pt="8px"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
              placerat scelerisque. <br /> Convallis felis vitae tortor augue.
              Velit nascetur proin massa in.
            </Text>
          </Flex>
        </Flex>
      )}

      {active === "cardiogram" && <CardiogramSection />}

      {active === "dna_testing" && <DnaTesting />}
    </>
  );
}

export default ServiceDetalis;
