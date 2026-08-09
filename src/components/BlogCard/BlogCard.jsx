import { Flex, Image, Text, Heading, Button } from "@chakra-ui/react";
import CalendarIcon from "../../assets/images/News/Icons/calendar.png";
import UserIcon from "../../assets/images/News/Icons/user.png";
import EyeIcon from "../../assets/images/News/Icons/eye.png";
import HeartIcon from "../../assets/images/News/Icons/heart.png";
import { Link } from "react-router-dom";

function BlogCard({ image, id }) {
  return (
    <Flex direction="column" mt="64px" w="100%">
      <Image h="400px" src={image} alt="FemaleDoctors" />
      <Flex
        gap="24px"
        fontFamily="Work Sans, sans-serif"
        fontWeight="400"
        fontSize="16px"
        lineHeight="140%"
        color="#000000"
        mt="24px"
      >
        <Flex align="center" gap="8px">
          <Image src={CalendarIcon} alt="calendar" />
          <Text>Monday 05, September 2021</Text>
        </Flex>
        <Flex align="center" gap="8px">
          <Image src={UserIcon} alt="user" />
          <Text>By Author</Text>
        </Flex>
        <Flex align="center" gap="8px">
          <Image src={EyeIcon} alt="eye" />
          <Text>68</Text>
        </Flex>
        <Flex align="center" gap="8px">
          <Image src={HeartIcon} alt="heart" />
          <Text>86</Text>
        </Flex>
      </Flex>
      <Heading
        fontFamily="Yeseva One, serif"
        fontWeight="400"
        fontSize="32px"
        color="#1F2B6C"
        mt="8px"
      >
        A passion for putting patients first
      </Heading>
      <Text
        fontFamily="Work Sans, sans-serif"
        fontWeight="400"
        fontSize="16px"
        lineHeight="140%"
        color="#212124"
        mt="16px"
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
        placerat <br /> scelerisque tortor ornare ornare. Quisque placerat
        scelerisque tortor ornare ornare <br /> Convallis felis vitae tortor
        augue. Velit nascetur proin massa in. Consequat faucibus <br />
        porttitor enim et....
      </Text>
      <Button
        as={Link}
        to={`/news/${id}`}
        w="154px"
        h="45px"
        borderRadius="50px"
        color="#1F2B6C"
        bgColor="#BFD2F8"
        mt="24px"
        fontFamily="Work Sans, sans-serif"
        fontWeight="500"
        fontSize="16px"
      >
        Read More
      </Button>
    </Flex>
  );
}

export default BlogCard;
