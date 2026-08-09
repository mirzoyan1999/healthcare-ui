import { Flex, Text } from "@chakra-ui/react";
import NewsHero from "../../assets/images/News/news-hero.png";
import AppBreadcrumb from "../Breadcrumb/AppBreadcrumb";
function Hero() {
  return (
    <Flex
      w="100%"
      h="250px"
      bgImage={`linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)), url(${NewsHero})`}
      bgSize="cover"
      bgPosition="center"
      bgRepeat="no-repeat"
      direction="column"
      pt="76px"
      pl="187px"
    >
      <AppBreadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "News", path: "/news" },
        ]}
      />
      <Text
        fontFamily="Yeseva One, serif"
        fontWeight="400"
        fontSize="48px"
        color="#1F2B6C"
      >
        Blog Posts
      </Text>
    </Flex>
  );
}

export default Hero;
