import { connectToDatabase } from "@/lib/dbConnect";

export default async function handler(req, res) {
  const { db } = await connectToDatabase();

  if (req.method === "POST") {
    const { name, email, message } = req.body;
    if (
      !email ||
      !email.includes("@") ||
      !name ||
      name.trim() === "" ||
      !message ||
      message.trim() === ""
    ) {
      res.status(422).json({ message: "invalid inputs" });
      return;
    }
    const newMessage = {
      email,
      name,
      message,
    };
    const commentCollection = db.collection("contacts");
    try {
      commentCollection.insertOne(newMessage);
      res.status(201).json({ message: "success", newMessage: newMessage });
    } catch (error) {
      res.status(500).json({ message: "Storing message failed!" });
    }
  }
}
