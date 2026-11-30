import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import OrderSummary from "../components/OrderSummary";
import { formatPrice } from "../utils/format";
import { EXPRESS_SHIPPING, shippingCost } from "../utils/shipping";

const initialForm = {
  name: "",
  email: "",
  address: "",
  city: "",
  zip: "",
  delivery: "standard",
};

// Forms: validation returns an object of error messages
function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Please enter a valid email";
  if (!form.address.trim()) errors.address = "Please enter your address";
  if (!form.city.trim()) errors.city = "Please enter your city";
  if (!/^\d{5,6}$/.test(form.zip)) errors.zip = "Postal code should be 5 or 6 digits";
  return errors;
}

// Reusable form field: name, value and onChange arrive through the rest props
function Field({ label, error, inputRef, ...inputProps }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input ref={inputRef} className={error ? "invalid" : ""} {...inputProps} />
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}

function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  // Forms: one state object holds every input (controlled inputs)
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  // useRef: keep every input element so we can focus the first invalid one
  const fieldRefs = useRef({});
  useDocumentTitle("Checkout");

  // Conditional rendering: hooks above, early return below
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h1>Nothing to check out</h1>
        <p className="muted">Your cart is empty.</p>
        <Link to="/products" className="button">
          Browse products
        </Link>
      </div>
    );
  }

  const shipping = shippingCost(subtotal, form.delivery);

  // Forms: one change handler for every field, using the name attribute
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: "" }));
    }
  }

  function handleSubmit(e) {
    // Stop the browser from reloading the page on submit
    e.preventDefault();
    const newErrors = validate(form);
    setErrors(newErrors);

    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) {
      fieldRefs.current[firstInvalid].focus();
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      const orderId = String(Date.now()).slice(-6);
      // React Router: navigate from code and pass data along with state
      navigate(`/order/${orderId}`, {
        state: { name: form.name, email: form.email, total: subtotal + shipping },
      });
      clearCart();
    }, 800);
  }

  // Returns the props every Field needs, so the JSX stays short
  function register(name) {
    return {
      name,
      value: form[name],
      onChange: handleChange,
      error: errors[name],
      inputRef: (element) => (fieldRefs.current[name] = element),
    };
  }

  return (
    <>
      <h1 className="page-title">Checkout</h1>

      <div className="two-column">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <h2>Contact</h2>
          <Field label="Full name" autoComplete="name" {...register("name")} />
          <Field label="Email" type="email" autoComplete="email" {...register("email")} />

          <h2>Shipping address</h2>
          <Field label="Address" autoComplete="street-address" {...register("address")} />
          <div className="field-row">
            <Field label="City" autoComplete="address-level2" {...register("city")} />
            <Field label="Postal code" inputMode="numeric" autoComplete="postal-code" {...register("zip")} />
          </div>

          <h2>Delivery</h2>
          <label className="radio">
            <input
              type="radio"
              name="delivery"
              value="standard"
              checked={form.delivery === "standard"}
              onChange={handleChange}
            />
            <span>Standard · 3 to 5 days</span>
            <span className="muted">
              {shippingCost(subtotal, "standard") === 0 ? "Free" : formatPrice(shippingCost(subtotal, "standard"))}
            </span>
          </label>
          <label className="radio">
            <input
              type="radio"
              name="delivery"
              value="express"
              checked={form.delivery === "express"}
              onChange={handleChange}
            />
            <span>Express · 1 to 2 days</span>
            <span className="muted">{formatPrice(EXPRESS_SHIPPING)}</span>
          </label>

          <button type="submit" className="block" disabled={submitting}>
            {submitting ? "Placing order..." : `Place order · ${formatPrice(subtotal + shipping)}`}
          </button>
        </form>

        <OrderSummary subtotal={subtotal} shipping={shipping}>
          <ul className="summary-items">
            {items.map((item) => (
              <li key={item.id}>
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
        </OrderSummary>
      </div>
    </>
  );
}

export default Checkout;
