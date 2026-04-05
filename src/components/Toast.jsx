export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="fixed top-20 right-4 z-[999] bg-primary text-white text-sm font-body
                    px-4 py-3 rounded-lg shadow-lg flex items-center gap-2
                    animate-[fadeInDown_0.3s_ease]"
         style={{ animation: 'slideIn 0.3s ease' }}>
      <span className="text-accent font-bold text-base">✓</span>
      {message}
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
