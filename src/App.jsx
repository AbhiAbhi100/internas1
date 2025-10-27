import React from "react";
import "./App.css";
import ProfileWidget from "./components/ProfileWidget/ProfileWidget";
import Gallery from "./components/Gallery/Gallery";

function App() {
  return (
    <div className="app">
      <div className="container">
        <div className="left-section">{/* Empty responsive section */}</div>

        <div className="right-section">
          <ProfileWidget />
          <Gallery />
        </div>
      </div>
    </div>
  );
}

export default App;
