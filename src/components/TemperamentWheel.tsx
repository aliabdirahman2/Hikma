"use client";

import React from "react";
import { ARCHETYPES, type ArchetypeId } from "@/lib/archetypes";

export type ElementKey = "sanguine" | "choleric" | "phlegmatic" | "melancholic";

type TemperamentData = {
  sanguine: number;
  choleric: number;
  melancholic: number;
  phlegmatic: number;
};

interface TemperamentWheelProps {
  data: TemperamentData;
  shadowData?: TemperamentData;
  selectedElement?: ElementKey | null;
  onSelectElement?: (element: ElementKey | null) => void;
  mode?: "elements" | "archetypes";
  activeArchetypeId?: ArchetypeId;
  northStarId?: ArchetypeId;
}

const ELEMENT_META: Record<
  ElementKey,
  { color: string; glowColor: string; label: string; sub: string }
> = {
  sanguine: {
    color: "#F59E0B",
    glowColor: "rgba(245, 158, 11, 0.55)",
    label: "Sanguine",
    sub: "(Air)",
  },
  choleric: {
    color: "#EF4444",
    glowColor: "rgba(239, 68, 68, 0.55)",
    label: "Choleric",
    sub: "(Fire)",
  },
  phlegmatic: {
    color: "#3B82F6",
    glowColor: "rgba(59, 130, 246, 0.55)",
    label: "Phlegmatic",
    sub: "(Water)",
  },
  melancholic: {
    color: "#10B981",
    glowColor: "rgba(16, 185, 129, 0.55)",
    label: "Melancholic",
    sub: "(Earth)",
  },
};

