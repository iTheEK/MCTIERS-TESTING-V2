import React from "react";
import { getTierPoints } from "../utils/points";

const TIER_COLUMNS = [
  { tierNum: 1, title: "Tier 1", medal: "🥇" },
  { tierNum: 2, title: "Tier 2", medal: "🥈" },
  { tierNum: 3, title: "Tier 3", medal: "🥉" },
  { tierNum: 4, title: "Tier 4", medal: "🏅" },
  { tierNum: 5, title: "Tier 5", medal: "🎖️" },
];

function parseTierSlot(rawTier) {
  const clean = (rawTier || "").trim().toUpperCase();
  if (!clean || clean === "-" || getTierPoints(clean) === 0) {
    return null;
  }

  const normalized = clean.startsWith("R") ? clean.slice(1) : clean;
  const match = normalized.match(/^(H|L)T([1-5])$/);
  if (!match) return null;

  return {
    raw: clean,
    subType: match[1] === "H" ? "HT" : "LT",
    tierNum: Number(match[2]),
    points: getTierPoints(clean),
  };
}

export default function ModeTierBoard({
  players,
  modeKey,
  modeInfo,
  onSelectPlayer,
}) {
  return (
    <div className="pt-mode-board">
      <div className="pt-mode-header">
        {modeInfo?.icon && (
          <img src={modeInfo.icon} alt={modeInfo.label} className="pt-mode-big-icon" />
        )}
        <h2>{modeInfo?.label || modeKey} Leaderboard</h2>
      </div>

      <div className="pt-columns-grid">
        {TIER_COLUMNS.map((col) => {
          const entries = players
            .map((player) => {
              const parsed = parseTierSlot(player.modes?.[modeKey]);
              if (!parsed || parsed.tierNum !== col.tierNum) return null;
              return { player, ...parsed };
            })
            .filter(Boolean)
            .sort((a, b) => {
              if (a.subType !== b.subType) {
                return a.subType === "HT" ? -1 : 1;
              }
              return b.points - a.points;
            });

          return (
            <div key={col.tierNum} className="pt-tier-col">
              <div className="pt-tier-col-head">
                <span>{col.medal}</span>
                <span>{col.title}</span>
              </div>

              <div className="pt-tier-col-body">
                {entries.length === 0 ? (
                  <div className="pt-col-empty">Sin jugadores</div>
                ) : (
                  entries.map(({ player, subType }) => (
                    <div
                      key={`${col.tierNum}-${player.name}`}
                      className="pt-col-player"
                      onClick={() => onSelectPlayer(player)}
                    >
                      <img
                        src={`https://render.crafty.gg/3d/bust/${encodeURIComponent(
                          player.name
                        )}`}
                        alt={player.name}
                        className="pt-col-avatar"
                        loading="lazy"
                      />
                      <span className="pt-col-name">{player.name}</span>
                      <span className={`pt-col-arrow ${subType.toLowerCase()}`}>
                        {subType === "HT" ? "»" : "«"}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
