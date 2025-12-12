import React from "react";
import { FormInput } from "../FormInput";
import "./Step.css";

export const HealthcareOrg = ({ register, errors, watch, setValue }) => {
  const sameAsLegal = watch("sameAsLegal");
  
  React.useEffect(() => {
    if (sameAsLegal) {
      const legalName = watch("legalEntityName");
      setValue("dbaName", legalName,{ shouldValidate: true });
    }
  }, [sameAsLegal, watch, setValue]);

  return (
    <div className="step-container">
      
      <h2>Identify Healthcare Organization</h2>
      
      <FormInput 
        label="Legal Entity Name" 
        error={errors.legalEntityName}
        required
      >
        <input 
          id="legalEntityName" 
          type="text"
          placeholder="Enter legal entity name"
          {...register("legalEntityName")} 
        />
      </FormInput>

      <FormInput 
        label="Doing Business As (d/b/a) Name" 
        error={errors.dbaName}
        required
      >
        <input 
          id="dbaName" 
          type="text"
          placeholder="Enter DBA name"
          disabled={sameAsLegal}
          {...register("dbaName")} 
        />
      </FormInput>

      <FormInput error={errors.sameAsLegal}>
        <label className="checkbox-label">
          <input 
            id="sameAsLegal"
            type="checkbox" 
            {...register("sameAsLegal")} 
          />
          Same as Legal Entity Name
        </label>
      </FormInput>

      <h3>Primary Contact Information</h3>
      <p className="section-description">
        Primary contact receives all DNV Healthcare official communications
      </p>

      <div className="form-row">
        <FormInput label="First Name" error={errors.firstName} required>
          <input 
            id="firstName" 
            type="text" 
            placeholder="First name"
            {...register("firstName")} 
          />
        </FormInput>

        <FormInput label="Last Name" error={errors.lastName} required>
          <input 
            id="lastName" 
            type="text"
            placeholder="Last name" 
            {...register("lastName")} 
          />
        </FormInput>
      </div>

      <FormInput label="Title" error={errors.title} required>
        <input 
          id="title" 
          type="text"
          placeholder="Job title"
          {...register("title")} 
        />
      </FormInput>

 
      <div className="form-row">
        <FormInput label="Work Phone" error={errors.workPhone} required>
          <input 
            id="workPhone" 
            type="tel"
            placeholder="(555) 555-5555"
            {...register("workPhone")} 
          />
        </FormInput>

        <FormInput label="Cell Phone" error={errors.cellPhone}>
          <input 
            id="cellPhone" 
            type="tel"
            placeholder="(555) 555-5555"
            {...register("cellPhone")} 
          />
        </FormInput>
      </div>

      <FormInput label="Email" error={errors.email} required>
  <input 
    id="email" 
    type="email"
    placeholder="email@example.com"
    {...register("email")} 
  />
</FormInput>

<div className="email-verification">
  <button type="button" className="btn-verify">
    Send Verification Email
  </button>
  <span className="verification-badge not-verified">Not verified</span>
</div>
    </div>
  );
};