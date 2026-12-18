import React, { useState, useMemo } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Leaderboard from "./components/Leaderboard";
import ModeTierBoard from "./components/ModeTierBoard";
import ProfileModal from "./components/ProfileModal";
import playersData from "./players.json";
import { getPlayerPoints } from "./utils/points";

const MODES = [
  { key: "UHC", label: "UHC", icon: "/icons/uhc.png" },
  { key: "SWORD", label: "Sword", icon: "/icons/sword.png" },
  { key: "AXE", label: "Axe", icon: "/icons/axe.png" },
  { key: "DIAPOT", label: "DiaPot", icon: "/icons/diapot.png" },
  { key: "NETHPOT", label: "NethPot", icon: "/icons/nethpot.png" },
  { key: "MAZO", label: "Mazo", icon: "/icons/mazo.png" },
  { key: "CRYSTAL", label: "Crystal", icon: "/icons/crystal.png" },
  { key: "SMP", label: "SMP", icon: "/icons/smp.png" },
  { key: "SPEAR", label: "Spear", icon: "/icons/spear.png" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("OVERALL");
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const rankedPlayers = useMemo(() => {
    const cleanPlayers = playersData.map((p) => ({
      ...p,
      name: (p.name || "").trim(),
      region: (p.region || "GLOBAL").trim().toUpperCase(),
    }));

    const sorted = [...cleanPlayers].sort(
      (a, b) => getPlayerPoints(b) - getPlayerPoints(a)
    );

    return sorted.map((p, index) => ({
      ...p,
      rank: index + 1,
      points: getPlayerPoints(p),
    }));
  }, []);

  function openPlayerProfile(playerObj) {
    const match = rankedPlayers.find(
      (p) => p.name.toLowerCase() === (playerObj.name || "").trim().toLowerCase()
    );
    if (match) {
      setSelectedPlayer(match);
    }
  }

  function handleSearch(query) {
    const cleanQuery = (query || "").trim().toLowerCase();
    if (!cleanQuery) return;

    const exactMatch = rankedPlayers.find(
      (p) => p.name.toLowerCase() === cleanQuery
    );

    const partialMatch =
      exactMatch ||
      rankedPlayers.find((p) => p.name.toLowerCase().includes(cleanQuery));

    if (partialMatch) {
      setSelectedPlayer(partialMatch);
    } else {
      alert("Jugador no encontrado");
    }
  }

  return (
    <div className="pt-page">
      <Navbar
        modes={MODES}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onSearch={handleSearch}
        serverIp="Coming soon"
        discordUrl="https://discord.gg/Vrt3Cysu9"
      />

      <main className="pt-main">
        {activeTab === "OVERALL" ? (
          <Leaderboard
            players={rankedPlayers}
            modes={MODES}
            onSelectPlayer={openPlayerProfile}
          />
        ) : (
          <ModeTierBoard
            players={rankedPlayers}
            modeKey={activeTab}
            modeInfo={MODES.find((m) => m.key === activeTab)}
            onSelectPlayer={openPlayerProfile}
          />
        )}
      </main>

      {selectedPlayer && (
        <ProfileModal
          player={selectedPlayer}
          modes={MODES}
          onClose={() => setSelectedPlayer(null)}
        />
      )}
    </div>
  );
}
