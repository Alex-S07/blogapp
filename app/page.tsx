import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedPost from "../components/FeaturedPost";
import BlogList from "../components/BlogList";
import { getPosts } from "../lib/api";

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className="bg-slate-50 min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedPost post={posts[0]} />
      {<BlogList posts={posts} />}
    </main>
  );
}
