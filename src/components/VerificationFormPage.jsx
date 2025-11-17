// src/components/VerificationFormPage.jsx
import React, { useState } from "react";
import {
  CheckCircle,
  ArrowLeft,
  User,
  Home,
  Clock,
  Users,
  Phone,
  FileText,
  Camera
} from "lucide-react";

import InputField from "./InputField";
import FileUploadField from "./FileUploadField";

const VerificationFormPage = ({ onBack }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="p-10 neu-card max-w-xl w-full text-center">
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-gray-800">
          Verification Submitted
        </h1>
        <p className="text-gray-600 mt-3 mb-8">
          Your data has been submitted successfully.
        </p>

        <button
          onClick={onBack}
          className="neu-button px-6 py-2 font-semibold text-gray-800"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="p-8 neu-card max-w-4xl w-full">
      
      <button
        onClick={onBack}
        className="flex items-center text-blue-700 mb-6 hover:underline"
      >
        <ArrowLeft className="w-5 h-5 mr-2" /> Back
      </button>

      <h1 className="text-3xl font-extrabold text-gray-800 mb-4">
        Address Verification Form
      </h1>

      <form onSubmit={handleSubmit} className="space-y-10">

        {/* Candidate Info */}
        <div className="p-6 neu-soft">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            1. Candidate Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Name" id="candidateName">
              <User className="w-4 h-4 text-blue-500" />
            </InputField>

            <InputField label="Period of Stay" id="periodOfStay">
              <Clock className="w-4 h-4 text-blue-500" />
            </InputField>
          </div>

          <div className="mt-6">
            <label className="font-medium text-gray-700 flex items-center">
              <Home className="w-4 h-4 text-gray-500" />
              <span className="ml-2">Address</span>
              <span className="text-red-500 ml-1">*</span>
            </label>

            <textarea
              rows="3"
              className="neu-input w-full mt-3 px-4 py-2 text-gray-700 focus:outline-none"
              placeholder="Full address..."
            ></textarea>
          </div>

          <div className="mt-6">
            <label className="font-medium text-gray-700 flex items-center">
              <FileText className="w-4 h-4 text-gray-500" />
              <span className="ml-2">Type of Address</span>
              <span className="text-red-500 ml-1">*</span>
            </label>

            <select className="neu-input w-full mt-3 px-4 py-2 bg-transparent text-gray-700 focus:outline-none">
              <option value="">Select Address Type</option>
              <option>Owned</option>
              <option>Rented</option>
              <option>With Family</option>
              <option>Temporary</option>
            </select>
          </div>
        </div>

        {/* Verifier Info */}
        <div className="p-6 neu-soft">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            2. Verifier Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <InputField label="Verifier Name" id="verifierName">
              <User className="w-4 h-4 text-purple-500" />
            </InputField>

            <InputField label="Relationship" id="verifierRelationship">
              <Users className="w-4 h-4 text-purple-500" />
            </InputField>

            <InputField
              label="Contact Number"
              id="verifierContact"
              type="tel"
            >
              <Phone className="w-4 h-4 text-purple-500" />
            </InputField>
          </div>
        </div>

        {/* Uploads */}
        <div className="p-6 neu-soft">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            3. Photo Proofs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FileUploadField label="Selfie" id="selfie">
              <Camera className="w-4 h-4 text-red-500" />
            </FileUploadField>

            <FileUploadField label="House Door Photo" id="doorPhoto">
              <Camera className="w-4 h-4 text-red-500" />
            </FileUploadField>
          </div>
        </div>

        <button
          type="submit"
          className={`neu-button w-full py-3 text-lg font-semibold bg-primary-gradient text-white ${isSubmitting ? 'opacity-80 cursor-wait' : 'hover:brightness-110'}`}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Verification"}
        </button>
      </form>
    </div>
  );
};

export default VerificationFormPage;
