import Link from "next/link";
import classes from "./postItem.module.css";
import Image from "next/image";

export default function PostItem({ post }) {
  const { title, slug, image, excerpt, date } = post;
  const convertedDate = new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const imagePath = `/images/posts/${slug}/${image}`;
  return (
    <li className={classes.post}>
      <Link href={`/posts/${slug}`}>
        <div className={classes.image}>
          <Image
            src={imagePath}
            alt={title}
            width={300}
            height={200}
            layout="responsive"
          />
        </div>
        <div className={classes.content}>
          <h3>{title}</h3>
          <time>{convertedDate}</time>
          <p>{excerpt}</p>
        </div>
      </Link>
    </li>
  );
}
