import { createContext } from "react";
import { useContext } from "react";
import { useState } from "react";
import { useEffect } from "react";

const MusicContext = createContext();
export const useMusic = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useMusic must be used within a music provider");
  }
  return context;
};
const mockSongs = [
  {
    id: 1,
    title: "Alberto Grasu x Ursaru - Oriunde ma duc",
    artist: "Alberto Grasu x Ursaru",
    duration: 138,
    cover: "/images/Alberto-oriunde.jpg",
    audio: "/audio/Alberto-oriunde.mp3",
  },
  {
    id: 2,
    title: "SUSANU - Whisky si Red Bull",
    artist: "SUSANU",
    duration: 204,
    cover: "/images/Susanu-whisky.jpg",
    audio: "/audio/Susanu-whisky.mp3",
  },
  {
    id: 3,
    title: "BLANCO - sWaGGG 2026",
    artist: "BLANCO",
    duration: 132,
    cover: "/images/BLANGO-sWaGGG.jpg",
    audio: "/audio/BLANGO-sWaGGG.mp3",
  },
  {
    id: 4,
    title: "Codu' Penal - Anu' 2003",
    artist: "Codu' Penal",
    duration: 144,
    cover: "/images/Codu'Penal-Anu'2003.jpg",
    audio: "/audio/Codu'Penal-Anu'2003.mp3",
  },
];

export const MusicProvider = ({ children }) => {
  const [songs, setSongs] = useState(mockSongs);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(1);
  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const playSong = (song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };
  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };
  const nextSong = () => {
    if (!currentSong) return;
    const currentIndex = songs.findIndex((s) => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % songs.length;
    playSong(songs[nextIndex]);
  };
  const prevSong = () => {
    if (!currentSong) return;
    const currentIndex = songs.findIndex((s) => s.id === currentSong.id);
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1;
    playSong(songs[prevIndex]);
  };
  const toggleFavorite = (songId) => {
    setFavorites((prev) =>
      prev.includes(songId)
        ? prev.filter((id) => id !== songId)
        : [...prev, songId]
    );
  };
  return (
    <MusicContext.Provider
      value={{
        songs,
        currentSong,
        isPlaying,
        currentTime,
        setCurrentTime,
        volume,
        setVolume,
        favorites,
        searchQuery,
        setSearchQuery,
        playSong,
        togglePlayPause,
        nextSong,
        prevSong,
        toggleFavorite,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};
