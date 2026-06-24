import {
  Flex,
  SimpleGrid,
  Input,
  Select,
  Textarea,
  Button,
  Text,
} from "@chakra-ui/react";
import DoctorComputer from "../../assets/images/DoctorComputer.png";
import { useState } from "react";

function DoctorAppointment() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Flex w="100%" justify="center" mt="64px">
      <Flex
        w="100%"
        h="573px"
        bgImage={`url(${DoctorComputer})`}
        bgSize="cover"
        bgPosition="center"
        bgRepeat="no-repeat"
        position="relative"
        justify="space-around"
        gap="94px"
        px="187px"
      >
        {/* LEFT TEXT */}
        <Flex direction="column" pt="205px" pb="205px"   left="187px">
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
            Lorem ipsum dolor sit amet, consectetur adipiscing <br/>
            elit. Quisque placerat scelerisque tortor ornare <br/>
            ornare. Convallis felis vitae tortor augue. Velit <br/>
            nascetur proin massa in. Consequat faucibus <br/>
            porttitor enim et.
          </Text>
        </Flex>

        {/* RIGHT FORM */}
        <Flex direction="column" mt="64px">
          <SimpleGrid columns={2} spacing="0" w="490px">
            {/* LEFT COLUMN */}
            <Flex direction="column">
              <Input
                placeholder="Name"
                bg="#1F2B6C"
                color="#FCFEFE"
                _placeholder={{ color: "#FCFEFE" }}
                w="245px"
                h="50px"
                border="1px solid #BFD2F8"
                borderRight="0"
                borderRadius="0"
                fontFamily="'Work Sans', sans-serif"
              />

              <Input
                placeholder="Email"
                bg="#1F2B6C"
                color="#FCFEFE"
                _placeholder={{ color: "#FCFEFE" }}
                w="245px"
                h="50px"
                border="1px solid #BFD2F8"
                borderRight="0"
                borderRadius="0"
                fontFamily="'Work Sans', sans-serif"
              />

              <Select
                placeholder="Date"
                bg="#1F2B6C"
                color="#FCFEFE"
                w="245px"
                h="50px"
                border="1px solid #BFD2F8"
                borderRight="0"
                borderRadius="0"
                fontFamily="'Work Sans', sans-serif"
                onClick={() => setIsOpen(!isOpen)}
                sx={{
                  option: {
                    color: "#000",
                    background: "#fff",
                  },
                }}
              >
                <option value="2026-05-20">20 may 2026</option>
                <option value="2026-05-21">21 may 2026</option>
                <option value="2026-05-22">22 may 2026</option>
              </Select>

              <Select
                placeholder="Doctor"
                bg="#1F2B6C"
                color="#FCFEFE"
                w="245px"
                h="50px"
                border="1px solid #BFD2F8"
                borderRight="0"
                borderRadius="0"
                fontFamily="'Work Sans', sans-serif"
                sx={{
                  option: {
                    color: "#000",
                    background: "#fff",
                  },
                }}
              >
                <option value="dr-ahmed">Dr. Ahmed</option>
                <option value="dr-jessica">Dr. Jessica</option>
                <option value="dr-williams">Dr. Williams</option>
                <option value="dr-emily">Dr. Emily</option>
              </Select>
            </Flex>

            {/* RIGHT COLUMN */}
            <Flex direction="column">
              <Select
                placeholder="Gender"
                bg="#1F2B6C"
                color="#FCFEFE"
                w="245px"
                h="50px"
                border="1px solid #BFD2F8"
                borderRadius="0"
                fontFamily="'Work Sans', sans-serif"
                sx={{
                  option: {
                    color: "#000",
                    background: "#fff",
                  },
                }}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </Select>

              <Input
                placeholder="Phone"
                bg="#1F2B6C"
                color="#FCFEFE"
                _placeholder={{ color: "#FCFEFE" }}
                w="245px"
                h="50px"
                border="1px solid #BFD2F8"
                borderRadius="0"
                fontFamily="'Work Sans', sans-serif"
              />

              <Select
                placeholder="Time"
                bg="#1F2B6C"
                color="#FCFEFE"
                w="245px"
                h="50px"
                border="1px solid #BFD2F8"
                borderRadius="0"
                fontFamily="'Work Sans', sans-serif"
                sx={{
                  option: {
                    color: "#000",
                    background: "#fff",
                  },
                }}
              >
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
              </Select>

              <Select
                placeholder="Department"
                bg="#1F2B6C"
                color="#FCFEFE"
                w="245px"
                h="50px"
                border="1px solid #BFD2F8"
                borderRadius="0"
                fontFamily="'Work Sans', sans-serif"
                sx={{
                  option: {
                    color: "#000",
                    background: "#fff",
                  },
                }}
              >
                <option value="cardiology">Cardiology</option>
                <option value="neurology">Neurology</option>
                <option value="dentistry">Dentistry</option>
              </Select>
            </Flex>
          </SimpleGrid>

          <Textarea
            placeholder="Message"
            bg="#1F2B6C"
            color="#FCFEFE"
            _placeholder={{ color: "#FCFEFE" }}
            w="490px"
            h="190px"
            resize="none"
            border="1px solid #BFD2F8"
            borderTop="0"
            borderRadius="0"
            fontFamily="'Work Sans', sans-serif"
          />

          <Button
            w="490px"
            h="50px"
            bg="#BFD2F8"
            color="#1F2B6C"
            borderRadius="0"
            textTransform="uppercase"
            fontFamily="'Work Sans', sans-serif"
            fontWeight="400"
            fontSize="16px"
            _hover={{
              bg: "#BFD2F8",
            }}
          >
            Submit
          </Button>
        </Flex>
      </Flex>
    </Flex>
  );
}

export default DoctorAppointment;