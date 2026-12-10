import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import brazilMap from '@svg-maps/brazil';
import usaMap from '@svg-maps/usa';
import { BR, US } from 'country-flag-icons/react/3x2';
import { ArrowRight, MapPin } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { regions, regionsUS, type RegionItem } from '../data/site';
import { FadeUp } from './MotionPrimitives';

interface SvgMapLocation {
  id: string;
  name: string;
  path: string;
}

interface SvgMapData {
  label: string;
  viewBox: string;
  locations: SvgMapLocation[];
}

const typedBrazilMap = brazilMap as SvgMapData;
const typedUsaMap = usaMap as SvgMapData;

interface PinCenter {
  x: number;
  y: number;
}

interface BBoxRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const usPinOffsets: Record<string, { rx: number; ry: number }> = {
  Orlando: { rx: 0.82, ry: 0.38 },
  Miami: { rx: 0.97, ry: 0.80 },
};

/**
 * Computes an SVG path's axis-aligned bounding box from M/L/l commands
 * so SSR and first paint already have Florida's exact fitted viewBox.
 */
function computeSvgPathBBox(pathData: string): BBoxRect {
  const cmds = pathData.match(/[a-zA-Z][^a-zA-Z]*/g) ?? [];
  let x = 0;
  let y = 0;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  const record = (px: number, py: number) => {
    if (px < minX) minX = px;
    if (px > maxX) maxX = px;
    if (py < minY) minY = py;
    if (py > maxY) maxY = py;
  };

  for (const cmd of cmds) {
    const type = cmd[0];
    const nums = (cmd.slice(1).match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi) ?? []).map(Number);
    if (type === 'M') {
      for (let i = 0; i < nums.length; i += 2) {
        x = nums[i];
        y = nums[i + 1];
        record(x, y);
      }
    } else if (type === 'L') {
      for (let i = 0; i < nums.length; i += 2) {
        x = nums[i];
        y = nums[i + 1];
        record(x, y);
      }
    } else if (type === 'l') {
      for (let i = 0; i < nums.length; i += 2) {
        x += nums[i];
        y += nums[i + 1];
        record(x, y);
      }
    }
  }

  return {
    x: Number.isFinite(minX) ? minX : 0,
    y: Number.isFinite(minY) ? minY : 0,
    width: Number.isFinite(maxX - minX) ? maxX - minX : 100,
    height: Number.isFinite(maxY - minY) ? maxY - minY : 100,
  };
}

