import { Flex, Link as ChakraLink, Image, Button } from "@chakra-ui/react";
import Search from "../../assets/images/icons/search.png";
import { NavLink as ReactRouterLink } from "react-router-dom";

function Navigation() {
  const links = [
    { title: "Home", link: "home" },
    { title: "About us", link: "about" },
    { title: "Services", link: "services" },
    { title: "Doctors", link: "doctors" },
    { title: "News", link: "news" },
    { title: "Contact", link: "contact" },
  ];

  return (
    <Flex w="100%" justify="center" bg="#1F2B6C" pt="30px" pb="30px">
      <Flex w="1200px" align="center" justify="space-between" px="20px">
        <Flex gap="20px" align="center">
          {links.map((item, index) => (
            <ChakraLink
              as={ReactRouterLink}
              key={`Link-${index}`}
              fontSize="18px"
              fontFamily="Work Sans"
              color="#FCFEFE"
              fontWeight="400"
              textDecoration="none"
              _hover={{ textDecoration: "none" }}
              to={`/${item.link}`}
              _activeLink={{ color: "#BFD2F8", fontWeight: "600" }}
            >
              {item.title}
            </ChakraLink>
          ))}
        </Flex>
        <Flex align="center" gap="15px">
          <Image src={Search} cursor="pointer" alt="search" boxSize="20px" />
          <Button
            fontFamily="Work Sans"
            fontWeight="600"
            color="#1F2B6C"
            bg="#BFD2F8"
            px="25px"
            py="10px"
            borderRadius="20px"
            _hover={{ bgColor: "none" }}
          >
            Appointment
          </Button>
        </Flex>
      </Flex>
    </Flex>
  );
}

export default Navigation;
