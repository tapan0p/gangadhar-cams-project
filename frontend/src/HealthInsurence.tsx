import InsuranceForm from "./InsuranceForm";

const HealthInsurence = () => {
    const companyName:string = 'CAMS digital insurence';
  return (
    <div className="min-h-screen bg-gray-50 py-0 px-0 flex justify-center">
      <div className="w-full bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Health Insurance
        </h1>
        <h2 className="text-xl text-gray-600 mb-6">
          Protect Your Health, Secure Your Future
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          At <strong>{companyName}</strong>, we know that medical
          emergencies can happen without warning and bring unexpected financial
          burdens. Our <strong>Health Insurance Plans</strong> provide
          comprehensive coverage for hospitalization, treatments, and preventive
          care, ensuring you and your family receive the best medical support
          without worrying about costs.
        </p>

        {/* Coverage Options */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Coverage Options
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-5 bg-green-50 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Individual Health Insurance
              </h3>
              <p className="text-gray-700">
                Covers medical expenses for a single person, including
                hospitalization, medicines, diagnostic tests, and surgeries.
              </p>
            </div>
            <div className="p-5 bg-green-50 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Family Floater Health Insurance
              </h3>
              <p className="text-gray-700">
                One plan that covers your entire family under a shared sum
                insured, offering cost-effective protection.
              </p>
            </div>
            <div className="p-5 bg-green-50 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Critical Illness Cover
              </h3>
              <p className="text-gray-700">
                Provides a lump-sum payout upon diagnosis of serious illnesses
                like cancer, stroke, or heart disease.
              </p>
            </div>
            <div className="p-5 bg-green-50 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Senior Citizen Health Insurance
              </h3>
              <p className="text-gray-700">
                Tailored plans for individuals aged 60+, offering higher
                coverage for age-related medical needs.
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
              <strong>Maternity &amp; Newborn Cover</strong> – Expenses related
              to childbirth and infant care.
            </li>
            <li>
              <strong>Personal Accident Cover</strong> – Compensation for
              accidental injury or death.
            </li>
            <li>
              <strong>Daily Hospital Cash</strong> – Daily allowance for
              incidental hospital expenses.
            </li>
            <li>
              <strong>OPD &amp; Dental Cover</strong> – Consultation, pharmacy,
              and dental treatments.
            </li>
            <li>
              <strong>International Coverage</strong> – Health protection during
              overseas travel.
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
              ✔ <strong>Cashless hospitalization</strong> at a wide network of
              partner hospitals.
            </li>
            <li>
              ✔ <strong>Pre &amp; post-hospitalization coverage</strong> for
              expenses before and after treatment.
            </li>
            <li>
              ✔ <strong>Tax benefits</strong> under Section 80D of the Income
              Tax Act.
            </li>
            <li>
              ✔ <strong>No Claim Bonus (NCB)</strong> – Increased sum insured
              for every claim-free year.
            </li>
            <li>
              ✔ <strong>Wellness &amp; preventive care benefits</strong> like
              health check-ups and teleconsultations.
            </li>
          </ul>
        </section>

        {/* Eligibility */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Eligibility
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Available for individuals, families, and senior citizens.</li>
            <li>
              Requires identity proof, age proof, and basic health declarations
              (medical tests may apply for higher ages).
            </li>
          </ul>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Get Covered Today
          </h2>
          <p className="text-gray-700 mb-6">
            Safeguard your health and secure your finances with{" "}
            <strong>{companyName}</strong>.
          </p>
          <button className="px-6 py-3 bg-green-600 text-white font-medium rounded-xl shadow hover:bg-green-700 transition">
            Request a Health Quote
          </button>
        </section>
      </div>
    </div>
  );
};

export default HealthInsurence;
