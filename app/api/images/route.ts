async function fetchHotelPhoto(query: string, key: string, index: number): Promise<string | null> {
  try {
    const searchRes = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "places.photos",
      },
      body: JSON.stringify({ textQuery: query }),
    });
    const data = await searchRes.json();
    const photos = data?.places?.[0]?.photos ?? [];
    const photo = photos[index] ?? photos[0];
    if (!photo?.name) return null;
    return `https://places.googleapis.com/v1/${photo.name}/media?maxWidthPx=1200&key=${key}`;
  } catch {
    return null;
  }
}

async function fetchWikipediaImage(query: string): Promise<string | null> {
  try {
    const searchRes = await fetch(
      `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=1&format=json&origin=*`
    );
    const searchData = await searchRes.json();
    const title = searchData?.query?.search?.[0]?.title;
    if (!title) return null;

    const imgRes = await fetch(
      `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=pageimages&format=json&pithumbsize=800&origin=*`
    );
    const imgData = await imgRes.json();
    const pages = imgData?.query?.pages ?? {};
    const page = Object.values(pages)[0] as any;
    return page?.thumbnail?.source ?? null;
  } catch {
    return null;
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query");
  const type = searchParams.get("type") ?? "destination";
  const index = parseInt(searchParams.get("index") ?? "0", 10);
  if (!query) return Response.json({ url: null }, { status: 400 });

  const googleKey = process.env.GOOGLE_SEARCH_KEY;

  if ((type === "hotel" || type === "hotel-banner") && googleKey) {
    const photoIndex = type === "hotel-banner" ? 2 : 0;
    const url = await fetchHotelPhoto(query, googleKey, photoIndex);
    if (url) return Response.json({ url });
  }

  const url = await fetchWikipediaImage(query);
  return Response.json({ url });
}
