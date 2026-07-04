import Link from "next/link";

export default function FeaturedPost({ post }) {
  if (!post) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-96 object-cover"
        />

        <div className="p-8">
          <span className="text-blue-600 font-semibold">
            {post.category}
          </span>

          <h2 className="text-4xl font-bold text-slate-900">
            {post.title}
          </h2>

          <p className="mt-4 text-gray-600">
            {post.content}
          </p>

          <Link
            href="/blog/0"
            className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
}