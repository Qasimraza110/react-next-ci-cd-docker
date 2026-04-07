import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";

export async function GET() {
  await connectDB();

  const sampleBlogs = [
    {
      title: "Getting Started with Next.js 16",
      slug: "getting-started-with-nextjs-16",
      content: "Next.js 16 brings exciting new features to the table, including React 19 support and improved performance for the App Router...",
    },
    {
      title: "Mastering Tailwind CSS 4",
      slug: "mastering-tailwind-css-4",
      content: "Tailwind CSS 4 introduces a new engine that is faster and more powerful than ever before. Learn how to leverage the new features...",
    },
    {
      title: "MongoDB and Mongoose in Next.js",
      slug: "mongodb-and-mongoose-in-nextjs",
      content: "Connecting your Next.js application to MongoDB using Mongoose is a common pattern for building dynamic web applications...",
    },
  ];

  try {
    // Clear existing blogs to avoid duplicates during seeding
    await Blog.deleteMany({});
    await Blog.insertMany(sampleBlogs);
    return NextResponse.json({ message: "Database seeded successfully!" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to seed database" }, { status: 500 });
  }
}
