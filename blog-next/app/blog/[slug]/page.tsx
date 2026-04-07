import Link from "next/link";
import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";
import { IBlog } from "@/lib/types";

export const dynamic = 'force-dynamic';

export default async function BlogPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await connectDB();
  const blog = await Blog.findOne({ slug }) as IBlog | null;

  if (!blog) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold">Blog not found</h1>
        <Link href="/" className="text-blue-500 hover:underline">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">{blog.title}</h1>
      <p className="mt-4">{blog.content}</p>
    </div>
  );
}
