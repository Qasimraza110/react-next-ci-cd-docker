import BlogForm from "@/components/BlogForm";
import { createBlog } from "../actions";
import Link from "next/link";

export default function CreateBlogPage() {
  return (
    <div className="max-w-4xl mx-auto p-10">
      <div className="mb-8">
        <Link href="/admin" className="text-gray-500 hover:text-gray-700">← Back to Dashboard</Link>
        <h1 className="text-3xl font-bold mt-4">Create New Blog</h1>
      </div>
      <BlogForm action={createBlog} buttonText="Publish Blog" />
    </div>
  );
}
