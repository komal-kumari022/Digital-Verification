// src/components/InputField.jsx
import React from "react";

const InputField = ({ label, id, type = "text", children, required = true }) => (
  <div className="flex flex-col space-y-2">
    <label className="text-sm font-medium text-gray-700 flex items-center">
      {children}
      <span className="ml-2">{label}</span>
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>

    <input
      type={type}
      id={id}
      className="neu-input px-4 py-2 w-full text-gray-700 focus:outline-none"
      placeholder={`Enter ${label}`}
      required={required}
    />
  </div>
);

export default InputField;
