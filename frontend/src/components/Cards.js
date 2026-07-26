import React from 'react';
import { Star, MapPin, Award } from 'lucide-react';

const ServiceCard = ({ service }) => {
  return (
    <div className="card bg-white rounded-xl shadow-lg p-6 transform transition hover:shadow-2xl hover:scale-105">
      <div className="mb-4">
        <div className="w-12 h-12 bg-secondary bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
          <span className="text-2xl">✂️</span>
        </div>
      </div>
      <h3 className="text-xl font-bold font-display mb-2">{service.name}</h3>
      {service.description && (
        <p className="text-gray-600 text-sm mb-4">{service.description}</p>
      )}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-2xl font-bold text-secondary">₹{service.price}</p>
          <p className="text-sm text-gray-500">{service.duration} min</p>
        </div>
        <button className="btn-primary py-2 px-4 text-sm">
          Book Now
        </button>
      </div>
    </div>
  );
};

const ReviewCard = ({ review }) => {
  return (
    <div className="card bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-lg">{review.name}</h4>
          <div className="flex gap-1 text-yellow-400">
            {[...Array(review.rating)].map((_, i) => (
              <Star key={i} size={16} fill="currentColor" />
            ))}
          </div>
        </div>
        <Award size={20} className="text-secondary" />
      </div>
      <p className="text-gray-600 text-sm italic">"{review.comment}"</p>
    </div>
  );
};

export { ServiceCard, ReviewCard };
