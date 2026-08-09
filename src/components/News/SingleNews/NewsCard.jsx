import {  Button, Flex, Image, Text } from "@chakra-ui/react";


function NewsCard({ image }) {
  const buttonStyle = {
    fontFamily: "Work Sans, sans-serif",
    fontWeight: "500",
    color: "#1F2B6C",
    bg: "#BFD2F8",
    h: "45px",
    borderRadius: "50px",
  };
  return (
    <Flex mt="64px">
      <Flex direction="column">
        <Image
          src={image}
          w="658px"
          h="400px"
          objectFit="cover"
          alt="doctors"
        />
        <Text
          fontFamily="Work Sans, sans-serif"
          fontWeight="400"
          fontSize="18px"
          lineHeight="140%"
          color="#212124"
          mt="32px"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
          placerat <br /> scelerisque tortor ornare ornare. Quisque placerat
          scelerisque tortor <br /> ornare ornare Convallis felis vitae tortor
          augue. Velit nascetur proin massa <br /> in. Consequat faucibus
          porttitor enim Lorem ipsum dolor sit amet,
          <br /> consectetur adipiscing elit. Quisque placerat scelerisque
          tortor ornare <br /> ornare. Quisque placerat scelerisque tortor
          ornare ornare Convallis felis <br /> vitae tortor augue. Velit
          nascetur proin massa in. Consequat faucibus <br /> porttitor enim
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />
          Quisque placerat scelerisque tortor ornare ornare. Quisque placerat
          <br /> scelerisque tortor ornare ornare Convallis felis vitae tortor
          augue. Velit <br /> nascetur proin massa in. Consequat faucibus
          porttitor enim Lorem ipsum <br /> dolor sit amet, consectetur
          adipiscing elit. Quisque placerat scelerisque <br /> tortor ornare
          ornare. Quisque placerat scelerisque tortor ornare ornare <br />
          Convallis felis vitae tortor augue. Velit nascetur proin massa in.
          Consequat <br /> faucibus porttitor enim Lorem ipsum dolor sit amet,
          consectetur <br /> adipiscing elit. Quisque placerat scelerisque
          tortor ornare ornare. Quisque <br /> placerat scelerisque tortor
          ornare ornare Convallis felis vitae tortor augue. <br /> Velit
          nascetur proin massa in. Consequat faucibus porttitor enim Lorem{" "}
          <br /> ipsum dolor sit amet, consectetur adipiscing elit. Quisque
          placerat <br /> scelerisque tortor ornare ornare. Quisque placerat
          scelerisque tortor <br /> ornare ornare Convallis felis vitae tortor
          augue. Velit nascetur proin massa <br /> in. Consequat faucibus
          porttitor enim et.
        </Text>
        <Flex justify="space-between" mt="64px">
          <Button {...buttonStyle} w="193.83px">Previous Article</Button>
          <Button {...buttonStyle} w="163.83px">Next Article</Button>
        </Flex>
      </Flex>
    </Flex>
  );
}

export default NewsCard;
