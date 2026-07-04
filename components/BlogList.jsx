"use client";

import { useState } from "react";
import BlogCard from "./BlogCard";

export default function BlogList({ posts }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(posts.map((p) => p.category)),
  ];

  const filteredPosts = posts.filter((post) => {
    const matchSearch =
      post.title
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchCategory =
      category === "All" ||
      post.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <section
      id="posts"
      className="max-w-7xl mx-auto px-6 py-16"
    >
      <div className="flex flex-col md:flex-row gap-4 justify-between mb-8">
        <input
          type="text"
          placeholder="Search articles..."
          className="border rounded-xl p-3 w-full md:w-96"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() =>
                setCategory(cat)
              }
              className={`px-4 py-2 rounded-full ${
                category === cat
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {filteredPosts.map((post, index) => (
                <BlogCard
                    key={index}
                    post={post}
                    index={index}
                />
                ))}
      </div>
    </section>
  );
}