import React from 'react';

const MedicalTimeline = ({ timeline }) => {
  if (!timeline || timeline.length === 0) {
    return <p className="text-gray-500 italic">No medical history available for this patient yet.</p>;
  }

  return (
    <div className="relative border-l-2 border-blue-200 ml-3">
      {timeline.map((event, index) => (
        <div key={index} className="mb-8 ml-6">
          <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-8 ring-white">
            <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
          </span>
          <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900">
            {event.title || event.type.charAt(0).toUpperCase() + event.type.slice(1)}
          </h3>
          <time className="block mb-2 text-sm font-normal leading-none text-gray-400">
            {new Date(event.date).toLocaleDateString()}
          </time>
          <p className="mb-4 text-base font-normal text-gray-500">
            {event.description || JSON.stringify(event.data)}
          </p>
        </div>
      ))}
    </div>
  );
};

export default MedicalTimeline;
