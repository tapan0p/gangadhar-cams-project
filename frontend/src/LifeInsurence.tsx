const LifeInsurence = () => {
    const companyName:string = 'CAMS digital insurence';
  return (
    <div className="min-h-screen bg-gray-50 py-0 px-0 flex justify-center">
      <div className="w-full bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Life Insurance
        </h1>
        <h2 className="text-xl text-gray-600 mb-6">
          Secure Your Family’s Future
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          At <strong>{companyName}</strong>, we believe that your loved
          ones deserve financial security, even in your absence. Our{" "}
          <strong>Life Insurance Plans</strong> are designed to provide peace of
          mind by ensuring that your family is financially protected against
          life’s uncertainties.
        </p>

        {/* Coverage Options */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Coverage Options
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-5 bg-blue-50 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">Term Life Insurance</h3>
              <p className="text-gray-700">
                Affordable coverage that pays a lump-sum benefit to your family
                in case of your unfortunate demise during the policy term.
              </p>
            </div>
            <div className="p-5 bg-blue-50 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Whole Life Insurance
              </h3>
              <p className="text-gray-700">
                Lifetime protection with guaranteed benefits, ensuring financial
                stability for your loved ones.
              </p>
            </div>
            <div className="p-5 bg-blue-50 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">Endowment Plans</h3>
              <p className="text-gray-700">
                Provides life coverage along with savings benefits, offering a
                lump-sum payout at maturity or to beneficiaries in case of
                death.
              </p>
            </div>
            <div className="p-5 bg-blue-50 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">
                Unit-Linked Insurance Plans (ULIPs)
              </h3>
              <p className="text-gray-700">
                Combines life cover with investment opportunities in equity or
                debt funds.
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
              <strong>Accidental Death Benefit Rider</strong> – Extra payout if
              death occurs due to an accident.
            </li>
            <li>
              <strong>Critical Illness Rider</strong> – Lump-sum payout on
              diagnosis of major illnesses.
            </li>
            <li>
              <strong>Waiver of Premium Rider</strong> – Premiums waived if the
              insured suffers disability or critical illness.
            </li>
            <li>
              <strong>Income Benefit Rider</strong> – Provides regular income
              support to dependents after death.
            </li>
          </ul>
        </section>

        {/* Key Benefits */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Key Benefits
          </h2>
          <ul className="grid md:grid-cols-2 gap-3 text-gray-700">
            <li>✔ <strong>Financial protection</strong> for your family’s future needs.</li>
            <li>✔ <strong>Flexible premium options</strong> – monthly, quarterly, or annual.</li>
            <li>✔ <strong>Tax benefits</strong> under Section 80C and 10(10D).</li>
            <li>✔ <strong>Wealth creation</strong> through savings or investment-linked plans.</li>
            <li>✔ <strong>Peace of mind</strong> knowing your dependents are secure.</li>
          </ul>
        </section>

        {/* Eligibility */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Eligibility
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>
              Available for individuals aged <strong>18 to 65 years</strong>.
            </li>
            <li>
              Requires identity proof, age proof, and basic health declarations
              (medical tests may apply for higher cover amounts).
            </li>
          </ul>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Get Covered Today
          </h2>
          <p className="text-gray-700 mb-6">
            Ensure a secure tomorrow for your loved ones with{" "}
            <strong>{companyName}</strong>.
          </p>
          <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl shadow hover:bg-blue-700 transition">
            Request a Quote
          </button>
        </section>
      </div>
    </div>
  );
};

export default LifeInsurence;
