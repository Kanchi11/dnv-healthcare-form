import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
  step5Schema,
  step6Schema,
  completeFormSchema,
} from "../schemas/formSchema";
import { ProgressBar } from "./ProgressBar";
import { HealthcareOrg } from "./steps/HealthcareOrg";
import { FacilityDetails } from "./steps/FacilityDetails";
import { LeadershipContacts } from "./steps/LeadershipContacts";
import { SiteInformation } from "./steps/SiteInformation";
import { ServicesCertifications } from "./steps/ServicesCertifications";
import { ReviewSubmit } from "./steps/ReviewSubmit";
import "./MultiStepForm.css";

const MultiStepForm = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const { register, handleSubmit, watch, setValue, trigger, formState: { errors } } = useForm({
    mode: "onChange",
    resolver: zodResolver(completeFormSchema),
    defaultValues: {
      // Step 1
      legalEntityName: "",
      dbaName: "",
      sameAsLegal: false,
      firstName: "",
      lastName: "",
      title: "",
      workPhone: "",
      cellPhone: "",
      email: "",
      emailVerified: false,
      
      // Step 2
      facilityType: "",
      
      // Step 3
      sameAsPrimaryCEO: false,
      ceoFirstName: "",
      ceoLastName: "",
      ceoPhone: "",
      ceoEmail: "",
      sameAsPrimaryDOQ: false,
      doqFirstName: "",
      doqLastName: "",
      doqPhone: "",
      doqEmail: "",
      sameAsPrimaryInvoice: false,
      invoiceFirstName: "",
      invoiceLastName: "",
      invoiceTitle: "",
      invoicePhone: "",
      invoiceEmail: "",
      billingStreet: "",
      billingCity: "",
      billingState: "",
      billingZip: "",
      
      // Step 4
      locationChoice: null,
      facilityName: "",
      singleLocationStreet: "",
      singleLocationCity: "",
      singleLocationState: "",
      singleLocationZip: "",
      uploadedFiles: [],
      
      // Step 5
      selectedServices: [],
      selectedStandards: [],
      expirationDate: "",
      applicationDate: "",
      thrombolyticDates: [],
      thrombectomyDates: [],
      
      // Step 6
      certifyChecked: false,
    },
  });

  const getStepSchema = (step) => {
    switch (step) {
      case 1: return step1Schema;
      case 2: return step2Schema;
      case 3: return step3Schema;
      case 4: return step4Schema;
      case 5: return step5Schema;
      case 6: return step6Schema;
      default: return null;
    }
  };

  const validateStep = async (step) => {
    const schema = getStepSchema(step);
    if (!schema) return true;

    const formData = watch();
    
    try {
      await schema.parseAsync(formData);
      return true;
    } catch (error) {
      const stepFields = getStepFields(step);
      await trigger(stepFields);
      
      // Scroll to first error
      setTimeout(() => {
        const firstError = document.querySelector('.error-message');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
      
      return false;
    }
  };

  const getStepFields = (step) => {
    switch (step) {
      case 1:
        return ["legalEntityName", "dbaName", "firstName", "lastName", "title", "workPhone", "cellPhone", "email"];
      case 2:
        return ["facilityType"];
      case 3:
        return ["sameAsPrimaryCEO", "ceoFirstName", "ceoLastName", "ceoPhone", "ceoEmail",
                "sameAsPrimaryDOQ", "doqFirstName", "doqLastName", "doqPhone", "doqEmail",
                "sameAsPrimaryInvoice", "invoiceFirstName", "invoiceLastName", "invoiceTitle", 
                "invoicePhone", "invoiceEmail", "billingStreet", "billingCity", "billingState", "billingZip"];
      case 4:
        return ["locationChoice", "facilityName", "singleLocationStreet", "singleLocationCity", 
                "singleLocationState", "singleLocationZip"];
      case 5:
        return ["selectedServices", "selectedStandards", "expirationDate", "applicationDate", 
                "thrombolyticDates", "thrombectomyDates"];
      case 6:
        return ["certifyChecked"];
      default:
        return [];
    }
  };

  const nextStep = async () => {
    const isValid = await validateStep(currentStep);
    if (isValid && currentStep < 6) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSave = () => {
    const formData = watch();
    if (process.env.NODE_ENV === 'development') {
      console.log("=== FORM SAVED ===");
      console.log(formData);
    }
    // Here you would typically save to localStorage or backend
    localStorage.setItem('dnv-form-data', JSON.stringify(formData));
    alert("Form progress saved!");
  };

  const onSubmit = (data) => {
    if (process.env.NODE_ENV === 'development') {
      console.log("===========================================");
      console.log("FORM SUBMISSION - COMPLETE PAYLOAD");
      console.log("===========================================");
      console.log(data);
      console.log("===========================================");
    }
    
    alert("Form submitted successfully! Check the console for the complete payload.");
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <HealthcareOrg register={register} errors={errors} watch={watch} setValue={setValue} />;
      case 2:
        return <FacilityDetails register={register} errors={errors} watch={watch} setValue={setValue} />;
      case 3:
        return <LeadershipContacts register={register} errors={errors} watch={watch} setValue={setValue} />;
      case 4:
        return <SiteInformation register={register} errors={errors} watch={watch} setValue={setValue} />;
      case 5:
        return <ServicesCertifications register={register} errors={errors} watch={watch} setValue={setValue} />;
      case 6:
        return <ReviewSubmit watch={watch} register={register} errors={errors} setCurrentStep={setCurrentStep} />;
      default:
        return null;
    }
  };

  return (
    <div className="multi-step-form">
      {/* Header */}
      <div className="form-header">
        <h1>DNV Healthcare</h1>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: '#4a90e2',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          fontSize: '14px',
          color: 'white'
        }}>KM</div>
      </div>

      {/* Progress Bar  */}
      <ProgressBar currentStep={currentStep} totalSteps={6} />

      {/* WHITE FORM CONTAINER */}
      <div className="form-content">
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Step Content */}
          {renderStep()}

          {/* Navigation Buttons */}
          <div className="form-navigation">
            <div className="left-buttons">
              <button 
                type="button" 
                onClick={prevStep}
                disabled={currentStep === 1}
                className="btn-secondary"
                aria-label="Go to previous step"
              >
                Previous
              </button>
            </div>

            <div className="right-buttons">
              <button 
                type="button" 
                onClick={handleSave}
                className="btn-secondary"
                aria-label="Save form progress"
              >
                Save
              </button>

              {currentStep < 6 ? (
                <button 
                  type="button" 
                  onClick={nextStep}
                  className="btn-primary"
                  aria-label="Continue to next step"
                >
                  Continue
                </button>
              ) : (
                <button 
                  type="submit"
                  className="btn-primary"
                  aria-label="Submit application"
                >
                  Submit Application
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      {/* Support Chat Button */}
      <button className="support-chat-btn" aria-label="Open support chat">
        <span>💬</span> Support Chat
      </button>
    </div>
  );
};

export { MultiStepForm };
