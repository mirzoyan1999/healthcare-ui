import { useState } from "react";
import { Flex, Heading, Text, Image, Button } from "@chakra-ui/react";
import HeartPulse from "../../assets/images/Vector/Vector6.png";

const specialties = [
  {
    image: HeartPulse,
    title: "Neurology",
  },
  {
    image: HeartPulse,
    title: "Bones",
  },
  {
    image: HeartPulse,
    title: "Oncology",
  },
  {
    image: HeartPulse,
    title: "Otorhinolaryngology",
  },
  {
    image: HeartPulse,
    title: "Ophthalmology",
  },
  {
    image: HeartPulse,
    title: "Cardiovascular",
  },
  {
    image: HeartPulse,
    title: "Pulmonology",
  },
  {
    image: HeartPulse,
    title: "Renal Medicine",
  },
  {
    image: HeartPulse,
    title: "Gastroenterology",
  },
  {
    image: HeartPulse,
    title: "Urology",
  },
  {
    image: HeartPulse,
    title: "Dermatology",
  },
  {
    image: HeartPulse,
    title: "Gynaecology",
  },
];

function OurSpecialties() {
  const [isActive, setIsActive] = useState(null);
  return (
    <Flex w="80%" direction="column" align="center" mt="64px">
      <Flex direction="column" textAlign="center">
        <Text
          color="#159EEC"
          fontFamily="'Work Sans', sans-serif"
          fontWeight="700"
          letterSpacing="0.16em"
          fontSize="18px"
          textTransform="uppercase"
        >
          Always Caring
        </Text>

        <Heading
          color="#1F2B6C"
          fontFamily="'Yeseva One', serif"
          fontWeight="400"
          fontSize="32px"
        >
          Our Specialties
        </Heading>
      </Flex>

      <Flex mt="64px" wrap="wrap" justify="center" gap="40px" maxW="1000px">
        {specialties.map((item, index) => (
          <Flex
            key={index}
            w="200px"
            h="150px"
            justify="center"
            align="center"
            direction="column"
            onClick={() => setIsActive(index)}
            bg={isActive === index ? "#1F2B6C" : "white"}
            color={isActive === index ? "#BFD2F8" : "#212124"}
            cursor="pointer"
          >
            <Image w="50px" h="44px" src={item.image} alt={item.title} />

            <Text
              mt="12px"
              fontFamily="'Work Sans', sans-serif"
              fontWeight="400"
              fontSize="16px"
            >
              {item.title}
            </Text>
          </Flex>
        ))}
      </Flex>
    </Flex>
  );
}

export default OurSpecialties;
