import { Flex, Text } from "@chakra-ui/react";
import DoctorComputer from "../../assets/images/DoctorComputer.png";
import AppointmentForm from "../AppointmentForm";

function DoctorAppointment() {
  return (
    <Flex
      w="100%"
      h="573px"
      bgImage={`url(${DoctorComputer})`}
      bgSize="cover"
      bgPosition="center"
      bgRepeat="no-repeat"
      position="relative"
      justify="space-around"
      align="center" // Ավելացրեցի, որ ֆորման ու տեքստը ուղղահայաց կենտրոնում լինեն
      gap="94px"
      px="187px"
    >
      {/* LEFT TEXT */}
      <Flex direction="column">
        <Text
          fontFamily="'Yeseva One', serif"
          fontWeight="400"
          fontSize="32px"
          color="#159EEC"
        >
          Book an Appointment
        </Text>

        <Text
          fontFamily="'Work Sans', sans-serif"
          fontWeight="400"
          fontSize="16px"
          lineHeight="140%"
          color="#212124"
          mt="16px"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing <br />
          elit. Quisque placerat scelerisque tortor ornare <br />
          ornare. Convallis felis vitae tortor augue. Velit <br />
          nascetur proin massa in. Consequat faucibus <br />
          porttitor enim et.
        </Text>
      </Flex>

      {/* FORM (ԱՌԱՆՑ ՎԵՐՆԱԳՐԻ) */}
      <AppointmentForm showTitle={false} />
    </Flex>
  );
}

export default DoctorAppointment;