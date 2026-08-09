import { Flex, Text, Image } from "@chakra-ui/react";
import { Link } from "react-router-dom";

import Calendar from "../../assets/images/Calendar.png";
import Team from "../../assets/images/Team.png";
import Cash from "../../assets/images/Cash.png";

const cards = [
  {
    title: "Book an Appointment",
    bg: "#1F2B6C",
    color: "#FCFEFE",
    image: Calendar,
    alt: "calendar",
  },
  {
    title: "Book an Appointment",
    bg: "#BFD2F8",
    color: "#1F2B6C",
    image: Team,
    alt: "team",
  },
  {
    title: "Book an Appointment",
    bg: "#159EEC",
    color: "#FCFEFE",
    image: Cash,
    alt: "cash",
  },
];

function Appointment() {
  return (
    <Flex
      w="100%"
      justify="center"
      gap="21px"
      pos={"absolute"}
      bottom={"-50px"}
      left={0}
    >
      {cards.map((card, index) => (
        <Flex
          as={Link}
          to="/appointment"
          key={index}
          gap="56px"
          justify="center"
          align="center"
          w="316px"
          h="100px"
          bg={card.bg}
          borderRadius="5px"
          px="20px"
        >
          <Text
            color={card.color}
            fontSize="16px"
            fontFamily="'Work Sans', sans-serif"
            fontWeight="400"
            lineHeight="140%"
          >
            {card.title}
          </Text>

          <Image w="50px" h="50px" src={card.image} alt={card.alt} />
        </Flex>
      ))}
    </Flex>
  );
}

export default Appointment;
