import React from "react";
import { FormInput } from "../FormInput";
import "./Step.css";

export const LeadershipContacts = ({ register, errors, watch, setValue }) => {
  const sameAsPrimaryCEO = watch("sameAsPrimaryCEO");
  const sameAsPrimaryDOQ = watch("sameAsPrimaryDOQ");
  const sameAsPrimaryInvoice = watch("sameAsPrimaryInvoice");


  React.useEffect(() => {
    if (sameAsPrimaryCEO) {
        setValue("ceoFirstName", watch("firstName"), { shouldValidate: true });
        setValue("ceoLastName", watch("lastName"), { shouldValidate: true });
        setValue("ceoPhone", watch("workPhone"), { shouldValidate: true });
        setValue("ceoEmail", watch("email"), { shouldValidate: true });
    }
  }, [sameAsPrimaryCEO, watch, setValue]);

  React.useEffect(() => {
    if (sameAsPrimaryDOQ) {
        setValue("doqFirstName", watch("firstName"), { shouldValidate: true });
        setValue("doqLastName", watch("lastName"), { shouldValidate: true });
        setValue("doqPhone", watch("workPhone"), { shouldValidate: true });
        setValue("doqEmail", watch("email"), { shouldValidate: true });
    }
  }, [sameAsPrimaryDOQ, watch, setValue]);

  React.useEffect(() => {
    if (sameAsPrimaryInvoice) {
        setValue("invoiceFirstName", watch("firstName"), { shouldValidate: true });
        setValue("invoiceLastName", watch("lastName"), { shouldValidate: true });
        setValue("invoicePhone", watch("workPhone"), { shouldValidate: true });
        setValue("invoiceEmail", watch("email"), { shouldValidate: true });
    }
  }, [sameAsPrimaryInvoice, watch, setValue]);

  return (
    <div className="step-container">
      <h2>Leadership Contacts</h2>
      
      <h3>Contact Information</h3>

      {/* Chief Executive Officer */}
      <div className="contact-section">
        <p className="contact-title">Chief Executive Officer (CEO)</p>
        
        <FormInput>
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              {...register("sameAsPrimaryCEO")} 
            />
            Same as Primary Contact entered in Step 1
          </label>
        </FormInput>

        <div className="form-row">
          <FormInput label="First Name" error={errors.ceoFirstName}>
            <input 
              id="ceoFirstName"
              type="text" 
              disabled={sameAsPrimaryCEO}
              {...register("ceoFirstName")} 
            />
          </FormInput>

          <FormInput label="Last Name" error={errors.ceoLastName}>
            <input 
              id="ceoLastName"
              type="text"
              disabled={sameAsPrimaryCEO}
              {...register("ceoLastName")} 
            />
          </FormInput>
        </div>

        <FormInput label="Phone" error={errors.ceoPhone}>
          <input 
            id="ceoPhone"
            type="tel"
            disabled={sameAsPrimaryCEO}
            {...register("ceoPhone")} 
          />
        </FormInput>

        <FormInput label="Email" error={errors.ceoEmail}>
          <input 
            id="ceoEmail"
            type="email"
            disabled={sameAsPrimaryCEO}
            {...register("ceoEmail")} 
          />
        </FormInput>
      </div>

      {/* Director of Quality */}
      <div className="contact-section">
        <p className="contact-title">Director of Quality</p>
        
        <FormInput>
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              {...register("sameAsPrimaryDOQ")} 
            />
            Same as Primary Contact entered in Step 1
          </label>
        </FormInput>

        <div className="form-row">
          <FormInput label="First Name" error={errors.doqFirstName}>
            <input 
              id="doqFirstName"
              type="text"
              disabled={sameAsPrimaryDOQ}
              {...register("doqFirstName")} 
            />
          </FormInput>

          <FormInput label="Last Name" error={errors.doqLastName}>
            <input 
              id="doqLastName"
              type="text"
              disabled={sameAsPrimaryDOQ}
              {...register("doqLastName")} 
            />
          </FormInput>
        </div>

        <FormInput label="Phone" error={errors.doqPhone}>
          <input 
            id="doqPhone"
            type="tel"
            disabled={sameAsPrimaryDOQ}
            {...register("doqPhone")} 
          />
        </FormInput>

        <FormInput label="Email" error={errors.doqEmail}>
          <input 
            id="doqEmail"
            type="email"
            disabled={sameAsPrimaryDOQ}
            {...register("doqEmail")} 
          />
        </FormInput>
      </div>

      {/* Invoicing Contact */}
      <div className="contact-section">
        <p className="contact-title">Invoicing Contact</p>
        
        <FormInput>
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              {...register("sameAsPrimaryInvoice")} 
            />
            Same as Primary Contact entered in Step 1
          </label>
        </FormInput>

        <div className="form-row">
          <FormInput label="First Name" error={errors.invoiceFirstName} required>
            <input 
              id="invoiceFirstName"
              type="text"
              disabled={sameAsPrimaryInvoice}
              {...register("invoiceFirstName")} 
            />
          </FormInput>

          <FormInput label="Last Name" error={errors.invoiceLastName} required>
            <input 
              id="invoiceLastName"
              type="text"
              disabled={sameAsPrimaryInvoice}
              {...register("invoiceLastName")} 
            />
          </FormInput>
        </div>

        <FormInput label="Phone" error={errors.invoicePhone} required>
          <input 
            id="invoicePhone"
            type="tel"
            disabled={sameAsPrimaryInvoice}
            {...register("invoicePhone")} 
          />
        </FormInput>

        <FormInput label="Email" error={errors.invoiceEmail} required>
          <input 
            id="invoiceEmail"
            type="email"
            disabled={sameAsPrimaryInvoice}
            {...register("invoiceEmail")} 
          />
        </FormInput>
      </div>

      {/* Billing Address */}
      <h3>Billing Address</h3>
      
      <FormInput label="Street Address" error={errors.billingStreet} required>
        <input 
          id="billingStreet"
          type="text"
          {...register("billingStreet")} 
        />
      </FormInput>

      <div className="form-row-three">
        <FormInput label="City" error={errors.billingCity} required>
          <input 
            id="billingCity"
            type="text"
            {...register("billingCity")} 
          />
        </FormInput>

        <FormInput label="State" error={errors.billingState} required>
          <select id="billingState" {...register("billingState")}>
            <option value="">Select State</option>
            <option value="AL">Alabama</option>
            <option value="AK">Alaska</option>
            <option value="AZ">Arizona</option>
            <option value="CA">California</option>
            <option value="NY">New York</option>
            {/* Add more states */}
          </select>
        </FormInput>

        <FormInput label="ZIP Code" error={errors.billingZip} required>
          <input 
            id="billingZip"
            type="text"
            {...register("billingZip")} 
          />
        </FormInput>
      </div>
    </div>
  );
};