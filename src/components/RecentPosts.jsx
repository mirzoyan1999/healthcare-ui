import { Flex, Image, Text } from "@chakra-ui/react";

function RecentPosts({ posts }) {
  return (
    <Flex mt="24px">
      <Flex
        w="315px"
        h="501px"
        borderRadius="5px"
        border="1px solid rgba(31, 43, 108, 0.2)"
        direction="column"
        mb="20px"
      >
        <Text
          fontFamily="Yeseva One, serif"
          fontWeight="400"
          fontSize="32px"
          color="#1F2B6C"
          pt="20px"
          pl="20px"
        >
          Recent Posts
        </Text>

        {posts.map((post, index) => (
          <Flex key={index} pt="10px" px="20px" gap="10px">
            <Image src={post.image} w="60px" h="60px" />

            <Flex direction="column">
              <Text
                fontFamily="Work Sans, sans-serif"
                fontWeight="400"
                fontSize="12px"
                color="#159EEC"
              >
                {post.date}
              </Text>

              <Text
                fontFamily="Work Sans, sans-serif"
                fontWeight="500"
                fontSize="14px"
                color="#212124"
              >
                {post.title}
              </Text>
            </Flex>
          </Flex>
        ))}
      </Flex>
    </Flex>
  );
}

export default RecentPosts;
