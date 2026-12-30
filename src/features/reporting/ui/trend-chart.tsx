import { formatNumber } from "@/lib/format";
import type { TimePoint } from "../domain/types";

export function TrendChart({ series }: { series: TimePoint[] }) {
  const width = 760;
  const height = 300;
  const padding = { top: 24, right: 28, bottom: 42, left: 58 };
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;
  const maxSessions = Math.max(...series.map((point) => point.sessions));
  const maxConversions = Math.max(...series.map((point) => point.conversions));

  const x = (index: number) =>
    padding.left + (series.length === 1 ? innerWidth / 2 : (index / (series.length - 1)) * innerWidth);
  const ySessions = (value: number) => padding.top + innerHeight - (value / maxSessions) * innerHeight;
  const yConversions = (value: number) =>
    padding.top + innerHeight - (value / maxConversions) * innerHeight;

  const sessionsPath = series.map((point, index) => `${index === 0 ? "M" : "L"} ${x(index)} ${ySessions(point.sessions)}`).join(" ");
  const conversionsPath = series
    .map((point, index) => `${index === 0 ? "M" : "L"} ${x(index)} ${yConversions(point.conversions)}`)
    .join(" ");
  const areaPath = `${sessionsPath} L ${x(series.length - 1)} ${padding.top + innerHeight} L ${x(0)} ${padding.top + innerHeight} Z`;

  return (
    <figure>
      <div className="mb-4 flex flex-wrap gap-4 text-sm font-bold text-[var(--color-muted)]">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" /> Sessions
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-sky)]" /> Conversions
        </span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-labelledby="trend-chart-title trend-chart-description"
        className="h-auto w-full"
      >
        <title id="trend-chart-title">Évolution des sessions et des conversions</title>
        <desc id="trend-chart-description">
          Graphique fictif sur six mois. Les valeurs exactes sont disponibles dans le tableau dépliant sous le graphique.
        </desc>
        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = padding.top + innerHeight - ratio * innerHeight;
          return (
            <g key={ratio}>
              <line x1={padding.left} x2={width - padding.right} y1={y} y2={y} stroke="#dde1ec" />
              <text x={padding.left - 10} y={y + 4} textAnchor="end" fontSize="12" fill="#5b6070">
                {formatNumber(Math.round(maxSessions * ratio))}
              </text>
            </g>
          );
        })}
        <path d={areaPath} fill="#5856e8" opacity="0.08" />
        <path d={sessionsPath} fill="none" stroke="#5856e8" strokeWidth="3.5" strokeLinecap="round" />
        <path d={conversionsPath} fill="none" stroke="#0ea5e9" strokeWidth="3.5" strokeLinecap="round" />
        {series.map((point, index) => (
          <g key={point.label}>
            <circle cx={x(index)} cy={ySessions(point.sessions)} r="5" fill="#ffffff" stroke="#5856e8" strokeWidth="3" />
            <circle cx={x(index)} cy={yConversions(point.conversions)} r="5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="3" />
            <text x={x(index)} y={height - 14} textAnchor="middle" fontSize="13" fontWeight="700" fill="#5b6070">
              {point.label}
            </text>
          </g>
        ))}
      </svg>
      <details className="mt-3 text-sm text-[var(--color-muted)]">
        <summary className="cursor-pointer rounded-sm font-bold text-[var(--color-accent-strong)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]">
          Voir les valeurs du graphique
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left">
            <thead>
              <tr>
                <th className="py-2">Mois</th>
                <th className="py-2">Sessions</th>
                <th className="py-2">Conversions</th>
              </tr>
            </thead>
            <tbody>
              {series.map((point) => (
                <tr key={point.label} className="border-t border-[var(--color-border)]">
                  <td className="py-2 font-bold">{point.label}</td>
                  <td className="py-2">{formatNumber(point.sessions)}</td>
                  <td className="py-2">{formatNumber(point.conversions)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
