import React from 'react';
import './App.css';
import Header from './components/Header';
import ProjectsSection from './components/ProjectsSection';

function App() {
  return (
    <div className="container">
      <Header />
      <ProjectsSection />
    </div>
  );
}

export default App;