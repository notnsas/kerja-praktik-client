import { Button } from "@/components/ui/button";

export default function IconButton({ className, Icon, text, link }) {
  return (
    <Button
      onClick={() => window.open(link, "_blank")}
      variant="outline"
      className={`gap-2 text-on-secondary-container rounded-xl px-4 bg-secondary-container hover:bg-zinc-100 transition ${className}`}
    >
      <Icon />
      {text}
    </Button>
  )
}