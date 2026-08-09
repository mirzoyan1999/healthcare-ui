import { Button, Flex, Heading, Input, Text, Textarea } from "@chakra-ui/react";
function ContactSection() {
  return (
    <Flex mt="64px" direction="column" flexShrink={0}>
      <Flex direction="column">
        <Heading
          fontFamily="body"
          fontWeight="700"
          fontSize="18px"
          letterSpacing="0.16em"
          color="#159EEC"
          textTransform="uppercase"
        >
          Get in touch
        </Heading>
        <Text
          fontFamily="heading"
          fontWeight="400"
          fontSize="32px"
          color="#1F2B6C"
          mt="0"
        >
          Contact
        </Text>
      </Flex>

      <Flex
        w="486px"
        h="388px"
        borderRadius="5px"
        mt="32px"
        direction="column"
        overflow="hidden"
      >
        <Flex w="100%" bg="#1F2B6C">
          <Input
            _placeholder={{ color: "#FCFEFE" }}
            flex="1"
            h="50px"
            borderRadius="none"
            placeholder="Name"
            fontFamily="Work Sans, sans-serif"
            fontWeight="400"
            lineHeight="140%"
            fontSize="16px"
          />
          <Input
            _placeholder={{ color: "#FCFEFE" }}
            flex="1"
            h="50px"
            borderRadius="none"
            placeholder="Email"
            fontFamily="Work Sans, sans-serif"
            fontWeight="400"
            lineHeight="140%"
            fontSize="16px"
          />
        </Flex>

        <Input
          w="100%"
          h="50px"
          bg="#1F2B6C"
          borderRadius="none"
          placeholder="Subject"
          _placeholder={{ color: "#FCFEFE" }}
          fontFamily="Work Sans, sans-serif"
          fontWeight="400"
          lineHeight="140%"
          fontSize="16px"
        />

        <Textarea
          flex="1"
          borderRadius="none"
          placeholder="Message"
          resize="none"
          bg="#1F2B6C"
          _placeholder={{ color: "#FCFEFE" }}
          fontFamily="Work Sans, sans-serif"
          fontWeight="400"
          lineHeight="140%"
          fontSize="16px"
        />

        <Button
          fontFamily="Work Sans, sans-serif"
          fontWeight="500"
          color="#1F2B6C"
          w="100%"
          h="50px"
          borderRadius="none"
          bg="#BFD2F8"
          fontSize="16px"
        >
          Submit
        </Button>
      </Flex>
    </Flex>
  );
}

export default ContactSection;
