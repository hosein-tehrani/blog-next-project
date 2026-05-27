import { useRef } from "react";
import classes from "./ContactForm.module.css";
import toast, { Toaster } from "react-hot-toast";

export default function ContactForm() {
  const formRef = useRef(null);
  const sendMessageHandler = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name,
          email,
          message,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response) {
        toast.success("Message Sent Successfully!");
        if (formRef.current) {
          formRef.current.reset();
        }
      }
    } catch (error) {
      toast.error("Message did not Sent, please try later!");
    }
  };
  return (
    <section className={classes.contact} onSubmit={sendMessageHandler}>
      <h1>how can I help you?</h1>
      <form className={classes.form} ref={formRef}>
        <div className={classes.controls}>
          <div className={classes.control}>
            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div className={classes.control}>
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" name="name" required />
          </div>
        </div>

        <div className={classes.control}>
          <label htmlFor="message">Your Message</label>
          <textarea rows="5" id="message" name="message" required />
        </div>
        <div className={classes.actions}>
          <button>Send Message</button>
        </div>
      </form>
      <Toaster />
    </section>
  );
}
