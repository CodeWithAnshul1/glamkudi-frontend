export function ExactDeliveryTruck({ size = 48, color = "#C47D58" }) {
  return (
    <svg
      width={size}
      height={size * 0.65}
      viewBox="0 0 64 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"    >
      {/* 4 Horizontal Speed Lines on the Left */}
      <line x1="6" y1="11" x2="15" y2="11" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <line x1="2" y1="16" x2="15" y2="16" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <line x1="7" y1="21" x2="15" y2="21" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <line x1="4" y1="26" x2="15" y2="26" stroke={color} strokeWidth="2" strokeLinecap="round" />

      {/* Main Cargo Box */}
      <path
        d="M18 9C18 7.89543 18.8954 7 20 7H39V29H18V9Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Diagonal Motion Lines Inside Cargo Box */}
      <line x1="28" y1="14" x2="25" y2="18" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <line x1="32" y1="14" x2="28" y2="20" stroke={color} strokeWidth="2" strokeLinecap="round" />

      {/* Front Cabin */}
      <path
        d="M39 13H47.5C48.2 13 48.8 13.3 49.2 13.9L53.5 20.5C53.8 21 54 21.5 54 22.1V27C54 28.1046 53.1046 29 52 29H39V13Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Cabin Window */}
      <path
        d="M42 16H47L50 20.5H42V16Z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Left Wheel */}
      <circle cx="25" cy="30" r="4.5" fill="#FFFDFB" stroke={color} strokeWidth="2" />
      <circle cx="25" cy="30" r="1.5" fill={color} />

      {/* Right Wheel */}
      <circle cx="46" cy="30" r="4.5" fill="#FFFDFB" stroke={color} strokeWidth="2" />
      <circle cx="46" cy="30" r="1.5" fill={color} />
    </svg>
  );
}