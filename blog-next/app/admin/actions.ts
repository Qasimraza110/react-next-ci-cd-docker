"use server";

import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createBlog(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const slug = title.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");

  await connectDB();
  await Blog.create({ title, slug, content });

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function updateBlog(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const slug = title.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");

  await connectDB();
  await Blog.findByIdAndUpdate(id, { title, slug, content });

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath(`/blog/${slug}`);
  redirect("/admin");
}

export async function deleteBlog(id: string) {
  await connectDB();
  await Blog.findByIdAndDelete(id);

  revalidatePath("/");
  revalidatePath("/admin");
}
