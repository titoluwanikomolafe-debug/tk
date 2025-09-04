// app/components/PricingTable.tsx
"use client";

import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "$9/mo",
    features: ["1 Project", "Basic Support", "Email Access"],
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29/mo",
    features: ["5 Projects", "Priority Support", "Analytics Dashboard"],
    highlight: true, // Highlight this plan
  },
  {
    name: "Business",
    price: "$59/mo",
    features: ["Unlimited Projects", "24/7 Support", "Team Collaboration"],
    highlight: false,
  },
  {
    name: "Enterprise",
    price: "$99/mo",
    features: ["Custom Solutions", "Dedicated Manager", "Unlimited Users"],
    highlight: false,
  },
];

export default function PricingTable() {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800">
          Choose Your Plan
        </h2>
        <p className="text-gray-600 mt-2">
          Flexible pricing for every stage of your journey
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className={`rounded-2xl shadow-md p-6 flex flex-col items-center transition-all duration-300
              ${
                plan.highlight
                  ? "bg-white border-2 border-indigo-500 shadow-lg"
                  : "bg-white border"
              }`}
          >
            {plan.highlight && (
              <span className="px-3 py-1 text-sm bg-indigo-100 text-indigo-600 rounded-full mb-3">
                Popular
              </span>
            )}
            <h3 className="text-xl font-semibold text-gray-800">{plan.name}</h3>
            <p className="text-3xl font-bold text-indigo-600 mt-2">
              {plan.price}
            </p>

            <ul className="mt-6 space-y-3 text-gray-600">
              {plan.features.map((feature, j) => (
                <li key={j} className="flex items-center gap-2">
                  ✅ {feature}
                </li>
              ))}
            </ul>

            <button
              className={`mt-8 px-6 py-2 rounded-xl font-medium transition 
                ${
                  plan.highlight
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
            >
              Buy Now
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}