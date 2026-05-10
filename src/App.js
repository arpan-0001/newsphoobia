import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import News from './components/News';
import LoadingBar from "react-top-loading-bar";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";
import './App.css';
import NewsTicker from './components/NewsTicker';

const App = () => {

  const pageSize = 6;

  const apiKey =
    "pub_07a51d2e35864658bb1a932514988191";

  const getInitialTheme = () => {
    const saved = localStorage.getItem('darkMode');
    return saved === 'true';
  };

  const [country, setCountry] = useState(
    localStorage.getItem('country') || 'in'
  );

  const [darkMode, setDarkMode] =
    useState(getInitialTheme);

  const [progress, setProgress] =
    useState(0);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('country', country);
  }, [country]);

  const toggleDarkMode = () =>
    setDarkMode(prev => !prev);

  return (
    <div
      className={`app-container ${
        darkMode ? 'dark-mode' : 'light-mode'
      }`}
    >
      <BrowserRouter>

        <Navbar
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          country={country}
          setCountry={setCountry}
        />

        {/* Ticker sits in normal flow, pushed below fixed navbar */}
        <div style={{ marginTop: '64px' }}>
          <NewsTicker />
        </div>

        <LoadingBar
          height={3}
          color="#f11946"
          progress={progress}
        />

       <Routes>

  {/* HOME */}
  <Route
    path="/"
    element={
      <News
        setProgress={setProgress}
        apiKey={apiKey}
        key={`top-${country}`}
        pageSize={pageSize}
        country={country}
        category="top"
        darkMode={darkMode}
      />
    }
  />

  {/* GENERAL */}
  <Route
    path="/general"
    element={
      <News
        setProgress={setProgress}
        apiKey={apiKey}
        key={`general-${country}`}
        pageSize={pageSize}
        country={country}
        category="top"
        darkMode={darkMode}
      />
    }
  />

  {/* BUSINESS */}
  <Route
    path="/business"
    element={
      <News
        setProgress={setProgress}
        apiKey={apiKey}
        key={`business-${country}`}
        pageSize={pageSize}
        country={country}
        category="business"
        darkMode={darkMode}
      />
    }
  />

  {/* ENTERTAINMENT */}
  <Route
    path="/entertainment"
    element={
      <News
        setProgress={setProgress}
        apiKey={apiKey}
        key={`entertainment-${country}`}
        pageSize={pageSize}
        country={country}
        category="entertainment"
        darkMode={darkMode}
      />
    }
  />

  {/* HEALTH */}
  <Route
    path="/health"
    element={
      <News
        setProgress={setProgress}
        apiKey={apiKey}
        key={`health-${country}`}
        pageSize={pageSize}
        country={country}
        category="health"
        darkMode={darkMode}
      />
    }
  />

  {/* SCIENCE */}
  <Route
    path="/science"
    element={
      <News
        setProgress={setProgress}
        apiKey={apiKey}
        key={`science-${country}`}
        pageSize={pageSize}
        country={country}
        category="science"
        darkMode={darkMode}
      />
    }
  />

  {/* SPORTS */}
  <Route
    path="/sports"
    element={
      <News
        setProgress={setProgress}
        apiKey={apiKey}
        key={`sports-${country}`}
        pageSize={pageSize}
        country={country}
        category="sports"
        darkMode={darkMode}
      />
    }
  />

  {/* TECHNOLOGY */}
  <Route
    path="/technology"
    element={
      <News
        setProgress={setProgress}
        apiKey={apiKey}
        key={`technology-${country}`}
        pageSize={pageSize}
        country={country}
        category="technology"
        darkMode={darkMode}
      />
    }
  />

</Routes>

      </BrowserRouter>
    </div>
  );
};

export default App;