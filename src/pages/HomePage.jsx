import Hero from "../components/Home/Hero";
import MeddicalSection from "../components/Home/MeddicalSection";
import BlackDoctors from "../components/Home/BlackDoctors";
import OurServices from "../components/Home/OurServices";
import OurSpecialties from "../components/Home/OurSpecialties";
import DoctorAppointment from "../components/Home/DoctorAppointment";
import OurDoctors from "../components/OurDoctors";
import News from "../components/News";
import Contact from "../components/Contact";

import { Flex } from "@chakra-ui/react";

function HomePage() {
  return (
    <Flex direction="column">
      <Hero />

      <Flex justify="center">
        <Flex direction="column" align="center" w="80%">
          <MeddicalSection />
          <BlackDoctors />
          <OurServices />
          <OurSpecialties />
        </Flex>
      </Flex>

      <DoctorAppointment showTitle={false} />

      <Flex justify="center">
        <Flex direction="column" align="center" w="80%">
          <OurDoctors />
          <News />
          <Contact />
        </Flex>
      </Flex>
    </Flex>
  );
}

export default HomePage;
