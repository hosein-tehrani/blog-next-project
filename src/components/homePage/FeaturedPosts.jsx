import PostGrid from "../posts/PostGrid";
import classes from "./FeaturedPosts.module.css";
export default function FeaturedPosts({posts}) {
  return (
    <section className={classes.latest}>
      <PostGrid posts={posts}/>

    </section>
  );
}
