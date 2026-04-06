import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";

export async function GET() {
  try {
    await connectDB();
    const blogs = await Blog.find();
    return Response.json(blogs);
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const data = await req.json();
    const blog = await Blog.create(data);
    return Response.json(blog);
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}