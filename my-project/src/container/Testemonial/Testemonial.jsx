

import React from "react";

const testemonialData = [
  {
    id: 1,
    name: "John Doe",
    text: "This is an amazing service! Highly recommended.",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 2,
    name: "Yash Roy",
    text: "Learning here feels smooth and supportive.",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
  },
  {
    id: 3,
    name: "Robin Doe",
    text: "The tutors explain concepts clearly.",
    image: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    id: 4,
    name: "Vishesh Sharma",
    text: "The platform is simple and practical.",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
  },
  {
    id: 5,
    name: "Hony Doe",
    text: "One-on-one guidance is very helpful.",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
  },
  {
    id: 6,
    name: "Ranver Kumar",
    text: "Very helpful experience overall.",
    image: "https://randomuser.me/api/portraits/men/6.jpg",
  },
];

const Testemonial = () => {
  return (
    <div className="py-14 bg-gray-50 overflow-hidden">

      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-orange-500 font-semibold uppercase">
          Our Testimonial
        </h1>
        <p className="text-3xl font-bold">
          What our students say
        </p>
      </div>

      {/* Scroll Container */}
      <div className="relative overflow-hidden">
        
       <div className="flex gap-6 animate-scroll hover:[animation-play-state:paused]">
          
          {/* Duplicate data for infinite loop */}
          {[...testemonialData, ...testemonialData].map((item, index) => (
            <div
              key={index}
              className="min-w-[250px] bg-white p-6 rounded-xl shadow-md flex flex-col items-center text-center space-y-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-orange-400"
              />
              <h2 className="font-semibold">{item.name}</h2>
              <p className="text-sm text-gray-500">{item.text}</p>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Testemonial;