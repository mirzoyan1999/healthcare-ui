import { Flex, Image, Text, Box } from "@chakra-ui/react";
import FemaleDoctors from "../../assets/images/About-Images/female-doctors.png";

const features = [
  ["Always Caring", "5-Star Care", "Believe in Us"],
  ["5-Star Care", "Believe in Us", "A Legacy of Excellence"],
];

function FeatureItem({ label }) {
  return (
    <Flex align="center" gap="10px">
      <Box w="16px" h="16px" borderRadius="50px" bg="#159EEC" flexShrink={0} />
      <Text
        m="0"
        color="#000000"
        fontFamily="'Work Sans', sans-serif"
        fontWeight="400"
        fontSize="18px"
        lineHeight="140%"
      >
        {label}
      </Text>
    </Flex>
  );
}

function HeroSection() {
  return (
    <Flex w="80%" mt="64px" mx="auto" gap="20px" align="flex-start">
      <Image src={FemaleDoctors} alt="FemaleDoctors" />
      <Flex direction="column" flex="1">
        <Text
          fontFamily="'Work Sans', sans-serif"
          fontWeight="700"
          fontSize="18px"
          letterSpacing="0.16em"
          color="#159EEC"
          textTransform="uppercase"
        >
          Welcome to Hospital name
        </Text>
        <Text
          fontFamily="'Yeseva One', serif"
          fontWeight="400"
          fontSize="48px"
          color="#1F2B6C"
          textTransform="uppercase"
          m="0"
          lineHeight="1.2"
          mt="8px"
        >
          Best Care for Your <br /> Good Health
        </Text>

        <Flex mt="16px" gap="70px">
          {features.map((column, columnIndex) => (
            <Flex key={columnIndex} direction="column" gap="16px">
              {column.map((item, itemIndex) => (
                <FeatureItem key={`${columnIndex}-${itemIndex}`} label={item} />
              ))}
            </Flex>
          ))}
        </Flex>
        <Flex mt="32px" direction="column">
          <Text
            fontFamily="'Work Sans', sans-serif"
            fontWeight="400"
            fontSize="16px"
            lineHeight="140%"
            color="#000000"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque{" "}
            <br />
            placerat scelerisque tortor ornare ornare. Quisque placerat
            scelerisque <br /> tortor ornare ornare Convallis felis vitae tortor
            augue. Velit nascetur <br /> proin massa in. Consequat faucibus
            porttitor enim et.
          </Text>
          <Text
            fontFamily="'Work Sans', sans-serif"
            fontWeight="400"
            fontSize="16px"
            lineHeight="140%"
            color="#000000"
            pt="16px"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque <br/>
            placerat scelerisque. Convallis felis vitae tortor augue. Velit
            nascetur <br/> proin massa in.
          </Text>
        </Flex>
      </Flex>
    </Flex>
  );
}

export default HeroSection;
