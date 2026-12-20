import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";
import SectionTitle from "@/components/SectionTitle";

const contacts = [
  {
    emoji: "💌",
    label: "Email",
    value: "maissa.saad.pro@gmail.com",
    href: "mailto:maissa.saad.pro@gmail.com",
  },
  {
    emoji: "💼",
    label: "LinkedIn",
    value: "linkedin.com/in/maissa-saad",
    href: "https://www.linkedin.com/in/maissa-saad",
  },
  {
    emoji: "🐙",
    label: "GitHub",
    value: "github.com/maissa-saad",
    href: "https://github.com/maissa-saad",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-36 pb-24 sm:pt-32">
      <Container>
        <SectionTitle
          emoji="💌"
          title="Contact"
          subtitle="Feel free to reach out to discuss cloud, DevOps or any opportunity."
        />

        <ul className="grid gap-6 md:grid-cols-3">
          {contacts.map((contact) => (
            <li key={contact.label} className="sticker-card p-8">
              <p aria-hidden="true" className="text-3xl">
                {contact.emoji}
              </p>

              <p className="mt-3 font-display text-xl font-semibold text-plum-900">
                {contact.label}
              </p>

              <a
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="mt-2 block break-words font-semibold text-blush-700 underline decoration-blush-300 decoration-2 underline-offset-4 transition hover:text-blush-600"
              >
                {contact.value}
              </a>
            </li>
          ))}
        </ul>

        <div className="sticker-card mt-12 max-w-2xl p-8 sm:p-10">
          <h2 className="font-display text-3xl font-bold text-plum-900">
            Send me a message
          </h2>

          <p className="mt-3 mb-8 leading-7 text-plum-700">
            Your message is stored securely and I will get back to you by
            email.
          </p>

          <ContactForm />
        </div>
      </Container>
    </main>
  );
}