export function TemperamentWheel({
  data,
  shadowData,
  selectedElement = null,
  onSelectElement,
  mode = "elements",
  activeArchetypeId,
  northStarId,
}: TemperamentWheelProps) {
  const cx = 220;
  const cy = 195;
  const maxR = 122;

  const norm = (v: number) => Math.max(0.22, Math.min(1, (v || 25) / 100));

  const pTop = {
    key: "sanguine" as ElementKey,
    val: data.sanguine ?? 25,
    x: cx,
    y: cy - maxR * norm(data.sanguine),
    axisEnd: { x: cx, y: cy - maxR },
  };
  const pRight = {
    key: "choleric" as ElementKey,
    val: data.choleric ?? 25,
    x: cx + maxR * norm(data.choleric),
    y: cy,
    axisEnd: { x: cx + maxR, y: cy },
  };
  const pBottom = {
    key: "phlegmatic" as ElementKey,
    val: data.phlegmatic ?? 25,
    x: cx,
    y: cy + maxR * norm(data.phlegmatic),
    axisEnd: { x: cx, y: cy + maxR },
  };
  const pLeft = {
    key: "melancholic" as ElementKey,
    val: data.melancholic ?? 25,
    x: cx - maxR * norm(data.melancholic),
    y: cy,
    axisEnd: { x: cx - maxR, y: cy },
  };

  const nodes = [pTop, pRight, pBottom, pLeft];
  const primaryPoints = `${pTop.x},${pTop.y} ${pRight.x},${pRight.y} ${pBottom.x},${pBottom.y} ${pLeft.x},${pLeft.y}`;

  const sTop = shadowData
    ? { x: cx, y: cy - maxR * norm(shadowData.sanguine) }
    : null;
  const sRight = shadowData
    ? { x: cx + maxR * norm(shadowData.choleric), y: cy }
    : null;
  const sBottom = shadowData
    ? { x: cx, y: cy + maxR * norm(shadowData.phlegmatic) }
    : null;
  const sLeft = shadowData
    ? { x: cx - maxR * norm(shadowData.melancholic), y: cy }
    : null;

  const shadowPoints =
    sTop && sRight && sBottom && sLeft
      ? `${sTop.x},${sTop.y} ${sRight.x},${sRight.y} ${sBottom.x},${sBottom.y} ${sLeft.x},${sLeft.y}`
      : null;

  const isHighlighted = (key: ElementKey) =>
    !selectedElement || selectedElement === key;

  const handleToggle = (key: ElementKey) => {
    if (!onSelectElement) return;
    onSelectElement(selectedElement === key ? null : key);
  };

  // Determine quadrant opacity when an element is focused
  const quadOpacity = (k1: ElementKey, k2: ElementKey) => {
    if (!selectedElement) return 1;
    return selectedElement === k1 || selectedElement === k2 ? 1 : 0.22;
  };

  return (
    <div className="relative w-full flex items-center justify-center select-none">
      <svg
        viewBox="0 0 440 390"
        className="w-full max-w-[460px] h-auto overflow-visible"
      >
        <defs>
          <linearGradient id="quadAirFire" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.76" />
            <stop offset="100%" stopColor="#EF4444" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="quadFireWater" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EF4444" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.76" />
          </linearGradient>
          <linearGradient id="quadWaterEarth" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.76" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="quadEarthAir" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.76" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.72" />
          </linearGradient>

          <radialGradient id="warmCenterGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#F5EFE6" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#D4A27A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <filter id="softNodeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Warm Ambient Aura behind the Wheel */}
        <circle cx={cx} cy={cy} r={155} fill="url(#warmCenterGlow)" />

        {/* Swirling Elemental Stardust Trails around the 4 Quadrants */}
        <path
          d={`M ${cx - 138} ${cy - 28} A 142 142 0 0 1 ${cx - 22} ${cy - 138}`}
          fill="none"
          stroke="#6EE7B7"
          strokeWidth={selectedElement === "melancholic" || selectedElement === "sanguine" ? "3" : "2"}
          strokeDasharray="2 6"
          opacity={quadOpacity("melancholic", "sanguine") * 0.8}
          filter="url(#softNodeGlow)"
        />
        <path
          d={`M ${cx + 25} ${cy - 138} A 142 142 0 0 1 ${cx + 138} ${cy - 24}`}
          fill="none"
          stroke="#FCD34D"
          strokeWidth={selectedElement === "sanguine" || selectedElement === "choleric" ? "3" : "2"}
          strokeDasharray="2 6"
          opacity={quadOpacity("sanguine", "choleric") * 0.8}
          filter="url(#softNodeGlow)"
        />
        <path
          d={`M ${cx + 136} ${cy + 28} A 142 142 0 0 1 ${cx + 24} ${cy + 138}`}
          fill="none"
          stroke="#93C5FD"
          strokeWidth={selectedElement === "choleric" || selectedElement === "phlegmatic" ? "3" : "2"}
          strokeDasharray="2 6"
          opacity={quadOpacity("choleric", "phlegmatic") * 0.85}
          filter="url(#softNodeGlow)"
        />
        <path
          d={`M ${cx - 24} ${cy + 138} A 142 142 0 0 1 ${cx - 138} ${cy + 28}`}
          fill="none"
          stroke="#C4B5FD"
          strokeWidth={selectedElement === "phlegmatic" || selectedElement === "melancholic" ? "3" : "2"}
          strokeDasharray="2 6"
          opacity={quadOpacity("phlegmatic", "melancholic") * 0.75}
          filter="url(#softNodeGlow)"
        />

        {/* Concentric Circular Rings & 4-Part Diamond Web */}
        {[0.25, 0.5, 0.75, 1].map((scale) => {
          const r = maxR * scale;
          return (
            <g key={scale}>
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke="rgba(245, 239, 230, 0.14)"
                strokeWidth="1"
              />
              <polygon
                points={`${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`}
                fill="none"
                stroke="rgba(245, 239, 230, 0.2)"
                strokeWidth="1"
              />
            </g>
          );
        })}

        {/* Diagonal Quadrant Dividers */}
        <line
          x1={cx - maxR * 0.707}
          y1={cy - maxR * 0.707}
          x2={cx + maxR * 0.707}
          y2={cy + maxR * 0.707}
          stroke="rgba(245, 239, 230, 0.1)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1={cx - maxR * 0.707}
          y1={cy + maxR * 0.707}
          x2={cx + maxR * 0.707}
          y2={cy - maxR * 0.707}
          stroke="rgba(245, 239, 230, 0.1)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Shadow State Polygon */}
        {shadowPoints && (
          <polygon
            points={shadowPoints}
            fill="rgba(245, 239, 230, 0.08)"
            stroke="rgba(245, 239, 230, 0.38)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
        )}

        {/* 4 Elemental Quadrant Triangles of the Primary State Polygon */}
        <polygon
          points={`${cx},${cy} ${pTop.x},${pTop.y} ${pRight.x},${pRight.y}`}
          fill="url(#quadAirFire)"
          opacity={quadOpacity("sanguine", "choleric")}
          className="transition-opacity duration-300"
        />
        <polygon
          points={`${cx},${cy} ${pRight.x},${pRight.y} ${pBottom.x},${pBottom.y}`}
          fill="url(#quadFireWater)"
          opacity={quadOpacity("choleric", "phlegmatic")}
          className="transition-opacity duration-300"
        />
        <polygon
          points={`${cx},${cy} ${pBottom.x},${pBottom.y} ${pLeft.x},${pLeft.y}`}
          fill="url(#quadWaterEarth)"
          opacity={quadOpacity("phlegmatic", "melancholic")}
          className="transition-opacity duration-300"
        />
        <polygon
          points={`${cx},${cy} ${pLeft.x},${pLeft.y} ${pTop.x},${pTop.y}`}
          fill="url(#quadEarthAir)"
          opacity={quadOpacity("melancholic", "sanguine")}
          className="transition-opacity duration-300"
        />

        {/* 4 Cardinal Axis Spokes (highlighted when that element is active) */}
        {nodes.map((node) => {
          const active = selectedElement === node.key;
          const meta = ELEMENT_META[node.key];
          return (
            <line
              key={node.key}
              x1={cx}
              y1={cy}
              x2={node.axisEnd.x}
              y2={node.axisEnd.y}
              stroke={active ? meta.color : "rgba(245, 239, 230, 0.28)"}
              strokeWidth={active ? "2.5" : "1"}
              filter={active ? "url(#softNodeGlow)" : undefined}
              className="transition-all duration-300"
            />
          );
        })}

        {/* Crisp Luminous Outer Stroke of the 4-Part Polygon */}
        <polygon
          points={primaryPoints}
          fill="none"
          stroke="#F5EFE6"
          strokeWidth="2"
          filter="url(#softNodeGlow)"
        />

        {/* 4 Glowing Vertex Nodes */}
        {nodes.map((pt) => {
          const active = selectedElement === pt.key;
          const dimmed = selectedElement && selectedElement !== pt.key;
          const meta = ELEMENT_META[pt.key];
          return (
            <g
              key={pt.key}
              onClick={() => handleToggle(pt.key)}
              className="cursor-pointer transition-opacity duration-300"
              opacity={dimmed ? 0.35 : 1}
            >
              {active && (
                <>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={16}
                    fill={meta.color}
                    opacity={0.25}
                    filter="url(#softNodeGlow)"
                  />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={10}
                    fill="none"
                    stroke={meta.color}
                    strokeWidth="1.5"
                    opacity={0.85}
                  />
                </>
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={active ? 6.5 : 5}
                fill="#FFFDF9"
                filter="url(#softNodeGlow)"
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={active ? 3.5 : 2.5}
                fill={meta.color}
              />
            </g>
          );
        })}

        {/* TOP LABEL: Sanguine (Air) */}
        <g
          transform={`translate(${cx}, ${cy - maxR - 32})`}
          onClick={() => handleToggle("sanguine")}
          className="cursor-pointer transition-opacity duration-300"
          opacity={isHighlighted("sanguine") ? 1 : 0.35}
        >
          <text
            x={0}
            y={0}
            textAnchor="middle"
            fill={selectedElement === "sanguine" ? "#FCD34D" : "#F5EFE6"}
            fontSize={selectedElement === "sanguine" ? "18" : "16"}
            className="font-headline transition-all"
          >
            Sanguine
          </text>
          <text
            x={0}
            y={16}
            textAnchor="middle"
            fill="rgba(245, 239, 230, 0.7)"
            fontSize="12"
            className="font-sans"
          >
            (Air · {pTop.val}%)
          </text>
        </g>

        {/* RIGHT LABEL: Choleric (Fire) */}
        <g
          transform={`translate(${cx + maxR + 22}, ${cy - 4})`}
          onClick={() => handleToggle("choleric")}
          className="cursor-pointer transition-opacity duration-300"
          opacity={isHighlighted("choleric") ? 1 : 0.35}
        >
          <text
            x={0}
            y={0}
            textAnchor="start"
            fill={selectedElement === "choleric" ? "#FCA5A5" : "#F5EFE6"}
            fontSize={selectedElement === "choleric" ? "18" : "16"}
            className="font-headline transition-all"
          >
            Choleric
          </text>
          <text
            x={0}
            y={16}
            textAnchor="start"
            fill="rgba(245, 239, 230, 0.7)"
            fontSize="12"
            className="font-sans"
          >
            (Fire · {pRight.val}%)
          </text>
        </g>

        {/* BOTTOM LABEL: Phlegmatic (Water) */}
        <g
          transform={`translate(${cx}, ${cy + maxR + 28})`}
          onClick={() => handleToggle("phlegmatic")}
          className="cursor-pointer transition-opacity duration-300"
          opacity={isHighlighted("phlegmatic") ? 1 : 0.35}
        >
          <text
            x={0}
            y={0}
            textAnchor="middle"
            fill={selectedElement === "phlegmatic" ? "#93C5FD" : "#F5EFE6"}
            fontSize={selectedElement === "phlegmatic" ? "18" : "16"}
            className="font-headline transition-all"
          >
            Phlegmatic
          </text>
          <text
            x={0}
            y={16}
            textAnchor="middle"
            fill="rgba(245, 239, 230, 0.7)"
            fontSize="12"
            className="font-sans"
          >
            (Water · {pBottom.val}%)
          </text>
        </g>

        {/* LEFT LABEL: Melancholic (Earth) */}
        <g
          transform={`translate(${cx - maxR - 22}, ${cy - 4})`}
          onClick={() => handleToggle("melancholic")}
          className="cursor-pointer transition-opacity duration-300"
          opacity={isHighlighted("melancholic") ? 1 : 0.35}
        >
          <text
            x={0}
            y={0}
            textAnchor="end"
            fill={selectedElement === "melancholic" ? "#6EE7B7" : "#F5EFE6"}
            fontSize={selectedElement === "melancholic" ? "18" : "16"}
            className="font-headline transition-all"
          >
            Melancholic
          </text>
          <text
            x={0}
            y={16}
            textAnchor="end"
            fill="rgba(245, 239, 230, 0.7)"
            fontSize="12"
            className="font-sans"
          >
            (Earth · {pLeft.val}%)
          </text>
        </g>

        {/* 12 JUNGIAN ARCHETYPES OVERLAY (Persona outer -> Ego mid -> Soul inner) */}
        {mode === "archetypes" && (
          <g>
            {[
              // Air (Top)
              { id: "explorer" as ArchetypeId, x: cx, y: cy - maxR * 0.94, anchor: "middle" as const, dy: -9 },
              { id: "innocent" as ArchetypeId, x: cx, y: cy - maxR * 0.62, anchor: "middle" as const, dy: -9 },
              { id: "sage" as ArchetypeId, x: cx, y: cy - maxR * 0.3, anchor: "middle" as const, dy: -8 },
              // Fire (Right)
              { id: "hero" as ArchetypeId, x: cx + maxR * 0.94, y: cy, anchor: "start" as const, dy: -8 },
              { id: "outlaw" as ArchetypeId, x: cx + maxR * 0.62, y: cy, anchor: "middle" as const, dy: -10 },
              { id: "magician" as ArchetypeId, x: cx + maxR * 0.3, y: cy, anchor: "middle" as const, dy: -10 },
              // Water (Bottom)
              { id: "jester" as ArchetypeId, x: cx, y: cy + maxR * 0.94, anchor: "middle" as const, dy: 15 },
              { id: "everyman" as ArchetypeId, x: cx, y: cy + maxR * 0.62, anchor: "middle" as const, dy: 15 },
              { id: "lover" as ArchetypeId, x: cx, y: cy + maxR * 0.3, anchor: "middle" as const, dy: 14 },
              // Earth (Left)
              { id: "caregiver" as ArchetypeId, x: cx - maxR * 0.94, y: cy, anchor: "end" as const, dy: -8 },
              { id: "ruler" as ArchetypeId, x: cx - maxR * 0.62, y: cy, anchor: "middle" as const, dy: -10 },
              { id: "creator" as ArchetypeId, x: cx - maxR * 0.3, y: cy, anchor: "middle" as const, dy: -10 },
            ].map((node) => {
              const arch = ARCHETYPES[node.id];
              const isCurrent = activeArchetypeId === node.id;
              const isNorth = northStarId === node.id;
              return (
                <g
                  key={node.id}
                  onClick={() => handleToggle(arch.elementKey)}
                  className="cursor-pointer"
                  opacity={isHighlighted(arch.elementKey) ? 1 : 0.25}
                >
                  {(isCurrent || isNorth) && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isCurrent ? 9 : 8}
                      fill="none"
                      stroke={isNorth ? "#E7C182" : arch.color}
                      strokeWidth={1.6}
                      strokeDasharray={isNorth ? "2 2" : undefined}
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isCurrent || isNorth ? 4.5 : 3}
                    fill={isNorth ? "#E7C182" : isCurrent ? "#FFFDF9" : arch.color}
                  />
                  <text
                    x={node.x}
                    y={node.y + node.dy}
                    textAnchor={node.anchor}
                    fill={
                      isNorth
                        ? "#E7C182"
                        : isCurrent
                        ? "#FFFFFF"
                        : "rgba(245, 239, 230, 0.85)"
                    }
                    fontSize={isCurrent || isNorth ? "10.5" : "9"}
                    fontWeight={isCurrent || isNorth ? "700" : "500"}
                    className="font-mono"
                  >
                    {arch.name.replace("The ", "")}
                  </text>
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
}
