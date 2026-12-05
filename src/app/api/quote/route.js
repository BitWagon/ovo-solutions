
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Quote from "@/models/Quote";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const body = await request.json();

    const service = String(body.service || "").trim();
    const customerType = String(body.customerType || "").trim();
    const postcode = String(body.postcode || "").trim();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();

    // Required fields
    if (!service || !customerType || !postcode || !name || !email) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete all required fields.",
        },
        { status: 400 }
      );
    }

    // Customer type validation
    if (!["Home", "Business"].includes(customerType)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please select Home or Business.",
        },
        { status: 400 }
      );
    }

    // Field length validation
    if (
      service.length > 100 ||
      postcode.length > 20 ||
      name.length > 100 ||
      email.length > 254 ||
      phone.length > 30 ||
      message.length > 5000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "One or more fields exceed the allowed length.",
        },
        { status: 400 }
      );
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const quote = await Quote.create({
      service,
      customerType,
      postcode,
      name,
      email,
      phone,
      message,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your quote request has been submitted successfully.",
        id: quote._id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Quote API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your quote request right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
