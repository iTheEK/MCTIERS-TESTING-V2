import React from "react";
import { getTierPoints } from "../utils/points";

function getRankTitle(points) {
  if (points >= 120) return "Combat Grandmaster";
  if (points >= 60) return "Combat Master";
  if (points >= 25) return "Combat Ace";
  if (points >= 10) return "Combat Specialist";
  return "Combat Cadet";
}

function getRegionFullName(regionCode) {
  const map = {
    NA: "North America",
    EU: "Europe",
    SA: "South America",
    AS: "Asia",
    GLOBAL: "Global",
  };
  return map[(regionCode || "").toUpperCase()] || regionCode || "Global";
}

function normalizeTierText(rawTier) {
  const clean = (rawTier || "").trim().toUpperCase();
  if (!clean || clean === "-" || getTierPoints(clean) === 0) return "-";
  return clean;
}

function getTierPillClass(tierText) {
  if (!tierText || tierText === "-") return "pill-empty";
  if (tierText === "HT1" || tierText === "LT1" || tierText.endsWith("1")) return "pill-t1";
  if (tierText === "HT2") return "pill-ht2";
  if (tierText === "LT2" || tierText === "RLT2" || tierText.endsWith("2")) return "pill-lt2";
  if (tierText === "HT3") return "pill-ht3";
  if (tierText === "LT3" || tierText.endsWith("3")) return "pill-lt3";
  if (tierText === "HT4" || tierText === "LT4" || tierText.endsWith("4")) return "pill-t4";
  if (tierText === "HT5" || tierText === "LT5" || tierText.endsWith("5")) return "pill-t5";
  return "pill-slate";
}

export default function ProfileModal({ player, modes, onClose }) {
  const rankTitle = getRankTitle(player.points);
  const fullRegion = getRegionFullName(player.region);

  const rankClass =
    player.rank === 1
      ? "top-1"
      : player.rank === 2
      ? "top-2"
      : player.rank === 3
      ? "top-3"
      : "rank-default";

  return (
    <div className="pt-modal-backdrop" onClick={onClose}>
      <div className="pt-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="pt-modal-close"
          onClick={onClose}
          aria-label="Cerrar"
        >
          ✕
        </button>

        <div className={`pt-modal-avatar-ring ${rankClass}`}>
          <img
            src={`https://render.crafty.gg/3d/bust/${encodeURIComponent(
              player.name
            )}`}
            alt={player.name}
            className="pt-modal-avatar"
          />
        </div>

        <h2 className="pt-modal-name">{player.name}</h2>

        <div className="pt-modal-title-badge">◆ {rankTitle}</div>

        <div className="pt-modal-region">{fullRegion}</div>

        <a
          href={`https://namemc.com/profile/${encodeURIComponent(player.name)}`}
          target="_blank"
          rel="noreferrer"
          className="pt-namemc-btn"
        >
          NameMC ↗
        </a>

        <div className="pt-modal-section-label">POSITION</div>
        <div className={`pt-position-banner ${rankClass}`}>
          <span className="pt-pos-num">{player.rank}.</span>
          <span className="pt-pos-trophy">🏆</span>
          <span className="pt-pos-text">
            OVERALL ({player.points} points)
          </span>
        </div>

        <div className="pt-modal-section-label">TIERS</div>
        <div className="pt-modal-tiers-grid">
          {modes.map((mode) => {
            const tierText = normalizeTierText(player.modes?.[mode.key]);
            const isEmpty = tierText === "-";
            const pillClass = getTierPillClass(tierText);

            return (
              <div key={mode.key} className="pt-modal-tier-item">
                <div
                  className={`pt-modal-mode-circle ${
                    isEmpty ? "empty" : `mode-${pillClass}`
                  }`}
                >
                  <img src={mode.icon} alt={mode.label} />
                </div>
                <span className={`pt-modal-tier-pill ${pillClass}`}>
                  {tierText}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
