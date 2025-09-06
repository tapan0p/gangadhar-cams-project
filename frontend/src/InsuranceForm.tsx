import React, { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

// Define interfaces for form data
interface FormData {
  customerName: string;
  customerAge: string;
  customerGender: string;
  customerIncome: string;
  customerOccupation: string;
  insuranceType: string;
  vehicleType: string;
}

// Form Component
interface InsuranceFormProps {
  onSubmit: (data: FormData) => void;
}

const InsuranceForm: React.FC<InsuranceFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    customerName: "",
    customerAge: "",
    customerGender: "",
    customerIncome: "",
    customerOccupation: "",
    insuranceType: "",
    vehicleType: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Customer Name */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">
          Full Name *
        </label>
        <input
          type="text"
          name="customerName"
          value={formData.customerName}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
        />
      </div>

      {/* Customer Age */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">Age *</label>
        <input
          type="number"
          name="customerAge"
          value={formData.customerAge}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
        />
      </div>

      {/* Customer Gender */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">
          Gender *
        </label>
        <select
          name="customerGender"
          value={formData.customerGender}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Customer Income */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">
          Annual Income (USD) *
        </label>
        <input
          type="number"
          name="customerIncome"
          value={formData.customerIncome}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
        />
      </div>

      {/* Customer Occupation */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">
          Occupation *
        </label>
        <input
          type="text"
          name="customerOccupation"
          value={formData.customerOccupation}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
        />
      </div>

      {/* Insurance Type */}
      <div>
        <label className="block text-gray-700 font-medium mb-2">
          Insurance Type *
        </label>
        <select
          name="insuranceType"
          value={formData.insuranceType}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
        >
          <option value="">Select Insurance Type</option>
          <option value="Life Insurance">Life Insurance</option>
          <option value="Vehicle Insurance">Vehicle Insurance</option>
          <option value="Health Insurance">Health Insurance</option>
        </select>
      </div>

      {/* Vehicle Type - Only show when Vehicle Insurance is selected */}
      {formData.insuranceType === "Vehicle Insurance" && (
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Vehicle Type *
          </label>
          <select
            name="vehicleType"
            value={formData.vehicleType}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
          >
            <option value="">Select Vehicle Type</option>
            <option value="Car">Car</option>
            <option value="Two-Wheeler">Two-Wheeler</option>
            <option value="Commercial">Commercial</option>
          </select>
        </div>
      )}

      {/* Submit Button */}
      <div
        className={`text-center ${
          formData.insuranceType === "Vehicle Insurance" ? "md:col-span-2" : ""
        }`}
      >
        <button
          type="submit"
          onClick={handleFormSubmit}
          className="px-6 py-3 bg-yellow-500 text-white font-medium rounded-xl shadow hover:bg-yellow-600 transition"
        >
          Submit Request
        </button>
      </div>
    </div>
  );
};

export default InsuranceForm;