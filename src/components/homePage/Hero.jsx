import Image from "next/image";
import classes from "./Hero.module.css";
export default function Hero() {
  return (
    <>
      <section className={classes.hero}>
        <div className={classes.image}>
          <Image
            src="/images/site/hossein.jpg"
            alt="personal image"
            width={300}
            height={300}
          />
        </div>
        <h1>Hello, I am hossein</h1>
        <p>This is my practice blog webapp with nextJS</p>
      </section>
    </>
  );
}
