import type { ResponseType } from "../../types";
import { PostCard } from "./PostCard";

export const PostsGrid = ({
  posts,
  searchQuery,
  onOpen,
}: {
  posts: ResponseType[];
  searchQuery: string;
  onOpen: (post: ResponseType) => void;
}) => (
  <section className="posts-grid" aria-live="polite">
    {posts.map((post, idx) => (
      <PostCard key={idx} post={post} onOpen={onOpen} />
    ))}

    {posts.length === 0 && searchQuery && (
      <div className="no-results">
        <h3>Ничего не найдено</h3>
        <p>Попробуйте другой запрос</p>
      </div>
    )}
  </section>
);
