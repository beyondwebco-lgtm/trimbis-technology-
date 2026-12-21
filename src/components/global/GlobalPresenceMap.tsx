"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { indiaHub, internationalTargetMarkets, type TargetMarket } from "@/data/markets";
import { MapPin, Compass } from "lucide-react";

export function GlobalPresenceMap({ interactive = true }: { interactive?: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeMarket, setActiveMarket] = useState<TargetMarket | null>(
    interactive ? internationalTargetMarkets[0] : null
  );

  return (
    <div className="w-full">
      <div className="relative overflow-hidden border border-white/12 bg-navy-deep/80 p-3 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
          <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.16em] text-bright-blue">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            International Markets We Aim to Serve
          </span>
          <span className="inline-flex items-center gap-4 text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-bright-blue" aria-hidden="true" />
              India (Registered Office)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full border border-blue-300 bg-corporate-blue" aria-hidden="true" />
              Target Market
            </span>
          </span>
        </div>

        <svg
          viewBox="0 0 960 440"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Conceptual world map showing India registered office and target international markets Trimbis Technology aims to serve"
          className="h-auto w-full select-none"
        >
          <defs>
            <radialGradient id="indiaHubGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00B4E8" stopOpacity="0.55" />
              <stop offset="60%" stopColor="#0076CF" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#041223" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="globalArc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00B4E8" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#00B4E8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0076CF" stopOpacity="0.35" />
            </linearGradient>
          </defs>

          {/* Subtle latitude / longitude grid */}
          <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
            {[88, 176, 264, 352].map((y) => (
              <line key={y} x1="0" y1={y} x2="960" y2={y} />
            ))}
            {[160, 320, 480, 640, 800].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="440" />
            ))}
          </g>

          {/* Minimalist continental silhouettes */}
          <g fill="rgba(148,163,184,0.16)" stroke="rgba(148,163,184,0.2)" strokeWidth="0.75">
            <path d="M125 95 L235 88 L285 128 L272 178 L235 202 L212 225 L192 222 L175 190 L142 162 L118 128 Z" />
            <path d="M298 62 L352 56 L362 88 L322 96 Z" />
            <path d="M250 242 L308 250 L345 292 L322 365 L288 405 L268 380 L255 315 L238 272 Z" />
            <path d="M448 92 L528 84 L558 118 L545 148 L495 152 L456 142 L442 118 Z" />
            <path d="M448 168 L535 168 L572 212 L558 292 L515 352 L478 340 L452 278 L428 218 Z" />
            <path d="M555 82 L755 76 L845 112 L832 182 L772 215 L715 225 L668 205 L652 248 L632 242 L616 202 L565 186 L548 140 Z" />
            <path d="M726 242 L768 242 L774 260 L728 262 Z" />
            <path d="M758 296 L838 292 L862 342 L826 376 L765 362 L746 328 Z" />
          </g>

          <circle cx={indiaHub.x} cy={indiaHub.y} r="58" fill="url(#indiaHubGlow)" />

          {/* Connection Arcs from India to Target Regions */}
          {internationalTargetMarkets.map((market, idx) => {
            const mx = (indiaHub.x + market.x) / 2;
            const my = Math.min(indiaHub.y, market.y) - (42 + (idx % 3) * 20);
            const pathD = `M ${indiaHub.x} ${indiaHub.y} Q ${mx} ${my} ${market.x} ${market.y}`;
            const isSelected = activeMarket?.id === market.id;

            return (
              <g key={market.id}>
                <path
                  d={pathD}
                  stroke={isSelected ? "rgba(0,180,232,0.55)" : "rgba(255,255,255,0.14)"}
                  strokeWidth={isSelected ? "1.6" : "1"}
                  strokeDasharray="3 4"
                />
                {!shouldReduceMotion && (
                  <motion.path
                    d={pathD}
                    stroke="url(#globalArc)"
                    strokeWidth={isSelected ? "2" : "1.4"}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: [0, 0.9, 0.35] }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 2.0,
                      delay: idx * 0.35,
                      ease: [0.22, 1, 0.36, 1],
                      repeat: Infinity,
                      repeatDelay: 3.4,
                    }}
                  />
                )}
              </g>
            );
          })}

          {/* Target Market Nodes (NOT office pins) */}
          {internationalTargetMarkets.map((market) => {
            const isSelected = activeMarket?.id === market.id;
            return (
              <g
                key={market.id}
                role={interactive ? "button" : undefined}
                tabIndex={interactive ? 0 : undefined}
                aria-label={`${market.region} — ${market.label}`}
                onClick={interactive ? () => setActiveMarket(market) : undefined}
                onMouseEnter={interactive ? () => setActiveMarket(market) : undefined}
                onFocus={interactive ? () => setActiveMarket(market) : undefined}
                onKeyDown={
                  interactive
                    ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveMarket(market);
                        }
                      }
                    : undefined
                }
                className={interactive ? "cursor-pointer focus:outline-none" : ""}
              >
                <circle
                  cx={market.x}
                  cy={market.y}
                  r={isSelected ? 12 : 8}
                  fill="rgba(0,118,207,0.2)"
                />
                <circle
                  cx={market.x}
                  cy={market.y}
                  r={isSelected ? 5.5 : 4}
                  fill={isSelected ? "#00B4E8" : "#0076CF"}
                  stroke="#FFFFFF"
                  strokeOpacity="0.8"
                  strokeWidth="1.2"
                />
              </g>
            );
          })}

          {/* India Registered Office Hub */}
          <g>
            {!shouldReduceMotion && (
              <motion.circle
                cx={indiaHub.x}
                cy={indiaHub.y}
                r={6}
                stroke="#00B4E8"
                strokeWidth="1.5"
                initial={{ r: 6, opacity: 0.9 }}
                animate={{ r: 24, opacity: 0 }}
                transition={{ duration: 2.3, repeat: Infinity, ease: "easeOut" }}
              />
            )}
            <circle cx={indiaHub.x} cy={indiaHub.y} r="6.5" fill="#00B4E8" />
            <circle
              cx={indiaHub.x}
              cy={indiaHub.y}
              r="11"
              stroke="#00B4E8"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
          </g>
        </svg>

        {interactive && (
          <div className="mt-4 grid gap-4 border-t border-white/12 pt-4 md:grid-cols-12 md:items-center">
            <div className="flex flex-wrap gap-2 md:col-span-7">
              {internationalTargetMarkets.map((market) => {
                const isSelected = activeMarket?.id === market.id;
                return (
                  <button
                    key={market.id}
                    type="button"
                    onClick={() => setActiveMarket(market)}
                    className={`rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isSelected
                        ? "border-bright-blue bg-bright-blue/15 text-white"
                        : "border-white/15 text-slate-300 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {market.region}
                  </button>
                );
              })}
            </div>

            <div className="border-l-2 border-bright-blue bg-navy-primary/50 px-4 py-3 md:col-span-5">
              {activeMarket && (
                <>
                  <p className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-bright-blue">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {activeMarket.label}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-white">
                    {activeMarket.region}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {activeMarket.description}
                  </p>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
