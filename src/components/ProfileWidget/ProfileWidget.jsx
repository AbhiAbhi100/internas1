import React, { useState } from "react";
import "./ProfileWidget.css";

const ProfileWidget = () => {
  const [activeTab, setActiveTab] = useState("about");

  const tabContent = {
    about: `Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.

I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...`,

    experiences: `I have over 3 years of experience in sales and customer relationship management at Salesforce. My journey started as a junior sales representative, and I've grown into handling enterprise clients.

Key achievements include:
• Exceeded sales targets by 150% in 2023
• Managed portfolio of 50+ enterprise clients
• Led team training sessions on CRM best practices
• Developed new client onboarding strategies`,

    recommended: `I highly recommend the following resources for sales professionals:

 Books:
• "The Challenger Sale" by Matthew Dixon
• "SPIN Selling" by Neil Rackham

 Tools:
• Salesforce CRM (of course!)
• LinkedIn Sales Navigator
• HubSpot for marketing automation`,
  };

  return (
    <div className="profile-widget">
      <div className="help-icon">?</div>

      <div className="tabs">
        <button
          className={`tab ${activeTab === "about" ? "active" : ""}`}
          onClick={() => setActiveTab("about")}
        >
          About Me
        </button>
        <button
          className={`tab ${activeTab === "experiences" ? "active" : ""}`}
          onClick={() => setActiveTab("experiences")}
        >
          Experiences
        </button>
        <button
          className={`tab ${activeTab === "recommended" ? "active" : ""}`}
          onClick={() => setActiveTab("recommended")}
        >
          Recommended
        </button>
      </div>

      <div className="content">
        <div className="grid-icon">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>

        <div className="text-content">
          {tabContent[activeTab].split("\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileWidget;
