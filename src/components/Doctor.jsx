import { Flex, Text, Image, Link } from "@chakra-ui/react";

function Doctor({ doctor }) {
  return (
    <Flex direction="column" align="center">
      {/* DOCTOR IMAGE */}
      <Image src={doctor.img} alt={doctor.name} />

      {/* CARD */}
      <Flex
        w="317px"
        bg="#BFD2F8"
        direction="column"
        align="center"
        pt="24px"
      >
        <Text
        color="#1F2B6C"
        fontFamily="Work Sans, sans-serif"
        fontWeight="400"
        fontSize="18px"
        lineHeight="140%"
        >
          {doctor.name}
        </Text>
        <Text 
        mt="8px"
        color="#1F2B6C"
        fontFamily="Work Sans, serif"
        fontWeight="700"
        letterSpacing="0.16em"
        fontSize="18px"
        textTransform="uppercase"
        >
          {doctor.specialty}
        </Text>

        {/* SOCIAL ICONS */}
        <Flex mt="16px" gap="20px">
          <Link href={doctor.linkedin} isExternal>
            <Image src={doctor.linkedinIcon} w="24px" />
          </Link>

          <Link href={doctor.facebook} isExternal>
            <Image src={doctor.facebookIcon} w="24px" />
          </Link>

          <Link href={doctor.instagram} isExternal>
            <Image src={doctor.instagramIcon} w="24px" />
          </Link>
        </Flex>

        {/* PROFILE BUTTON */}
        <Flex
          w="100%"
          h="46px"
          bg="#1F2B6C"
          justify="center"
          align="center"
          mt="16px"
        >
          <Link href={doctor.profileLink} color="#BFD2F8" fontSize="16px">
            View Profile
          </Link>
        </Flex>
      </Flex>
    </Flex>
  );
}

export default Doctor;
