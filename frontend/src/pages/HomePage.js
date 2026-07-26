import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Award, Users, Star } from 'lucide-react';
import { ServiceCard, ReviewCard } from '../components/Cards';
import { LoadingSpinner } from '../components/StateComponents';
import { serviceAPI } from '../services/api';

const HomePage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await serviceAPI.getAllServices();
      setServices(response.data.services);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const hairstyles = [
    { name: 'Fade Cut', emoji: '✂️' },
    { name: 'French Crop', emoji: '💇' },
    { name: 'Pompadour', emoji: '💆' },
    { name: 'Crew Cut', emoji: '✂️' },
    { name: 'Buzz Cut', emoji: '💈' },
    { name: 'Undercut', emoji: '💇' }
  ];

  const reviews = [
    {
      name: 'Rajesh Kumar',
      rating: 5,
      comment: 'Outstanding service! The barber is very skilled and professional.'
    },
    {
      name: 'Amit Patel',
      rating: 5,
      comment: 'Amazing experience. Highly recommended for quality grooming.'
    },
    {
      name: 'Vikram Singh',
      rating: 5,
      comment: 'Best salon in the city. Clean environment and excellent staff.'
    },
    {
      name: 'Rohan Sharma',
      rating: 5,
      comment: 'Perfect haircut and friendly service. Will definitely come back!'
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary via-gray-800 to-primary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeIn">
              <h1 className="text-5xl md:text-6xl font-bold font-display mb-6 leading-tight">
                Premium Grooming for Modern Men
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Experience the finest salon services with skilled professionals and world-class amenities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/booking" className="btn-primary py-4 px-8 text-lg flex items-center justify-center gap-2">
                  Book Now <ArrowRight size={20} />
                </Link>
                <button className="btn-outline py-4 px-8 text-lg">
                  Learn More
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-secondary to-yellow-600 rounded-2xl opacity-20 absolute inset-0 transform rotate-3"></div>
              <div className="relative z-10 text-center">
                <div className="text-9xl mb-4">💈</div>
                <p className="text-2xl font-bold text-secondary">Your Style, Our Passion</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-display mb-4">Our Premium Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose from our wide range of professional grooming services, each designed to make you look and feel your best.
            </p>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map(service => (
                <ServiceCard key={service._id} service={service} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-secondary" size={32} />
              </div>
              <h3 className="text-2xl font-bold font-display mb-2">Quick Appointments</h3>
              <p className="text-gray-600">Book your slot in seconds with our easy online booking system.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-secondary" size={32} />
              </div>
              <h3 className="text-2xl font-bold font-display mb-2">Expert Barbers</h3>
              <p className="text-gray-600">Highly trained and experienced professionals dedicated to perfection.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-secondary" size={32} />
              </div>
              <h3 className="text-2xl font-bold font-display mb-2">Trusted by Thousands</h3>
              <p className="text-gray-600">Join our community of satisfied customers and experience excellence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hairstyles Gallery */}
      <section className="py-16 bg-light">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold font-display mb-12 text-center">Trending Hairstyles</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {hairstyles.map((style, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition transform hover:scale-105"
              >
                <div className="text-5xl mb-3">{style.emoji}</div>
                <p className="font-semibold text-gray-800">{style.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-display mb-4">Customer Reviews</h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={24} className="text-yellow-400" fill="currentColor" />
              ))}
              <span className="text-xl font-bold ml-2">4.9/5 (500+ reviews)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review, index) => (
              <ReviewCard key={index} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold font-display text-white mb-6">Ready for Your Perfect Look?</h2>
          <p className="text-xl text-white text-opacity-90 mb-8 max-w-2xl mx-auto">
            Book your appointment now and experience premium grooming like never before.
          </p>
          <Link to="/booking" className="btn-primary py-4 px-10 text-lg inline-flex items-center gap-2">
            Book Your Appointment <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
