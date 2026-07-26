import React from 'react';
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold font-display text-secondary mb-4">Vivek Mens Parlour</h3>
            <p className="text-gray-300 text-sm">
              Premium salon services for modern men. Experience the best grooming treatments in town.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-secondary transition">Home</a></li>
              <li><a href="#" className="hover:text-secondary transition">Services</a></li>
              <li><a href="#" className="hover:text-secondary transition">Booking</a></li>
              <li><a href="#" className="hover:text-secondary transition">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Hair Cut</li>
              <li>Beard Trim</li>
              <li>Hair Spa</li>
              <li>Facial</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} /> +91 XXXXX XXXXX
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} /> info@vivek.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} /> City, State
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">&copy; 2024 Vivek Mens Parlour. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="text-secondary hover:text-yellow-400 transition"><Facebook size={20} /></a>
            <a href="#" className="text-secondary hover:text-yellow-400 transition"><Instagram size={20} /></a>
            <a href="#" className="text-secondary hover:text-yellow-400 transition"><Twitter size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
