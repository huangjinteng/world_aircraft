import { useId } from "react";
import type { FlightEnvelope, Performance } from "../lib/schema";
import { buildEnvelopeModel } from "../lib/envelope";
import { ENVELOPE_MODE_LABELS } from "../lib/catalog";
import {
  formatAltitudeNumber,
  formatKmhNumber,
} from "../lib/units";

const SERIES_COLORS = ["#e8a17f", "#9bc7d2", "#d7b26a", "#b7c9a1", "#d5a6b5"];

function tick(value: number, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat("zh-CN", options ?? { maximumFractionDigits: 0 }).format(value);
}

export function FlightEnvelopeChart({
  performance,
  envelope,
}: {
  performance: Performance;
  envelope: FlightEnvelope;
}) {
  const model = buildEnvelopeModel(performance, envelope);
  const id = useId();
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;

  const xTicks = [0, 0.25, 0.5, 0.75, 1];
  const yTicks = [0, 0.25, 0.5, 0.75, 1];

  const plot = { left: 64, right: 14, top: 22, width: 642, height: 292 };
  const viewWidth = plot.left + plot.width + plot.right;
  const viewHeight = plot.top + plot.height + 42;
  const xScale = (speed: number) => plot.left + (speed / model.xMaxKmh) * plot.width;
  const yScale = (altitude: number) =>
    plot.top + plot.height - (altitude / model.yMaxM) * plot.height;

  const formatAltitudeTick = (value: number) => {
    if (value === 0) return "0";
    if (model.yMaxM >= 1500) {
      return `${tick(value / 1000, { maximumFractionDigits: 1 })} km`;
    }
    return `${tick(value)} m`;
  };

  const isDerived = model.mode === "derived";
  const modeLabel = ENVELOPE_MODE_LABELS[model.mode] ?? model.mode;

  return (
    <figure className="blueprint-grid relative overflow-hidden border border-ice/20 p-5 text-paper sm:p-6">
      <figcaption>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="tech-label text-[10px] text-ice/50">Flight envelope</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight">
              飞行包线
            </h3>
          </div>
          <span
            className={`inline-flex items-center gap-2 border px-2.5 py-1 text-[11px] ${
              model.mode === "sourced"
                ? "border-emerald-300/40 text-emerald-200"
                : model.mode === "derived"
                  ? "border-orange/50 text-orange"
                  : "border-ice/20 text-ice/50"
            }`}
          >
            <span
              className={`size-1.5 rounded-full ${
                model.mode === "sourced"
                  ? "bg-emerald-300"
                  : model.mode === "derived"
                    ? "bg-orange"
                    : "bg-ice/50"
              }`}
              aria-hidden="true"
            />
            {modeLabel}
          </span>
        </div>
      </figcaption>

      {model.mode === "unavailable" ? (
        <div className="mt-6 flex min-h-[280px] flex-col items-center justify-center border border-dashed border-ice/20 px-6 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-ice/45">Not available</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-paper/60">
            这架飞机暂无可用的飞行包线曲线，也不足以生成参考包线。我们不会用推测的曲线填补这一位置。
          </p>
        </div>
      ) : (
        <>
          <div className="mt-5 overflow-hidden">
            <svg
              viewBox={`0 0 ${viewWidth} ${viewHeight}`}
              className="h-auto w-full"
              role="img"
              aria-labelledby={`${titleId} ${descId}`}
            >
              <title id={titleId}>飞行包线：速度与高度关系参考</title>
              <desc id={descId}>
                速度—高度飞行包线图。{isDerived
                  ? "显示由公开性能参数生成的参考包线示意。"
                  : "显示来自公开资料的包线曲线。"}
              </desc>

              <defs>
                <clipPath id={`${id}-clip`}>
                  <rect x={plot.left} y={plot.top} width={plot.width} height={plot.height} />
                </clipPath>
              </defs>

              <rect
                x={plot.left}
                y={plot.top}
                width={plot.width}
                height={plot.height}
                fill="#071c25"
                fillOpacity=".35"
                stroke="#a8c5cb"
                strokeOpacity=".16"
              />

              {yTicks.map((fraction) => {
                const y = plot.top + plot.height - fraction * plot.height;
                const value = fraction * model.yMaxM;
                return (
                  <g key={`y-${fraction}`}>
                    <line
                      x1={plot.left}
                      x2={plot.left + plot.width}
                      y1={y}
                      y2={y}
                      stroke="#a8c5cb"
                      strokeOpacity={fraction === 0 ? 0.4 : 0.12}
                    />
                    <text
                      x={plot.left - 10}
                      y={y + 3.5}
                      textAnchor="end"
                      fill="#a8c5cb"
                      fillOpacity=".7"
                      fontFamily="IBM Plex Mono, monospace"
                      fontSize="10"
                    >
                      {formatAltitudeTick(value)}
                    </text>
                  </g>
                );
              })}

              {xTicks.map((fraction) => {
                const x = plot.left + fraction * plot.width;
                const value = fraction * model.xMaxKmh;
                return (
                  <g key={`x-${fraction}`}>
                    <line
                      x1={x}
                      x2={x}
                      y1={plot.top}
                      y2={plot.top + plot.height}
                      stroke="#a8c5cb"
                      strokeOpacity={fraction === 0 ? 0.4 : 0.12}
                    />
                    <text
                      x={x}
                      y={plot.top + plot.height + 19}
                      textAnchor="middle"
                      fill="#a8c5cb"
                      fillOpacity=".7"
                      fontFamily="IBM Plex Mono, monospace"
                      fontSize="10"
                    >
                      {tick(value)}
                    </text>
                  </g>
                );
              })}

              <text
                x={plot.left}
                y={14}
                fill="#a8c5cb"
                fillOpacity=".55"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="10"
              >
                高度 (km)
              </text>
              <text
                x={plot.left + plot.width}
                y={viewHeight - 3}
                textAnchor="end"
                fill="#a8c5cb"
                fillOpacity=".55"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="10"
              >
                速度 (km/h)
              </text>

              <g clipPath={`url(#${id}-clip)`}>
                {model.mode === "derived" ? (
                  <>
                    <polygon
                      points={model.referenceArea
                        .map((point) => `${xScale(point.speedKmh)},${yScale(point.altitudeM)}`)
                        .join(" ")}
                      fill="#d65a2b"
                      fillOpacity=".14"
                      stroke="#e8a17f"
                      strokeWidth="1.5"
                    />
                    {model.cruiseSpeedKmh ? (
                      <>
                        <line
                          x1={xScale(model.cruiseSpeedKmh)}
                          x2={xScale(model.cruiseSpeedKmh)}
                          y1={plot.top}
                          y2={plot.top + plot.height}
                          stroke="#9bc7d2"
                          strokeWidth="1.2"
                          strokeDasharray="5 5"
                          strokeOpacity=".8"
                        />
                        <text
                          x={xScale(model.cruiseSpeedKmh) + 6}
                          y={plot.top + 14}
                          fill="#9bc7d2"
                          fontSize="10"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          巡航
                        </text>
                      </>
                    ) : null}

                    <text
                      x={plot.left + 14}
                      y={plot.top + 20}
                      fill="#e8a17f"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                      letterSpacing="1"
                    >
                      REFERENCE ONLY
                    </text>
                  </>
                ) : null}

                {model.series.map((series, index) => {
                  const color = SERIES_COLORS[index % SERIES_COLORS.length] ?? "#e8a17f";
                  return (
                    <polyline
                      key={series.id}
                      points={series.points
                        .map((point) => `${xScale(point.speedKmh)},${yScale(point.altitudeM)}`)
                        .join(" ")}
                      fill="none"
                      stroke={color}
                      strokeWidth="2"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  );
                })}
              </g>
            </svg>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-paper/60">
            {model.mode === "derived" ? (
              <>
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-2 w-5 border border-orange/60 bg-orange/20" aria-hidden="true" />
                  参考包线
                </span>
                {model.cruiseSpeedKmh ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-px w-5 border-t border-dashed border-ice/70" aria-hidden="true" />
                    巡航速度
                  </span>
                ) : null}
              </>
            ) : (
              model.series.map((series, index) => (
                <span key={series.id} className="inline-flex items-center gap-2">
                  <span
                    className="inline-block h-0.5 w-5"
                    style={{ backgroundColor: SERIES_COLORS[index % SERIES_COLORS.length] }}
                    aria-hidden="true"
                  />
                  {series.label}
                </span>
              ))
            )}
          </div>

          <p className="mt-4 border-t border-ice/15 pt-4 text-xs leading-6 text-paper/55">
            {isDerived
              ? "参考包线由程序按最大速度、巡航速度与使用升限生成，仅用于展示性能量级，不代表真实飞行限制。"
              : "曲线逐点录入自公开资料；不同测试条件、挂载和重量会改变真实包线。"}
            {envelope.note ? ` ${envelope.note}` : ""}
          </p>

          <details className="group mt-4 border-t border-ice/15 pt-4 text-xs text-paper/65">
            <summary className="cursor-pointer select-none font-medium text-paper/70 transition-colors hover:text-paper">
              查看图表数据与说明
            </summary>
            <div className="mt-3 overflow-x-auto">
              {model.mode === "derived" ? (
                <table className="w-full min-w-[24rem] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-ice/15 text-[10px] uppercase tracking-wider text-ice/50">
                      <th className="py-2 pr-3 font-medium">参数</th>
                      <th className="py-2 pr-3 font-medium">数值</th>
                      <th className="py-2 font-medium">说明</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-ice/10">
                      <td className="py-2 pr-3">最大速度</td>
                      <td className="py-2 pr-3 font-mono">{formatKmhNumber(model.maxSpeedKmh)}</td>
                      <td className="py-2 text-paper/45">公开值</td>
                    </tr>
                    <tr className="border-b border-ice/10">
                      <td className="py-2 pr-3">巡航速度</td>
                      <td className="py-2 pr-3 font-mono">{formatKmhNumber(model.cruiseSpeedKmh)}</td>
                      <td className="py-2 text-paper/45">若公开资料未给出则为空</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-3">使用升限</td>
                      <td className="py-2 pr-3 font-mono">{formatAltitudeNumber(model.serviceCeilingM)}</td>
                      <td className="py-2 text-paper/45">
                        包线形状为参考示意，不对应具体测试条件
                      </td>
                    </tr>
                  </tbody>
                </table>
              ) : (
                <table className="w-full min-w-[24rem] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-ice/15 text-[10px] uppercase tracking-wider text-ice/50">
                      <th className="py-2 pr-3 font-medium">曲线</th>
                      <th className="py-2 pr-3 font-medium">速度</th>
                      <th className="py-2 font-medium">高度</th>
                    </tr>
                  </thead>
                  <tbody>
                    {model.series.flatMap((series) =>
                      series.points.map((point, pointIndex) => (
                        <tr key={`${series.id}-${pointIndex}`} className="border-b border-ice/10">
                          {pointIndex === 0 ? (
                            <td className="py-2 pr-3" rowSpan={series.points.length}>
                              {series.label}
                            </td>
                          ) : null}
                          <td className="py-2 pr-3 font-mono">{formatKmhNumber(point.speedKmh)}</td>
                          <td className="py-2 font-mono">{formatAltitudeNumber(point.altitudeM)}</td>
                        </tr>
                      )),
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </details>
        </>
      )}
    </figure>
  );
}
