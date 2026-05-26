import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const accessToken =
    searchParams.get("access_token");

  if (!accessToken) {
    return NextResponse.json(
      {
        error: "Missing access token.",
      },
      {
        status: 400,
      }
    );
  }

  try {
    /* =========================
       CHANNEL INFO
    ========================= */

    const channelResponse = await fetch(
      "https://www.googleapis.com/youtube/v3/channels?part=statistics,snippet&mine=true",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    const channelData =
      await channelResponse.json();

    /* =========================
       ANALYTICS
    ========================= */

    const today = new Date();

    const endDate = today
      .toISOString()
      .split("T")[0];

    const startDate = new Date(
      today.getTime() -
        30 * 24 * 60 * 60 * 1000
    )
      .toISOString()
      .split("T")[0];

    const analyticsUrl =
      `https://youtubeanalytics.googleapis.com/v2/reports` +
      `?ids=channel==MINE` +
      `&startDate=${startDate}` +
      `&endDate=${endDate}` +
      `&metrics=views,estimatedMinutesWatched,averageViewDuration,subscribersGained`;


    const analyticsResponse = await fetch(
      analyticsUrl,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    const analyticsData =
      await analyticsResponse.json();

    return NextResponse.json({
      channel: channelData,
      analytics: analyticsData,
    });

  } catch (error) {
    console.error(
      "YOUTUBE CHANNEL STATS ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Failed to fetch YouTube stats.",
      },
      {
        status: 500,
      }
    );
  }
}