import { FontFamily } from "@/types/font";
import Link from "next/link";

interface FontCardProps {
  family: FontFamily;
}

export default function FontCard({ family }: FontCardProps) {
  const modifiedSvg = family.images.alphabet.svg
    .replace(/fill="#[^"]*"/g, 'fill="currentColor"')
    .replace(/stroke="#[^"]*"/g, 'stroke="currentColor"')
    .replace(/fill="transparent"/g, 'fill="transparent"');

  return (
    <Link
      href={family.url}
      className="block bg-card p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl md:rounded-4xl overflow-hidden hover:shadow-lg transition-shadow duration-300 text-muted-foreground"
    >
      <div className="flex items-center justify-center text-muted-foreground h-[120px] sm:h-[140px] md:h-[150px] mb-3 sm:mb-4">
        <div
          dangerouslySetInnerHTML={{ __html: modifiedSvg }}
          className="h-full flex items-center justify-center [&_svg]:h-full [&_svg]:w-auto"
        />
      </div>
      <div className="flex justify-between gap-2">
        <div className="flex flex-col pt-2 min-w-0 flex-1">
          <h3 className="text-base sm:text-lg font-bold truncate">
            {family.name}
          </h3>
          <p className="font-normal text-sm sm:text-base truncate">
            {family.foundry.name}
          </p>
        </div>

        <div className="flex flex-col items-start pt-2">
          <span className="font-normal text-sm sm:text-base whitespace-nowrap">
            {family.totalFonts} {family.totalFonts > 1 ? "styles" : "style"}
          </span>
          {family.price && (
            <span className="font-normal text-sm sm:text-base whitespace-nowrap">
              {family.price.formatedPrice}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
