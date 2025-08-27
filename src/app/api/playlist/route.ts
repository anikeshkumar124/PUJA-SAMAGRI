
import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

const youtube = google.youtube({
  version: 'v3',
  auth: YOUTUBE_API_KEY,
});

export async function GET(request: NextRequest) {
  if (!YOUTUBE_API_KEY) {
    return NextResponse.json({ error: 'YouTube API key is not configured.' }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const playlistId = searchParams.get('playlistId');

  if (!playlistId) {
    return NextResponse.json({ error: 'Playlist ID is required.' }, { status: 400 });
  }

  try {
    const response = await youtube.playlistItems.list({
      part: ['snippet'],
      playlistId: playlistId,
      maxResults: 50, // Fetch up to 50 items from the playlist
    });

    const videos = response.data.items?.map(item => ({
      id: item.snippet?.resourceId?.videoId,
      title: item.snippet?.title,
      thumbnail: item.snippet?.thumbnails?.medium?.url,
      channel: item.snippet?.videoOwnerChannelTitle,
    }));

    return NextResponse.json({ videos });

  } catch (error: any) {
    console.error('Server-side fetch error:', error.response?.data?.error || error.message);
    const errorMessage = error.response?.data?.error?.message || 'An internal server error occurred.';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
