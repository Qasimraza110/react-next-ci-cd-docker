import BlogCard from "@/components/BlogCard";
import Link from "next/link";
import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";
import { IBlog } from "@/lib/types";

export const dynamic = 'force-dynamic';

export default async function Home() {
  await connectDB();
  const blogs = (await Blog.find()) as IBlog[];

  return (
    <div className="p-10">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-3xl font-bold">Blogs</h1>
        <Link href="/admin" className="text-blue-500 hover:underline">Admin Dashboard</Link>
      </div>
      {blogs.length === 0 ? (
        <p className="text-gray-500">No blogs published yet.</p>
      ) : (
        <div className="grid gap-4">
          {blogs.map((b) => (
            <Link key={b._id} href={`/blog/${b.slug}`}>
              <BlogCard blog={b} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}