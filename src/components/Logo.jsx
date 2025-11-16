// src/components/Logo.jsx
export default function Logo({ size = "w-40", className = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img
        src="/assets/Logo/Logo.png"
        alt="PadiPos Logo"
        className={`${size} h-auto object-contain`}
      />
    </div>
  );
}

