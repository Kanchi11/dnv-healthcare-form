import React, { useState, useEffect } from "react";
import { FormInput } from "../FormInput";
import "./Step.css";

export const ServicesCertifications = ({ register, errors, watch, setValue }) => {
  const [showOtherServiceScreen, setShowOtherServiceScreen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);
  const [otherServiceValue, setOtherServiceValue] = useState("");
  const [selectedStandards, setSelectedStandards] = useState([]);
  
  const [thrombolyticInput, setThrombolyticInput] = useState("");
  const [thrombolyticDates, setThrombolyticDates] = useState([]); 
  
  const [thrombectomyInput, setThrombectomyInput] = useState("");
  const [thrombectomyDates, setThrombectomyDates] = useState([]);

  const tabs = [
    { id: "all", label: "All Services" },
    { id: "clinical", label: "Clinical" },
    { id: "surgical", label: "Surgical" },
    { id: "diagnostic", label: "Diagnostic" },
    { id: "rehabilitation", label: "Rehabilitation" },
    { id: "specialty", label: "Specialty" }
  ];

  const servicesScreen1 = {
    emergency: [
      "Emergency Department",
      "Neonatal Intensive Care Services",
      "Pediatric Intensive Care Services",
      "Intensive Care Services"
    ],
    cardiac: [
      "Cardiac Catheterization Laboratory",
      "Open Heart"
    ],
    diagnostic: [
      "Magnetic Resonance Imaging (MRI)",
      "Diagnostic Radioisotope Facility",
      "Lithotripsy"
    ]
  };

  const servicesScreen2 = {
    emergency: [
      "Emergency Department",
      "Neonatal Intensive Care Services",
      "Pediatric Intensive Care Services",
      "Pediatric Intensive Care Services"
    ],
    cardiac: [
      "Cardiac Catheterization Laboratory",
      "Open Heart"
    ],
    diagnostic: [
      "Magnetic Resonance Imaging (MRI)",
      "Diagnostic Radioisotope Facility",
      "Lithotripsy"
    ],
    rehabilitation: [
      "Physical Rehabilitation Services",
      "Physical Therapy",
      "Occupational Therapy",
      "Speech/Language Therapy",
      "Audiology"
    ]
  };

  // Load existing form data when component mounts
  useEffect(() => {
    const existingServices = watch("selectedServices");
    const existingStandards = watch("selectedStandards");
    const existingThrombolyticDates = watch("thrombolyticDates");
    const existingThrombectomyDates = watch("thrombectomyDates");

    if (existingServices && existingServices.length > 0) {
      setSelectedServices(existingServices);
    }
    if (existingStandards && existingStandards.length > 0) {
      setSelectedStandards(existingStandards);
    }
    if (existingThrombolyticDates && existingThrombolyticDates.length > 0) {
      setThrombolyticDates(existingThrombolyticDates);
    }
    if (existingThrombectomyDates && existingThrombectomyDates.length > 0) {
      setThrombectomyDates(existingThrombectomyDates);
    }
  }, []);

  // Sync component state to React Hook Form whenever it changes
  useEffect(() => {
    setValue("selectedServices", selectedServices);
  }, [selectedServices, setValue]);

  useEffect(() => {
    setValue("selectedStandards", selectedStandards);
  }, [selectedStandards, setValue]);

  useEffect(() => {
    setValue("thrombolyticDates", thrombolyticDates);
  }, [thrombolyticDates, setValue]);

  useEffect(() => {
    setValue("thrombectomyDates", thrombectomyDates);
  }, [thrombectomyDates, setValue]);

  const handleServiceToggle = (service) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter(s => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleAddOtherService = () => {
    setShowOtherServiceScreen(true);
  };

  const handleRemoveOtherService = () => {
    setOtherServiceValue("");
  };

  const removeStandard = (standard) => {
    setSelectedStandards(selectedStandards.filter(s => s !== standard));
  };

  const removeThrombolyticDate = (index) => {
    setThrombolyticDates(thrombolyticDates.filter((d, i) => i !== index));
  };

  const removeThrombectomyDate = (index) => {
    setThrombectomyDates(thrombectomyDates.filter((d, i) => i !== index));
  };

  // Parse dates from text input (comma or space separated)
  const parseDates = (input) => {
    return input
      .split(/[,\s]+/)
      .map(d => d.trim())
      .filter(d => d.length > 0);
  };

  const handleThrombolyticKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addThrombolyticDates();
    }
  };

  const addThrombolyticDates = () => {
    const newDates = parseDates(thrombolyticInput);
    if (newDates.length > 0) {
      setThrombolyticDates([...thrombolyticDates, ...newDates]);
      setThrombolyticInput("");
    }
  };

  const handleThrombectomyKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addThrombectomyDates();
    }
  };

  const addThrombectomyDates = () => {
    const newDates = parseDates(thrombectomyInput);
    if (newDates.length > 0) {
      setThrombectomyDates([...thrombectomyDates, ...newDates]);
      setThrombectomyInput("");
    }
  };

  const handleStandardsChange = (e) => {
    const value = e.target.value;
    if (value && !selectedStandards.includes(value)) {
      setSelectedStandards([...selectedStandards, value]);
    }
    // Reset dropdown
    e.target.value = "";
  };

  return (
    <div className="step-container">

      {!showOtherServiceScreen ? (
        // SCREEN 1: Main screen with Standards to Apply
        <>
          {/* Service Offering Section */}
          <div className="services-section">
            <h2>Service Offering</h2>
            <p className="section-subtitle">Primary Site Service offering</p>

            {/* Tabs */}
            <div className="service-tabs">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  className={`service-tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
                aria-label="Search services"
              />
              <span className="search-icon">🔍</span>
            </div>

            {/* Service Categories - 3 column layout */}
            <div className="service-grid-three-col">
              {/* Emergency & Critical Care */}
              <div className="service-category-box">
                <h4 className="category-title">Emergency & Critical Care</h4>
                <div className="category-content">
                  {servicesScreen1.emergency.map(service => (
                    <label key={service} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(service)}
                        onChange={() => handleServiceToggle(service)}
                      />
                      <span>{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Cardiac Services */}
              <div className="service-category-box">
                <h4 className="category-title">Cardiac Services</h4>
                <div className="category-content">
                  {servicesScreen1.cardiac.map(service => (
                    <label key={service} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(service)}
                        onChange={() => handleServiceToggle(service)}
                      />
                      <span>{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Diagnostic Services */}
              <div className="service-category-box">
                <h4 className="category-title">Diagnostic Services</h4>
                <div className="category-content">
                  {servicesScreen1.diagnostic.map(service => (
                    <label key={service} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(service)}
                        onChange={() => handleServiceToggle(service)}
                      />
                      <span>{service}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Add Other Service Button */}
            <button 
              type="button" 
              className="btn-add-other-service"
              onClick={handleAddOtherService}
            >
              + Add Other Service
            </button>

            {/* Display error if no services selected */}
            {errors.selectedServices && (
              <small className="error-message" style={{ display: 'block', marginTop: '12px' }}>
                {errors.selectedServices.message}
              </small>
            )}
          </div>

          {/* Standards to Apply Section */}
          <div className="standards-section">
            <h3>Standards to Apply</h3>
            
            <FormInput label="Select Standards">
              <select onChange={handleStandardsChange} className="standards-dropdown">
                <option value="">Select a standard</option>
                <option value="Action1">Action 1</option>
                <option value="Action2">Action 2</option>
                <option value="Action3">Action 3</option>
                <option value="NIAHO">NIAHO</option>
                <option value="ISO">ISO</option>
              </select>
            </FormInput>

            {/* Display Selected Standards as Tags */}
            {selectedStandards.length > 0 && (
              <div className="standards-tags">
                {selectedStandards.map((standard, index) => (
                  <span key={index} className="standard-tag">
                    {standard}
                    <button 
                      type="button"
                      className="tag-remove-btn"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        removeStandard(standard);
                      }}
                      aria-label={`Remove ${standard}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Date Fields */}
            <div className="form-row">
              <FormInput label="Expiration Date of Current Stroke Certification">
                <input 
                  type="date" 
                  className="date-input"
                  {...register("expirationDate")}
                />
              </FormInput>

              <FormInput label="Date of Application">
                <input 
                  type="date" 
                  className="date-input"
                  {...register("applicationDate")}
                />
              </FormInput>
            </div>

            {/* Thrombolytic Dates with Add Button */}
            <FormInput label="Dates of last twenty-five thrombolytic administrations">
              <div style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  className="date-range-input"
                  placeholder="mm/dd/yyyy , mm/dd/yyyy"
                  value={thrombolyticInput}
                  onChange={(e) => setThrombolyticInput(e.target.value)}
                  onKeyPress={handleThrombolyticKeyPress}
                  style={{ flex: 1 }}
                />
                <button 
                  type="button"
                  onClick={addThrombolyticDates}
                  className="btn-add-date"
                  disabled={!thrombolyticInput.trim()}
                >
                  Add
                </button>
              </div>
            </FormInput>

            {/* Thrombolytic Date Tags */}
            {thrombolyticDates.length > 0 && (
              <div className="date-tags-container">
                {thrombolyticDates.map((date, index) => (
                  <span key={`thrombolytic-${index}`} className="date-tag">
                    {date}
                    <button 
                      type="button"
                      className="tag-remove-btn"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        removeThrombolyticDate(index);
                      }}
                      aria-label={`Remove date ${date}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Thrombectomy Dates with Add Button */}
            <FormInput label="Dates of last fifteen thrombectomies">
              <div style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  className="date-range-input"
                  placeholder="mm/dd/yyyy , mm/dd/yyyy"
                  value={thrombectomyInput}
                  onChange={(e) => setThrombectomyInput(e.target.value)}
                  onKeyPress={handleThrombectomyKeyPress}
                  style={{ flex: 1 }}
                />
                <button 
                  type="button"
                  onClick={addThrombectomyDates}
                  className="btn-add-date"
                  disabled={!thrombectomyInput.trim()}
                >
                  Add
                </button>
              </div>
            </FormInput>

            {/* Thrombectomy Date Tags */}
            {thrombectomyDates.length > 0 && (
              <div className="date-tags-container">
                {thrombectomyDates.map((date, index) => (
                  <span key={`thrombectomy-${index}`} className="date-tag">
                    {date}
                    <button 
                      type="button"
                      className="tag-remove-btn"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        removeThrombectomyDate(index);
                      }}
                      aria-label={`Remove date ${date}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </>
      ) : (
        // SCREEN 2: Other Service screen
        <>
          {/* Service Offering Section */}
          <div className="services-section">
            <h3>Primary Contact Information</h3>
            <p className="section-subtitle">Primary contact receives all DNV Healthcare official communications</p>

            {/* Tabs */}
            <div className="service-tabs">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  className={`service-tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <span className="search-icon">🔍</span>
            </div>

            {/* Service Categories - 2x2 grid */}
            <div className="service-grid-2x2">
              {/* Emergency & Critical Care */}
              <div className="service-category-box">
                <h4 className="category-title">Emergency & Critical Care</h4>
                <div className="category-content">
                  {servicesScreen2.emergency.map(service => (
                    <label key={service} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(service)}
                        onChange={() => handleServiceToggle(service)}
                      />
                      <span>{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Cardiac Services */}
              <div className="service-category-box">
                <h4 className="category-title">Cardiac Services</h4>
                <div className="category-content">
                  {servicesScreen2.cardiac.map(service => (
                    <label key={service} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(service)}
                        onChange={() => handleServiceToggle(service)}
                      />
                      <span>{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Diagnostic Services */}
              <div className="service-category-box">
                <h4 className="category-title">Diagnostic Services</h4>
                <div className="category-content">
                  {servicesScreen2.diagnostic.map(service => (
                    <label key={service} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(service)}
                        onChange={() => handleServiceToggle(service)}
                      />
                      <span>{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rehabilitation Services */}
              <div className="service-category-box">
                <h4 className="category-title">Rehabilitation Services</h4>
                <div className="category-content">
                  {servicesScreen2.rehabilitation.map(service => (
                    <label key={service} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(service)}
                        onChange={() => handleServiceToggle(service)}
                      />
                      <span>{service}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Add Other Service Button */}
            <button 
              type="button" 
              className="btn-add-other-service"
              onClick={handleAddOtherService}
            >
              + Add Other Service
            </button>

            {/* Other Service Box */}
            <div className="other-service-section">
              <h4 className="other-service-heading">Other Service</h4>
              <div className="other-service-input-wrapper">
                <input
                  type="text"
                  placeholder="Specify other service"
                  value={otherServiceValue}
                  onChange={(e) => setOtherServiceValue(e.target.value)}
                  className="other-service-field"
                />
                <button
                  type="button"
                  className="btn-remove-other"
                  onClick={handleRemoveOtherService}
                  aria-label="Remove other service"
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
