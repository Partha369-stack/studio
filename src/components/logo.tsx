export default function Logo() {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="h-16 w-16"
      role="img"
      aria-label="App Logo"
    >
      <path
        d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 1.615L19.5 8v8L12 20.385 4.5 16V8L12 3.615zM12 5.23L6 8.5v2.31L12 14.12V11.8l6-3.29V6.5L12 5.23zm0 9.87L6 11.79v2.31L12 17.41V15.1l6-3.29V9.5L12 15.1z"
        fill="hsl(var(--primary))"
      />
    </svg>
  );
}
