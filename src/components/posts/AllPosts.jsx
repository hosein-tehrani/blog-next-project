import classes from "./AllPosts.module.css";
import PostGrid from "./PostGrid";

export default function AllPosts({posts}) {
  return <section className={classes.posts}>
    <h1>All posts</h1>
    <PostGrid posts={posts}/>
  </section>;
}
