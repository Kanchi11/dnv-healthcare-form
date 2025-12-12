import React from "react";
import "./ProgressBar.css";

export const ProgressBar = ({ currentStep }) => {
  const steps = [
    "New DNV Quote Request",
    "Facility Details", 
    "Leadership Contacts",
    "Site Information",
    "Services & Certifications",
    "Review & Submit"
  ];

  return (
    <div className="progress-container">
      {/* Title section - changes based on current step */}
      <div className="progress-title-section">
        <h1 className="progress-title">{steps[currentStep - 1]}</h1>
        <p className="progress-step-count">Step {currentStep} of 6</p>
      </div>
      
      {/* Steps bar with individual progress indicators */}
      <div className="progress-steps">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          let stepClass = '';
          
          if (stepNumber < currentStep) {
            stepClass = 'completed'; // Fully filled blue
          } else if (stepNumber === currentStep) {
            stepClass = 'active'; // Half filled blue
          } else {
            stepClass = 'future'; // Gray
          }
          
          return (
            <div 
              key={index}
              className={`progress-step ${stepClass}`}
            >
              <span className="step-label">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
