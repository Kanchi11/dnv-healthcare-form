import React from "react";
import "./FormInput.css";

export const FormInput = ({ children, label, error, required = false }) => {
  const id = getChildId(children);
  
  return (
    <div className="field-wrapper">
      <label htmlFor={id}>
        {label}
        {required && <span className="required">*</span>}
      </label>
      {children}
      {error && <small className="error-message">{error.message}</small>}
    </div>
  );
};

const getChildId = (children) => {
  const child = React.Children.only(children);
  if ("id" in child?.props) {
    return child.props.id;
  }
};