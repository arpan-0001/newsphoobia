import React, { useEffect, useState, useCallback } from 'react';
import NewsItem from './NewsItem';
import NewsSkeleton from './NewsSkeleton';
import Footer from './Footer';
import NewsFilters from './NewsFilters';
import PropTypes from 'prop-types';

const News = ({
  country = 'in',
  category = 'top',
  apiKey,
  setProgress,
  darkMode,
}) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageSize, setPageSize] = useState(10);
  const [totalResults, setTotalResults] = useState(0);
  const [showTopButton, setShowTopButton] = useState(false);

  const [selectedSource, setSelectedSource] = useState('All');
  const [selectedDate, setSelectedDate] = useState('All');

  // NEW PAGINATION TOKEN
  const [nextPage, setNextPage] = useState(null);

  const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  const fetchNews = useCallback(async (pageToken = null) => {
    try {
      setProgress(10);
      setLoading(true);

      const url = pageToken
        ? `https://newsdata.io/api/1/latest?apikey=${apiKey}&country=${country}&category=${category}&language=en&page=${pageToken}`
        : `https://newsdata.io/api/1/latest?apikey=${apiKey}&country=${country}&category=${category}&language=en`;

      const res = await fetch(url);
      const data = await res.json();

      console.log(data);

      setProgress(70);

      if (data.results) {
        setArticles(data.results || []);
        setTotalResults(data.totalResults || data.results.length || 0);

        // SAVE NEXT PAGE TOKEN
        setNextPage(data.nextPage || null);
      } else {
        console.error('API Error:', data);
      }

      setLoading(false);
      setProgress(100);
    } catch (err) {
      console.error('Fetch Error:', err);
      setLoading(false);
      setProgress(100);
    }
  }, [country, category, apiKey, setProgress]);

  useEffect(() => {
    fetchNews();

    document.title = `${capitalize(category)} - NEWSPHOOBIA`;
  }, [fetchNews, category]);

  useEffect(() => {
    if (!loading) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  }, [loading]);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const uniqueSources = [
    ...new Set(
      articles
        .map((a) => a.source_name)
        .filter(Boolean)
    ),
  ];

  const filteredArticles = articles.filter((article) => {
    const matchSource =
      selectedSource === 'All' ||
      article.source_name === selectedSource;

    const matchDate = (() => {
      if (selectedDate === 'All') return true;

      const hours = parseInt(selectedDate);

      const now = new Date();
      const articleDate = new Date(article.pubDate);

      const diff =
        (now - articleDate) / (1000 * 60 * 60);

      return diff <= hours;
    })();

    return matchSource && matchDate;
  });

  return (
    <>
      <h2
        className="text-center"
        style={{ marginTop: '95px' }}
      >
NEWSPHOOBIA - Top {
  category === "top"
    ? "General"
    : capitalize(category)
} Headlines      </h2>

      <NewsFilters
        totalResults={totalResults}
        pageSize={pageSize}
        setPageSize={(size) => {
          setPageSize(size);
        }}
        sources={uniqueSources}
        selectedSource={selectedSource}
        setSelectedSource={setSelectedSource}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />

      {loading ? (
        <NewsSkeleton count={pageSize} />
      ) : (
        <div className="container mt-4">
          <div className="row g-4">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((element, index) => (
                <div
                  className="col-12 col-sm-6 col-md-4"
                  key={index}
                >
                  <NewsItem
                    title={
                      element.title ||
                      'CLICK ON LINK BELOW TO KNOW MORE ABOUT THE NEWS'
                    }
                    description={
                      element.description ||
                      'CLICK ON LINK BELOW TO KNOW MORE ABOUT THE NEWS'
                    }
                    imageUrl={element.image_url}
                    newsUrl={element.link}
                    author={
                      element.creator?.[0] ||
                      'Unknown'
                    }
                    date={element.pubDate}
                    source={element.source_name}
                    darkMode={darkMode}
                  />
                </div>
              ))
            ) : (
              <p className="text-center text-muted mt-4">
                No results match your filters.
              </p>
            )}
          </div>
        </div>
      )}

      {/* NEXT PAGE BUTTON */}
      {!loading && (
        <div className="d-flex justify-content-center my-4">
          <button
            disabled={!nextPage}
            className="btn btn-outline-primary"
            onClick={() => fetchNews(nextPage)}
          >
            Next &raquo;
          </button>
        </div>
      )}

      <Footer />

      {showTopButton && (
        <button
          className="btn btn-dark position-fixed"
          style={{
            bottom: '40px',
            right: '30px',
            zIndex: 999,
          }}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            })
          }
        >
          ↑ Top
        </button>
      )}
    </>
  );
};

News.propTypes = {
  country: PropTypes.string,
  category: PropTypes.string,
  apiKey: PropTypes.string.isRequired,
  setProgress: PropTypes.func.isRequired,
  darkMode: PropTypes.bool,
};

export default News;