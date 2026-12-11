export function TechIcon({ name }: { name: string }) {
  switch (name) {
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none">
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path
            d="M13.5 11.5H9.5V13H10.8V19H12.2V13H13.5V11.5ZM18.5 15.8C18.5 14.7 17.8 14.1 16.5 13.7L15.8 13.5C15.2 13.3 15 13 15 12.7C15 12.3 15.4 12 16 12C16.6 12 17 12.3 17.2 12.7L18.4 12C18 11.2 17.1 10.7 16 10.7C14.5 10.7 13.6 11.5 13.6 12.7C13.6 13.8 14.3 14.4 15.6 14.8L16.3 15C16.9 15.2 17.1 15.5 17.1 15.9C17.1 16.4 16.7 16.7 16 16.7C15.3 16.7 14.8 16.3 14.6 15.8L13.4 16.5C13.8 17.4 14.7 18 16 18C17.6 18 18.5 17.1 18.5 15.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "React":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none">
          <circle cx="12" cy="12" r="10" fill="currentColor" />
          <path
            d="M8.5 16V8.5L16.5 18.5"
            stroke="var(--bg)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 8.5V13.5"
            stroke="var(--bg)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none">
          <path
            d="M12 6C9.33 6 7.67 7.33 7 10C8 8.67 9.17 8.17 10.5 8.5C11.26 8.69 11.8 9.24 12.4 9.85C13.38 10.84 14.51 12 17 12C19.67 12 21.33 10.67 22 8C21 9.33 19.83 9.83 18.5 9.5C17.74 9.31 17.2 8.76 16.6 8.15C15.62 7.16 14.49 6 12 6ZM7 12C4.33 12 2.67 13.33 2 16C3 14.67 4.17 14.17 5.5 14.5C6.26 14.69 6.8 15.24 7.4 15.85C8.38 16.84 9.51 18 12 18C14.67 18 16.33 16.67 17 14C16 15.33 14.83 15.83 13.5 15.5C12.74 15.31 12.2 14.76 11.6 14.15C10.62 13.16 9.49 12 7 12Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none">
          <path
            d="M12 2.5L20.5 7.4V16.6L12 21.5L3.5 16.6V7.4L12 2.5Z"
            fill="#539E43"
          />
          <path
            d="M12 7.5V16.5"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Rust":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="#E76814" strokeWidth="1.8" />
          <path
            d="M9 16V8H13.2C14.6 8 15.5 8.8 15.5 10.1C15.5 11.2 14.8 12 13.6 12.2L15.8 16H13.9L12 12.4H10.7V16H9ZM10.7 11H12.9C13.6 11 14 10.6 14 10.1C14 9.6 13.6 9.3 12.9 9.3H10.7V11Z"
            fill="currentColor"
          />
        </svg>
      );
    case "Python":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none">
          <path
            d="M11.9 3C8.8 3 9 4.3 9 4.3V6.8H12.1V7.6H7.2C7.2 7.6 5 7.3 5 10.6C5 13.9 6.9 13.8 6.9 13.8H8.3V12C8.3 12 8.2 10.1 10.1 10.1H13.5C13.5 10.1 15.2 10.1 15.2 8.5V4.8C15.2 4.8 15.5 3 11.9 3Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21C15.2 21 15 19.7 15 19.7V17.2H11.9V16.4H16.8C16.8 16.4 19 16.7 19 13.4C19 10.1 17.1 10.2 17.1 10.2H15.7V12C15.7 12 15.8 13.9 13.9 13.9H10.5C10.5 13.9 8.8 13.9 8.8 15.5V19.2C8.8 19.2 8.5 21 12.1 21Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case "PHP":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none">
          <ellipse cx="12" cy="12" rx="10" ry="6" fill="#777BB4" />
          <text
            x="12"
            y="14"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="6.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            PHP
          </text>
        </svg>
      );
    case "Cloudflare Pages":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none">
          <path
            d="M17.5 16.5H6.8C4.7 16.5 3 14.9 3 12.9C3 11.1 4.3 9.6 6.1 9.3C6.8 6.8 9.1 5 11.8 5C14.9 5 17.4 7.3 17.7 10.3C19.6 10.6 21 12.2 21 14.1C21 15.4 19.4 16.5 17.5 16.5Z"
            fill="#F38020"
          />
        </svg>
      );
    default:
      return null;
  }
}
