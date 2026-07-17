import { Separator } from "./ui/separator";



export default function Footer() {
  return (
    <footer className="mt-auto px-4 pb-4">
      <Separator className="mb-3" />
      <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} MoneyTracks. All rights reserved.</p>
    </footer>
  )
}