export default function BrazilPresenceSection() {
  const shouldReduceMotion = useReducedMotion();

  const mapsGridRef = useRef<HTMLDivElement | null>(null);
  const brPathRefs = useRef<Record<string, SVGPathElement | null>>({});
  const flPathRef = useRef<SVGPathElement | null>(null);

  const isMapInView = useInView(mapsGridRef, { once: true, amount: 0.2 });

  const floridaLocation = useMemo(
    () => typedUsaMap.locations.find((loc) => loc.id.toLowerCase() === 'fl'),
    []
  );

  const [flBBox, setFlBBox] = useState<BBoxRect>(() =>
    floridaLocation ? computeSvgPathBBox(floridaLocation.path) : { x: 0, y: 0, width: 100, height: 100 }
  );

  const [pinCenters, setPinCenters] = useState<Record<string, PinCenter>>({});
  const [hoveredUf, setHoveredUf] = useState<string | null>(null);
  const [hoveredFl, setHoveredFl] = useState(false);

  const servedByUf = useMemo(() => {
    const map = new Map<string, RegionItem>();
    for (const region of regions) {
      map.set(region.uf.toLowerCase(), region);
    }
    return map;
  }, []);

  const orderedBrLocations = useMemo(() => {
    const unserved = typedBrazilMap.locations.filter(
      (loc) => !servedByUf.has(loc.id.toLowerCase())
    );
    const served = typedBrazilMap.locations.filter((loc) =>
      servedByUf.has(loc.id.toLowerCase())
    );
    return [...unserved, ...served];
  }, [servedByUf]);

  useEffect(() => {
    const nextCenters: Record<string, PinCenter> = {};
    for (const region of regions) {
      const ufKey = region.uf.toLowerCase();
      const pathEl = brPathRefs.current[ufKey];
      if (pathEl && typeof pathEl.getBBox === 'function') {
        const bbox = pathEl.getBBox();
        nextCenters[ufKey] = {
          x: bbox.x + bbox.width / 2,
          y: bbox.y + bbox.height / 2,
        };
      }
    }
    setPinCenters(nextCenters);

    if (flPathRef.current && typeof flPathRef.current.getBBox === 'function') {
      const domBBox = flPathRef.current.getBBox();
      setFlBBox({
        x: domBBox.x,
        y: domBBox.y,
        width: domBBox.width,
        height: domBBox.height,
      });
    }
  }, []);

  const flPadX = flBBox.width * 0.06;
  const flPadY = flBBox.height * 0.06;
  const flVbX = flBBox.x - flPadX;
  const flVbY = flBBox.y - flPadY;
  const flVbW = flBBox.width + flPadX * 2;
  const flVbH = flBBox.height + flPadY * 2;
  const floridaViewBox = `${flVbX.toFixed(2)} ${flVbY.toFixed(2)} ${flVbW.toFixed(2)} ${flVbH.toFixed(2)}`;

  const flPins = useMemo(
    () =>
      regionsUS.map((item) => {
        const offset = usPinOffsets[item.city] ?? { rx: 0.85, ry: 0.5 };
        const x = flBBox.x + offset.rx * flBBox.width;
        const y = flBBox.y + offset.ry * flBBox.height;
        const leftPct = ((x - flVbX) / flVbW) * 100;
        const topPct = ((y - flVbY) / flVbH) * 100;
        return {
          city: item.city,
          state: item.state,
          x,
          y,
          leftPct,
          topPct,
        };
      }),
    [flBBox, flVbX, flVbY, flVbW, flVbH]
  );

  return (
    <section className="py-20 md:py-28 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[60fr_40fr] gap-12 lg:gap-12 lg:items-center">
          {/* Maps column: left on desktop (~60%), below text on tablet/mobile */}
          <div
            ref={mapsGridRef}
            className="order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-[60fr_40fr] gap-[24px] items-end"
          >
            {/* Brazil Map (~60% of column width) */}
            <div className="flex flex-col items-center w-full">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="inline-flex w-[24px] h-[16px] rounded-[2px] border border-white/15 overflow-hidden shrink-0 items-center justify-center">
                  <BR
                    aria-hidden="true"
                    preserveAspectRatio="xMidYMid slice"
                    className="w-full h-full"
                  />
                </span>
                <span className="font-display font-bold text-sm text-white">Brasil</span>
              </div>

              <div className="relative w-full max-w-[380px] sm:max-w-none mx-auto">
                <svg
                  viewBox={typedBrazilMap.viewBox}
                  className="w-full h-auto overflow-visible select-none block"
                  role="img"
                  aria-label="Mapa do Brasil destacando os estados atendidos pela BM Assessoria"
                >
                  {orderedBrLocations.map((loc) => {
                    const ufKey = loc.id.toLowerCase();
                    const isServed = servedByUf.has(ufKey);
                    const isHovered = hoveredUf === ufKey;

                    if (!isServed) {
                      return (
                        <path
                          key={loc.id}
                          ref={(el) => {
                            brPathRefs.current[ufKey] = el;
                          }}
                          d={loc.path}
                          fill="#303942"
                          stroke="#303942"
                          strokeWidth={0.6}
                          strokeLinejoin="round"
                        />
                      );
                    }

                    const servedOpacity = isHovered ? 1 : 0.92;

                    return (
                      <path
                        key={loc.id}
                        ref={(el) => {
                          brPathRefs.current[ufKey] = el;
                        }}
                        d={loc.path}
                        fill="#FFFFFF"
                        fillOpacity={servedOpacity}
                        stroke="#FFFFFF"
                        strokeOpacity={servedOpacity}
                        strokeWidth={0.6}
                        strokeLinejoin="round"
                        className="transition-opacity duration-200"
                        onMouseEnter={() => setHoveredUf(ufKey)}
                        onMouseLeave={() =>
                          setHoveredUf((prev) => (prev === ufKey ? null : prev))
                        }
                      />
                    );
                  })}

                  {regions.map((region, index) => {
                    const ufKey = region.uf.toLowerCase();
                    const center = pinCenters[ufKey];
                    if (!center) return null;

                    const pinSize = region.hq ? 28 : 22;
                    const delay = shouldReduceMotion ? 0 : index * 0.08;
                    const showPin = shouldReduceMotion || isMapInView;

                    return (
                      <motion.g
                        key={region.uf}
                        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.6 }}
                        animate={
                          showPin
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0.6 }
                        }
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.35, ease: 'easeOut', delay }
                        }
                        style={{
                          transformOrigin: `${center.x}px ${center.y}px`,
                          pointerEvents: 'none',
                        }}
                      >
                        {!shouldReduceMotion && (
                          <motion.circle
                            cx={center.x}
                            cy={center.y}
                            r={region.hq ? 14 : 10}
                            fill="none"
                            stroke="#20262C"
                            strokeWidth={1.75}
                            initial={{ scale: 0.8, opacity: 0.25 }}
                            animate={{ scale: 2.1, opacity: 0 }}
                            transition={{
                              duration: 2.2,
                              repeat: Infinity,
                              ease: 'easeOut',
                              delay: delay + 0.3,
                            }}
                            style={{
                              transformOrigin: `${center.x}px ${center.y}px`,
                            }}
                          />
                        )}

                        <g
                          transform={`translate(${center.x - pinSize / 2}, ${
                            center.y - pinSize / 2
                          })`}
                        >
                          <MapPin
                            width={pinSize}
                            height={pinSize}
                            color="#20262C"
                            fill="#FFFFFF"
                            strokeWidth={2.4}
                            aria-hidden="true"
                          />
                        </g>

                        {region.hq && (
                          <g transform={`translate(${center.x}, ${center.y + 22})`}>
                            <rect
                              x={-22}
                              y={-9}
                              width={44}
                              height={18}
                              rx={9}
                              fill="#20262C"
                            />
                            <text
                              x={0}
                              y={3.5}
                              textAnchor="middle"
                              fontSize={10}
                              fontWeight={800}
                              fill="#FFFFFF"
                            >
                              Sede
                            </text>
                          </g>
                        )}
                      </motion.g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Florida Only Map (~40% of column width) */}
            {floridaLocation && (
              <div className="flex flex-col items-center w-full">
                <div className="inline-flex items-center gap-2.5 mb-4">
                  <span className="inline-flex w-[24px] h-[16px] rounded-[2px] border border-white/15 overflow-hidden shrink-0 items-center justify-center">
                    <US
                      aria-hidden="true"
                      preserveAspectRatio="xMidYMid slice"
                      className="w-full h-full"
                    />
                  </span>
                  <span className="font-display font-bold text-sm text-white">
                    Estados Unidos
                  </span>
                </div>

                <div className="relative w-full max-w-[300px] sm:max-w-none mx-auto">
                  <svg
                    viewBox={floridaViewBox}
                    className="w-full h-auto overflow-visible select-none block"
                    role="img"
                    aria-label="Mapa da Flórida destacando atuação em Orlando e Miami"
                  >
                    <path
                      ref={flPathRef}
                      d={floridaLocation.path}
                      fill="#FFFFFF"
                      fillOpacity={hoveredFl ? 1 : 0.92}
                      stroke="none"
                      className="transition-opacity duration-200"
                      onMouseEnter={() => setHoveredFl(true)}
                      onMouseLeave={() => setHoveredFl(false)}
                    />

                    {flPins.map((pin, index) => {
                      const pinSize = 11;
                      const delay = shouldReduceMotion ? 0 : (regions.length + index) * 0.08;
                      const showPin = shouldReduceMotion || isMapInView;

                      return (
                        <motion.g
                          key={pin.city}
                          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.6 }}
                          animate={
                            showPin
                              ? { opacity: 1, scale: 1 }
                              : { opacity: 0, scale: 0.6 }
                          }
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { duration: 0.35, ease: 'easeOut', delay }
                          }
                          style={{
                            transformOrigin: `${pin.x}px ${pin.y}px`,
                            pointerEvents: 'none',
                          }}
                        >
                          {!shouldReduceMotion && (
                            <motion.circle
                              cx={pin.x}
                              cy={pin.y}
                              r={4.5}
                              fill="none"
                              stroke="#20262C"
                              strokeWidth={0.85}
                              initial={{ scale: 0.8, opacity: 0.25 }}
                              animate={{ scale: 2.1, opacity: 0 }}
                              transition={{
                                duration: 2.2,
                                repeat: Infinity,
                                ease: 'easeOut',
                                delay: delay + 0.3,
                              }}
                              style={{
                                transformOrigin: `${pin.x}px ${pin.y}px`,
                              }}
                            />
                          )}

                          <g
                            transform={`translate(${pin.x - pinSize / 2}, ${
                              pin.y - pinSize / 2
                            })`}
                          >
                            <MapPin
                              width={pinSize}
                              height={pinSize}
                              color="#20262C"
                              fill="#FFFFFF"
                              strokeWidth={2.4}
                              aria-hidden="true"
                            />
                          </g>
                        </motion.g>
                      );
                    })}
                  </svg>

                  {/* Orlando & Miami 12px pill labels positioned to the left of each pin */}
                  {flPins.map((pin, index) => {
                    const delay = shouldReduceMotion ? 0 : (regions.length + index) * 0.08;
                    const showPin = shouldReduceMotion || isMapInView;

                    return (
                      <motion.div
                        key={pin.city}
                        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
                        animate={
                          showPin
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0.85 }
                        }
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.35, ease: 'easeOut', delay }
                        }
                        style={{
                          right: `calc(${(100 - pin.leftPct).toFixed(2)}% + 11px)`,
                          top: `${pin.topPct.toFixed(2)}%`,
                          transform: 'translateY(-50%)',
                        }}
                        className="pointer-events-none absolute z-10 inline-flex items-center px-2.5 py-1 rounded-full bg-[#303942] border border-white/15 text-white text-[12px] font-semibold leading-none whitespace-nowrap shadow-md"
                      >
                        {pin.city}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Text block: right on desktop (~40%), top on tablet and mobile */}
          <div className="order-1 lg:order-2">
            <FadeUp className="space-y-6">
              <p className="eyebrow">ONDE A BM JÁ ATUA</p>
              <h2 className="text-white">Empresas atendidas no Brasil e nos Estados Unidos</h2>
              <p className="text-white/75 text-lg leading-relaxed">
                Nascemos em Campo Grande - MS e hoje levamos o Método BM para empresas de todo o
                Brasil e também para negócios brasileiros nos Estados Unidos, em Orlando e Miami.
                Com processo claro, reuniões online e acompanhamento próximo, a sua empresa tem a
                mesma estrutura de marketing e vendas, esteja onde estiver.
              </p>

              <p className="text-white font-semibold text-base flex items-center gap-2.5 pt-1">
                <MapPin className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
                <span>+240 empresas atendidas no Brasil e nos Estados Unidos</span>
              </p>

              <div className="pt-2">
                <Link
                  to="/diagnostico"
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#20262C] font-bold text-base px-6 min-h-[48px] rounded-[12px] whitespace-nowrap transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <span>Quero estruturar a minha empresa</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
