export function BrandMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 5.5H11.2V14.2L19.8 5.5H25L15.8 14.8L25.4 26.5H20L13.1 17.9L11.2 19.8V26.5H7V5.5Z"
        fill="#8B5CF6"
      />
      <path d="M19.8 5.5H25L15.8 14.8L13.4 12.2L19.8 5.5Z" fill="#A78BFA" />
    </svg>
  );
}
