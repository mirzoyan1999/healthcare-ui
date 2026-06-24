import DoktorWithStethoscope from "../../assets/images/About-Images/doctor-with-stethoscope.png";
import Quote from "../../assets/images/About-Images/quote.png";

import { Flex, Image, Text, Box } from "@chakra-ui/react";
import { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const testimonials = [
    {
      text: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque placerat scelerisque tortor ornare ornare. Quisque placerat scelerisque felis vitae tortor augue. Velit nascetur Consequat faucibus porttitor enim et.`,
      name: "John Doe",
    },
    {
      text: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque placerat scelerisque tortor ornare ornare.`,
      name: "Michael Smith",
    },
    {
      text: `Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,
      name: "Sarah Johnson",
    },
  ];

  return (
    <Flex
      mt="64px"
      w="100%"
      h="441px"
      bgImage={`url(${DoktorWithStethoscope})`}
      bgSize="cover"
      bgPosition="center"
      justify="center"
      align="center"
      direction="column"
      // pt="64px"
      position="relative"
    >
      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        speed={800}
        onSwiper={setSwiperInstance}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        style={{ width: "100%" }}
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <Flex direction="column" align="center">
              <Image src={Quote} alt="Quote" mb="20px" />

              <Text
                pt="40px"
                textAlign="center"
                color="white"
                maxW="700px"
                mx="auto"
              >
                {item.text}
              </Text>

              <Box mt="20px" w="221.5px" h="1px" bg="#BFD2F8" />

              <Text
                mt="20px"
                fontFamily="'Work Sans', sans-serif"
                fontWeight="400"
                fontSize="22px"
                color="#FCFEFE"
              >
                {item.name}
              </Text>
            </Flex>
          </SwiperSlide>
        ))}
      </Swiper>
      <Flex mt="16px" gap="10px">
        {testimonials.map((_, index) => (
          <Box
            key={index}
            w="18px"
            h="18px"
            borderRadius="50%"
            bg={activeIndex === index ? "#BFD2F8" : "#FFFFFF"}
            cursor="pointer"
            onClick={() => swiperInstance?.slideToLoop(index)}
          />
        ))}
      </Flex>
    </Flex>
  );
}

export default TestimonialsSection;
