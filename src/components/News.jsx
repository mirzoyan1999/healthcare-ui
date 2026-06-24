import { Flex, Text, Image, Box, Heading, SimpleGrid } from "@chakra-ui/react";
import NewsImg from "../assets/images/News/news-article-1.png";
import EyeVector from "../assets/images/News/Eye-Vector.png";
import HeartIcon from "../assets/images/News/Heart-Icon.png";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

function News() {
  const slides = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
  ];

  return (
    <Flex mt="64px" w="80%" direction="column" align="center">
      {/* HEADER */}
      <Flex direction="column" align="center">
        <Text
          color="#159EEC"
          fontFamily="'Work Sans', sans-serif"
          fontWeight="700"
          fontSize="18px"
          letterSpacing="0.16em"
          textTransform="uppercase"
        >
          Better information, Better health
        </Text>

        <Heading
          color="#1F2B6C"
          fontFamily="'Yeseva One', serif"
          fontWeight="400"
          fontSize="32px"
        >
          News
        </Heading>
      </Flex>

      {/* SWIPER */}
      <Flex mt="64px" w="100%">
        <Swiper
          modules={[Pagination, Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          slidesPerView={1}
          className="news-swiper"
          style={{ width: "100%", paddingBottom: "70px" }}
        >
          {slides.map((slide, slideIndex) => (
            <SwiperSlide key={slideIndex}>
              <SimpleGrid columns={2} spacing="20px">
                {slide.map((item) => (
                  <Flex key={item} gap="20px">
                    <Image src={NewsImg} alt="news" />

                    <Flex direction="column" justify="center">
                      <Text
                        color="#159EEC"
                        fontFamily="'Work Sans', sans-serif"
                        fontSize="14px"
                      >
                        Monday 05, September 2021 | By Author
                      </Text>

                      <Text color="#212124" fontSize="18px" mt="8px">
                        This Article’s Title goes Here,
                        <br />
                        but not too long.
                      </Text>

                      <Flex mt="27px" gap="10px" align="center">
                        <Flex align="center" gap="2.7px">
                          <Box position="relative" w="16px" h="10.29px">
                            <Image src={EyeVector} w="16px" h="10.29px" />
                            <Box
                              position="absolute"
                              top="50%"
                              left="50%"
                              transform="translate(-50%, -50%)"
                              w="5.71px"
                              h="5.71px"
                              border="1.5px solid"
                              borderColor="#526AE9"
                              borderRadius="50%"
                            />
                          </Box>

                          <Text fontSize="14px">68</Text>
                        </Flex>

                        <Flex align="center" gap="2.7px">
                          <Image src={HeartIcon} />
                          <Text fontSize="14px">68</Text>
                        </Flex>
                      </Flex>
                    </Flex>
                  </Flex>
                ))}
              </SimpleGrid>
            </SwiperSlide>
          ))}
        </Swiper>
      </Flex>
    </Flex>
  );
}

export default News;
