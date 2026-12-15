import React, { useState } from "react";
import SearchBar from "./SearchBar";

export default function Navbar({
  modes,
  activeTab,
  onSelectTab,
  onSearch,
  serverIp = "peaktier.club",
  discordUrl = "https://discord.gg/",
}) {
  const [copied, setCopied] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  function handleCopyIp() {
    navigator.clipboard?.writeText(serverIp);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <header className="pt-header-wrap">
      <div className="pt-tabs-bar">
        <button
          type="button"
          className={`pt-tab-btn ${activeTab === "OVERALL" ? "active" : ""}`}
          onClick={() => onSelectTab("OVERALL")}
        >
          <span className="pt-tab-trophy">🏆</span>
          <span className="pt-tab-label">Overall</span>
        </button>

        {modes.map((mode) => {
          const isActive = activeTab === mode.key;
          return (
            <button
              key={mode.key}
              type="button"
              className={`pt-tab-btn ${isActive ? "active" : ""}`}
              onClick={() => onSelectTab(mode.key)}
            >
              <img src={mode.icon} alt={mode.label} className="pt-tab-icon" />
              <span className="pt-tab-label">{mode.label}</span>
            </button>
          );
        })}
      </div>

      <div className="pt-subbar">
        <div className="pt-brand-mini">
          <span className="pt-brand-title">PeakTiers</span>
        </div>

        <div className="pt-subbar-right">
          <SearchBar onSearch={onSearch} />

          <button
            type="button"
            className="pt-info-btn"
            onClick={() => setShowInfo((prev) => !prev)}
          >
            <span className="pt-info-circle">i</span>
            <span>Information</span>
          </button>

          <button
            type="button"
            className="pt-ip-box"
            onClick={handleCopyIp}
            title="Copiar IP del servidor"
          >
            <span className="pt-ip-badge">TIER</span>
            <span className="pt-ip-meta">
              <span className="pt-ip-caption">SERVER IP</span>
              <span className="pt-ip-value">
                {copied ? "¡Copiada!" : serverIp}
              </span>
            </span>
          </button>

          <a
            href={discordUrl}
            target="_blank"
            rel="noreferrer"
            className="pt-discord-btn"
            aria-label="Discord"
            title="Unirse al Discord"
          >
            Discord
          </a>
        </div>
      </div>

      {showInfo && (
        <div className="pt-info-banner">
          <span>
            Haz clic en cualquier jugador para ver su perfil o escribe su nick en el
            buscador y presiona <strong>Enter</strong> para abrirlo directo.
          </span>
          <button type="button" onClick={() => setShowInfo(false)}>
            Cerrar
          </button>
        </div>
      )}
    </header>
  );
}
