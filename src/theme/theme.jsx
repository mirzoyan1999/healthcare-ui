import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  fonts: {
    heading: `'Yeseva One', serif`,
    body: `'Work Sans', sans-serif`,
  },

  fontWeights: {
    normal: 400, // Work Sans Regular
    medium: 500, // Work Sans Medium
    semibold: 600, // Work Sans SemiBold
    bold: 700, // Work Sans Bold
  },

  styles: {
    global: {
      ".news-swiper, .doctors-swiper": {
        paddingBottom: "35px !important",
      },

      ".news-swiper .swiper-pagination, .doctors-swiper .swiper-pagination": {
        position: "relative",
        marginTop: "20px",
      },

      ".news-swiper .swiper-pagination-bullet, .doctors-swiper .swiper-pagination-bullet":
        {
          width: "18px",
          height: "18px",
          background: "#BFD2F8",
          opacity: "1",
        },

      ".news-swiper .swiper-pagination-bullet-active, .doctors-swiper .swiper-pagination-bullet-active":
        {
          background: "#1F2B6C !important",
        },
    },
  },
});

export default theme;
