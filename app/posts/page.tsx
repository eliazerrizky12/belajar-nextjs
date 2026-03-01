import Image from "next/image";
import { getAllPost } from "@/lib/api";
import PostList from "@/components/PostList";
export default async function page() {
  const posts = await getAllPost();

  return (
    <>
      <div className="main-heading">
        <h2>Daftar Note</h2>
        <p className="subtitle">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Id, deserunt
          beatae. Possimus totam nobis cum alias nam ducimus quos debitis?
        </p>
      </div>
      <PostList posts={posts} />
    </>
  );
}
