import { Link, useLocation, useParams } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { formatPrice } from "../utils/format";

function OrderSuccess() {
  // React Router: orderId from the URL, state from navigate() in Checkout
  const { orderId } = useParams();
  const { state } = useLocation();
  useDocumentTitle("Order placed");

  const firstName = state?.name?.split(" ")[0];

  return (
    <div className="empty-state">
      <h1>Thank you{firstName ? `, ${firstName}` : ""}!</h1>
      <p>
        Your order <strong>#{orderId}</strong> has been placed.
      </p>
      {state && (
        <p className="muted">
          A confirmation will be sent to {state.email}. Order total: {formatPrice(state.total)}.
        </p>
      )}
      <Link to="/products" className="button">
        Continue shopping
      </Link>
    </div>
  );
}

export default OrderSuccess;
