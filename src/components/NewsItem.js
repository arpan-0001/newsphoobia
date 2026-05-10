import React, { useState } from 'react';
import './NewsItem.css';

// ── Helpers ───────────────────────────────────────────────────────────────────
const truncate = (text, max) =>
  text?.length > max ? text.substring(0, max) + '…' : text;

const formatDate = (dateStr) => {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  } catch {
    return dateStr;
  }
};

// ── Component ─────────────────────────────────────────────────────────────────
const NewsItem = ({
  title,
  description,
  imageUrl,
  newsUrl,
  author,
  date,
  source
}) => {

  const [imgError, setImgError] = useState(false);

  const finalTitle =
    title?.trim() || 'Untitled News';

  const finalDesc =
    description?.trim().length > 50
      ? truncate(description, 120)
      : description?.trim()
      ? `${description.trim()} — Subscribe for more updates`
      : '📬 Subscribe for more updates';

  const finalAuthor =
    truncate(author || 'Unknown', 22);

  const finalSource =
    truncate(source || 'Unknown', 15);

  const finalDate =
    formatDate(date);

  return (
    <div className="ni-card">

      {/* Image */}

      <div className="ni-img-wrap">

        <span className="ni-source">
          {finalSource}
        </span>

        {imgError ? (

          <div className="ni-img-fallback">
            📰
          </div>

        ) : (

          <img
            src={
              imageUrl ||
              'https://wallpaperaccess.com/full/2112553.jpg'
            }
            className="ni-img"
            alt={finalTitle}
            onError={() => setImgError(true)}
          />

        )}

      </div>

      {/* Body */}

      <div className="ni-body">

        <h5 className="ni-title">
          {truncate(finalTitle, 80)}
        </h5>

        <p className="ni-desc">
          {finalDesc}
        </p>

        <div className="ni-divider" />

        {/* Meta */}

        <div className="ni-meta">

          <span className="ni-meta-author">
            By {finalAuthor}
          </span>

          <span className="ni-meta-dot" />

          <span className="ni-meta-date">
            {finalDate}
          </span>

        </div>

        {/* CTA */}

        <a
          href={newsUrl}
          target="_blank"
          rel="noreferrer"
          className="ni-btn"
        >
          Read More

          <span className="ni-btn-arrow">
            →
          </span>
        </a>

      </div>

    </div>
  );
};

export default NewsItem;