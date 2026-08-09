import {
  Flex,
  Input,
  Select,
  SimpleGrid,
  Textarea,
  Button,
  Heading,
  Text,
} from "@chakra-ui/react";
import { useState } from "react";

function AppointmentForm({ showTitle = true, gridMt = "0"}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Flex direction="column" w="100%" maxW="500px"> {/* Սահմանափակում ենք առավելագույն լայնությունը, որ շատ չձգվի */}
      {showTitle && (
        <Flex direction="column" mb="24px">
          <Heading
            fontFamily="'Yeseva One', serif"
            fontWeight="400"
            fontSize="32px"
            color="#1F2B6C"
          >
            Book an Appointment
          </Heading>

          <Text
            fontFamily="'Work Sans', sans-serif"
            fontWeight="400"
            fontSize="16px"
            lineHeight="140%"
            color="#212124"
            mt="16px"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
            placerat scelerisque tortor ornare ornare. Convallis felis vitae
            tortor augue. Velit nascetur proin massa in.
          </Text>
        </Flex>
      )}

      {/* spacing={4}-ը արանք է դնում դաշտերի միջև, որ կպած չլինեն */}
      <SimpleGrid columns={2} w="491" mt={gridMt}>
        {/* LEFT COLUMN */}
        <Flex direction="column" >
          <Input
            placeholder="Name"
            bg="#1F2B6C"
            color="#FCFEFE"
            _placeholder={{ color: "#FCFEFE" }}
            w="100%"
            h="50px"
            border="1px solid #BFD2F8"
            borderRadius="0"
            fontFamily="'Work Sans', sans-serif"
          />

          <Input
            placeholder="Email"
            bg="#1F2B6C"
            color="#FCFEFE"
            _placeholder={{ color: "#FCFEFE" }}
            w="100%"
            h="50px"
            border="1px solid #BFD2F8"
            borderRadius="0"
            fontFamily="'Work Sans', sans-serif"
          />

          <Select
            placeholder="Date"
            bg="#1F2B6C"
            color="#FCFEFE"
            w="100%"
            h="50px"
            border="1px solid #BFD2F8"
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
            <option value="2026-05-20">20 May 2026</option>
            <option value="2026-05-21">21 May 2026</option>
            <option value="2026-05-22">22 May 2026</option>
          </Select>

          <Select
            placeholder="Doctor"
            bg="#1F2B6C"
            color="#FCFEFE"
            w="100%"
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
            <option>Dr. Ahmed</option>
            <option>Dr. Jessica</option>
            <option>Dr. Williams</option>
            <option>Dr. Emily</option>
          </Select>
        </Flex>

        {/* RIGHT COLUMN */}
        <Flex direction="column">
          <Select
            placeholder="Gender"
            bg="#1F2B6C"
            color="#FCFEFE"
            w="100%"
            h="50px"
            border="1px solid #BFD2F8"
            borderRadius="0"
            fontFamily="'Work Sans', sans-serif"
          >
            <option>Male</option>
            <option>Female</option>
          </Select>

          <Input
            placeholder="Phone"
            bg="#1F2B6C"
            color="#FCFEFE"
            _placeholder={{ color: "#FCFEFE" }}
            w="100%"
            h="50px"
            border="1px solid #BFD2F8"
            borderRadius="0"
            fontFamily="'Work Sans', sans-serif"
          />

          <Select
            placeholder="Time"
            bg="#1F2B6C"
            color="#FCFEFE"
            w="100%"
            h="50px"
            border="1px solid #BFD2F8"
            borderRadius="0"
            fontFamily="'Work Sans', sans-serif"
          >
            <option>09:00</option>
            <option>10:00</option>
            <option>11:00</option>
          </Select>

          <Select
            placeholder="Department"
            bg="#1F2B6C"
            color="#FCFEFE"
            w="100%"
            h="50px"
            border="1px solid #BFD2F8"
            borderRadius="0"
            fontFamily="'Work Sans', sans-serif"
          >
            <option>Cardiology</option>
            <option>Neurology</option>
            <option>Dentistry</option>
          </Select>
        </Flex>
      </SimpleGrid>

      <Textarea
        placeholder="Message"
        bg="#1F2B6C"
        color="#FCFEFE"
        _placeholder={{ color: "#FCFEFE" }}
        w="100%"
        h="190px"
        resize="none"
        border="1px solid #BFD2F8"
        borderRadius="0"
        fontFamily="'Work Sans', sans-serif"
      />

      <Button
        w="100%"
        h="50px"
        bg="#BFD2F8"
        color="#1F2B6C"
        borderRadius="0"
        textTransform="uppercase"
        fontFamily="'Work Sans', sans-serif"
        fontWeight="400"
        fontSize="16px"
        _hover={{
          bg: "#a3bfe9",
        }}
      >
        Submit
      </Button>
    </Flex>
  );
}

export default AppointmentForm;