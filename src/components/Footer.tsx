import Container from "@/components/Container";

export default function Footer() {
  return (
    <footer className="border-t-2 border-blush-200 bg-white/70 py-10">
      <Container>
        <p className="text-center text-sm font-semibold text-plum-700">
          Made with <span aria-hidden="true">💖</span>
          <span className="sr-only">love</span> by Maïssa Saad ·{" "}
          {new Date().getFullYear()}
        </p>
      </Container>
    </footer>
  );
}
