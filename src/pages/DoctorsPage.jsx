import { Flex, Grid } from "@chakra-ui/react";
import News from "../components/News";
import Contact from "../components/Contact";
import Doctor from "../components/Doctor";
import TestimonialsSection from "../components/About/TestimonialsSection";
import { doctorsData } from "../constants/doctors";

function DoctorsPage() {
  return (
    <Flex direction="column" w="100%">
      {/* DOCTORS SECTION */}
      <Flex justify="center" mt="64px">
        <Grid templateColumns="repeat(3, 1fr)"  gap="20px" w="80%">
          {doctorsData.map((doctor, idx) => (
            <Doctor key={idx} doctor={doctor} />
          ))}
        </Grid>
      </Flex>

      <TestimonialsSection />

      {/* NEWS + CONTACT */}
      <Flex justify="center">
        <Flex direction="column" align="center" w="80%" gap="60px">
          <News />
          <Contact />
        </Flex>
      </Flex>
    </Flex>
  );
}

export default DoctorsPage;
