import fs from "fs";
import matter from "gray-matter";
import path from "path";

const postsPath = path.join(process.cwd(), "src", "posts");
export function getPostsPath() {
  return fs.readdirSync(postsPath);
}
export function getPostData(fileName) {
  const filePath = path.join(postsPath, fileName);
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const slug = fileName.replace(/\.md$/, ""); // remove file extention
  const { data, content } = matter(fileContent);
  const postData = {
    ...data,
    content,
    slug,
  };
  return postData;
}

export function getAllPosts() {
  const directory = getPostsPath();
  const allPosts = directory.map((post) => getPostData(post));
  const sortedPosts = allPosts.sort((a, b) => (a.date > b.date ? -1 : 1));
  console.log(sortedPosts);
  return sortedPosts;
}

export function getFeaturedPosts() {
  const allPosts = getAllPosts();
  const featuredPosts = allPosts.filter((post) => post.isFeatured);
  return featuredPosts;
}
