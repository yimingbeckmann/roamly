export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query");
  if (!query) return Response.json({ rating: null, count: null }, { status: 400 });

  const key = process.env.GOOGLE_SEARCH_KEY;
  if (!key) return Response.json({ rating: null, count: null });

  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "places.rating,places.userRatingCount",
      },
      body: JSON.stringify({ textQuery: query }),
      next: { revalidate: 86400 },
    });
    const data = await res.json();
    const place = data?.places?.[0];
    return Response.json({
      rating: place?.rating ?? null,
      count: place?.userRatingCount ?? null,
    });
  } catch {
    return Response.json({ rating: null, count: null });
  }
}
