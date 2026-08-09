import { Flex, Heading, SimpleGrid, Text, Image, Link } from "@chakra-ui/react";

import GrEmergency from "../assets/images/Contact/Emergency.png";
import GrLocation from "../assets/images/Contact/Location.png";
import GrEmail from "../assets/images/Contact/Email.png";
import GrWorkingHours from "../assets/images/Contact/WorkingHours.png";

function Contact({ grid = false, showHeader = true }) {
  const cards = [
    {
      id: 1,
      title: "Emergency",
      icon: GrEmergency,
      items: [
        { label: "(237) 681-812-255", href: "tel:237681812255" },
        { label: "(237) 666-331-894", href: "tel:237666331894" },
      ],
    },
    {
      id: 2,
      title: "Location",
      icon: GrLocation,
      items: [
        {
          label: "0123 Some place",
          href: "https://maps.google.com/?q=0123+Some+place+9876+Some+country",
        },
        {
          label: "9876 Some country",
          href: "https://maps.google.com/?q=0123+Some+place+9876+Some+country",
        },
      ],
    },
    {
      id: 3,
      title: "Email",
      icon: GrEmail,
      items: [
        {
          label: "fildineeesoe@gmil.com",
          href: "mailto:fildineeesoe@gmil.com",
        },
        {
          label: "myebstudios@gmail.com",
          href: "mailto:myebstudios@gmail.com",
        },
      ],
    },
    {
      id: 4,
      title: "Working Hours",
      icon: GrWorkingHours,
      items: [
        { label: "Mon-Sat 09:00-20:00" },
        { label: "Sunday Emergency only" },
      ],
    },
  ];

  return (
    <Flex direction="column" align="center" mt="64px" mb="64px">
      {/* HEADER */}
      {showHeader && (
        <>
          <Text
            color="#159EEC"
            fontFamily="'Work Sans', sans-serif"
            fontWeight="700"
            fontSize="18px"
            letterSpacing="0.16em"
            textTransform="uppercase"
          >
            Get in touch
          </Text>

          <Heading
            fontFamily="'Yeseva One', serif"
            fontWeight="400"
            fontSize="32px"
            color="#1F2B6C"
            mt="5px"
          >
            Contact
          </Heading>
        </>
      )}

      {/* CARDS */}
      <SimpleGrid
        columns={grid ? 2 : 4}
        mt="64px"
        columnGap="20px"
        rowGap="20px"
        gap="20px"
        w={"full"}
      >
        {cards.map((card) => {
          return (
            <Flex
              key={card.id}
              direction="column"
              // w="233px"
              h="233px"
              borderRadius="5px"
              cursor="pointer"
              role="group"
              bg="#BFD2F8"
              _hover={{
                bg: "#1F2B6C",
              }}
              transition="0.2s"
            >
              <Image
                src={card.icon}
                w="40px"
                h="38px"
                mt="52px"
                ml="26px"
                objectFit={"contain"}
                _groupHover={{
                  filter: "brightness(0) invert(1)",
                }}
              />

              <Text
                ml="26px"
                mt="5px"
                fontWeight="700"
                fontSize="18px"
                textTransform="uppercase"
                color="#1F2B6C"
                _groupHover={{
                  color: "#BFD2F8",
                }}
              >
                {card.title}
              </Text>

              {card.items.map((item, i) =>
                item.href ? (
                  <Link
                    key={i}
                    href={item.href}
                    ml="26px"
                    fontSize="16px"
                    color="#1F2B6C"
                    _groupHover={{
                      color: "#BFD2F8",
                    }}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <Text
                    key={i}
                    ml="26px"
                    fontSize="16px"
                    color="#1F2B6C"
                    _groupHover={{
                      color: "#BFD2F8",
                    }}
                  >
                    {item.label}
                  </Text>
                )
              )}
            </Flex>
          );
        })}
      </SimpleGrid>
    </Flex>
  );
}

export default Contact;
