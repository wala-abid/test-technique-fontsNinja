"use client";

import { FontFamily } from "@/types/font";
import { useState } from "react";

interface FontDetailsClientProps {
  fontData: FontFamily;
}

export default function FontDetailsClient({
  fontData,
}: FontDetailsClientProps) {
  const [selectedView, setSelectedView] = useState<"pangram" | "alphabet">(
    "pangram"
  );

  const currentSvg = (() => {
    const svgToDisplay =
      selectedView === "pangram" && fontData.images.pangram
        ? fontData.images.pangram.svg
        : fontData.images.alphabet.svg;

    return svgToDisplay
      .replace(/fill="#[^"]*"/g, 'fill="currentColor"')
      .replace(/stroke="#[^"]*"/g, 'stroke="currentColor"')
      .replace(/fill="transparent"/g, 'fill="transparent"');
  })();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 md:py-8">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="bg-card rounded-2xl sm:rounded-3xl md:rounded-4xl p-4 sm:p-6 md:p-8 w-full lg:w-[880px]">
            <div className="flex items-center justify-center text-muted-foreground min-h-[200px] sm:min-h-[300px] md:min-h-[400px] mb-4 sm:mb-6">
              <div
                dangerouslySetInnerHTML={{ __html: currentSvg }}
                className="w-full h-full flex items-center justify-center [&_svg]:max-w-full [&_svg]:max-h-[500px] [&_svg]:w-auto [&_svg]:h-auto"
              />
            </div>
            <div className="flex justify-start gap-3 sm:gap-4">
              <button
                onClick={() => setSelectedView("pangram")}
                className={`font-medium transition-colors cursor-pointer text-sm sm:text-base ${
                  selectedView === "pangram"
                    ? "text-primary underline"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Pangram
              </button>
              <button
                onClick={() => setSelectedView("alphabet")}
                className={`font-medium transition-colors cursor-pointer text-sm sm:text-base ${
                  selectedView === "alphabet"
                    ? "text-primary underline"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Alphabet
              </button>
            </div>
          </div>

          <div className="bg-card rounded-2xl sm:rounded-3xl md:rounded-4xl p-4 sm:p-6 md:p-8 w-full lg:w-[440px] flex flex-col">
            <h1 className="text-xl sm:text-2xl font-bold mb-2 text-muted-foreground">
              {fontData.name}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6">
              From {fontData.foundry.name}
            </p>
            <div className="flex flex-col gap-2 text-sm sm:text-base text-muted-foreground">
              <span>
                {fontData.totalFonts}{" "}
                {fontData.totalFonts > 1 ? "styles" : "style"}
              </span>
              {fontData.price && (
                <span className="font-semibold text-foreground">
                  {fontData.price.formatedPrice}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
