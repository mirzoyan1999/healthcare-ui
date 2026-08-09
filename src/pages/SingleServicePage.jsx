import { Flex } from "@chakra-ui/react";
import SingleService from "../components/Services/SingleService/SingleService";
import ColorBar from "../components/ColorBar";
import ServicesList from "../components/Services/SingleService/ServicesList";
import ServiceDetalis from "../components/Services/SingleService/ServiceDetails";
import OurDoctors from "../components/OurDoctors";
import Contact from "../components/Contact";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import FreeCheckup from "../assets/images/Services/SingleServicesIcons/free-checkup.png";
import Cardiogram from "../assets/images/Services/SingleServicesIcons/cardiogram.png";
import DnaTesting from "../assets/images/Services/SingleServicesIcons/dna-testing.png";
import BloodBank from "../assets/images/Services/SingleServicesIcons/blood-bank.png";
import Dermalogy from "../assets/images/Services/SingleServicesIcons/dermalogy.png";
import Orthopedic from "../assets/images/Services/SingleServicesIcons/orthopedic.png";

const services = [
  {
    key: "free_checkup",
    title: "Free Checkup",
    icon: FreeCheckup,
    image: "/images/free-checkup.png",
    description: "Free Checkup description...",
  },
  {
    key: "cardiogram",
    title: "Cardiogram",
    icon: Cardiogram,
    image: "/images/cardiogram.png",
    description: "Cardiogram description...",
  },
  {
    key: "dna_testing",
    title: "Dna Testing",
    icon: DnaTesting,
    image: "/images/dna.png",
    description: "DNA Testing description...",
  },
  {
    key: "blood_bank",
    title: "Blood Bank",
    icon: BloodBank,
    image: "/images/blood.png",
    description: "Blood Bank description...",
  },
  {
    key: "dermalogy",
    title: "Dermalogy",
    icon: Dermalogy,
    image: "/images/dermalogy.png",
    description: "Dermalogy description...",
  },
  {
    key: "orthopedic",
    title: "Orthopedic",
    icon: Orthopedic,
    image: "/images/orthopedic.png",
    description: "Orthopedic description...",
  },
];

function SingleServicePage() {
  const [searchParams] = useSearchParams();

  const service = searchParams.get("service");

  const [active, setActive] = useState("free_checkup");

  useEffect(() => {
    if (service !== null) {
      setActive(service);
    }
  }, [service]);

  return (
    <Flex direction="column" w="100%" alignItems="center">
      <SingleService />
      <ColorBar />
      <Flex w="70%" mt="60px" mx="auto" gap="21px" direction="row">
        <ServicesList
          services={services}
          active={active}
          setActive={(key) => setActive(key)}
        />
        <ServiceDetalis active={active}  />
      </Flex>

      <OurDoctors title="Team Members" mt="128px" subTitle="Meet The" />
      <Contact w="70%" pt="128px" />
    </Flex>
  );
}

export default SingleServicePage;
