import React from 'react';
import './NewsFilters.css';

// ── Icon components ───────────────────────────────────────────────────────────
const IconLayers = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2"/>
    <polyline points="2 17 12 22 22 17"/>
    <polyline points="2 12 12 17 22 12"/>
  </svg>
);

const IconTag = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/>
    <line x1="7" y1="7" x2="7.01" y2="7"/>
  </svg>
);

const IconClock = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const IconNewspaper = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5"
    strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 22h16a2 2 0 002-2V4a2 2 0 00-2-2H8a2 2 0 00-2 2v16a2 2 0 01-2 2zm0 0a2 2 0 01-2-2v-9c0-1.1.9-2 2-2h2"/>
    <path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/>
  </svg>
);

// ── Component ─────────────────────────────────────────────────────────────────
const NewsFilters = ({
  page,
  totalPages,
  totalResults,
  pageSize,
  setPageSize,
  sources = [],
  selectedSource,
  setSelectedSource,
  selectedDate,
  setSelectedDate,
}) => {

  const formatted =
    totalResults?.toLocaleString?.() ?? totalResults;

  return (
    <div className="container mt-3">

      <div className="nf-bar">

        {/* LEFT */}

        <div className="nf-left">

          <span className="nf-count-badge">
            <IconNewspaper />
            {formatted} articles
          </span>

          <div className="nf-vdivider" />

          <div className="nf-page-info">
            Page <strong>{page}</strong> of <strong>{totalPages}</strong>
          </div>

          <div className="nf-vdivider" />

          <div className="nf-control">

            <span className="nf-control-label">
              <IconLayers /> Size
            </span>

            <select
              className="nf-select"
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              aria-label="Page size"
            >
              {[5, 10, 20, 50].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

          </div>

        </div>

        {/* RIGHT */}

        <div className="nf-right">

          {/* Source */}

          <div className="nf-control">

            <span className="nf-control-label">
              <IconTag /> Source
            </span>

            <select
              className="nf-select"
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              aria-label="Filter by source"
              style={{ minWidth: '90px' }}
            >
              <option value="All">All</option>

              {sources.map((src, i) => (
                <option key={i} value={src}>
                  {src}
                </option>
              ))}

            </select>

          </div>

          {/* Date */}

          <div className="nf-control">

            <span className="nf-control-label">
              <IconClock /> Date
            </span>

            <select
              className="nf-select"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              aria-label="Filter by date"
            >
              <option value="All">Any</option>
              <option value="24">Last 24h</option>
              <option value="72">Last 3d</option>
              <option value="168">Last 7d</option>
            </select>

          </div>

        </div>

      </div>

    </div>
  );
};

export default NewsFilters;