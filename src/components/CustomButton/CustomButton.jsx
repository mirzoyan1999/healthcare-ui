import { Image, Input, InputGroup, InputRightElement } from "@chakra-ui/react";
import SearchIcon from "../../assets/images/News/Icons/search-icon.png";
function SearchInput() {
  return (
    <InputGroup mt="64px" w="314px">
      <Input
        h="50px"
        bg="#1F2B6C"
        color="#FCFEFE"
        borderRadius="5px"
        fontFamily="Work Sans, sans-serif"
        fontWeight="400"
        fontSize="16px"
        lineHeight="140%"
        placeholder="Search"
        _placeholder={{
          color: "#FCFEFE",
        }}
        _hover={{
          bg: "#1F2B6C",
        }}
        _focus={{
          borderColor: "#1F2B6C",
          boxShadow: "none",
        }}
        pl="20px"
      ></Input>
      <InputRightElement cursor="pointer" h="50px" pr="20px">
        <Image src={SearchIcon} alt="search" />
      </InputRightElement>
    </InputGroup>
  );
}

export default SearchInput;
