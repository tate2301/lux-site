import { NextRequest, NextResponse } from "next/server";
import { HARARE_SUBURB_PRESETS } from "@/lib/pricing";

export const dynamic = "force-dynamic";

const ZIMRE_PARK_LAT = -17.865564;
const ZIMRE_PARK_LNG = 31.210915;
const SEARCH_RADIUS_METRES = 35_000;

function tidyAddress(s: string): string {
  return s
    .replace(/,\s*Zimbabwe\s*$/i, "")
    .replace(/^[A-Z0-9]{4}\+[A-Z0-9]{2,3}\s*,?\s*/, "")
    .trim();
}

export interface PlaceResultItem {
  id: string;
  name: string;
  around: string | null;
  text: string;
  lat?: number;
  lng?: number;
  placeId?: string;
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const q = (sp.get("q") ?? "").trim();
  const placeId = (sp.get("placeId") ?? "").trim();
  const session = (sp.get("session") ?? "").trim() || undefined;
  const latParam = sp.get("lat");
  const lngParam = sp.get("lng");

  const googleKey =
    process.env.GOOGLE_MAPS_API_KEY || process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;

  // 1. Reverse geocode when lat & lng are passed
  if (latParam != null && lngParam != null && !q && !placeId) {
    const lat = Number(latParam);
    const lng = Number(lngParam);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      return NextResponse.json({ error: "Invalid coordinates" }, { status: 400 });
    }

    if (googleKey) {
      try {
        const r = await fetch(
          `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&language=en&key=${googleKey}&result_type=street_address|premise|route|neighborhood|sublocality|locality`
        );
        if (r.ok) {
          const j = await r.json();
          const hit = j?.results?.[0];
          if (hit?.formatted_address) {
            const cleaned = tidyAddress(String(hit.formatted_address));
            return NextResponse.json({
              place: {
                name: cleaned.split(",")[0]?.trim() || "Current location",
                address: cleaned,
                lat,
                lng,
              },
            });
          }
        }
      } catch {
        /* fall through to Nominatim */
      }
    }

    try {
      const nom = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=16`,
        { headers: { "User-Agent": "LuxLiquorWeb/1.0 (https://luxliquor.co.zw)" } }
      );
      if (nom.ok) {
        const data = await nom.json();
        const label = tidyAddress(String(data?.display_name ?? "Your GPS location"));
        return NextResponse.json({
          place: {
            name: data?.name || label.split(",")[0] || "Your location",
            address: label,
            lat,
            lng,
          },
        });
      }
    } catch {
      /* ignore */
    }

    return NextResponse.json({
      place: {
        name: "Your GPS location",
        address: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
        lat,
        lng,
      },
    });
  }

  // 2. Resolve a Google Place ID into exact coordinates
  if (placeId && googleKey) {
    try {
      const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}${
        session ? `?sessionToken=${encodeURIComponent(session)}` : ""
      }`;
      const r = await fetch(url, {
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": googleKey,
          "X-Goog-FieldMask": "displayName,formattedAddress,location",
        },
      });
      if (r.ok) {
        const j = await r.json();
        const lat = j?.location?.latitude;
        const lng = j?.location?.longitude;
        if (typeof lat === "number" && typeof lng === "number") {
          return NextResponse.json({
            place: {
              name: j?.displayName?.text ?? tidyAddress(j?.formattedAddress ?? ""),
              address: tidyAddress(j?.formattedAddress ?? ""),
              lat,
              lng,
            },
          });
        }
      }
    } catch {
      /* fall through */
    }
    return NextResponse.json({ place: null });
  }

  // 3. Autocomplete query across Harare, Ruwa & Zimbabwe
  if (q.length < 2) {
    return NextResponse.json({ suggestions: [] });
  }

  const presetMatches: PlaceResultItem[] = HARARE_SUBURB_PRESETS.filter(
    (p) =>
      p.name.toLowerCase().includes(q.toLowerCase()) ||
      p.zone.toLowerCase().includes(q.toLowerCase())
  )
    .slice(0, 3)
    .map((p) => ({
      id: `preset-${p.id}`,
      name: p.name,
      around: `${p.zone}, Zimbabwe`,
      text: `${p.name}, Harare & Beyond`,
      lat: p.lat,
      lng: p.lng,
    }));

  if (googleKey) {
    try {
      const r = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": googleKey,
        },
        body: JSON.stringify({
          input: q,
          ...(session ? { sessionToken: session } : {}),
          languageCode: "en",
          includedRegionCodes: ["zw"],
          locationBias: {
            circle: {
              center: { latitude: ZIMRE_PARK_LAT, longitude: ZIMRE_PARK_LNG },
              radius: SEARCH_RADIUS_METRES,
            },
          },
        }),
      });
      if (r.ok) {
        const j = await r.json();
        const googleItems: PlaceResultItem[] = (j?.suggestions ?? []).flatMap(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (s: any): PlaceResultItem[] => {
            const p = s?.placePrediction;
            const text = p?.text?.text;
            if (!p?.placeId || !text) return [];
            return [
              {
                id: String(p.placeId),
                placeId: String(p.placeId),
                name: p.structuredFormat?.mainText?.text ?? text,
                around: p.structuredFormat?.secondaryText?.text ?? null,
                text: tidyAddress(String(text)),
              },
            ];
          }
        );
        if (googleItems.length > 0) {
          return NextResponse.json({
            suggestions: [...presetMatches, ...googleItems].slice(0, 7),
          });
        }
      }
    } catch {
      /* fall through to Nominatim */
    }
  }

  // Fallback: OpenStreetMap Nominatim scoped to Zimbabwe (zw)
  try {
    const nom = await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=zw&limit=5&q=${encodeURIComponent(
        q
      )}`,
      { headers: { "User-Agent": "LuxLiquorWeb/1.0 (https://luxliquor.co.zw)" } }
    );
    if (nom.ok) {
      const rows = (await nom.json()) as {
        place_id: number;
        display_name: string;
        name?: string;
        lat: string;
        lon: string;
      }[];
      const nomItems: PlaceResultItem[] = rows.map((row) => {
        const cleaned = tidyAddress(row.display_name);
        const parts = cleaned.split(",").map((x) => x.trim());
        return {
          id: `nom-${row.place_id}`,
          name: row.name || parts[0] || q,
          around: parts.slice(1, 3).join(", ") || "Zimbabwe",
          text: cleaned,
          lat: Number(row.lat),
          lng: Number(row.lon),
        };
      });
      return NextResponse.json({
        suggestions: [...presetMatches, ...nomItems].slice(0, 7),
      });
    }
  } catch {
    /* ignore */
  }

  return NextResponse.json({ suggestions: presetMatches });
}
