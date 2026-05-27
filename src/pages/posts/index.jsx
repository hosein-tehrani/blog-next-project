import AllPosts from "@/components/posts/AllPosts";
import { getAllPosts } from "@/lib/posts-util";
import Head from "next/head";

export default function AllPostsPage({ allPosts }) {
  return (
    <>
      <Head>
        <title>blog | All posts</title>
      </Head>
      <AllPosts posts={allPosts} />
    </>
  );
}

export function getStaticProps() {
  const allPosts = getAllPosts();
  return {
    props: {
      allPosts,
    },
  };
}
