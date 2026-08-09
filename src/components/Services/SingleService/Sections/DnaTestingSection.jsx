import SingleServiceDnaTesting from "../../../../assets/images/Services/SingleService/SingleServiceDnaTesting/dna-testing.png";
import { Flex, Image, Text } from "@chakra-ui/react";
function DnaTesting() {
  return (
    <Flex direction="column">
      <Image
        h="454px"
        w="100%"
        src={SingleServiceDnaTesting}
        alt="SingleServiceDnaTesting"
      />
      <Text
        mt="30px"
        fontFamily="'Yeseva One', serif"
        fontWeight="400"
        fontSize="32px"
        color="#1F2B6C"
      >
        Dna Testing
      </Text>
      <Text
        mt="24px"
        fontFamily="'Work Sans', sans-serif"
        fontWeight="400"
        fontSize="16px"
        lineHeight="140%"
        color="#000000"
      >
        DNA Testing Text Our DNA testing service provides accurate and reliable
        genetic analysis to help you better understand your health, ancestry,
        and potential hereditary risks. Using advanced laboratory technology, we
        analyze your genetic information to detect possible conditions early and
        support personalized medical decisions. The process is simple, safe, and
        confidential. A small sample is collected and processed in a certified
        lab, ensuring high precision results. DNA testing can help identify
        genetic predispositions, guide preventive care, and support long-term
        health planning. With our modern approach to genetic diagnostics, you
        gain deeper insight into your body and future well-being, empowering you
        to make informed healthcare choices.
      </Text>
    </Flex>
  );
}

export default DnaTesting;
