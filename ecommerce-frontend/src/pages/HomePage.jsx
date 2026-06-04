import { useState, useEffect } from 'react';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import './HomePage.css';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await api.getProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = async (productId) => {
    try {
      await api.addToCart(productId, 1);
      alert('Product added to cart!');
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div className="loader">Loading amazing products...</div>;
  if (error) return <div className="error-message">Error: {error}</div>;

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="container hero-content">
          <h1 className="hero-title animate-fade-in">Discover the Extraordinary</h1>
          <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Curated premium products for the modern lifestyle.
          </p>
        </div>
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container products-section">
        <h2 className="section-title">Trending Now</h2>
        <div className="products-grid">
          {products.length === 0 ? (
            <p className="no-products">No products available at the moment.</p>
          ) : (
            products.map((product) => (
              <ProductCard 
                key={product._id} 
                product={product} 
                onAddToCart={handleAddToCart} 
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
