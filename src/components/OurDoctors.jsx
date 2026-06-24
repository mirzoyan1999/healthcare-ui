import { Flex, Heading, Text, Image, Link, Box } from "@chakra-ui/react";

import DoktorImg from "../assets/images/OurDoctors/ourdoctor1.png";
import DoktorImg1 from "../assets/images/OurDoctors/ourdoctor2.png";
import DoktorImg2 from "../assets/images/OurDoctors/ourdoctor3.png";

import Linkedin from "../assets/images/icons/linkedin.png";
import Facebook from "../assets/images/icons/facebook.png";
import Instagram from "../assets/images/icons/instagram.png";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

function OurDoctors({
  title = "Our Doctors",
  mt = "64px",
  subTitle = "Trusted Care",
}) {
  const slides = [
    [
      { name: "Doctor’s Name", specialty: "Neurology", img: DoktorImg },
      { name: "Doctor’s Name", specialty: "Neurology", img: DoktorImg1 },
      { name: "Doctor’s Name", specialty: "Neurology", img: DoktorImg2 },
    ],
    [
      { name: "Doctor’s Name", specialty: "Cardiology", img: DoktorImg },
      { name: "Doctor’s Name", specialty: "Dentistry", img: DoktorImg1 },
      { name: "Doctor’s Name", specialty: "Pediatrics", img: DoktorImg2 },
    ],
    [
      { name: "Doctor’s Name", specialty: "Surgery", img: DoktorImg },
      { name: "Doctor’s Name", specialty: "Dermatology", img: DoktorImg1 },
      { name: "Doctor’s Name", specialty: "Neurology", img: DoktorImg2 },
    ],
  ];

  return (
    <Flex  mt={mt} w="100%" direction="column" align="center">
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
                  <Flex key={idx} direction="column" align="center">
                    <Image src={doctor.img} alt="doctor" />

                    <Flex
                      w="317px"
                      bg="#BFD2F8"
                      direction="column"
                      align="center"
                      pt="24px"
                    >
                      <Text
                        color="#1F2B6C"
                        fontFamily="'Work Sans', sans-serif"
                        fontWeight="400"
                        fontSize="18px"
                      >
                        {doctor.name}
                      </Text>

                      <Text
                        color="#1F2B6C"
                        fontFamily="'Work Sans', sans-serif"
                        fontWeight="700"
                        fontSize="18px"
                        letterSpacing="0.16em"
                        textTransform="uppercase"
                        mt="8px"
                      >
                        {doctor.specialty}
                      </Text>

                      <Flex mt="16px" gap="20px">
                        <Link href="https://www.linkedin.com" isExternal>
                          <Image src={Linkedin} w="24px" h="24px" />
                        </Link>

                        <Link href="https://www.facebook.com" isExternal>
                          <Image src={Facebook} w="24px" h="24px" />
                        </Link>

                        <Link href="https://www.instagram.com" isExternal>
                          <Image src={Instagram} w="24px" h="24px" />
                        </Link>
                      </Flex>

                      <Flex
                        w="317px"
                        h="46px"
                        bg="#1F2B6C"
                        justify="center"
                        align="center"
                        mt="16px"
                      >
                        <Link
                          href="#"
                          style={{
                            color: "#BFD2F8",
                            fontFamily: "'Work Sans', sans-serif",
                            fontWeight: 400,
                            fontSize: "16px",
                            textDecoration: "none",
                          }}
                        >
                          View Profile
                        </Link>
                      </Flex>
                    </Flex>
                  </Flex>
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
