import { Flex, Heading, Text } from "@chakra-ui/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Doctor from "./Doctor";
import { doctorsData } from "../constants/doctors";

function OurDoctors({
  title = "Our Doctors",
  mt = "64px",
  subTitle = "Trusted Care",
}) {
  const slides = [
    [doctorsData[0], doctorsData[1], doctorsData[2]],
    [doctorsData[0], doctorsData[1], doctorsData[2]],
    [doctorsData[0], doctorsData[1], doctorsData[2]],
  ];

  return (
    <Flex mt={mt} w="100%" direction="column" align="center">
      {/* TITLE */}
      <Flex direction="column" align="center">
        <Text
          color="#159EEC"
          fontFamily="'Work Sans', sans-serif"
          fontWeight="700"
          fontSize="18px"
          letterSpacing="0.16em"
          textTransform="uppercase"
        >
          {subTitle}
        </Text>

        <Heading
          color="#1F2B6C"
          fontFamily="'Yeseva One', serif"
          fontWeight="400"
          fontSize="32px"
          mt="8px"
        >
          {title}
        </Heading>
      </Flex>

      {/* SWIPER */}
      <Flex mt="64px" w="80%" direction="column">
        <Swiper
          modules={[Pagination, Autoplay]}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          loop={true}
          slidesPerView={1}
          style={{ width: "100%", paddingBottom: "20px" }}
          className="doctors-swiper"
        >
          {slides.map((slide, slideIndex) => (
            <SwiperSlide key={slideIndex}>
              <Flex justify="center" gap="20px">
                {slide.map((doctor, idx) => (
                  <Doctor key={idx} doctor={doctor} />
                ))}
              </Flex>
            </SwiperSlide>
          ))}
        </Swiper>
      </Flex>
    </Flex>
  );
}

export default OurDoctors;
