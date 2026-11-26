import { Link } from "@tanstack/react-router";
import logo from "@/assets/luxfil-logo.png";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link to="/" className={className} aria-label="LLumar — на главную">
      <img
        src={logo}
        alt="LLumar"
        width={1007}
        height={464}
        className="h-7 w-auto md:h-8"
      />
    </Link>
  );
}
