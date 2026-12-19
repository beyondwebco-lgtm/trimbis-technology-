"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

const nodes = [
  // Primary hub (India — general regional dot, no claim of exact pin or international offices)
  { id: "in", x: 642, y: 215, r: 5.5, primary: true },
  // Illustrative global engagement arcs (abstract regions, unlabeled to avoid claiming offices/countries)
  { id: "n1", x: 205, y: 155, r: 3.5, primary: false },
  { id: "n2", x: 265, y: 185, r: 3, primary: false },
  { id: "n3", x: 315, y: 315, r: 3, primary: false },
  { id: "n4", x: 478, y: 142, r: 3.5, primary: false },
  { id: "n5", x: 522, y: 168, r: 3, primary: false },
  { id: "n6", x: 555, y: 245, r: 3, primary: false },
  { id: "n7", x: 745, y: 185, r: 3.5, primary: false },
  { id: "n8", x: 785, y: 245, r: 3, primary: false },
  { id: "n9", x: 805, y: 332, r: 3.5, primary: false },
];

const arcs = [
  { id: "a1", d: "M 642 215 Q 430 60 205 155", delay: 0 },
  { id: "a2", d: "M 642 215 Q 465 95 265 185", delay: 0.45 },
  { id: "a3", d: "M 642 215 Q 560 115 478 142", delay: 0.9 },
  { id: "a4", d: "M 642 215 Q 585 150 522 168", delay: 1.35 },
  { id: "a5", d: "M 642 215 Q 695 145 745 185", delay: 0.6 },
  { id: "a6", d: "M 642 215 Q 720 190 785 245", delay: 1.1 },
  { id: "a7", d: "M 642 215 Q 765 245 805 332", delay: 1.55 },
  { id: "a8", d: "M 642 215 Q 590 250 555 245", delay: 0.8 },
  { id: "a9", d: "M 642 215 Q 495 310 315 315", delay: 1.8 },
];

export function WorldNetworkMap() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className="relative w-full select-none overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 960 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
      >
        <defs>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00B8A9" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#1456E8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#071B33" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00B8A9" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#00B8A9" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#1456E8" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Subtle latitude / longitude grid */}
        <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
          <line x1="0" y1="88" x2="960" y2="88" />
          <line x1="0" y1="176" x2="960" y2="176" />
          <line x1="0" y1="264" x2="960" y2="264" />
          <line x1="0" y1="352" x2="960" y2="352" />
          <line x1="160" y1="0" x2="160" y2="440" />
          <line x1="320" y1="0" x2="320" y2="440" />
          <line x1="480" y1="0" x2="480" y2="440" />
          <line x1="640" y1="0" x2="640" y2="440" />
          <line x1="800" y1="0" x2="800" y2="440" />
        </g>

        {/* Stylized minimal continental silhouettes */}
        <g fill="rgba(148,163,184,0.14)" stroke="rgba(148,163,184,0.18)" strokeWidth="0.75">
          {/* North America */}
          <path d="M125 95 L235 88 L285 128 L272 178 L235 202 L212 225 L192 222 L175 190 L142 162 L118 128 Z" />
          {/* Greenland */}
          <path d="M298 62 L352 56 L362 88 L322 96 Z" />
          {/* South America */}
          <path d="M250 242 L308 250 L345 292 L322 365 L288 405 L268 380 L255 315 L238 272 Z" />
          {/* Europe */}
          <path d="M448 92 L528 84 L558 118 L545 148 L495 152 L456 142 L442 118 Z" />
          {/* Africa */}
          <path d="M448 168 L535 168 L572 212 L558 292 L515 352 L478 340 L452 278 L428 218 Z" />
          {/* Asia + India silhouette */}
          <path d="M555 82 L755 76 L845 112 L832 182 L772 215 L715 225 L668 205 L652 248 L632 242 L616 202 L565 186 L548 140 Z" />
          {/* SE Asia Islands */}
          <path d="M726 242 L768 242 L774 260 L728 262 Z" />
          {/* Australia */}
          <path d="M758 296 L838 292 L862 342 L826 376 L765 362 L746 328 Z" />
        </g>

        {/* Subtle glowing halo over India regional hub */}
        <circle cx="642" cy="215" r="54" fill="url(#hubGlow)" />

        {/* Connection Arcs */}
        {arcs.map((arc) => (
          <g key={arc.id}>
            <path
              d={arc.d}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            {!shouldReduceMotion ? (
              <motion.path
                d={arc.d}
                stroke="url(#arcGrad)"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: [0, 0.9, 0.35] }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 2.1,
                  delay: arc.delay,
                  ease: [0.22, 1, 0.36, 1],
                  repeat: Infinity,
                  repeatDelay: 3.2,
                }}
              />
            ) : (
              <path d={arc.d} stroke="url(#arcGrad)" strokeWidth="1.4" />
            )}
          </g>
        ))}

        {/* Regional Nodes */}
        {nodes.map((node) => (
          <g key={node.id}>
            {node.primary && !shouldReduceMotion && (
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.r}
                stroke="#00B8A9"
                strokeWidth="1.5"
                initial={{ r: 5.5, opacity: 0.85 }}
                animate={{ r: 22, opacity: 0 }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            )}
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={node.primary ? "#00B8A9" : "#60A5FA"}
              fillOpacity={node.primary ? 1 : 0.78}
            />
            {node.primary && (
              <circle
                cx={node.x}
                cy={node.y}
                r={10}
                stroke="#00B8A9"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
