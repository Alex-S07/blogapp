const API_URL = "https://6a3418ca8248ee962fa514df.mockapi.io/posts";

export async function getPosts() {
  const res = await fetch(API_URL, {
    cache: "no-store",
  });

  return res.json();
}

export async function getPost(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    cache: "no-store",
  });

  return res.json();
}