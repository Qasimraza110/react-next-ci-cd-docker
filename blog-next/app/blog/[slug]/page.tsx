import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";

export const dynamic = 'force-dynamic';

export default async function BlogPage({ params }: any) {
  await connectDB();
  const blog = await Blog.findOne({ slug: params.slug });

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">{blog.title}</h1>
      <p className="mt-4">{blog.content}</p>
    </div>
  );
}
