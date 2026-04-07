import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";
import Link from "next/link";
import { deleteBlog } from "./actions";

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  await connectDB();
  const blogs = await Blog.find({}).sort({ createdAt: -1 });

  return (
    <div className="max-w-4xl mx-auto p-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <Link
          href="/admin/create"
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 flex items-center gap-2"
        >
          <span>Create New Blog</span>
        </Link>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {blogs.map((blog: any) => (
            <li key={blog._id.toString()}>
              <div className="px-4 py-4 sm:px-6 flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-blue-600 truncate">{blog.title}</p>
                  <p className="text-xs text-gray-500">Slug: {blog.slug}</p>
                </div>
                <div className="flex space-x-2">
                  <Link
                    href={`/admin/edit/${blog._id}`}
                    className="text-white bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-sm"
                  >
                    Edit
                  </Link>
                  <form action={deleteBlog.bind(null, blog._id.toString())}>
                    <button
                      type="submit"
                      className="text-white bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </form>
                </div>
              </div>
            </li>
          ))}
          {blogs.length === 0 && (
            <li className="px-4 py-10 text-center text-gray-500 italic">
              No blog posts found. Create your first one!
            </li>
          )}
        </ul>
      </div>
      
      <div className="mt-8">
        <Link href="/" className="text-gray-500 hover:text-gray-700">← Back to Site</Link>
      </div>
    </div>
  );
}
