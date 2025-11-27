import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaCheckCircle } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart, isInCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (product.stock <= 0) {
      toast.error('Product is out of stock');
      return;
    }
    addToCart(product, 'product');
    toast.success('Added to cart!');
  };

  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`} className="product-image">
        <img 
          src={product.images?.[0] || '/placeholder-product.svg'} 
          alt={product.name}
          onError={(e) => e.target.src = '/placeholder-product.svg'}
        />
        {product.stock <= 0 && <div className="out-of-stock-badge">Out of Stock</div>}
      </Link>
      
      <div className="product-info">
        <h3>
          <Link to={`/products/${product._id}`}>{product.name}</Link>
        </h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">
          {product.description.substring(0, 100)}...
        </p>
        
        <div className="product-footer">
          <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
          
          <button 
            className={`btn-add-cart ${isInCart(product._id, 'product') ? 'in-cart' : ''}`}
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
          >
            {isInCart(product._id, 'product') ? (
              <>
                <FaCheckCircle /> In Cart
              </>
            ) : (
              <>
                <FaShoppingCart /> Add to Cart
              </>
            )}
          </button>
        </div>
        
        <div className="product-stock">
          {product.stock > 0 ? (
            <span className="in-stock">In Stock: {product.stock}</span>
          ) : (
            <span className="out-stock">Out of Stock</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
