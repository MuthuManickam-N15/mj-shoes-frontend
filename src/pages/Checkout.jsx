import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart }  from '../context/CartContext';
import { useAuth }  from '../context/AuthContext';
import { formatPrice } from '../utils/helpers';

// Checkout stepper indicator from blueprint
function StepIndicator({ step }) {
  const steps = ['Cart', 'Address', 'Payment'];
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8">
      {steps.map((s, i) => {
        const idx    = i + 1;
        const active = idx === step;
        const done   = idx < step;
        return (
          <div key={s} className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors
                ${done   ? 'bg-green-500 text-white'
                : active ? 'bg-primary text-white'
                :          'bg-border text-textGray'}`}>
                {done ? '✓' : idx}
              </span>
              <span className={`text-sm font-semibold hidden sm:block ${active ? 'text-primary' : 'text-textGray'}`}>{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-8 sm:w-16 h-0.5 ${done ? 'bg-green-500' : 'bg-border'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function Checkout() {
  const navigate          = useNavigate();
  const { cartItems, subtotal, delivery, total, clearCart } = useCart();
  const { user }          = useAuth();

  const [step, setStep]   = useState(2); // start at Address (blueprint shows Cart→Address→Payment)
  const [errors, setErrors] = useState({});
  const [payMethod, setPayMethod] = useState('cod');
  const [placing, setPlacing]   = useState(false);

  const [form, setForm] = useState({
    name:    user?.name || '',
    phone:   '',
    address: '',
    city:    '',
    pincode: '',
  });

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(err => ({ ...err, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())    errs.name    = 'Name is required';
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone)) errs.phone = 'Enter a valid 10-digit phone';
    if (!form.address.trim()) errs.address = 'Address is required';
    if (!form.city.trim())    errs.city    = 'City is required';
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode)) errs.pincode = 'Enter a valid 6-digit pincode';
    return errs;
  };

  const handlePlaceOrder = () => {
    if (step === 2) {
      const errs = validate();
      if (Object.keys(errs).length) { setErrors(errs); return; }
      setStep(3);
      return;
    }
    // Step 3: confirm order
    setPlacing(true);
    setTimeout(() => {
      clearCart();
      navigate('/order-success', { state: { form, payMethod, total } });
    }, 1200);
  };

  if (cartItems.length === 0 && !placing) {
    return (
      <div className="page-container py-20 text-center">
        <p className="text-5xl mb-4">🛒</p>
        <h2 className="section-title mb-3">Nothing to checkout</h2>
        <a href="/products" className="btn-primary inline-block">Shop Now</a>
      </div>
    );
  }

  return (
    <div className="page-container py-8 max-w-[900px]">

      {/* Step Indicator — from blueprint */}
      <StepIndicator step={step} />

      <div className="flex flex-col lg:flex-row gap-6">

        {/* ── LEFT: Form ── */}
        <div className="flex-1">

          {/* STEP 2: Address Form */}
          {step === 2 && (
            <div className="bg-white border border-border rounded-2xl p-6">
              <h2 className="font-heading font-bold text-lg text-primary mb-5">Delivery Address</h2>

              {/* Name + Phone row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-primary mb-1.5">Name</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Full name"
                    className={`w-full border rounded-lg px-3 py-2.5 text-sm ${errors.name ? 'border-red-400' : 'border-border'}`}/>
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-1.5">Phone</label>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit mobile"
                    className={`w-full border rounded-lg px-3 py-2.5 text-sm ${errors.phone ? 'border-red-400' : 'border-border'}`}/>
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>

              {/* Address textarea */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-primary mb-1.5">Address (text area)</label>
                <textarea name="address" value={form.address} onChange={handleChange} rows={3}
                  placeholder="House / Flat no., Street, Area, Landmark"
                  className={`w-full border rounded-lg px-3 py-2.5 text-sm resize-none ${errors.address ? 'border-red-400' : 'border-border'}`}/>
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>

              {/* City + Pincode */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-primary mb-1.5">City</label>
                  <input name="city" value={form.city} onChange={handleChange} placeholder="City"
                    className={`w-full border rounded-lg px-3 py-2.5 text-sm ${errors.city ? 'border-red-400' : 'border-border'}`}/>
                  {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-1.5">Pincode</label>
                  <input name="pincode" value={form.pincode} onChange={handleChange} placeholder="6-digit pincode"
                    className={`w-full border rounded-lg px-3 py-2.5 text-sm ${errors.pincode ? 'border-red-400' : 'border-border'}`}/>
                  {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Payment — matches blueprint: UPI | Card | COD */}
          {step === 3 && (
            <div className="bg-white border border-border rounded-2xl p-6">
              <h2 className="font-heading font-bold text-lg text-primary mb-5">Payment Options</h2>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { key: 'upi',  label: 'UPI',  icon: '💳', sub: 'Google Pay, PhonePe, Paytm' },
                  { key: 'card', label: 'Card', icon: '💳', sub: 'Visa, Mastercard, RuPay'     },
                  { key: 'cod',  label: 'COD',  icon: '📦', sub: 'Pay on delivery'              },
                ].map(({ key, label, icon, sub }) => (
                  <button key={key} onClick={() => setPayMethod(key)}
                    className={`flex flex-col items-center gap-1.5 p-4 rounded-xl border-2 transition-all
                      ${payMethod === key ? 'border-accent bg-orange-50' : 'border-border hover:border-gray-300'}`}>
                    <span className="text-2xl">{icon}</span>
                    <span className="text-sm font-bold text-primary">{label}</span>
                    <span className="text-[10px] text-textGray text-center leading-tight">{sub}</span>
                  </button>
                ))}
              </div>

              {/* Address confirmation */}
              <div className="mt-5 p-4 bg-bgSection rounded-xl text-sm">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-semibold text-primary">Delivering to:</p>
                  <button onClick={() => setStep(2)} className="text-xs text-accent hover:underline">Change</button>
                </div>
                <p className="text-textGray">{form.name} · {form.phone}</p>
                <p className="text-textGray">{form.address}, {form.city} – {form.pincode}</p>
              </div>
            </div>
          )}

          {/* Place Order Button — prominent orange as per blueprint */}
          <button
            onClick={handlePlaceOrder}
            disabled={placing}
            className="w-full mt-5 bg-accent text-white font-heading font-bold py-4 rounded-xl
                       hover:bg-orange-600 transition-colors active:scale-95 text-base tracking-wide
                       disabled:opacity-60 disabled:cursor-wait"
          >
            {placing ? '⏳ Placing Order…' : step === 2 ? 'CONTINUE TO PAYMENT' : 'PLACE ORDER'}
          </button>
        </div>

        {/* ── RIGHT: Order Summary ── */}
        <div className="w-full lg:w-72 shrink-0">
          <div className="bg-white border border-border rounded-2xl p-5 sticky top-20">
            <h2 className="font-heading font-bold text-base text-primary mb-4">Order Summary</h2>

            {/* Mini cart items */}
            <div className="space-y-3 max-h-48 overflow-y-auto mb-4">
              {cartItems.map(item => (
                <div key={`${item.id}-${item.size}`} className="flex gap-2 items-center">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover bg-bgSection shrink-0"/>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-primary truncate">{item.name}</p>
                    {item.size && <p className="text-[10px] text-textGray">Size: {item.size}</p>}
                    <p className="text-xs text-accent font-semibold">{formatPrice(item.price)} × {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-textDark">
                <span>Subtotal</span><span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-textDark">
                <span>Delivery</span>
                <span className={`font-semibold ${delivery === 0 ? 'text-green-600' : ''}`}>
                  {delivery === 0 ? 'FREE' : formatPrice(delivery)}
                </span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="font-heading font-bold text-primary">Total</span>
                <span className="font-heading font-bold text-accent">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
