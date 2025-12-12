import React from "react";
import { FormInput } from "../FormInput";
import "./Step.css";

export const FacilityDetails = ({ register, errors, watch }) => {
  const facilityTypeValue = watch("facilityType");

  return (
    <div className="step-container">
      <h2 className="setp-heading">Facility Details</h2>

      <div className="facility-section">
        <h3>Facility and Organization Type</h3>

        <div className="field-label">Facility Type</div>

        <div className="radio-group">
          <FormInput>
            <label className="radio-label">
              <input
                type="radio"
                value="short-term"
                {...register("facilityType")}
                checked={facilityTypeValue === "short-term"}
              />
              Short-Term Acute Care
            </label>
          </FormInput>

          <FormInput>
            <label className="radio-label">
              <input
                type="radio"
                value="long-term"
                {...register("facilityType")}
                checked={facilityTypeValue === "long-term"}
              />
              Long-Term Acute Care
            </label>
          </FormInput>

          <FormInput>
            <label className="radio-label">
              <input
                type="radio"
                value="critical-access"
                {...register("facilityType")}
                checked={facilityTypeValue === "critical-access"}
              />
              Critical Access
            </label>
          </FormInput>

          <FormInput>
            <label className="radio-label">
              <input
                type="radio"
                value="childrens"
                {...register("facilityType")}
                checked={facilityTypeValue === "childrens"}
              />
              Children's
            </label>
          </FormInput>

          <FormInput>
            <label className="radio-label">
              <input
                type="radio"
                value="psychiatric"
                {...register("facilityType")}
                checked={facilityTypeValue === "psychiatric"}
              />
              Free-Standing Psychiatric
            </label>
          </FormInput>

          <FormInput>
            <label className="radio-label">
              <input
                type="radio"
                value="other"
                {...register("facilityType")}
                checked={facilityTypeValue === "other"}
              />
              Other
            </label>
          </FormInput>
        </div>
        
        {errors.facilityType && (
          <small className="error-message">{errors.facilityType.message}</small>
        )}
      </div>
    </div>
  );
};
