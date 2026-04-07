import BlogForm from "@/components/BlogForm";
import { updateBlog } from "../../actions";
import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const blog = await Blog.findById(id);

  if (!blog) return notFound();

  const updateBlogWithId = updateBlog.bind(null, id);

  return (
    <div className="max-w-4xl mx-auto p-10">
      <div className="mb-8">
        <Link href="/admin" className="text-gray-500 hover:text-gray-700">← Back to Dashboard</Link>
        <h1 className="text-3xl font-bold mt-4">Edit Blog</h1>
      </div>
      <BlogForm 
        action={updateBlogWithId} 
        initialData={{ title: blog.title, content: blog.content }} 
        buttonText="Update Blog" 
      />
    </div>
  );
}
