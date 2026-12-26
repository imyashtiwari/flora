import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import './Checkout.css';
import { ShopContext } from '../../Context/ShopContext';


const Checkout = () => {
  const { all_product = [], cartItems = {} } = useContext(ShopContext) || {};
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const cartProducts = all_product.filter((item) => (cartItems[item.id] || 0) > 0);
  const subtotal = cartProducts.reduce(
    (sum, item) => sum + Number(item.new_price) * (cartItems[item.id] || 0),
    0
  );
  const shipping = subtotal > 0 && subtotal < 10000 ? 499 : 0;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="checkout">
        <div className="checkout-success">
          <span className="checkout-badge">ORDER CONFIRMED</span>
          <h1>Thank you, {form.fullName || 'Guest'}</h1>
          <p>
            Your Flora order has been successfully placed. You'll receive Confirmation email on{' '}
            <strong>{form.email || 'aapke email'}</strong> shortly.
          </p>
          <p className="checkout-success-total">
            Total Paid: ₹{total.toLocaleString('en-IN')} ({paymentMethod.toUpperCase()})
          </p>
          <Link to="/" className="checkout-back-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div className="checkout-header">
        <span className="checkout-badge">FLORA EDIT</span>
        <h1>Checkout</h1>
        <p>Fill your Delivery details & Select Your Payment Method.</p>
      </div>F

      <form className="checkout-grid" onSubmit={handleSubmit}>
        <div className="checkout-left">
          <div className="checkout-card">
            <h2>Shipping Details</h2>
            <div className="checkout-row">
              <div className="checkout-field">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your name"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="checkout-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="checkout-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-field">
              <label>Street Address</label>
              <input
                type="text"
                name="address"
                placeholder="House no., street, landmark"
                value={form.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-row checkout-row-3">
              <div className="checkout-field">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="Lucknow"
                  value={form.city}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="checkout-field">
                <label>State</label>
                <input
                  type="text"
                  name="state"
                  placeholder="Uttar Pradesh"
                  value={form.state}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="checkout-field">
                <label>PIN Code</label>
                <input
                  type="text"
                  name="pincode"
                  placeholder="226005"
                  value={form.pincode}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="checkout-card">
            <h2>Payment Method</h2>
            <div className="checkout-payments">
              {[
                { id: 'upi', label: 'UPI (GPay / PhonePe / Paytm)' },
                { id: 'card', label: 'Credit / Debit Card' },
                { id: 'cod', label: 'Cash on Delivery (COD)' },
              ].map((option) => (
                <label
                  key={option.id}
                  className={`checkout-payment-option ${
                    paymentMethod === option.id ? 'active' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={option.id}
                    checked={paymentMethod === option.id}
                    onChange={() => setPaymentMethod(option.id)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="checkout-right">
          <div className="checkout-card checkout-summary">
            <h2>Order Summary</h2>

            {cartProducts.length === 0 ? (
              <p className="checkout-empty">Aapka cart abhi khaali hai.</p>
            ) : (
              <div className="checkout-items">
                {cartProducts.map((item) => (
                  <div key={item.id} className="checkout-item">
                    <img src={item.image} alt={item.name} />
                    <div className="checkout-item-info">
                      <p className="checkout-item-name">{item.name}</p>
                      <span className="checkout-item-qty">
                        Qty: {cartItems[item.id]}
                      </span>
                    </div>
                    <div className="checkout-item-price">
                      ₹{(Number(item.new_price) * cartItems[item.id]).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="checkout-totals">
              <div>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div>
                <span>Delivery</span>
                <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
              <div className="checkout-total-final">
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="submit"
              className="checkout-submit-btn"
              disabled={cartProducts.length === 0}
            >
              Place Order
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
