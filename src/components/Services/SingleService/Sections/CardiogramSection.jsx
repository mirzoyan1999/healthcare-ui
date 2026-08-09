import { Flex, Image, Text } from "@chakra-ui/react";
import SingleServiceCardiogram from "../../../../assets/images/Services/SingleService/SingleServiceCardiogram/cardiogram.png";

function CardiogramSection() {
  return (
    <Flex direction="column">
      <Image
        w="100%"
        h="454px"
        src={SingleServiceCardiogram}
        alt="cardiogram"
      />

      <Text
        mt="30px"
        fontFamily="'Yeseva One', serif"
        fontWeight="400"
        fontSize="32px"
        color="#1F2B6C"
      >
        Cardiogram
      </Text>

      <Text
        mt="24px"
        fontFamily="'Work Sans', sans-serif"
        fontWeight="400"
        fontSize="16px"
        lineHeight="140%"
        color="#000000"
      >
        Our cardiogram service helps to quickly and accurately check the
        electrical activity of your heart. It is a safe and painless procedure
        that allows early detection of heart rhythm disorders and other
        cardiovascular issues.
      </Text>
    </Flex>
  );
}

export default CardiogramSection;
