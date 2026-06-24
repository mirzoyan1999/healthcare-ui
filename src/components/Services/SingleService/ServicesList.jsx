import { Flex, Image, Text } from "@chakra-ui/react";
import { useState } from "react";

import FreeCheckup from "../../../assets/images/Services/SingleServicesIcons/free-checkup.png";
import Cardiogram from "../../../assets/images/Services/SingleServicesIcons/cardiogram.png";
import DnaTesting from "../../../assets/images/Services/SingleServicesIcons/dna-testing.png";
import BloodBank from "../../../assets/images/Services/SingleServicesIcons/blood-bank.png";
import Dermalogy from "../../../assets/images/Services/SingleServicesIcons/dermalogy.png";
import Orthopedic from "../../../assets/images/Services/SingleServicesIcons/orthopedic.png";

function ServicesList({active, setActive}) {


  const services = [
    { title: "Free Checkup", icon: FreeCheckup },
    { title: "Cardiogram", icon: Cardiogram },
    { title: "DNA Testing", icon: DnaTesting },
    { title: "Blood Bank", icon: BloodBank },
    { title: "Dermalogy", icon: Dermalogy },
    { title: "Orthopedic", icon: Orthopedic },
  ];

  return (
    <Flex>
      <Flex
        direction="column"
        h="484px"
        w="240px"
        border="1px solid #E2E8F0"
        borderRadius="5px"
        // overflow="hidden"
        // display="flex"
      >
        {services.map((item, index) => (
          <Flex
            key={item.title}
            onClick={() => setActive(index)}
            bg={active === index ? "#1F2B6C" : "transparent"}
            h="80px"
            w="240px"
            pl="32px"
            alignItems="center"
            gap="10px"
            cursor="pointer"
            textAlign="center"
          >
            <Image src={item.icon} alt={item.title} />

            <Text
              fontFamily="'Work Sans', sans-serif"
              fontWeight="400"
              fontSize="16px"
              lineHeight="140%"
              color={active === index ? "#BFD2F8" : "#1F2B6C"}
            >
              {item.title}
            </Text>
          </Flex>
        ))}
      </Flex>
    </Flex>
  );
}

export default ServicesList;
