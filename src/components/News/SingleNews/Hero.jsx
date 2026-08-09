import { Flex, Heading, Image, Text } from "@chakra-ui/react";
import AppBreadcrumb from "../../../components/Breadcrumb/AppBreadcrumb";
import SingleNewsHero from "../../../assets/images/News/SingleNews/single-news-hero.png";
import CalendarIcon from "../../../assets/images/News/Icons/calendar.png";
import UserIcon from "../../../assets/images/News/Icons/user.png";
import EyeIcon from "../../../assets/images/News/Icons/eye.png";
import HeartIcon from "../../../assets/images/News/Icons/heart.png";

function Hero() {
  const infoTextStyle = {
    fontFamily: "Work Sans, sans-serif",
    fontWeight: "400",
    fontSize: "16px",
    lineHeight: "140%",
    color: "#000000",
  };
  return (
    <Flex
      h="250px"
      w="100%"
      backgroundImage={`linear-gradient(rgba(255,255,255,0.5), rgba(255,255,255,0.5)), url(${SingleNewsHero})`}
      backgroundSize="cover"
      backgroundPosition="center"
      backgroundRepeat="no-repeat"
      pt="76px"
      pl="200px"
      direction="column"
    >
      <AppBreadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "News", path: "/news" },
          { label: "Health Care" },
        ]}
      />
      <Heading
        fontFamily="Yeseva One, serif"
        fontWeight="400"
        fontSize="48px"
        color="#1F2B6C"
      >
        A passion for putting patients first.
      </Heading>
      <Flex gap="24px">
        <Flex alignItems="center" gap="5px">
          <Image src={CalendarIcon} w="16px" h="17.78px" alt="calendar" />
          <Text {...infoTextStyle}>Monday 05, September 2021 </Text>
        </Flex>
        <Flex alignItems="center" gap="5px">
          <Image src={UserIcon} w="16px" h="18px" alt="user" />
          <Text {...infoTextStyle}>By Author</Text>
        </Flex>
        <Flex alignItems="center" gap="5px">
          <Image src={EyeIcon} w="16px" h="10.29" alt="eye" />
          <Text {...infoTextStyle}>68</Text>
        </Flex>
        <Flex alignItems="center" gap="5px">
          <Image src={HeartIcon} w="16px" h="14.19" alt="heart" />
          <Text {...infoTextStyle}>86</Text>
        </Flex>
      </Flex>
    </Flex>
  );
}

export default Hero;
