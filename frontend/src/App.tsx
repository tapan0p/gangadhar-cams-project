import { useNavigate } from "react-router-dom";

type Plan = {
  id: number;
  title: string;
  description: string;
  color: string;
};



const ShowPlans = (plans: Plan[], handleChoosePlan: (plan: Plan) => void) => {
  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Welcome! Choose the best insurance plan for your needs.
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {plans.map((plan: Plan) => (
          <div
            key={plan.title}
            className={`${plan.color} rounded-2xl shadow-lg p-6 hover:shadow-xl transition`}
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {plan.title}
            </h2>
            <p className="text-gray-700 mb-4">{plan.description}</p>
            <button
              onClick={() => handleChoosePlan(plan)}
              className="px-4 py-2 bg-gray-800 text-white rounded-xl hover:bg-gray-700"
            >
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

function App() {
  const navigate = useNavigate();

  const plans: Plan[] = [
    {
      id: 1,
      title: "Life Insurance",
      description:
        "Protect your family’s future with our flexible life coverage options.",
      color: "bg-blue-100",
    },
    {
      id: 2,
      title: "Health Insurance",
      description:
        "Stay secure with comprehensive health coverage for medical expenses.",
      color: "bg-green-100",
    },
    {
      id: 3,
      title: "Vehicle Insurance",
      description:
        "Drive with peace of mind knowing your vehicle is protected.",
      color: "bg-yellow-100",
    },
  ];

  const handleChoosePlan = (plan: Plan) => {
    
    if(plan.id==1){
      navigate('/lifeinsurence')
    }
    else if(plan.id==2){
      navigate('/healthinsurence')
    }
    else if(plan.id==3){
      navigate('/vehicalinsurence')
    }
    
  };

  return <>{ShowPlans(plans, handleChoosePlan)}</>;
}

export default App;
