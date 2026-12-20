import Container from "@/components/Container";
import { Flower } from "@/components/icons";

export default function Footer() {
  return (
    <footer className="border-t-2 border-blush-200 bg-white/60 py-10">
      <Container>
        <div
          aria-hidden="true"
          className="mb-4 flex items-center justify-center gap-3"
        >
          <Flower className="h-4 w-4 text-blush-300" />
          <Flower className="h-6 w-6 text-blush-400" />
          <Flower className="h-4 w-4 text-blush-300" />
        </div>

        <p className="text-center text-sm font-semibold text-plum-700">
          Made with care by Maïssa Saad · {new Date().getFullYear()}
        </p>
      </Container>
    </footer>
  );
}
