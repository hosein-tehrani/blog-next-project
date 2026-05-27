import Image from "next/image";
import classes from "./PostHeader.module.css";

export default function PostHeader({post}) {
    const {title,image, slug} = post;
    const imagePath = `/images/posts/${slug}/${image}`;
  return <header className={classes.header}>
    <h1>{title}</h1>
    <div>
    <Image src={imagePath} alt={title} width={200} height={150}/>
    </div>
  </header>;
}
