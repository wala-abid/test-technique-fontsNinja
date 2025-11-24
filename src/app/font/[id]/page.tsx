import { FontFamily } from "@/types/font";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import FontDetailsClient from "./FontDetailsClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getFontDetails(id: string): Promise<FontFamily | null> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  try {
    const res = await fetch(`${baseUrl}/api/familyDetails?id=${id}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      return null;
    }

    return res.json();
  } catch (error) {
    console.error("Error fetching font details:", error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const fontData = await getFontDetails(id);

  if (!fontData) {
    return {
      title: "Font Not Found",
    };
  }

  return {
    title: `${fontData.foundry.name} ${fontData.name}`,
  };
}

export default async function FontPage({ params }: PageProps) {
  const { id } = await params;
  const fontData = await getFontDetails(id);

  if (!fontData) {
    notFound();
  }

  return <FontDetailsClient fontData={fontData} />;
}
