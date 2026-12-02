import { useState } from "react";
import { PRINCIPLES } from "../data/content";
import { cn } from "../utils/cn";
import { Container, Eyebrow, Reveal } from "./ui";

const W = 38;
const H = 22;
const V = 44;
const ORIGIN_X = 210;
const ORIGIN_Y = 205;

function toIso(x: number, y: number, z: number): [number, number] {
  return [ORIGIN_X + (x - y) * W, ORIGIN_Y + (x + y) * H - z * V];
}

export default function PrinciplesSection({ asPage = false }: { asPage?: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);

  const selectPrinciple = (idx: number) => {
    setActiveIndex(idx);
    setPulseKey((k) => k + 1);
  };

  const handleCubeClick = () => {
    selectPrinciple((activeIndex + 1) % PRINCIPLES.length);
  };

  // Sort blocks back-to-front by (x + y + z) for crisp isometric occlusion
  const activeBlocks = [...PRINCIPLES[activeIndex].blocks].sort(
    (a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]) || a[2] - b[2]
  );

  const leftCol = PRINCIPLES.slice(0, 3);
  const rightCol = PRINCIPLES.slice(3, 6);

  return (
    <section
      id="principles"
      aria-labelledby="principles-title"
      className={cn(
        "relative overflow-hidden",
        asPage ? "pb-24 pt-10 sm:pb-32 sm:pt-14" : "border-t border-white/[0.07] py-24 sm:py-32"
      )}
    >
      <div
        className="pointer-events-none absolute -left-32 top-1/2 -z-10 h-[480px] w-[480px] -translate-y-1/2 rounded-full opacity-35 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(34,184,207,0.18), rgba(30,127,184,0.06) 50%, transparent 70%)" }}
        aria-hidden
      />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Interactive Isometric 3D Modular Cube */}
          <Reveal className="lg:col-span-5">
            <div className="relative flex flex-col items-center justify-center">
              <button
                type="button"
                onClick={handleCubeClick}
                aria-label={`Cycle engineering principle cube (${activeIndex + 1} of ${PRINCIPLES.length}: ${PRINCIPLES[activeIndex].title})`}
                className="group relative flex w-full max-w-[420px] cursor-pointer flex-col items-center justify-center rounded-3xl border border-white/[0.08] bg-graphite/40 p-6 transition-all duration-300 hover:border-accent/40 hover:bg-graphite/65 focus-visible:outline-none"
              >
                {/* Ambient subtle grid glow */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(circle at 50% 50%, rgba(34,184,207,0.1), transparent 70%)" }}
                  aria-hidden
                />

                <svg
                  key={pulseKey}
                  viewBox="0 0 420 360"
                  className="nx-cube-pulse h-auto w-full max-w-[360px] select-none overflow-visible drop-shadow-[0_24px_36px_rgba(10,20,38,0.45)]"
                  aria-hidden="true"
                >
                  {/* Subtle isometric floor shadow */}
                  <ellipse
                    cx={ORIGIN_X}
                    cy={312}
                    rx={120}
                    ry={26}
                    fill="rgba(34, 184, 207, 0.08)"
                    className="transition-all duration-500"
                  />

                  {activeBlocks.map(([x, y, z], slotIdx) => {
                    const [tx, ty] = toIso(x, y, z);
                    return (
                      <g
                        key={slotIdx}
                        style={{
                          transform: `translate(${tx}px, ${ty}px)`,
                          transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      >
                        {/* Top face */}
                        <polygon
                          points={`0,0 ${W},${H} 0,${2 * H} ${-W},${H}`}
                          fill="#67E0F0"
                          stroke="rgba(10, 20, 38, 0.28)"
                          strokeWidth="1"
                          strokeLinejoin="round"
                        />
                        {/* Left face */}
                        <polygon
                          points={`${-W},${H} 0,${2 * H} 0,${2 * H + V} ${-W},${H + V}`}
                          fill="#156F96"
                          stroke="rgba(10, 20, 38, 0.28)"
                          strokeWidth="1"
                          strokeLinejoin="round"
                        />
                        {/* Right face */}
                        <polygon
                          points={`0,${2 * H} ${W},${H} ${W},${H + V} 0,${2 * H + V}`}
                          fill="#22B8CF"
                          stroke="rgba(10, 20, 38, 0.28)"
                          strokeWidth="1"
                          strokeLinejoin="round"
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Cube interactive footer bar */}
                <div className="mt-3 flex w-full items-center justify-between border-t border-white/[0.07] pt-3 font-mono text-[11px] text-muted">
                  <span className="inline-flex items-center gap-2 transition-colors group-hover:text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                    Click cube to morph
                  </span>
                  <span className="text-fg/80">
                    0{activeIndex + 1} / 0{PRINCIPLES.length}
                  </span>
                </div>
              </button>
            </div>
          </Reveal>

          {/* Right: Principles Header + 2-Column Expandable Accordion */}
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>04 · Principles</Eyebrow>
            </Reveal>
            <Reveal delay={70}>
              <h2
                id="principles-title"
                className="mt-4 text-3xl font-extrabold uppercase tracking-[-0.03em] text-fg sm:text-4xl lg:text-5xl"
              >
                Principles
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                How we architect, verify, and ship software. Select any principle — or click the cube — to inspect how our engineering model adapts.
              </p>
            </Reveal>

            <Reveal delay={130}>
              <div className="mt-8 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {[leftCol, rightCol].map((col, colIdx) => (
                  <ul key={colIdx} className="space-y-3">
                    {col.map((item, rowIdx) => {
                      const idx = colIdx * 3 + rowIdx;
                      const isActive = idx === activeIndex;
                      return (
                        <li
                          key={item.id}
                          className={cn(
                            "rounded-2xl border transition-all duration-300",
                            isActive
                              ? "border-accent/35 bg-graphite/75 shadow-[0_8px_30px_-12px_rgba(34,184,207,0.25)]"
                              : "border-transparent bg-transparent hover:border-white/[0.08] hover:bg-graphite/35"
                          )}
                        >
                          <button
                            type="button"
                            onClick={() => selectPrinciple(idx)}
                            aria-expanded={isActive}
                            className="flex w-full cursor-pointer items-start gap-3 p-3.5 text-left"
                          >
                            <span
                              className={cn(
                                "mt-2 h-2 w-2 shrink-0 rounded-full transition-all duration-300",
                                isActive ? "scale-110 bg-accent shadow-[0_0_10px_rgba(34,184,207,0.8)]" : "bg-fg/40"
                              )}
                              aria-hidden
                            />
                            <span
                              className={cn(
                                "text-[15px] font-semibold leading-snug transition-colors sm:text-base",
                                isActive ? "text-fg" : "text-fg/80 hover:text-fg"
                              )}
                            >
                              {item.title}
                            </span>
                          </button>

                          {/* Smooth cubic-bezier accordion body */}
                          <div
                            className={cn(
                              "grid transition-all duration-300 ease-out",
                              isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                            )}
                          >
                            <div className="overflow-hidden">
                              <p className="px-3.5 pb-4 pl-8 text-sm leading-relaxed text-muted">
                                {item.desc}
                              </p>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
