import { Flex } from "@chakra-ui/react";
import Hero from "../components/Appointment/Hero";
import ColorBar from "../components/ColorBar";
import AppointmentForm from "../components/AppointmentForm";
import ScheduleHours from "../components/Appointment/ScheduleHours";
import Map from "../components/Map";
import Contact from "../components/Contact";

function AppointmentPage() {
  return (
    <Flex direction="column" w="100%">
      <Hero />
      <ColorBar />

      {/* justify="center" և align="center" կենտրոնացնում են ամբողջ ֆորման */}
      <Flex
        w="100%"
        justify="center"
        align="center"
        py="64px"
        gap="20px"
      >
        <AppointmentForm showTitle={true} gridMt="64px" />
        <ScheduleHours />
      </Flex>
      <Map />
      <Contact/>
    </Flex>
  );
}

export default AppointmentPage;
