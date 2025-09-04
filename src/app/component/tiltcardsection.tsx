// components/TiltCardSection.tsx

"use client";

import TiltCard from "@/app/component/tiltcard";


export default function TiltCardSection() {
  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-white text-3xl font-bold mb-8 text-center">
          Explore Our Features
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
          <TiltCard
            title="Premium Feature"
            description="Experience smooth interactive tilt."
            gradient="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500"
          />
          <TiltCard
            title="Fast Performance"
            description="Optimized for Next.js apps."
            gradient="bg-gradient-to-br from-blue-500 via-cyan-500 to-green-500"
          />
          <TiltCard
            title="Creative Design"
            description="Stand out with modern styles."
            gradient="bg-gradient-to-br from-red-500 via-pink-500 to-yellow-500"
          />
          <TiltCard
            title="Interactive UX"
            description="Engage users with effects."
            gradient="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500"
          />
        </div>
      </div>
    </section>
  );
}
