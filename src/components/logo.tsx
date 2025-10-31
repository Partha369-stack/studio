export default function Logo() {
  return (
    <svg
      viewBox="0 0 512 512"
      xmlns="http://www.w3.org/2000/svg"
      className="h-16 w-16 text-primary"
      fill="currentColor"
      role="img"
      aria-label="App Logo"
    >
      {/* --- Cube Logo --- */}
      <path d="M256 32L64 128v256l192 96 192-96V128L256 32zm160 336l-160 80-160-80V144l160-80 160 80v224z"/>
    </svg>
  );
}
