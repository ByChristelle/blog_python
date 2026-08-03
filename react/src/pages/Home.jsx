import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getPosts } from "../api/posts.api";
import PostCard from "../components/blog/PostCard";
import "./Home.css";

const IconPen = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </svg>
);

const Home = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts().then((r) => {
      setPosts(r.data);
      setLoading(false);
    });
  }, []);

  return (
    <section className="home-page">
      <header className="home-page__header">
        <div>
          <h1 className="page-title">Articles</h1>
          <p className="page-subtitle">Bonjour, {user?.username}.</p>
        </div>
        
      </header>

      {loading ? (
        <p className="glass-panel home-page__status">Chargement…</p>
      ) : posts.length === 0 ? (
        <div className="glass-panel home-page__status">
          <span className="home-page__empty-icon">✍️</span>
          <p>Aucun article pour le moment.</p>
          <Link to="/posts/create" className="btn-primary home-page__cta">
            <IconPen /> Créer le premier article
          </Link>
        </div>
      ) : (
        <div className="home-page__list">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      <Link to="/posts/create" className="fab" aria-label="Créer un article">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </Link>
    </section>
  );
};

export default Home;
