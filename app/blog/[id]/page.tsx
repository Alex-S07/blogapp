import { getPosts } from "../../../lib/api";
import Link from "next/link";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const posts = await getPosts();
  const post = posts[Number(id)];

  if (!post) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Post not found</h1>
          <Link href="/" className="text-blue-600 mt-4 inline-block">
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto p-8">
        <Link href="/" className="text-blue-600 font-semibold">
          ← Back to Home
        </Link>

        <img
          src={post.image}
          alt={post.title}
          className="w-full h-[450px] object-cover rounded-2xl mt-6"
        />

        <h1 className="text-5xl font-bold mt-8 text-slate-900">{post.title}</h1>

        <p className="text-gray-500 mt-3">
          By {post.author} • {post.date}
        </p>

        <p className="mt-8 text-lg leading-9 text-slate-700">{post.content}</p>
      </div>
    </main>
  );
}
