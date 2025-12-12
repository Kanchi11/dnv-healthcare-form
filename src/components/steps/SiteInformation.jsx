import React, { useState, useEffect } from "react";
import { FormInput } from "../FormInput";
import "./Step.css";


export const SiteInformation = ({ register, errors, watch, setValue }) => {
  const locationChoice = watch("locationChoice");
  
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  // Load existing uploaded files from form state
  useEffect(() => {
    const existingFiles = watch("uploadedFiles");
    if (existingFiles && existingFiles.length > 0) {
      setUploadedFiles(existingFiles);
    }
  }, []);

  // Sync uploaded files to React Hook Form whenever they change
  useEffect(() => {
    setValue("uploadedFiles", uploadedFiles);
  }, [uploadedFiles, setValue]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const newFiles = files.map(file => ({
      name: file.name,
      size: (file.size / 1024).toFixed(1) + 'KB',
      id: Math.random().toString(36).substr(2, 9)
    }));
    setUploadedFiles([...uploadedFiles, ...newFiles]);
  };

  const removeFile = (fileId) => {
    setUploadedFiles(uploadedFiles.filter(f => f.id !== fileId));
  };

  const handleLocationChoice = (choice) => {
    setValue("locationChoice", choice, { shouldValidate: true });
  };

  return (
    <div className="step-container">
      <h2>Site Information</h2>

      {/* Location Selection Cards */}
      <div className="question-section">
        <h3 className="question-title">Do you have multiple sites or locations?</h3>
        
        <div className="location-cards">
          <div 
            className={`location-card-option ${locationChoice === 'single' ? 'selected' : ''}`}
            onClick={() => handleLocationChoice('single')}
            role="button"
            tabIndex={0}
            aria-label="Select single location"
            onKeyPress={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLocationChoice('single');
              }
            }}
          >
            <div className="card-title">Single Location</div>
            <div className="card-description">We operate from one facility only</div>
          </div>

          <div 
            className={`location-card-option ${locationChoice === 'multiple' ? 'selected' : ''}`}
            onClick={() => handleLocationChoice('multiple')}
            role="button"
            tabIndex={0}
            aria-label="Select multiple locations"
            onKeyPress={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLocationChoice('multiple');
              }
            }}
          >
            <div className="card-title">Multiple Locations</div>
            <div className="card-description">We have multiple facilities or practice locations</div>
          </div>
        </div>
        {errors.locationChoice && (
          <small className="error-message" style={{ display: 'block', marginTop: '12px' }}>
            {errors.locationChoice.message}
          </small>
        )}
      </div>

      {/* CSV upload section when Multiple Locations is selected */}
      {locationChoice === 'multiple' && (
        <>
          {/* Upload Method Section */}
          <div className="question-section">
            <h3 className="question-title">How would you like to add your site information?</h3>
            
            <div className="upload-method-card selected">
              <div className="card-title">Upload CSV / Excel</div>
              <div className="card-description">Upload a spreadsheet with all site information</div>
            </div>
          </div>

          {/* File Upload Area */}
          <div className="file-upload-section">
            <div 
              className={`file-drop-zone ${isDragging ? 'dragging' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              role="button"
              aria-label="File upload drop zone"
            >
              <div className="upload-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Cloud shape */}
                  <path d="M38.5 28C41.5376 28 44 25.5376 44 22.5C44 19.7363 41.9511 17.4534 39.2767 17.0688C38.9443 12.1852 34.8528 8.5 30 8.5C26.5817 8.5 23.6003 10.3256 21.9451 13.0219C21.4748 12.8787 20.9766 12.8 20.5 12.8C17.4624 12.8 15 15.2624 15 18.3C15 18.5389 15.0164 18.7743 15.0482 19.0053C11.7074 19.5565 9 22.4611 9 26C9 29.866 12.134 33 16 33H38.5Z" 
                    stroke="#6B7280" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    fill="none"/>
                  {/* Up arrow inside cloud */}
                  <path d="M24 26V18M24 18L21 21M24 18L27 21" 
                    stroke="#6B7280" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="upload-title">Upload Site Information</p>
              <p className="upload-subtitle">Drag and drop your CSV or Excel file here, or click to select</p>
              
              <input 
                type="file" 
                id="fileUpload"
                accept=".csv,.xlsx,.xls"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
                aria-label="Select file to upload"
              />
              <button 
                type="button"
                className="btn-select-file"
                onClick={() => document.getElementById('fileUpload').click()}
              >
                Select file
              </button>
              
              <a href="#" className="download-template">Download CSV Template</a>
            </div>

            {/* Uploaded Files List */}
            {uploadedFiles.length > 0 && (
              <div className="uploaded-files-section">
                <p className="uploaded-label">Uploaded</p>
                {uploadedFiles.map(file => (
                  <div key={file.id} className="uploaded-file-item">
                    <div className="file-icon">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="#1e4d8b">
                        <path d="M4 4C4 2.89543 4.89543 2 6 2H10L14 6V16C14 17.1046 13.1046 18 12 18H6C4.89543 18 4 17.1046 4 16V4Z"/>
                      </svg>
                    </div>
                    <div className="file-info">
                      <span className="file-name">{file.name}</span>
                      <span className="file-size">{file.size}</span>
                    </div>
                    <button 
                      type="button"
                      className="btn-remove-file"
                      onClick={() => removeFile(file.id)}
                      aria-label={`Remove ${file.name}`}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
