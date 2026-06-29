import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Shield, Sparkles, TrendingUp, Info } from 'lucide-react';

interface DataPoint {
  week: number;
  value: number;
  milestone: string;
}

const intensityData: Record<'low' | 'medium' | 'high', DataPoint[]> = {
  low: [
    { week: 0, value: 30, milestone: 'OPERATIVE BASELINE' },
    { week: 4, value: 42, milestone: 'AEROBIC FOUNDATION SET' },
    { week: 8, value: 50, milestone: 'LACTIC THRESHOLD STABILIZED' },
    { week: 12, value: 55, milestone: 'KINETIC DENSITY PLATEAU' },
    { week: 16, value: 58, milestone: 'MAINTENANCE CAP SECURED' }
  ],
  medium: [
    { week: 0, value: 30, milestone: 'OPERATIVE BASELINE' },
    { week: 4, value: 48, milestone: 'NEURO-MUSCULAR ACTIVATION' },
    { week: 8, value: 62, milestone: 'ANABOLIC DENSITY ENHANCED' },
    { week: 12, value: 72, milestone: 'STRENGTH THRESHOLD PEAKED' },
    { week: 16, value: 78, milestone: 'ELITE STANDARD SECURED' }
  ],
  high: [
    { week: 0, value: 30, milestone: 'OPERATIVE BASELINE' },
    { week: 4, value: 55, milestone: 'NEURAL SHOCKWAVE TRIGGERED' },
    { week: 8, value: 75, milestone: 'METABOLIC OVERDRIVE PEAK' },
    { week: 12, value: 88, milestone: 'APEX VELOCITY UNLOCKED' },
    { week: 16, value: 96, milestone: 'SUPER-HUMAN INDEX SECURED' }
  ]
};

