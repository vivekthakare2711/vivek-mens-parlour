import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { isAuthenticated, logoutAdmin, admin } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin');
  };

  return (
    <header className="bg-primary text-white shadow-lg">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold font-display text-secondary">
          💈 Vivek Mens Parlour
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:text-secondary transition">Home</Link>
          <Link to="/booking" className="hover:text-secondary transition">Book Appointment</Link>
          <Link to="/appointments" className="hover:text-secondary transition">My Appointments</Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-600">
              <span className="text-sm">{admin?.name}</span>
              <Link to="/admin/dashboard" className="hover:text-secondary transition">Dashboard</Link>
              <button
                onClick={handleLogout}
                className="btn-primary py-2 px-4 flex items-center gap-2"
              >
                <LogOut size={18} /> Logout
              </button>
            </div>
          ) : (
            <Link to="/admin" className="btn-primary py-2 px-4">Admin Login</Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-secondary"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 px-4 py-4 space-y-4">
          <Link to="/" className="block hover:text-secondary transition">Home</Link>
          <Link to="/booking" className="block hover:text-secondary transition">Book Appointment</Link>
          <Link to="/appointments" className="block hover:text-secondary transition">My Appointments</Link>
          {isAuthenticated ? (
            <>
              <Link to="/admin/dashboard" className="block hover:text-secondary transition">Dashboard</Link>
              <button
                onClick={handleLogout}
                className="w-full btn-primary py-2 text-left"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/admin" className="block btn-primary py-2 text-center">Admin Login</Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
