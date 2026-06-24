import { Flex } from "@chakra-ui/react";
import SingleService from "../components/Services/SingleService/SingleService";
import ColorBar from "../components/ColorBar";
import ServicesList from "../components/Services/SingleService/ServicesList";
import ServiceDetalis from "../components/Services/SingleService/ServiceDetails";
import OurDoctors from "../components/OurDoctors";
import Contact from "../components/Contact";
import { useState } from "react";

function SingleServicePage() {
  const [activeService, setActiveService] = useState(0);
  return ( 
    <Flex direction="column" w="100%" alignItems="center">
      <SingleService />
      <ColorBar />
      <Flex w="70%" mt="60px" mx="auto" gap="21px" direction="row">
  <ServicesList active={activeService} setActiveService={setActiveService} />
        <ServiceDetalis />
      </Flex>

      <OurDoctors title="Team Members" mt="128px" subTitle="Meet The" />
      <Contact w="70%" pt="128px" />
    </Flex>
  );
}

export default SingleServicePage;
