import PostContent from "@/components/posts/postDetail/PostContent";
import { getPostData, getPostsPath } from "@/lib/posts-util";
import Head from "next/head";

export default function PostDetail({ post }) {
  return (
    <>
      <Head>
        <title>{post.title}</title>
        <meta name="description" content={post.excerpt} />
      </Head>
      <PostContent post={post} />
    </>
  );
}

export function getStaticProps(context) {
  const { params } = context;
  const post = getPostData(`${params.slug}.md`);
  return {
    props: {
      post,
    },
    revalidate: 600,
  };
}

export function getStaticPaths() {
  const postsFilesName = getPostsPath();
  const slugs = postsFilesName.map((name) => name.replace(/\.md$/, ""));
  const paths = slugs.map((slug) => ({ params: { slug: slug } }));

  return {
    paths,
    fallback: false,
  };
}
