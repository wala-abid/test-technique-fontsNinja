import FontCard from "@/components/FontCard";
import Pagination from "@/components/Pagination";
import { FontFamiliesResponse } from "@/types/font";
import { Metadata } from "next";
import { Suspense } from "react";

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function getFontFamilies(page: number): Promise<FontFamiliesResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/families?page=${page}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch font families");
  }

  return res.json();
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const page = parseInt(params.page || "1", 10);
  return {
    title: `Home - Page ${page}`,
  };
}

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;
  const currentPage = parseInt(params.page || "1", 10);

  const data = await getFontFamilies(currentPage);
  const totalPages = Math.ceil(data.totalFamilies / 24);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 md:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {data.families.map((family) => (
            <FontCard key={family.idFont} family={family} />
          ))}
        </div>

        {totalPages > 1 && (
          <Suspense fallback={<div>Loading...</div>}>
            <Pagination currentPage={currentPage} totalPages={totalPages} />
          </Suspense>
        )}
      </div>
    </div>
  );
}
