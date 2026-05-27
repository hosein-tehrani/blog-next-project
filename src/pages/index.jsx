import FeaturedPosts from "@/components/homePage/FeaturedPosts";
import Hero from "@/components/homePage/Hero";
import { getFeaturedPosts } from "@/lib/posts-util";
import Head from "next/head";

export default function Home({ featuredPosts }) {
  return (
    <>
      <Head>
        <title>Hossein's blog</title>
        <meta name="description" content="a webapp for practice nextJs" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Hero />
      <FeaturedPosts posts={featuredPosts} />
    </>
  );
}

export function getStaticProps() {
  const featuredPosts = getFeaturedPosts();
  return {
    props: {
      featuredPosts,
    }
  };
}
