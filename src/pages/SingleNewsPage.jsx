import { Flex } from "@chakra-ui/react";
import Hero from "../components/News/SingleNews/Hero";
import ColorBar from "../components/ColorBar";
import NewsCard from "../components/News/SingleNews/NewsCard";
import Contact from "../components/Contact";
import RecentPosts from "../components/RecentPosts";
import Categories from "../components/Categories";
import CustomButton from "../components/CustomButton/CustomButton";
import FemaleDoctors from "../assets/images/Shared/female-doctors.png";
import RecentPost1 from "../assets/images/Shared/RecentPosts/recent-post-1.png";
import RecentPost2 from "../assets/images/Shared/RecentPosts/recent-post-2.png";
import RecentPost3 from "../assets/images/Shared/RecentPosts/recent-post-3.png";
import RecentPost4 from "../assets/images/Shared/RecentPosts/recent-post-4.png";
import RecentPost5 from "../assets/images/Shared/RecentPosts/recent-post-5.png";
import RecentPost6 from "../assets/images/Shared/RecentPosts/recent-post-6.png";
function SingleNewsPage() {
  const recentPosts = [
    {
      image: RecentPost1,
      date: "Monday 05, September 2021",
      title: "This Article’s Title goes Here, but not too long.",
    },
    {
      image: RecentPost2,
      date: "Monday 05, September 2021",
      title: "This Article’s Title goes Here, but not too long.",
    },
    {
      image: RecentPost3,
      date: "Monday 05, September 2021",
      title: "This Article’s Title goes Here, but not too long.",
    },
    {
      image: RecentPost4,
      date: "Monday 05, September 2021",
      title: "This Article’s Title goes Here, but not too long.",
    },
    {
      image: RecentPost5,
      date: "Monday 05, September 2021",
      title: "This Article’s Title goes Here, but not too long.",
    },
    {
      image: RecentPost6,
      date: "Monday 05, September 2021",
      title: "This Article’s Title goes Here, but not too long.",
    },
  ];

  const categories = [
    {
      name: "Surgery",
      count: 3,
    },
    {
      name: "Health Care",
      count: 5,
    },
    {
      name: "Medical",
      count: 8,
    },
    {
      name: "Professional",
      count: 10,
    },
  ];

  return (
    <Flex direction="column" w="100%">
      <Hero />
      <ColorBar />

      <Flex direction="column" w="80%" mx="auto">
        <Flex justify="space-between" align="flex-start">
          <NewsCard image={FemaleDoctors} />

          <Flex direction="column">
            <CustomButton />
            <RecentPosts posts={recentPosts} />
            <Categories categories={categories} />
          </Flex>
        </Flex>

        <Contact />
      </Flex>
    </Flex>
  );
}

export default SingleNewsPage;
