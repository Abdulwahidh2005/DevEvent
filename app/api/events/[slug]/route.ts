import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Event, { IEvent } from "@/database/event.model";

type RouteParams = {
  slug: string;
};

/**
 * GET /api/events/[slug]
 */
export async function GET(
  _req: NextRequest,
  context: { params: Promise<RouteParams> }   // ✅ params is a Promise
) {
  try {
    const { slug: rawSlug } = await context.params; // ✅ await params

    // Basic validation
    if (!rawSlug || typeof rawSlug !== "string") {
      return NextResponse.json(
        { message: "A valid 'slug' route parameter is required." },
        { status: 400 }
      );
    }

    const slug = rawSlug.trim().toLowerCase();

    if (!slug) {
      return NextResponse.json(
        { message: "Event slug cannot be empty." },
        { status: 400 }
      );
    }

    await connectDB();

    const event: IEvent | null = await Event.findOne({ slug }).lean<IEvent>();

    if (!event) {
      return NextResponse.json(
        { message: "Event not found for the given slug." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "Event fetched successfully",
        event,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching event by slug:", error);
    return NextResponse.json(
      { message: "Failed to fetch event." },
      { status: 500 }
    );
  }
}
