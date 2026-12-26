import React, { useContext, useState } from 'react';
import './ProductDisplay.css';
import { ShopContext } from '../../Context/ShopContext';

const ProductDisplayFlora = (props) => {
  const { product } = props;
  const { addToCart } = useContext(ShopContext);

  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) return null;

  const gallery = [product.image, product.image, product.image, product.image];
  const sizes = ['S', 'M', 'L', 'XL'];

  return (
    <div className="productdisplay productdisplay--flora">
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          {gallery.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${product.name} view ${idx + 1}`}
              className={selectedImage === idx ? 'active-thumb' : ''}
              onClick={() => setSelectedImage(idx)}
            />
          ))}
        </div>

        <div className="productdisplay-img">
          <img
            className="productdisplay-main-img"
            src={gallery[selectedImage]}
            alt={product.name}
          />
        </div>
      </div>

      <div className="productdisplay-right">
        <span className="productdisplay-eyebrow">FLORA EDIT</span>
        <h1>{product.name}</h1>

        <div className="productdisplay-right-stars">
          <span>★★★★☆</span>
          <p>(122 reviews)</p>
        </div>

        <div className="productdisplay-right-prices">
          <div className="productdisplay-right-price-new">
            ₹{Number(product.new_price).toLocaleString('en-IN')}
          </div>
          <div className="productdisplay-right-price-old">
            ₹{Number(product.old_price).toLocaleString('en-IN')}
          </div>
        </div>

        <p className="productdisplay-right-description">
          Soft, breathable everyday pieces finished with delicate tailoring for effortless
          day-to-evening wear.
        </p>

        <div className="productdisplay-right-size">
          <h2>Select Size</h2>
          <div className="productdisplay-right-sizes">
            {sizes.map((size) => (
              <button
                type="button"
                key={size}
                className={selectedSize === size ? 'active' : ''}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="productdisplay-add-btn"
          onClick={() => addToCart(product.id)}
        >
          Add to Cart
        </button>

        <div className="productdisplay-meta">
          <p className="productdisplay-right-category">
            <span>Category :</span> {product.category || 'Collection'}
          </p>
          <p className="productdisplay-right-category">
            <span>Size :</span> {selectedSize}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplayFlora;
