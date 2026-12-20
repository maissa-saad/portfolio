import { Flower } from "@/components/icons";

type SectionTitleProps = {
  emoji: string;
  title: string;
  subtitle?: string;
};

export default function SectionTitle({
  emoji,
  title,
  subtitle,
}: SectionTitleProps) {
  return (
    <div className="mb-12">
      <p aria-hidden="true" className="text-3xl">
        {emoji}
      </p>

      <h2 className="mt-2 font-display text-4xl font-bold text-plum-900 sm:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-lg leading-8 text-plum-700">
          {subtitle}
        </p>
      )}

      <div className="mt-5 flex items-center gap-2" aria-hidden="true">
        <Flower className="h-5 w-5 text-blush-400" />
        <span className="h-1 w-16 rounded-full bg-gradient-to-r from-blush-300 to-blush-200" />
      </div>
    </div>
  );
}
