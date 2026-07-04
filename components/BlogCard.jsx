import Link from "next/link";

export default function BlogCard({ post, index }) {
  return (
    <Link href={`/blog/${index}`}>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 hover:-translate-y-2">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-56 object-cover"
        />

        <div className="p-5">
          <span className="text-blue-600 font-semibold">
            {post.category}
          </span>

          <h2 className="text-xl font-bold mt-2 text-slate-900">
            {post.title}
          </h2>

          <p className="text-slate-600 mt-3 line-clamp-3">
            {post.content}
          </p>

          <p className="text-sm text-gray-500 mt-4">
            {post.author} • {post.date}
          </p>
        </div>
      </div>
    </Link>
  );
}