import { Flex, Heading, Text, Box, Image, Link } from "@chakra-ui/react";
import EmergencyPhone from "../../assets/images/Appointment/emergency-phone.png";
function ScheduleHours() {
  const schedule = [
    { day: "Monday", time: "09:00 AM - 07:00 PM" },
    { day: "Tuesday", time: "09:00 AM - 07:00 PM" },
    { day: "Wednesday", time: "09:00 AM - 07:00 PM" },
    { day: "Thursday", time: "09:00 AM - 07:00 PM" },
    { day: "Friday", time: "09:00 AM - 07:00 PM" },
    { day: "Saturday", time: "09:00 AM - 07:00 PM" },
    { day: "Sunday", time: "Closed" },
  ];
  return (
    <Flex>
      <Flex
        bg="#1F2B6C"
        w="481px"
        h="650px"
        borderRadius="5px"
        direction="column"
      >
        <Heading
          fontFamily="Yeseva One, serif"
          fontWeight="400"
          fontSize="48px"
          color="#BFD2F8"
          pt="48px"
          pl="67px"
        >
          Shedule hours
        </Heading>
        <Flex mt="53px" pl="50px" direction="column">
          <Flex direction="column" gap="25px">
            {schedule.map((item) => (
              <Flex key={item.day} align="center" gap="50px">
                <Text
                  w="100px"
                  fontFamily="Work Sans, sans-serif"
                  fontWeight="400"
                  fontSize="18px"
                  lineHeight="140%"
                  color="#FCFEFE"
                >
                  {item.day}
                </Text>

                <Box w="19.5px" h="1px" bg="#BFD2F8" mx="10px" />

                <Text
                  fontFamily="Work Sans, sans-serif"
                  fontWeight="400"
                  fontSize="16px"
                  lineHeight="140%"
                  color="#FCFEFE"
                >
                  {item.time}
                </Text>
              </Flex>
            ))}
          </Flex>
          <Box mt="32px" mx="auto" w="331px" h="1px" bg="#BFD2F8" />
          <Flex mt="32px" gap="8px" align="center" justify="center">
            <Image w="50px" src={EmergencyPhone} alt="EmergencyPhone" />
            <Flex direction="column">
              <Text
                fontFamily="Work Sans"
                fontWeight="500"
                fontSize="26px"
                color="#FCFEFE"
              >
                Emergency
              </Text>
              <Link
                href="tel:+237681812255"
                fontFamily="Work Sans"
                fontWeight="500"
                fontSize="26px"
                color="#BFD2F8"
              >
                (237) 681-812-255
              </Link>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}

export default ScheduleHours;
