import BlogCard from "@/components/BlogCard";
import Link from "next/link";
import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";

export const dynamic = 'force-dynamic';

export default async function Home() {
  await connectDB();
  const blogs = await Blog.find();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Blogs</h1>
      <div className="grid gap-4">
        {blogs.map((b: any) => (
          <Link key={b._id} href={`/blog/${b.slug}`}>
            <BlogCard blog={b} />
          </Link>
        ))}
      </div>
    </div>
  );
}