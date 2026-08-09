import Vector from "../../assets/images/Vector/vector1.png";
import Vector1 from "../../assets/images/Vector/vector2.png";
import Vector2 from "../../assets/images/Vector/vector3.png";
import Vector3 from "../../assets/images/Vector/vector4.png";
import LogoDark from "../../assets/images/LogoDark.svg";
import {
  Image,
  Flex,
  Text,
  Link,
  Input,
  InputGroup,
  InputRightElement,
  Box,
} from "@chakra-ui/react";

const Links = [
  { name: "Appointment", path: "/appointment" },
  { name: "Doctors", path: "/doctors" },
  { name: "Services", path: "/services" },
  { name: "About Us", path: "/about" },
];

const socialLinks = [
  { icon: Vector1, path: "https://linkedin.com" },
  { icon: Vector2, path: "https://facebook.com" },
  { icon: Vector3, path: "https://instagram.com" },
];

const Links1 = [
  { name: "Call: (237) 681-812-255", path: "tel:+237681812255" },
  {
    name: "Email: fildineesoe@gmail.com",
    path: "mailto:fildineesoe@gmail.com",
  },
  { name: "Address: 0123 Some place", path: "#" },
  { name: "Some country", path: "#" },
];

function Footer() {
  return (
    <Flex w="100%" justify="center" bg="#1F2B6C" pt="70px" pb="70px">
      <Flex w="100%" maxW="1200px" direction="column">
        <Flex align="flex-start" justify="space-between" gap="35px">
          <Flex direction="column">
            <Image src={LogoDark} alt="meddical" w="193px" h={'42px'} />
            <Text
              mt="18px"
              color="#FCFEFE"
              lineHeight="140%"
              fontFamily="Work Sans"
              fontWeight="400"
              fontSize="18px"
            >
              Leading the Way in Medical <br />
              Excellence, Trusted Care.
            </Text>
          </Flex>

          <Flex direction="column">
            <Text color="#FCFEFE" fontWeight="600" fontSize="18px">
              Important Links
            </Text>

            <Flex mt="39px" direction="column">
              {Links.map((item) => (
                <Link
                  key={item.name}
                  pt="7px"
                  href={item.path}
                  color="#FCFEFE"
                  fontWeight="400"
                  fontSize="16px"
                  textDecoration="none"
                  _hover={{ textDecoration: "none" }}
                >
                  {item.name}
                </Link>
              ))}
            </Flex>
          </Flex>

          <Flex direction="column">
            <Text color="#FCFEFE" fontWeight="600" fontSize="18px">
              Contact Us
            </Text>

            <Flex mt="39px" direction="column">
              {Links1.map((item) => (
                <Link
                  key={item.name}
                  pt="7px"
                  href={item.path}
                  color="#FCFEFE"
                  fontWeight="400"
                  fontSize="16px"
                  textDecoration="none"
                  _hover={{ textDecoration: "none" }}
                >
                  {item.name}
                </Link>
              ))}
            </Flex>
          </Flex>

          <Flex direction="column">
            <Text color="#FCFEFE" fontWeight="600" fontSize="18px">
              Newsletter
            </Text>

            <InputGroup mt="39px">
              <Input
                placeholder="Enter your email address"
                w="272px"
                h="52px"
                borderRadius="5px"
                bg="#BFD2F8"
                color="#1F2B6C"
                _placeholder={{ color: "#1F2B6C", opacity: 0.6 }}
              />

              <InputRightElement
                top="50%"
                transform="translateY(-50%)"
                pr="10px"
                cursor="pointer"
              >
                <Image src={Vector} alt="icon" boxSize="20px" />
              </InputRightElement>
            </InputGroup>
          </Flex>
        </Flex>
        <Box mt="50px" bg="#BFD2F8" w="100%" h="1px" opacity="0.3" />
        <Flex justify="space-between" mt="46px" align="center">
          <Text
            fontFamily="Work Sans"
            fontWeight="400"
            color="#FCFEFE"
            fontSize="16px"
          >
            © 2021 Hospital’s name All Rights Reserved by PNTEC-LTD
          </Text>

          <Flex gap="20px">
            {socialLinks.map((item, index) => (
              <Link key={index} href={item.path} isExternal>
                <Image src={item.icon} boxSize="24px" />
              </Link>
            ))}
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
}

export default Footer;
