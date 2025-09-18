import type { ResponseType } from "../../types";

export const PostCard = ({
  post,
  onOpen,
}: {
  post: ResponseType;
  onOpen: (p: ResponseType) => void;
}) => (
  <article className="post-card" onClick={() => onOpen(post)} tabIndex={0}>
    <div className="thumb">
      <img
        src={post.img}
        srcSet={`${post.img} 1x, ${post.img_2x} 2x`}
        alt={post.title}
        loading="lazy"
      />
    </div>
    <div className="post-body">
      <div className="meta">
        <span className="tag">{post.tags}</span>
      </div>
      <h3 className="title">{post.title}</h3>
      <span className="views">
        <span>{post.autor}</span>
        <span>{post.date}</span>
        <span>{post.views} views</span>
      </span>
      <p className="excerpt">{post.text}</p>
    </div>
  </article>
);
