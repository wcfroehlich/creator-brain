import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams =
    request.nextUrl.searchParams;

  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.json(
      {
        error: "No authorization code provided.",
      },
      {
        status: 400,
      }
    );
  }

  const tokenResponse = await fetch(
    "https://oauth2.googleapis.com/token",
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/x-www-form-urlencoded",
      },

      body: new URLSearchParams({
        code,

        client_id:
          process.env.YOUTUBE_CLIENT_ID || "",

        client_secret:
          process.env.YOUTUBE_CLIENT_SECRET || "",

        redirect_uri:
          process.env.YOUTUBE_REDIRECT_URI || "",

        grant_type: "authorization_code",
      }),
    }
  );

  const tokenData =
    await tokenResponse.json();

  console.log(
    "YOUTUBE TOKEN RESPONSE:",
    tokenData
  );

  return NextResponse.redirect(
    "http://localhost:3000/settings/connections"
  );
}