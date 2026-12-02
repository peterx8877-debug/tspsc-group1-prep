import React, { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import type { DISet } from '../types';

interface DIChartCardProps {
  diSet: DISet;
}

const PIE_COLORS = ['#F59E0B', '#38BDF8', '#10B981', '#A78BFA', '#F472B6', '#94A3B8'];

export const DIChartCard: React.FC<DIChartCardProps> = ({ diSet }) => {
  const [showTrick, setShowTrick] = useState(false);

  const renderPie = () => {
    const values = diSet.series[0]?.values || [];
    const total = values.reduce((a, b) => a + b, 0) || 100;
    let cumulative = 0;
    const cx = 110;
    const cy = 110;
    const r = 86;

    const slices = values.map((val, idx) => {
      const startAngle = (cumulative / total) * 2 * Math.PI - Math.PI / 2;
      cumulative += val;
      const endAngle = (cumulative / total) * 2 * Math.PI - Math.PI / 2;
      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);
      const largeArc = val / total > 0.5 ? 1 : 0;
      const midAngle = (startAngle + endAngle) / 2;
      const lx = cx + r * 0.65 * Math.cos(midAngle);
      const ly = cy + r * 0.65 * Math.sin(midAngle);
      const d = `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;

      return {
        d,
        color: PIE_COLORS[idx % PIE_COLORS.length],
        val,
        label: diSet.labels[idx],
        lx,
        ly,
        deg: ((val / total) * 360).toFixed(1),
      };
    });

    return (
      <div className="di-visual-wrap di-pie-layout">
        <svg viewBox="0 0 220 220" className="di-svg-pie" role="img" aria-label={diSet.title}>
          {slices.map((s, i) => (
            <g key={i}>
              <path d={s.d} fill={s.color} stroke="#0B1220" strokeWidth="2" />
              {s.val >= 8 && (
                <text
                  x={s.lx}
                  y={s.ly}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#0B1220"
                  fontSize="11"
                  fontWeight="800"
                >
                  {s.val}%
                </text>
              )}
            </g>
          ))}
        </svg>
        <div className="di-legend">
          {slices.map((s, i) => (
            <div key={i} className="di-legend-item">
              <span className="di-dot" style={{ background: s.color }} />
              <span className="di-legend-name">{s.label}</span>
              <span className="di-legend-val">
                {s.val}% ({s.deg}°)
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderBar = () => {
    const allVals = diSet.series.flatMap((s) => s.values);
    const maxVal = Math.max(...allVals, 10) * 1.15;
    const w = 360;
    const h = 210;
    const padL = 38;
    const padR = 12;
    const padT = 18;
    const padB = 34;
    const chartW = w - padL - padR;
    const chartH = h - padT - padB;
    const groupCount = diSet.labels.length;
    const seriesCount = diSet.series.length;
    const groupW = chartW / groupCount;
    const barW = Math.min(22, (groupW - 14) / Math.max(1, seriesCount));

    return (
      <div className="di-visual-wrap">
        <svg viewBox={`0 0 ${w} ${h}`} className="di-svg-chart" role="img" aria-label={diSet.title}>
          {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
            const y = padT + chartH * (1 - t);
            const tickVal = Math.round(maxVal * t);
            return (
              <g key={idx}>
                <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="rgba(148,163,184,0.2)" strokeDasharray="3 3" />
                <text x={padL - 6} y={y + 3} textAnchor="end" fill="#94A3B8" fontSize="9.5">
                  {tickVal}
                </text>
              </g>
            );
          })}
          {diSet.labels.map((label, gIdx) => {
            const groupStart = padL + gIdx * groupW + (groupW - seriesCount * (barW + 3)) / 2;
            return (
              <g key={label}>
                {diSet.series.map((ser, sIdx) => {
                  const val = ser.values[gIdx];
                  const bh = (val / maxVal) * chartH;
                  const bx = groupStart + sIdx * (barW + 3);
                  const by = padT + chartH - bh;
                  return (
                    <g key={ser.name}>
                      <rect x={bx} y={by} width={barW} height={bh} rx="3" fill={ser.color} />
                      <text x={bx + barW / 2} y={by - 4} textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontWeight="700">
                        {val}
                      </text>
                    </g>
                  );
                })}
                <text x={padL + gIdx * groupW + groupW / 2} y={h - 12} textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontWeight="600">
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="di-legend-inline">
          {diSet.series.map((s) => (
            <span key={s.name} className="di-legend-pill">
              <span className="di-dot" style={{ background: s.color }} />
              {s.name} ({diSet.unit})
            </span>
          ))}
        </div>
      </div>
    );
  };

  const renderLine = () => {
    const allVals = diSet.series.flatMap((s) => s.values);
    const maxVal = Math.max(...allVals, 10) * 1.15;
    const w = 360;
    const h = 210;
    const padL = 38;
    const padR = 16;
    const padT = 20;
    const padB = 34;
    const chartW = w - padL - padR;
    const chartH = h - padT - padB;
    const count = diSet.labels.length;

    const getX = (idx: number) =>
      count <= 1 ? padL + chartW / 2 : padL + (idx / (count - 1)) * chartW;
    const getY = (val: number) => padT + chartH - (val / maxVal) * chartH;

    return (
      <div className="di-visual-wrap">
        <svg viewBox={`0 0 ${w} ${h}`} className="di-svg-chart" role="img" aria-label={diSet.title}>
          {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
            const y = padT + chartH * (1 - t);
            return (
              <g key={idx}>
                <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="rgba(148,163,184,0.2)" strokeDasharray="3 3" />
                <text x={padL - 6} y={y + 3} textAnchor="end" fill="#94A3B8" fontSize="9.5">
                  {Math.round(maxVal * t)}
                </text>
              </g>
            );
          })}
          {diSet.labels.map((label, idx) => (
            <text key={label} x={getX(idx)} y={h - 12} textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontWeight="600">
              {label}
            </text>
          ))}
          {diSet.series.map((ser) => {
            const pts = ser.values.map((v, i) => `${getX(i).toFixed(1)},${getY(v).toFixed(1)}`).join(' ');
            return (
              <g key={ser.name}>
                <polyline fill="none" stroke={ser.color} strokeWidth="2.8" points={pts} />
                {ser.values.map((v, i) => (
                  <g key={i}>
                    <circle cx={getX(i)} cy={getY(v)} r="4" fill={ser.color} stroke="#0B1220" strokeWidth="1.5" />
                    <text x={getX(i)} y={getY(v) - 8} textAnchor="middle" fill="#F8FAFC" fontSize="9" fontWeight="700">
                      {v}
                    </text>
                  </g>
                ))}
              </g>
            );
          })}
        </svg>
        <div className="di-legend-inline">
          {diSet.series.map((s) => (
            <span key={s.name} className="di-legend-pill">
              <span className="di-dot" style={{ background: s.color }} />
              {s.name} ({diSet.unit})
            </span>
          ))}
        </div>
      </div>
    );
  };

  const renderTable = () => (
    <div className="di-table-wrap">
      <table className="di-table">
        <thead>
          <tr>
            {(diSet.tableHeaders || []).map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(diSet.tableRows || []).map((row, idx) => (
            <tr key={idx}>
              {row.map((cell, cIdx) => (
                <td key={cIdx} className={cIdx === 0 ? 'di-table-key' : ''}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="card di-card">
      <div className="card-header-row">
        <div>
          <span className="badge badge-gold">{diSet.sourceBook}</span>
          <h3 className="card-title">{diSet.title}</h3>
          <p className="muted-sm">{diSet.description}</p>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowTrick((v) => !v)}>
          <Lightbulb size={15} /> {showTrick ? 'Hide Trick' : 'Shortcut'}
        </button>
      </div>
      {showTrick && <div className="trick-banner">{diSet.shortcutTrick}</div>}
      {diSet.chartType === 'pie' && renderPie()}
      {diSet.chartType === 'bar' && renderBar()}
      {diSet.chartType === 'line' && renderLine()}
      {diSet.chartType === 'table' && renderTable()}
    </div>
  );
};
