import {  Flex, Tag, Text } from "@chakra-ui/react";
function Categories({ categories }) {
  return (
    <Flex mt="24px">
      <Flex
        borderRadius="5px"
        direction="column"
        border="1px solid rgba(31, 43, 108, 0.2)"
        w="314px"
        h="303px"
      >
        <Text
          fontFamily="Yeseva One, serif"
          fontWeight="400"
          fontSize="32px"
          color="#1F2B6C"
          pt="20px"
          pl="20px"
        >
          Categories
        </Text>
        {categories.map((category, index) => (
          <Flex
            key={index}
            gap="13px"
            alignItems="center"
            w="100%"
            justify="space-between"
            px="20px"
            mt="15px"
          >
            <Text
              fontFamily="Work Sans, sans-serif"
              fontWeight="400"
              fontSize="18px"
              lineHeight="140%"
              color="#212124"
            >
              {category.name}
            </Text>
            <Tag
              w={category.count === 10 ? "31px" : "24px"}
              flexShrink="0"
              h="24px"
              color="#FCFEFE"
              bg="#159EEC"
              borderRadius="50px"
            >
              {category.count}
            </Tag>
          </Flex>
        ))}
      </Flex>
    </Flex>
  );
}

export default Categories;
