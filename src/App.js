import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import StatusBar from "./components/StatusBar";
import CategoryChips from "./components/CategoryChips";
import MomentCard from "./components/MomentCard";
import BottomNav from "./components/BottomNav";

const categories = [
  { label: "Save moments" },
  { label: "Popular this week", icon: "🔥" },
  { label: "Best among Tamil fans", icon: "⭐" },
  { label: "Clips from not watched movies" },
];

const moments = [
  {
    title: "Dragon > 2025 Film",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // placeholder video
    imageUrl: "https://via.placeholder.com/360x200",
    tag: null,
    startTime: "00:58:12",
    tagline: "Intense twist",
    resumeTime: "58:12",
  },
  {
    title: "Breaking Bad • S4E13",
    imageUrl: "https://via.placeholder.com/360x200",
    tag: "Heisenberg Unleashed",
    startTime: "00:32:52",
    tagline: "Intense dialog",
    resumeTime: "32:52",
  },
  {
    title: "Breaking Bad • S4E13",
    imageUrl: "https://via.placeholder.com/360x200",
    tag: "Heisenberg Unleashed",
    startTime: "00:32:52",
    tagline: "Intense dialog",
    resumeTime: "32:52",
  },
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState("Popular this week");
  const displayed = moments; // stub, not filtering yet

  return (
    <div className="App">
      <StatusBar />
      <Header />
      <div className="content">
        <CategoryChips
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
        <div className="moments-list">
          {displayed.map((m, idx) => (
            <MomentCard key={idx} {...m} />
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

export default App;
