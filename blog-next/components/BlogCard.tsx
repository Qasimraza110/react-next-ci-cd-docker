export default function BlogCard({ blog }: any) {
  return (
    <div className="p-4 border rounded-xl shadow hover:shadow-lg">
      <h2 className="text-xl font-bold">{blog.title}</h2>
      <p className="text-gray-600">{blog.content.slice(0, 80)}...</p>
    </div>
  );
}