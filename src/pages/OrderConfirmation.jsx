import { Link, useLocation } from 'react-router-dom';
import { formatPrice } from '../utils/helpers';

export default function OrderConfirmation() {
  const location  = useLocation();
  const { form, payMethod, total } = location.state || {};
  const orderId   = `MJ${Date.now().toString().slice(-6)}`;

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-bgSection px-4 py-12">
      <div className="w-full max-w-md bg-white border border-border rounded-2xl p-8 shadow-card text-center">

        {/* Success icon */}
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <span className="text-green-500 text-3xl">✓</span>
        </div>

        <h1 className="font-heading font-bold text-2xl text-primary mb-2">Order Placed!</h1>
        <p className="text-textGray text-sm mb-6">
          Thank you{form?.name ? `, ${form.name}` : ''}! Your order has been confirmed.
        </p>

        {/* Order details */}
        <div className="bg-bgSection rounded-xl p-4 text-left text-sm space-y-2 mb-6">
          <div className="flex justify-between">
            <span className="text-textGray">Order ID</span>
            <span className="font-semibold text-primary">#{orderId}</span>
          </div>
          {total && (
            <div className="flex justify-between">
              <span className="text-textGray">Total Paid</span>
              <span className="font-bold text-accent">{formatPrice(total)}</span>
            </div>
          )}
          {payMethod && (
            <div className="flex justify-between">
              <span className="text-textGray">Payment</span>
              <span className="font-semibold capitalize">{payMethod === 'cod' ? 'Cash on Delivery' : payMethod.toUpperCase()}</span>
            </div>
          )}
          {form?.city && (
            <div className="flex justify-between">
              <span className="text-textGray">Delivering to</span>
              <span className="font-semibold">{form.city} – {form.pincode}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-textGray">Estimated Delivery</span>
            <span className="font-semibold text-green-600">3–5 Business Days</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Link to="/" className="btn-primary w-full text-center">Continue Shopping</Link>
          <Link to="/products" className="btn-secondary w-full text-center">Browse More Shoes</Link>
        </div>
      </div>
    </div>
  );
}
