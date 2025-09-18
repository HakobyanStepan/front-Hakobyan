import React, { useEffect, useState } from "react";
import "./App.css";
import { Header } from "./components/Header/Header";
import { PostsGrid } from "./components/Posts/PostsGrid";
import { PostModal } from "./components/Posts/PostModal";
import type { ResponseType } from "./types";

const DATA_URL = "https://cloud.codesupply.co/endpoint/react/data.json";

const App: React.FC = () => {
  const [posts, setPosts] = useState<ResponseType[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<ResponseType[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<ResponseType | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch(DATA_URL);
        const data = await res.json();
        setPosts(data);
        setFilteredPosts(data);
      } catch (e) {
        console.error("fetch error", e);
      }
    };
    fetchPosts();
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredPosts(posts);
      return;
    }

    const q = searchQuery.toLowerCase();
    setFilteredPosts(
      posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) || p.text.toLowerCase().includes(q)
      )
    );
  }, [searchQuery, posts]);

  const openModal = (post: ResponseType) => {
    setSelectedPost(post);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedPost(null);
    document.body.style.overflow = "unset";
  };

  return (
    <div className="page-root">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <main className="main-content container">
        <PostsGrid
          posts={filteredPosts}
          searchQuery={searchQuery}
          onOpen={openModal}
        />
      </main>

      {selectedPost && <PostModal post={selectedPost} onClose={closeModal} />}
    </div>
  );
};

export default App;
