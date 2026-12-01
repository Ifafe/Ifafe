interface HankoStampProps {
  size?: number;
  className?: string;
}

export function HankoStamp({ size = 22, className = '' }: HankoStampProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 54 54"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="54" height="54" rx="6" fill="#B52326" />
      <path
        d="M24 8 V46 H8 V27 H46 M31 46 V8 H46"
        stroke="#F7F6F3"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
