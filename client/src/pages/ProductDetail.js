import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaCheckCircle, FaArrowLeft, FaMinus, FaPlus } from 'react-icons/fa';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import Loading from '../components/Loading';
import '../styles/ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchProductDetail();
  }, [id]);

  const fetchProductDetail = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Product not found');
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product.stock <= 0) {
      toast.error('Product is out of stock');
      return;
    }
    addToCart(product, 'product', quantity);
    toast.success(`${quantity} item(s) added to cart!`);
  };

  if (loading) return <Loading />;
  if (!product) return null;

  return (
    <div className="product-detail-page">
      <div className="container">
        <button className="btn-back" onClick={() => navigate('/products')}>
          <FaArrowLeft /> Back to Products
        </button>

        <div className="product-detail-content">
          <div className="product-detail-images">
            <div className="main-image">
              <img
                src={product.images?.[selectedImage] || '/placeholder-product.svg'}
                alt={product.name}
                onError={(e) => e.target.src = '/placeholder-product.svg'}
              />
              {product.stock <= 0 && <div className="out-of-stock-overlay">Out of Stock</div>}
            </div>
            {product.images?.length > 1 && (
              <div className="thumbnail-images">
                {product.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className={selectedImage === index ? 'active' : ''}
                    onClick={() => setSelectedImage(index)}
                    onError={(e) => e.target.src = '/placeholder-product.svg'}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="product-detail-info">
            <div className="product-header">
              <h1>{product.name}</h1>
              <span className="product-category">{product.category}</span>
            </div>

            <div className="product-price-section">
              <span className="price">₹{product.price.toLocaleString('en-IN')}</span>
              <div className="stock-info">
                {product.stock > 0 ? (
                  <span className="in-stock">
                    <FaCheckCircle /> {product.stock} in stock
                  </span>
                ) : (
                  <span className="out-of-stock">Out of Stock</span>
                )}
              </div>
            </div>

            <div className="product-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            {product.specifications && product.specifications.length > 0 && (
              <div className="product-specifications">
                <h3>Specifications</h3>
                <ul>
                  {product.specifications.map((spec, index) => (
                    <li key={index}>{spec}</li>
                  ))}
                </ul>
              </div>
            )}

            {product.stock > 0 && (
              <div className="purchase-section">
                <div className="quantity-selector">
                  <label>Quantity:</label>
                  <div className="quantity-controls">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <FaMinus />
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
                      min="1"
                      max={product.stock}
                    />
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      disabled={quantity >= product.stock}
                    >
                      <FaPlus />
                    </button>
                  </div>
                </div>

                <button
                  className={`btn btn-primary btn-add-cart ${isInCart(product._id, 'product') ? 'in-cart' : ''}`}
                  onClick={handleAddToCart}
                >
                  {isInCart(product._id, 'product') ? (
                    <>
                      <FaCheckCircle /> Added to Cart
                    </>
                  ) : (
                    <>
                      <FaShoppingCart /> Add to Cart
                    </>
                  )}
                </button>
              </div>
            )}

            {product.features && product.features.length > 0 && (
              <div className="product-features">
                <h3>Features</h3>
                <ul>
                  {product.features.map((feature, index) => (
                    <li key={index}>
                      <FaCheckCircle /> {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
