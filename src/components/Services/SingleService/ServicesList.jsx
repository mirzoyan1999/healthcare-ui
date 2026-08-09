import { Flex, Image, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

function ServicesList({ services, active, setActive }) {
  const navigate = useNavigate();

  const handleClick = (key) => {
    setActive(key);

    navigate(`/single-service?service=${key}`);
  };

  return (
    <Flex>
      <Flex
        direction="column"
        h="484px"
        w="240px"
        border="1px solid #E2E8F0"
        borderRadius="5px"
        // overflow="hidden"
        // display="flex"
      >
        {services.map((item, index) => (
          <Flex
            key={item.title}
            onClick={() => handleClick(item.key)}
            bg={active === item.key ? "#1F2B6C" : "transparent"}
            h="80px"
            w="240px"
            pl="32px"
            alignItems="center"
            gap="10px"
            cursor="pointer"
            textAlign="center"
          >
            <Image src={item.icon} alt={item.title} />

            <Text
              fontFamily="'Work Sans', sans-serif"
              fontWeight="400"
              fontSize="16px"
              lineHeight="140%"
              color={active === item.key ? "#BFD2F8" : "#1F2B6C"}
            >
              {item.title}
            </Text>
          </Flex>
        ))}
      </Flex>
    </Flex>
  );
}

export default ServicesList;
