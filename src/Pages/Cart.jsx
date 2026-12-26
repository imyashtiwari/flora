import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import './CSS/Cart.css';
import { ShopContext } from '../Context/ShopContext';

const Cart = () => {
  const {
    all_product = [],
    cartItems = {},
    addToCart,
    removeFromCart,
    getTotalCartAmount,
  } = useContext(ShopContext) || {};

  const cartProducts = all_product.filter(
    (item) => Number(cartItems[item.id] || 0) > 0
  );

  const subtotal =
    typeof getTotalCartAmount === 'function'
      ? getTotalCartAmount()
      : cartProducts.reduce(
          (sum, item) => sum + Number(item.new_price) * Number(cartItems[item.id] || 0),
          0
        );

  const shipping = subtotal > 0 && subtotal < 10000 ? 499 : 0;
  const total = subtotal + shipping;

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Your Cart</h1>
        <p>
          {cartProducts.length === 0
            ? 'Cart is Empty.'
            : `${cartProducts.length} item(s) ready for checkout.`}
        </p>
      </div>

      {cartProducts.length === 0 ? (
        <div className="cart-empty-box">
          <p>Add to Cart</p>
          <Link to="/" className="cart-primary-btn">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cartProducts.map((item) => {
              const qty = Number(cartItems[item.id] || 0);
              return (
                <div key={item.id} className="cart-row">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-row-info">
                    <h3>{item.name}</h3>
                    <span className="cart-unit-price">
                      ₹{Number(item.new_price).toLocaleString('en-IN')} each
                    </span>
                  </div>

                  <div className="cart-qty-controls">
                    <button
                      type="button"
                      onClick={() => removeFromCart?.(item.id)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{qty}</span>
                    <button
                      type="button"
                      onClick={() => addToCart?.(item.id)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <div className="cart-row-total">
                    ₹{(Number(item.new_price) * qty).toLocaleString('en-IN')}
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="cart-summary">
            <h2>Cart Totals</h2>
            <div className="cart-summary-line">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="cart-summary-line">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
            </div>
            <div className="cart-summary-total">
              <span>Total</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>

            <Link to="/checkout" className="cart-primary-btn">
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;
