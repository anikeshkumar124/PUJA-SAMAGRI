
import { NextRequest, NextResponse } from 'next/server';

const API_KEY = process.env.YOUTUBE_API_KEY;
const PLAYLIST_ID = 'UUshr-03j7sW-tAI-8S-zNBw'; // Channel's "uploads" playlist ID
const BASE_URL = 'https://www.googleapis.com/youtube/v3/playlistItems';

export async function GET(request: NextRequest) {
  if (!API_KEY) {
    return NextResponse.json({ error: 'YouTube API key is not configured.' }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const pageToken = searchParams.get('pageToken') || '';

  const url = `${BASE_URL}?part=snippet&playlistId=${PLAYLIST_ID}&maxResults=10&key=${API_KEY}&pageToken=${pageToken}`;

  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 } // Cache for 1 hour
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('YouTube API Error:', errorData);
      const errorMessage = errorData.error?.message || 'Failed to fetch data from YouTube API.';
      return NextResponse.json({ error: errorMessage }, { status: response.status });
    }

    const data = await response.json();

    const shorts = data.items.map((item: any) => ({
      id: item.snippet.resourceId.videoId,
      title: item.snippet.title,
    }));

    return NextResponse.json({
      shorts,
      nextPageToken: data.nextPageToken,
    });
  } catch (error) {
    console.error('Server-side fetch error:', error);
    return NextResponse.json({ error: 'An internal server error occurred.' }, { status: 500 });
  }
}
