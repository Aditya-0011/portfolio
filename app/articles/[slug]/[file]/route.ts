import { GetPicture } from "@/data/architecture";
import { GatewayError } from "@/lib/objects";

const SLUG = /^[a-z0-9-]+$/;
const PICTURE = /^[a-z0-9-]+\.svg$/;

const failure = (status: number) =>
  new Response(null, { status, headers: { "Cache-Control": "no-store" } });

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string; file: string }> },
) {
  const { slug, file } = await params;
  if (!SLUG.test(slug) || !PICTURE.test(file)) return failure(404);

  try {
    return new Response(await GetPicture(slug, file), {
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control":
          "public, max-age=300, s-maxage=3600, stale-while-revalidate=604800",
      },
    });
  } catch (error) {
    if (error instanceof GatewayError && error.status === 404) {
      return failure(404);
    }
    // eslint-disable-next-line no-console
    console.error(`[articles] ${slug}/${file} could not be loaded`, error);
    return failure(502);
  }
}
