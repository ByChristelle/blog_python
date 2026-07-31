import { useAuth } from "../hooks/useAuth";

const Home = () => {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Accueil du blog</h1>
      <p>Connecté en tant que : {user?.username}</p>
      <button onClick={logout}>Se déconnecter</button>
    </div>
  );
};

export default Home;