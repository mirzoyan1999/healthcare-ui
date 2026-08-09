import { Center, Flex } from "@chakra-ui/react";
import Hero from "../components/News/Hero";
import BlogCard from "../components/BlogCard/BlogCard";
import CustomButton from "../components/CustomButton/CustomButton";
import RecentPosts from "../components/RecentPosts";
import Categories from "../components/Categories";
import Contact from "../components/Contact";
import Pagination from "../components/News/Pagination";
import FemaleDoctors from "../assets/images/Shared/female-doctors.png";
import BlogImage1 from "../assets/images/News/Blog-1.png";
import BlogImage2 from "../assets/images/News/Blog-2.png";
import BlogImage3 from "../assets/images/News/Blog-3.png";
import RecentPost1 from "../assets/images/Shared/RecentPosts/recent-post-1.png";
import RecentPost2 from "../assets/images/Shared/RecentPosts/recent-post-2.png";
import RecentPost3 from "../assets/images/Shared/RecentPosts/recent-post-3.png";
import RecentPost4 from "../assets/images/Shared/RecentPosts/recent-post-4.png";
import RecentPost5 from "../assets/images/Shared/RecentPosts/recent-post-5.png";
import RecentPost6 from "../assets/images/Shared/RecentPosts/recent-post-6.png";

function News() {
  const blogs = [
    {
      id: 1,
      image: BlogImage1,
    },
    {
      id: 2,
      image: BlogImage2,
    },
    {
      id: 3,
      image: BlogImage3,
    },
  ];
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
    <Flex w="100%" direction="column">
      <Hero />

      <Flex
        w={"80%"}
        mx={"auto"}
        direction={"column"}
      >
        <Flex justify="space-between" align="flex-start">
          <Flex direction="column">
            <BlogCard image={FemaleDoctors} />
            {blogs.map((blog) => (
              <BlogCard key={blog.id} {...blog} />
            ))}

            <Center>
              <Pagination />
            </Center>
          </Flex>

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

export default News;
