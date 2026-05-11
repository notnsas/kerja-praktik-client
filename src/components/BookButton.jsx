import IconButton from "./IconButton";
import { Button } from "@/components/ui/button";
const BookIcon = ({ size = 24, color = "currentColor", strokeWidth = 2, className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* 🚨 Replaced the GitHub paths with Book paths 🚨 */}
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
};

export default function BookButton({ className, onClick }) {
  return (
    <Button
      onClick={onClick}
      variant="outline"
      className={`gap-2 text-on-secondary-container rounded-xl px-4 bg-secondary-container hover:bg-zinc-100 transition ${className}`}
    >
    <BookIcon />
      Infografis
    </Button>
  );
}