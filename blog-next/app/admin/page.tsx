"use client";
import { useEffect, useState } from "react";

export default function Admin() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("/api/Blog").then(res => res.json()).then(setBlogs);
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      {blogs.map((b: any) => (
        <div key={b._id} className="p-3 border mt-2">{b.title}</div>
      ))}
    </div>
  );
}
