import type { ResponseType } from "../../types";

export const PostModal = ({
  post,
  onClose,
}: {
  post: ResponseType;
  onClose: () => void;
}) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal" role="dialog" onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        <h2>{post.title}</h2>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>
      </div>
      <div className="modal-body">
        <img
          src={post.img}
          srcSet={`${post.img} 1x, ${post.img_2x} 2x`}
          alt={post.title}
        />
        <div className="modal-meta">
          <span className="tag">{post.tags}</span>
          <span>Автор: {post.autor}</span>
          <span>{post.date}</span>
          <span>{post.views} просмотров</span>
        </div>
        <p className="modal-text">{post.text}</p>
      </div>
    </div>
  </div>
);
