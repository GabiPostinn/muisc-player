import { useAuth } from "../context/AuthContext";
import { useMusic } from "../context/MusicContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { songs, searchQuery, setSearchQuery, playSong } = useMusic();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="p-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p>Bun venit, {user?.name}!</p>
        <button
          onClick={handleLogout}
          className="mt-4 px-4 py-2 bg-red-500 hover:bg-red-600 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
