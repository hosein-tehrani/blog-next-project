import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import classes from "./PostContent.module.css";
import PostHeader from "./PostHeader";
import Image from "next/image";
export default function PostContent({ post }) {
  const components = {
    paragraph(para) {
      const { node } = para;
      if (node.children[0].type === "image") {
        const image = node.children[0];
        return (
          <div className={classes.image}>
            <Image
              src={`/images/posts/${post.slug}/${image.url}`}
              alt="{image.alt}"
              width={600}
              height={200}
            />
          </div>
        );
      }
      return <p>{para.children}</p>;
    },
    img({ node, src, alt, ...props }) {
      if (src) {
        return (
          <div className={classes.image}>
            <Image
              src={
                src.startsWith("/") ? src : `/images/posts/${post.slug}/${src}`
              } // مسیر رو درست تنظیم می‌کنیم
              alt={alt || ""}
              width={1500} // اینا رو میتونی تنظیم کنی یا بذاری responsive کارشو بکنه
              height={800}
              layout="responsive"
              {...props} // بقیه پراپ‌ها مثل style یا data-...
            />
          </div>
        );
      }
      return null; // اگر src نداشت، هیچی نشون نمیدیم
    },
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || "");
      return !inline && match ? (
        <SyntaxHighlighter
          style={atomDark}
          language={match[1]}
          PreTag="div" // Use a div for the wrapper div
          children={children} // Pass children directly
          {...props}
        />
      ) : (
        <code className={className} {...props}>
          {children}
        </code>
      );
    },
  };
  return (
    <article className={classes.content}>
      <PostHeader post={post} />
      <ReactMarkdown components={components}>{post.content}</ReactMarkdown>
    </article>
  );
}
