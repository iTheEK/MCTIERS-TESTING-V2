import React from "react";
import { getTierPoints } from "../utils/points";

function getRankTitle(points) {
  if (points >= 120) return { label: "Combat Grandmaster", cls: "tier-gold" };
  if (points >= 60) return { label: "Combat Master", cls: "tier-gold" };
  if (points >= 25) return { label: "Combat Ace", cls: "tier-rose" };
  if (points >= 10) return { label: "Combat Specialist", cls: "tier-silver" };
  return { label: "Combat Cadet", cls: "tier-bronze" };
}

function getTierBadgeClass(tier) {
  const clean = (tier || "").trim().toUpperCase();
  if (clean === "HT1" || clean === "LT1" || clean === "RHT1" || clean === "RLT1") {
    return "pill-gold";
  }
  if (clean === "HT2" || clean === "LT2" || clean === "RHT2" || clean === "RLT2") {
    return "pill-silver";
  }
  if (clean === "HT3" || clean === "LT3") {
    return "pill-bronze";
  }
  if (clean === "HT4" || clean === "LT4") {
    return "pill-purple";
  }
  if (clean === "HT5" || clean === "LT5") {
    return "pill-slate";
  }
  return "pill-empty";
}

function normalizeTierText(rawTier) {
  const clean = (rawTier || "").trim().toUpperCase();
  if (!clean || clean === "-") return "-";
  if (getTierPoints(clean) > 0) return clean;
  return "-";
}

export default function Leaderboard({ players, modes, onSelectPlayer }) {
  return (
    <div className="pt-table-wrap">
      <div className="pt-table-head">
        <span className="col-pos">#</span>
        <span className="col-player">PLAYER</span>
        <span className="col-region">REGION</span>
        <span className="col-tiers">TIERS</span>
      </div>

      <div className="pt-rows-list">
        {players.map((player) => {
          const rankInfo = getRankTitle(player.points);
          const topClass =
            player.rank === 1
              ? "top-1"
              : player.rank === 2
              ? "top-2"
              : player.rank === 3
              ? "top-3"
              : "";

          const orderedModes = [...modes].sort((a, b) => {
            const ptsA = getTierPoints(player.modes?.[a.key]);
            const ptsB = getTierPoints(player.modes?.[b.key]);
            return ptsB - ptsA;
          });

          return (
            <div
              key={player.name}
              className={`pt-row ${topClass}`}
              onClick={() => onSelectPlayer(player)}
            >
              <div className={`pt-rank-ribbon ${topClass}`}>
                <span className="pt-rank-num">{player.rank}.</span>
                <img
                  src={`https://render.crafty.gg/3d/bust/${encodeURIComponent(
                    player.name
                  )}`}
                  alt={player.name}
                  className="pt-bust-img"
                  loading="lazy"
                />
              </div>

              <div className="pt-player-meta">
                <span className="pt-player-name">{player.name}</span>
                <span className={`pt-player-sub ${rankInfo.cls}`}>
                  ◆ {rankInfo.label} ({player.points} points)
                </span>
              </div>

              <div className="pt-region-cell">
                <span className={`pt-region-tag reg-${player.region.toLowerCase()}`}>
                  {player.region}
                </span>
              </div>

              <div className="pt-tiers-cell">
                {orderedModes.map((mode) => {
                  const tierText = normalizeTierText(player.modes?.[mode.key]);
                  const pillCls =
                    tierText === "-" ? "pill-empty" : getTierBadgeClass(tierText);

                  return (
                    <div key={mode.key} className="pt-tier-chip" title={mode.label}>
                      <div className={`pt-chip-icon ${pillCls}`}>
                        <img src={mode.icon} alt={mode.label} />
                      </div>
                      <span className={`pt-chip-text ${pillCls}`}>
                        {tierText}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
