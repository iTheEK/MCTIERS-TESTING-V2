import React from "react";
import { getTierPoints } from "../utils/points";

function getRankTitle(points) {
  if (points >= 120) return { label: "Combat Grandmaster", cls: "tier-gold" };
  if (points >= 60) return { label: "Combat Master", cls: "tier-gold" };
  if (points >= 25) return { label: "Combat Ace", cls: "tier-rose" };
  if (points >= 10) return { label: "Combat Specialist", cls: "tier-silver" };
  return { label: "Combat Cadet", cls: "tier-bronze" };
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
                  const isEmpty = tierText === "-";
                  const pillCls = getTierPillClass(tierText);

                  return (
                    <div key={mode.key} className="pt-tier-chip" title={mode.label}>
                      <div className={`pt-chip-icon ${isEmpty ? "empty" : ""}`}>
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
