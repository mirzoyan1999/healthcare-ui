import { Flex, Text, Link, Image, Heading } from "@chakra-ui/react";
import Vector from "../../assets/images/Vector/vector5.png";

function MeddicalSection() {
  return (
    <Flex w="80%" justify="center" mt="64px">
      <Flex direction="column">
        <Text
          color="#159EEC"
          fontFamily="'Work Sans', sans-serif"
          fontWeight="700"
          letterSpacing="0.16em"
          fontSize="18px"
          textTransform="uppercase"
          textAlign="center"
        >
          Welcome to Meddical
        </Text>
        <Heading
          color="#1F2B6C"
          fontFamily="'Yeseva One', serif"
          fontWeight="400"
          fontSize="32px"
          textAlign="center"
        >
          A Great Place to Receive Care
        </Heading>
        <Text
          color="#212124"
          fontFamily="'Work Sans', sans-serif"
          fontWeight="400"
          lineHeight="140%"
          fontSize="16px"
          textAlign="center"
          mt="15px"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
          placerat <br /> scelerisque tortor ornare ornare. Convallis felis
          vitae tortor augue. Velit nascetur <br /> proin massa in. Consequat
          faucibus porttitor enim et.
        </Text>
        <Flex justify="center" align="center" gap="10px" mt="32px">
          <Link
            color="#159EEC"
            fontFamily="'Work Sans', sans-serif"
            fontWeight="400"
            lineHeight="140%"
          >
            Learn More
          </Link>
          <Image w="10px" h="10px" src={Vector} alt="vector" />
        </Flex>
      </Flex>
    </Flex>
  );
}

export default MeddicalSection;
