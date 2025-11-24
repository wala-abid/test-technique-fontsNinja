import familyDetails from "@/data/fontDetails.json";
import page1 from "@/data/fontFamiliesPage1.json";
import page2 from "@/data/fontFamiliesPage2.json";
import page3 from "@/data/fontFamiliesPage3.json";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json(familyDetails);
  }

  const allFamilies = [...page1.families, ...page2.families, ...page3.families];

  const family = allFamilies.find(
    (f) => f.url === `/font/${id}` || f.idFamily === id || f.url.includes(id)
  );

  if (family) {
    return NextResponse.json({
      ...family,
      images: {
        alphabet: family.images.alphabet,
        pangram: familyDetails.images.pangram,
      },
    });
  }

  return NextResponse.json({ error: "Font not found" }, { status: 404 });
}
