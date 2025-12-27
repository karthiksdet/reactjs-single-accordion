import React, { useState } from "react";
import "./App.css";

function App() {
  // State to track accordion open/close
  const [isOpen, setIsOpen] = useState(false);

  // Toggle function
  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="container">
      {/* Accordion header (clickable) */}
      <div className="accordion-header" onClick={toggleAccordion}>
        <h2>What is React?</h2>
      </div>

      {/* Accordion content (shows only if isOpen is true) */}
      {isOpen && (
        <div className="accordion-content">
          <p>
            React is a JavaScript library for building user interfaces.
            It allows developers to create reusable UI components
            for web applications.
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
