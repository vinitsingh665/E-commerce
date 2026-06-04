import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/auth');
  };

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="brand">
          <span className="brand-highlight">Luxe</span>Tech
        </Link>
        
        <div className="nav-actions">
          {token ? (
            <>
              <div className="user-greeting">
                <User size={18} />
                <span>{user?.name}</span>
              </div>
              <button className="cart-btn">
                <ShoppingCart size={20} />
                <span className="cart-badge">0</span>
              </button>
              <button onClick={handleLogout} className="logout-btn" title="Logout">
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <Link to="/auth" className="btn-primary">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
