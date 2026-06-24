import { Flex, Image } from "@chakra-ui/react";
import Doctors from "../../assets/images/BlackDoctors.png";

function BlackDoctors() {
  return (
    <Flex w="80%" justify="center" mt="61px">
      <Image src={Doctors} alt="blackdoctors" />
    </Flex>
  );
}

export default BlackDoctors;
