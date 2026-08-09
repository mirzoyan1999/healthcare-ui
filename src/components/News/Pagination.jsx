import { Flex, Text, Image } from "@chakra-ui/react";
import Arrow from "../../assets/images/icons/arrow.png";
function Pagination() {
  const pages = [1, 2, 3, 4, 5];
  return (
    <Flex mt="32px" w="100%" gap="154px">
      <Flex gap="10px" align="center" opacity="0.5">
        <Image
          src={Arrow}
          transform="rotate(180deg)"
          w="10.83px"
          h="10px"
          alt="arrow"
        />
        <Text
          fontFamily="Work Sans, sans-serif"
          fontWeight="400"
          fontSize="16px"
          lineHeight="140%"
          color="#159EEC"
          textTransform="uppercase"
          cursor="not-allowed"
          
        >
          Previous Page
        </Text>
      </Flex>
      <Flex gap="10px">
        {pages.map((page, index) => (
          <Flex key={page} align="center" gap="10px">
            <Text
              fontFamily="Work Sans, sans-serif"
              fontSize="16px"
              color={page === 1 ? "#000000" : "#159EEC"}
              cursor={page === 1 ? "default" : "pointer"}
            >
              {page}
            </Text>

            {index !== pages.length - 1 && <Text color="#1F2B6C">-</Text>}
          </Flex>
        ))}
      </Flex>
      <Flex alignItems="center" gap="10px" cursor="pointer">
        <Text
          fontFamily="Work Sans, sans-serif"
          fontWeight="400"
          lineHeight="140%"
          fontSize="16px"
          color="#159EEC"
          textTransform="uppercase"
        >
          Next Page
        </Text>
        <Image src={Arrow} w="10.83px" h="10px" alt="arrow" />
      </Flex>
    </Flex>
  );
}

export default Pagination;
