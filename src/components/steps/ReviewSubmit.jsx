import React, { useState } from "react";
import "./Step.css";

// Facility Type Display Mapping
const FACILITY_TYPE_LABELS = {
  "short-term": "Short-Term Acute Care",
  "long-term": "Long-Term Acute Care",
  "critical-access": "Critical Access",
  "childrens": "Children's",
  "psychiatric": "Free-Standing Psychiatric",
  "other": "Other"
};

export const ReviewSubmit = ({ watch, register, errors, setCurrentStep }) => {
  const [openSections, setOpenSections] = useState({
    hospital: true,
    facility: true,
    leadership: true,
    site: true,
    services: true
  });

  // Get all form data from React Hook Form
  const formData = watch();

  const toggleSection = (section) => {
    setOpenSections({
      ...openSections,
      [section]: !openSections[section]
    });
  };

  const handleEdit = (step) => {
    if (setCurrentStep) {
      setCurrentStep(step);
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadPDF = () => {
    if (process.env.NODE_ENV === 'development') {
      console.log("=== DOWNLOAD AS PDF ===");
      console.log(JSON.stringify(formData, null, 2));
    }
    alert("PDF download functionality - Check console for data");
  };

  const handleExportCSV = () => {
    if (process.env.NODE_ENV === 'development') {
      console.log("=== EXPORT TO CSV ===");
      console.log(JSON.stringify(formData, null, 2));
    }
    alert("CSV export functionality - Check console for data");
  };

  return (
    <div className="step-container">
      <h2 >Hospital Information</h2>

      {/* Hospital Information Section */}
      <div className="review-section-card">
        <div className="review-section-header">
          <button 
            type="button"
            className="section-toggle"
            onClick={() => toggleSection('hospital')}
            aria-label="Toggle hospital information section"
            aria-expanded={openSections.hospital}
          >
            <span className="toggle-icon">
              {openSections.hospital ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M12 10L8 6L4 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </span>
            <span className="section-title">Hospital Information</span>
          </button>
          <button 
            type="button" 
            className="btn-edit"
            onClick={() => handleEdit(1)}
            aria-label="Edit hospital information"
          >
            Edit
          </button>
        </div>

        {openSections.hospital && (
          <div className="review-section-content">
            <div className="review-subsection">
              <h4 className="review-subsection-title">Basic Information</h4>
              
              <div className="review-item">
                <span className="review-label">Legal Entity Name</span>
                <span className="review-value">{formData.legalEntityName || "-"}</span>
              </div>

              <div className="review-item">
                <span className="review-label">d/b/a Name</span>
                <span className="review-value">{formData.dbaName || "-"}</span>
              </div>

              <div className="review-item">
                <span className="review-label">Primary Contact</span>
                <div className="review-value review-value-highlighted">
                  {(formData.firstName || formData.lastName) && (
                    <div><strong>{formData.firstName} {formData.lastName}</strong></div>
                  )}
                  {formData.title && <div>{formData.title}</div>}
                  {(formData.workPhone || formData.cellPhone) && (
                    <div>
                      {formData.workPhone && `Work: ${formData.workPhone}`}
                      {formData.workPhone && formData.cellPhone && " | "}
                      {formData.cellPhone && `Cell: ${formData.cellPhone}`}
                    </div>
                  )}
                  {formData.email && (
                    <div>
                      Email: {formData.email}
                      {formData.emailVerified && <span className="verified-badge">Verified</span>}
                    </div>
                  )}
                  {!formData.firstName && !formData.lastName && <span>-</span>}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Facility Details Section */}
      <div className="review-section-card">
        <div className="review-section-header">
          <button 
            type="button"
            className="section-toggle"
            onClick={() => toggleSection('facility')}
            aria-label="Toggle facility details section"
            aria-expanded={openSections.facility}
          >
            <span className="toggle-icon">
              {openSections.facility ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M12 10L8 6L4 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </span>
            <span className="section-title">Facility Details</span>
          </button>
          <button 
            type="button" 
            className="btn-edit"
            onClick={() => handleEdit(2)}
            aria-label="Edit facility details"
          >
            Edit
          </button>
        </div>

        {openSections.facility && (
          <div className="review-section-content">
            {formData.facilityType ? (
              <div className="review-item">
                <span className="review-label">Facility Type</span>
                <span className="review-value">
                  {FACILITY_TYPE_LABELS[formData.facilityType] || 
                   formData.facilityType.charAt(0).toUpperCase() + formData.facilityType.slice(1)}
                </span>
              </div>
            ) : null}
          </div>
        )}
      </div>

      {/* Leadership Contacts Section */}
      <div className="review-section-card">
        <div className="review-section-header">
          <button 
            type="button"
            className="section-toggle"
            onClick={() => toggleSection('leadership')}
            aria-label="Toggle leadership contacts section"
            aria-expanded={openSections.leadership}
          >
            <span className="toggle-icon">
              {openSections.leadership ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M12 10L8 6L4 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </span>
            <span className="section-title">Leadership Contacts</span>
          </button>
          <button 
            type="button" 
            className="btn-edit"
            onClick={() => handleEdit(3)}
            aria-label="Edit leadership contacts"
          >
            Edit
          </button>
        </div>

        {openSections.leadership && (
          <div className="review-section-content">
            {/* CEO */}
            <div className="review-item">
              <span className="review-label">CEO</span>
              <div className="review-value review-value-highlighted">
                {formData.sameAsPrimaryCEO ? (
                  <div>
                    {(formData.firstName || formData.lastName) && (
                      <div><strong>{formData.firstName} {formData.lastName}</strong></div>
                    )}
                    {formData.workPhone && <div>Phone: {formData.workPhone}</div>}
                    {formData.email && <div>Email: {formData.email}</div>}
                  </div>
                ) : (
                  <div>
                    {(formData.ceoFirstName || formData.ceoLastName) && (
                      <div><strong>{formData.ceoFirstName} {formData.ceoLastName}</strong></div>
                    )}
                    {formData.ceoPhone && <div>Phone: {formData.ceoPhone}</div>}
                    {formData.ceoEmail && <div>Email: {formData.ceoEmail}</div>}
                    {!formData.ceoFirstName && !formData.ceoLastName && <span>-</span>}
                  </div>
                )}
              </div>
            </div>

            {/* Director of Quality */}
            <div className="review-item">
              <span className="review-label">Director of Quality</span>
              <div className="review-value review-value-highlighted">
                {formData.sameAsPrimaryDOQ ? (
                  <div>
                    {(formData.firstName || formData.lastName) && (
                      <div><strong>{formData.firstName} {formData.lastName}</strong></div>
                    )}
                    {formData.workPhone && <div>Phone: {formData.workPhone}</div>}
                    {formData.email && <div>Email: {formData.email}</div>}
                  </div>
                ) : (
                  <div>
                    {(formData.doqFirstName || formData.doqLastName) && (
                      <div><strong>{formData.doqFirstName} {formData.doqLastName}</strong></div>
                    )}
                    {formData.doqPhone && <div>Phone: {formData.doqPhone}</div>}
                    {formData.doqEmail && <div>Email: {formData.doqEmail}</div>}
                    {!formData.doqFirstName && !formData.doqLastName && <span>-</span>}
                  </div>
                )}
              </div>
            </div>

            {/* Invoicing Contact */}
            <div className="review-item">
              <span className="review-label">Invoicing Contact</span>
              <div className="review-value review-value-highlighted">
                {formData.sameAsPrimaryInvoice ? (
                  <div>
                    {(formData.firstName || formData.lastName) && (
                      <div><strong>{formData.firstName} {formData.lastName}</strong></div>
                    )}
                    {formData.workPhone && <div>Phone: {formData.workPhone}</div>}
                    {formData.email && <div>Email: {formData.email}</div>}
                  </div>
                ) : (
                  <div>
                    {(formData.invoiceFirstName || formData.invoiceLastName) && (
                      <div><strong>{formData.invoiceFirstName} {formData.invoiceLastName}</strong></div>
                    )}
                    {formData.invoiceTitle && <div>Title: {formData.invoiceTitle}</div>}
                    {formData.invoicePhone && <div>Phone: {formData.invoicePhone}</div>}
                    {formData.invoiceEmail && <div>Email: {formData.invoiceEmail}</div>}
                    {!formData.invoiceFirstName && !formData.invoiceLastName && <span>-</span>}
                  </div>
                )}
              </div>
            </div>

            {/* Billing Address */}
            <div className="review-item">
              <span className="review-label">Billing Address</span>
              <div className="review-value">
                {formData.billingStreet && <div>{formData.billingStreet}</div>}
                {(formData.billingCity || formData.billingState || formData.billingZip) && (
                  <div>
                    {formData.billingCity}{formData.billingCity && formData.billingState && ', '}
                    {formData.billingState} {formData.billingZip}
                  </div>
                )}
                {!formData.billingStreet && !formData.billingCity && <span>-</span>}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Site Information Section */}
      <div className="review-section-card">
        <div className="review-section-header">
          <button 
            type="button"
            className="section-toggle"
            onClick={() => toggleSection('site')}
            aria-label="Toggle site information section"
            aria-expanded={openSections.site}
          >
            <span className="toggle-icon">
              {openSections.site ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M12 10L8 6L4 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </span>
            <span className="section-title">Site Information</span>
          </button>
          <button 
            type="button" 
            className="btn-edit"
            onClick={() => handleEdit(4)}
            aria-label="Edit site information"
          >
            Edit
          </button>
        </div>

        {openSections.site && (
          <div className="review-section-content">
            <div className="review-item">
              <span className="review-label">Site Configuration</span>
              <span className="review-value">
                {formData.locationChoice === 'multiple' ? 'Multiple Locations' : 
                 formData.locationChoice === 'single' ? 'Single Location' : '-'}
              </span>
            </div>

            {formData.locationChoice === 'single' && (
              <div className="review-item">
                <span className="review-label">Location</span>
                <div className="review-value">
                  {formData.facilityName && <div><strong>{formData.facilityName}</strong></div>}
                  {formData.singleLocationStreet && <div>{formData.singleLocationStreet}</div>}
                  {(formData.singleLocationCity || formData.singleLocationState || formData.singleLocationZip) && (
                    <div>
                      {formData.singleLocationCity}{formData.singleLocationCity && formData.singleLocationState && ', '}
                      {formData.singleLocationState} {formData.singleLocationZip}
                    </div>
                  )}
                  {!formData.facilityName && !formData.singleLocationStreet && <span>-</span>}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Services & Certifications Section */}
      <div className="review-section-card">
        <div className="review-section-header">
          <button 
            type="button"
            className="section-toggle"
            onClick={() => toggleSection('services')}
            aria-label="Toggle services and certifications section"
            aria-expanded={openSections.services}
          >
            <span className="toggle-icon">
              {openSections.services ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M12 10L8 6L4 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </span>
            <span className="section-title">Services & Certifications</span>
          </button>
          <button 
            type="button" 
            className="btn-edit"
            onClick={() => handleEdit(5)}
            aria-label="Edit services and certifications"
          >
            Edit
          </button>
        </div>

        {openSections.services && (
          <div className="review-section-content">
            <div className="review-item">
              <span className="review-label">Services Provided</span>
              <div className="review-value">
                {formData.selectedServices && formData.selectedServices.length > 0 ? (
                  <div className="review-service-tags">
                    {formData.selectedServices.map((service, index) => (
                      <span key={index} className="service-tag">{service}</span>
                    ))}
                  </div>
                ) : (
                  <span>No services selected</span>
                )}
              </div>
            </div>

            {formData.selectedStandards && formData.selectedStandards.length > 0 && (
              <div className="review-item">
                <span className="review-label">Standards to Apply</span>
                <div className="review-value">
                  <div className="review-service-tags">
                    {formData.selectedStandards.map((standard, index) => (
                      <span key={index} className="service-tag">{standard}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {formData.expirationDate && (
              <div className="review-item">
                <span className="review-label">Expiration Date of Current Stroke Certification</span>
                <span className="review-value">{formData.expirationDate}</span>
              </div>
            )}

            {formData.applicationDate && (
              <div className="review-item">
                <span className="review-label">Date of Application</span>
                <span className="review-value">{formData.applicationDate}</span>
              </div>
            )}

            {formData.thrombolyticDates && Array.isArray(formData.thrombolyticDates) && formData.thrombolyticDates.length > 0 && (
              <div className="review-item">
                <span className="review-label">Dates of last twenty-five thrombolytic administrations</span>
                <div className="review-value review-dates">
                  {formData.thrombolyticDates.join(', ')}
                </div>
              </div>
            )}

            {formData.thrombectomyDates && Array.isArray(formData.thrombectomyDates) && formData.thrombectomyDates.length > 0 && (
              <div className="review-item">
                <span className="review-label">Dates of last fifteen thrombectomies</span>
                <div className="review-value review-dates">
                  {formData.thrombectomyDates.join(', ')}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Ready to Submit Section */}
      <div className="submit-consent-section">
        <h3>Ready to Submit?</h3>
        <label className="consent-checkbox">
          <input
            type="checkbox"
            {...register("certifyChecked")}
            aria-label="Certify that all information is accurate"
          />
          <span>I certify that all information provided is accurate and complete to the best of my knowledge</span>
        </label>
        {errors.certifyChecked && (
          <small className="error-message" style={{ display: 'block', marginTop: '8px' }}>
            {errors.certifyChecked.message}
          </small>
        )}

        <p className="consent-text">
          By submitting this form, you agree to our terms and conditions. DNV will review your application and contact you within 2-3 business days.
        </p>

        <div className="download-buttons">
          <button type="button" className="btn-download" onClick={handleDownloadPDF}>
            Download as PDF
          </button>
          <button type="button" className="btn-download" onClick={handleExportCSV}>
            Export to CSV
          </button>
        </div>
      </div>
    </div>
  );
};
