import { Flex } from "@chakra-ui/react";
function Map() {
  return (
    <Flex w="100%" mt="64px" justify="center">
      {
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d99859.2354211628!2d-74.0521576390708!3d40.758490070350064!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2588f046ee661%3A0xa0b3281fcecc08c!2sManhattan%2C%20New%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sam!4v1783262476039!5m2!1sen!2sam"
          width="992"
          height="450"
          style={{
            border: 0,
            borderRadius: "5px",
          }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      }
    </Flex>
  );
}

export default Map;
