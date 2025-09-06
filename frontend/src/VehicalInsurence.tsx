import React from "react";
import InsuranceForm from "./InsuranceForm";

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

// Main Component
const VehicleInsurance: React.FC = () => {
  const companyName: string = "CAMS Digital Insurance";

  const handleSubmit = (formData: FormData) => {
    console.log("Form submitted: ", formData);
    alert("Your request has been submitted! We will contact you soon.");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-0 px-0">
      <div className="mx-auto bg-white rounded-2xl shadow-lg p-5">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Vehicle Insurance
        </h1>
        <h2 className="text-xl text-gray-600 mb-6">
          Comprehensive Protection for Your Vehicle
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          At <strong>{companyName}</strong>, we provide reliable{" "}
          <strong>Vehicle Insurance solutions</strong> designed to protect you,
          your passengers, and your vehicle from financial losses arising out of
          accidents, theft, or unforeseen events. Our policies ensure compliance
          with legal requirements while offering peace of mind every time you
          drive.
        </p>

        {/* Coverage Options */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Coverage Options
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-5 bg-yellow-50 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Third-Party Liability (Mandatory)
              </h3>
              <p className="text-gray-700">
                Covers legal and financial liabilities for damages or injuries
                caused to third parties by your vehicle.
              </p>
            </div>
            <div className="p-5 bg-yellow-50 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">Own Damage Cover</h3>
              <p className="text-gray-700">
                Protects against loss or damage to your vehicle due to accidents,
                fire, theft, or natural calamities.
              </p>
            </div>
            <div className="p-5 bg-yellow-50 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Comprehensive Policy
              </h3>
              <p className="text-gray-700">
                A complete package combining third-party liability and own damage
                protection, with the option to enhance coverage through add-ons.
              </p>
            </div>
          </div>
        </section>

        {/* Add-On Covers */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Add-On Covers (Optional)
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              <strong>Zero Depreciation Cover</strong> – Full claim settlement
              without depreciation deductions.
            </li>
            <li>
              <strong>Engine & Gearbox Protection</strong> – Coverage for costly
              repairs due to water damage or oil leakage.
            </li>
            <li>
              <strong>Roadside Assistance</strong> – 24/7 support for towing,
              breakdowns, and emergencies.
            </li>
            <li>
              <strong>Personal Accident Cover</strong> – Financial protection for
              the owner-driver in case of injury or death.
            </li>
            <li>
              <strong>No Claim Bonus (NCB) Protection</strong> – Retain your
              discount even after making a claim.
            </li>
          </ul>
        </section>

        {/* Key Benefits */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Key Benefits
          </h2>
          <ul className="grid md:grid-cols-2 gap-3 text-gray-700">
            <li>
              ✔ Nationwide <strong>cashless repair network</strong> at authorized
              garages.
            </li>
            <li>
              ✔ <strong>Fast and transparent claim settlements</strong> with
              minimal documentation.
            </li>
            <li>
              ✔ <strong>Affordable premiums</strong> with flexible plan options.
            </li>
            <li>
              ✔ <strong>24/7 customer assistance</strong> for guidance and
              emergency support.
            </li>
          </ul>
        </section>

        {/* Eligibility */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Eligibility
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              Available for{" "}
              <strong>private cars, two-wheelers, and commercial vehicles</strong>.
            </li>
            <li>
              Requires Registration Certificate (RC), valid Driving License, and
              existing insurance details (for renewals).
            </li>
          </ul>
        </section>

        {/* Quote Request Form */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Request an Insurance Quote
          </h2>
          <p className="text-gray-600 mb-6">
            Please provide your details and insurance requirements, and our team
            will get back to you with a personalized quote.
          </p>
          <InsuranceForm onSubmit={handleSubmit} />
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Get Covered Today
          </h2>
          <p className="text-gray-700 mb-6">
            Safeguard your vehicle and drive worry-free with{" "}
            <strong>{companyName}</strong>.
          </p>
        </section>
      </div>
    </div>
  );
};

export default VehicleInsurance;