export default function VaultProgressChart() {
  const [intensity, setIntensity] = useState<'low' | 'medium' | 'high'>('medium');
  const [hoveredPoint, setHoveredPoint] = useState<DataPoint | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeColor = intensity === 'low' ? '#00E5FF' : intensity === 'medium' ? '#FFAB00' : '#10B981';
  const data = intensityData[intensity];

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    // Clear previous elements
    d3.select(svgRef.current).selectAll('*').remove();

    // Setup dimensions
    const margin = { top: 20, right: 20, bottom: 35, left: 35 };
    const width = containerRef.current.clientWidth || 320;
    const height = 180;
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('preserveAspectRatio', 'xMidYMid meet');

    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Define Defs for Gradients and Glows
    const defs = svg.append('defs');

    // Glow Filter
    const glowFilter = defs.append('filter')
      .attr('id', 'glow-effect')
      .attr('x', '-20%')
      .attr('y', '-20%')
      .attr('width', '140%')
      .attr('height', '140%');

    glowFilter.append('feGaussianBlur')
      .attr('stdDeviation', '4')
      .attr('result', 'blur');

    const feMerge = glowFilter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'blur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    // Area Gradient
    const areaGradient = defs.append('linearGradient')
      .attr('id', 'area-grad')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');

    areaGradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', activeColor)
      .attr('stop-opacity', '0.25');

    areaGradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', activeColor)
      .attr('stop-opacity', '0.0');

    // Scales
    const xScale = d3.scaleLinear()
      .domain([0, 16])
      .range([0, innerWidth]);

    const yScale = d3.scaleLinear()
      .domain([0, 100])
      .range([innerHeight, 0]);

    // Gridlines (Y-axis)
    g.append('g')
      .attr('class', 'grid-lines')
      .selectAll('line')
      .data([25, 50, 75, 100])
      .enter()
      .append('line')
      .attr('x1', 0)
      .attr('x2', innerWidth)
      .attr('y1', d => yScale(d))
      .attr('y2', d => yScale(d))
      .attr('stroke', 'rgba(255, 255, 255, 0.05)')
      .attr('stroke-width', 1)
      .attr('stroke-dasharray', '3,3');

    // X Axis
    const xAxis = d3.axisBottom(xScale)
      .tickValues([0, 4, 8, 12, 16])
      .tickFormat(d => `W${d}`)
      .tickSize(0);

    const xAxisG = g.append('g')
      .attr('class', 'x-axis')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis);

    xAxisG.selectAll('text')
      .attr('fill', 'rgba(255, 255, 255, 0.4)')
      .attr('font-size', '9px')
      .attr('font-family', '"JetBrains Mono", monospace')
      .attr('dy', '12px');

    xAxisG.select('.domain')
      .attr('stroke', 'rgba(255, 255, 255, 0.1)');

    // Y Axis
    const yAxis = d3.axisLeft(yScale)
      .tickValues([0, 50, 100])
      .tickFormat(d => `${d}%`)
      .tickSize(0);

    const yAxisG = g.append('g')
      .attr('class', 'y-axis')
      .call(yAxis);

    yAxisG.selectAll('text')
      .attr('fill', 'rgba(255, 255, 255, 0.4)')
      .attr('font-size', '9px')
      .attr('font-family', '"JetBrains Mono", monospace')
      .attr('dx', '-4px');

    yAxisG.select('.domain').remove(); // hide vertical axis line

    // Area Generator
    const areaGenerator = d3.area<DataPoint>()
      .x(d => xScale(d.week))
      .y0(innerHeight)
      .y1(d => yScale(d.value))
      .curve(d3.curveMonotoneX);

    // Line Generator
    const lineGenerator = d3.line<DataPoint>()
      .x(d => xScale(d.week))
      .y(d => yScale(d.value))
      .curve(d3.curveMonotoneX);

    // Append Area Path
    g.append('path')
      .datum(data)
      .attr('fill', 'url(#area-grad)')
      .attr('d', areaGenerator);

    // Append Line Path with entry animation
    const path = g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', activeColor)
      .attr('stroke-width', 2.5)
      .attr('filter', 'url(#glow-effect)')
      .attr('d', lineGenerator);

    // Animate line draw-in
    const totalLength = path.node()?.getTotalLength() || 0;
    path
      .attr('stroke-dasharray', `${totalLength} ${totalLength}`)
      .attr('stroke-dashoffset', totalLength)
      .transition()
      .duration(800)
      .ease(d3.easeCubicOut)
      .attr('stroke-dashoffset', 0);

    // Interaction Overlays / Nodes
    const pointsGroup = g.append('g').attr('class', 'nodes-group');

    pointsGroup.selectAll('.milestone-dot-outer')
      .data(data)
      .enter()
      .append('circle')
      .attr('cx', (d: DataPoint) => xScale(d.week))
      .attr('cy', (d: DataPoint) => yScale(d.value))
      .attr('r', 6)
      .attr('fill', 'rgba(0, 0, 0, 0.8)')
      .attr('stroke', activeColor)
      .attr('stroke-width', 1.5)
      .style('cursor', 'pointer')
      .style('filter', 'drop-shadow(0 0 4px rgba(255,255,255,0.15))')
      .on('mouseenter', function (event, d: any) {
        d3.select(this)
          .transition()
          .duration(150)
          .attr('r', 8)
          .attr('fill', activeColor);
        setHoveredPoint(d as DataPoint);
      })
      .on('mouseleave', function (event, d) {
        d3.select(this)
          .transition()
          .duration(150)
          .attr('r', 6)
          .attr('fill', 'rgba(0, 0, 0, 0.8)');
        setHoveredPoint(null);
      });

    // Inner highlight core inside dots
    pointsGroup.selectAll('.milestone-dot-inner')
      .data(data)
      .enter()
      .append('circle')
      .attr('cx', (d: DataPoint) => xScale(d.week))
      .attr('cy', (d: DataPoint) => yScale(d.value))
      .attr('r', 2)
      .attr('fill', '#ffffff')
      .style('pointer-events', 'none');

  }, [intensity, activeColor, data]);

  return (
    <div className="w-full bg-void-black/80 rounded-2xl border border-white/5 p-4 relative overflow-hidden flex flex-col justify-between shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
      {/* Background neon accent glows */}
      <div 
        className="absolute -top-12 -right-12 w-24 h-24 rounded-full blur-2xl pointer-events-none transition-all duration-500"
        style={{ backgroundColor: `${activeColor}15` }}
      />

      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-brand-cyan" />
          <span className="font-heading text-[9px] tracking-widest text-neutral-400 font-extrabold uppercase">
            MILESTONE METRIC PROJECTOR
          </span>
        </div>
        <div className="flex items-center gap-1 bg-white/5 border border-white/5 rounded-lg p-0.5">
          {(['low', 'medium', 'high'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setIntensity(lvl);
                setHoveredPoint(null);
              }}
              className={`px-2 py-0.5 rounded text-[8px] font-heading font-extrabold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                intensity === lvl
                  ? lvl === 'low'
                    ? 'bg-brand-cyan text-void-black font-black'
                    : lvl === 'medium'
                    ? 'bg-brand-gold text-void-black font-black'
                    : 'bg-brand-green text-void-black font-black'
                  : 'text-neutral-500 hover:text-white'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <p className="font-sans text-[10px] text-neutral-400 leading-normal mb-3">
        Hover over coordinates to query projected biological metrics in your vault.
      </p>

      {/* SVG Container */}
      <div ref={containerRef} className="w-full relative bg-midnight/30 rounded-xl p-1 border border-white/5 flex justify-center items-center">
        <svg ref={svgRef} className="overflow-visible" />
      </div>

      {/* Tooltip & Dynamic info bar */}
      <div className="mt-3.5 min-h-[44px] bg-void-black/60 border border-white/5 rounded-xl p-2.5 flex items-start gap-2.5 relative">
        <div className="absolute top-0 left-0 w-1 h-full rounded-l-xl transition-all duration-500" style={{ backgroundColor: activeColor }} />
        {hoveredPoint ? (
          <div className="w-full flex justify-between items-center animate-[fadeIn_0.15s_ease-out_forwards]">
            <div className="text-left">
              <span className="font-mono text-[8px] text-neutral-500 tracking-wider uppercase block leading-none mb-1">
                WEEK {hoveredPoint.week} MILESTONE PROTOCOL
              </span>
              <span className="font-heading text-[10px] font-extrabold text-white uppercase tracking-wide block leading-none">
                {hoveredPoint.milestone}
              </span>
            </div>
            <div className="text-right flex flex-col items-end">
              <span className="font-mono text-[8px] text-neutral-500 tracking-wider uppercase leading-none mb-1">
                KINETIC INDEX
              </span>
              <span className="font-oswald text-sm font-bold tracking-wider leading-none" style={{ color: activeColor }}>
                {hoveredPoint.value}%
              </span>
            </div>
          </div>
        ) : (
          <div className="w-full flex items-center gap-2.5 text-neutral-500 text-[10px] uppercase font-mono tracking-wider">
            <Info className="w-3.5 h-3.5 text-neutral-600 flex-shrink-0" />
            <span>HOVER ANY TARGET NODE FOR PREDICTIVE DATA</span>
          </div>
        )}
      </div>
    </div>
  );
}
