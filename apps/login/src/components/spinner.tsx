import { FC } from "react";

export const Spinner: FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <svg
      role="status"
      aria-label="Loading"
      className={`${className} text-primary-light-500 dark:text-primary-dark-500 doodle-spinner inline-block animate-spin`}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={5.5}
      strokeLinecap="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="32" cy="32" r="22" strokeOpacity="0.2" strokeDasharray="8 6" />
      <path d="M32 10a22 22 0 0 1 20.5 14.2M50 44.5A22 22 0 0 1 20 50.5" />
    </svg>
  );
};
