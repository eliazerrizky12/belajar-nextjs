import Image from "next/image";
import { getLastPost } from "@/lib/api";
import PostList from "@/components/PostList";
export default async function Home() {
  const posts = await getLastPost();

  return (
    <>
      <div className="main-heading">
        <h1>Selamat Datang di Next JS news</h1>
        <p className="subtitle">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Id, deserunt
          beatae. Possimus totam nobis cum alias nam ducimus quos debitis?
        </p>
      </div>
      <PostList posts={posts} />
    </>
  );
}
