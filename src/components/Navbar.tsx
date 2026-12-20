import Link from "next/link";
import Container from "@/components/Container";
import { Flower } from "@/components/icons";

const links = [
  { href: "/about", label: "About", emoji: "🌸" },
  { href: "/#experience", label: "Experience", emoji: "💼" },
  { href: "/projects", label: "Projects", emoji: "🎀" },
  { href: "/skills", label: "Skills", emoji: "✨" },
  { href: "/contact", label: "Contact", emoji: "💌" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b-2 border-blush-200 bg-white/85 backdrop-blur-xl">
      <Container>
        <nav
          aria-label="Main navigation"
          className="flex flex-col items-center justify-between gap-2 py-3 sm:h-16 sm:flex-row sm:py-0"
        >
          <Link
            href="/"
            className="flex items-center gap-2 font-display text-xl font-bold text-plum-900 transition hover:opacity-80"
          >
            <Flower className="h-6 w-6 text-blush-400" />
            Maïssa Saad
          </Link>

          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm font-semibold text-plum-700 sm:gap-x-7">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-1 transition hover:text-blush-600"
                >
                  <span aria-hidden="true">{link.emoji}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
