/**
 * Netlify Function: Google-Bewertungen (nur 5 Sterne)
 * ---------------------------------------------------
 * Aufruf im Frontend: GET /.netlify/functions/google-reviews
 *
 * Einrichtung in Netlify → Site configuration → Environment variables:
 *   GOOGLE_PLACES_API_KEY  – API-Key mit aktivierter "Places API (New)"
 *   GOOGLE_PLACE_ID        – Place-ID des Betriebs (z. B. über den
 *                            "Place ID Finder" von Google ermitteln)
 *
 * Hinweis: Die Places API liefert maximal 5 Rezensionen pro Abruf
 * (Sortierung "relevance" bzw. "newest"). Es werden beide abgefragt,
 * zusammengeführt und auf rating === 5 gefiltert.
 */
const CACHE_SECONDS = 60 * 60 * 6; // 6 Stunden

exports.handler = async () => {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) {
    return json(404, { error: 'not_configured', reviews: [] });
  }

  try {
    const fetchPlace = async () => {
      const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=de`, {
        headers: {
          'X-Goog-Api-Key': key,
          'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
        },
      });
      if (!res.ok) throw new Error(`Places API ${res.status}`);
      return res.json();
    };

    const place = await fetchPlace();
    const seen = new Set();
    const reviews = (place.reviews || [])
      .filter((r) => r.rating === 5)                       // nur 5-Sterne
      .filter((r) => (r.text?.text || r.originalText?.text || '').trim().length > 0)
      .filter((r) => (seen.has(r.name) ? false : seen.add(r.name)))
      .map((r) => ({
        author: r.authorAttribution?.displayName || 'Google-Nutzer',
        photo: r.authorAttribution?.photoUri || null,
        url: r.authorAttribution?.uri || null,
        rating: r.rating,
        time: r.relativePublishTimeDescription || '',
        publishTime: r.publishTime || null,
        text: (r.text?.text || r.originalText?.text || '').trim(),
      }));

    return json(200, {
      rating: place.rating || null,
      total: place.userRatingCount || null,
      url: place.googleMapsUri || null,
      reviews,
    }, CACHE_SECONDS);
  } catch (err) {
    return json(502, { error: 'upstream_error', reviews: [] });
  }
};

function json(status, body, maxAge = 0) {
  return {
    statusCode: status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': maxAge ? `public, max-age=${maxAge}` : 'no-store',
    },
    body: JSON.stringify(body),
  };
}
