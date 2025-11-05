
import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;
const CHANNEL_ID = 'UCEk1jBxAl6fe-_G37G7huQA';
const UPLOADS_PLAYLIST_ID = CHANNEL_ID.replace(/^UC/, 'UU');

const youtube = google.youtube({
  version: 'v3',
  auth: YOUTUBE_API_KEY,
});

// Helper to parse ISO 8601 duration
const parseDuration = (duration: string) => {
    const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
    if (!match) return 0;
    const hours = (parseInt(match[1]) || 0);
    const minutes = (parseInt(match[2]) || 0);
    const seconds = (parseInt(match[3]) || 0);
    return hours * 3600 + minutes * 60 + seconds;
}

export async function GET(request: NextRequest) {
  if (!YOUTUBE_API_KEY) {
    return NextResponse.json({ error: 'YouTube API key is not configured.' }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const pageToken = searchParams.get('pageToken') || undefined;

  try {
    // 1. Fetch video IDs from the uploads playlist
    const playlistResponse = await youtube.playlistItems.list({
        part: ['contentDetails'],
        playlistId: UPLOADS_PLAYLIST_ID,
        maxResults: 20, // Fetch more initially to account for filtering
        pageToken: pageToken,
    });
    
    const videoIds = playlistResponse.data.items
        ?.map(item => item.contentDetails?.videoId)
        .filter((id): id is string => !!id);

    if (!videoIds || videoIds.length === 0) {
        return NextResponse.json({
            shorts: [],
            nextPageToken: playlistResponse.data.nextPageToken,
        });
    }

    // 2. Fetch video details to filter by duration and get thumbnails
    const videosResponse = await youtube.videos.list({
        part: ['snippet', 'contentDetails'],
        id: videoIds,
        maxResults: videoIds.length,
    });

    // 3. Filter for videos that are 60 seconds or less
    const shorts = (videosResponse.data.items || [])
        .filter(item => {
            const duration = item.contentDetails?.duration;
            return duration ? parseDuration(duration) <= 60 : false;
        })
        .map(item => ({
            id: item.id!,
            title: item.snippet?.title || 'Untitled Short',
            thumbnail: item.snippet?.thumbnails?.high?.url || item.snippet?.thumbnails?.default?.url || '',
        }));

    return NextResponse.json({
      shorts,
      nextPageToken: playlistResponse.data.nextPageToken,
    });

  } catch (error: any) {
    console.error('Server-side fetch error:', error.response?.data?.error || error.message);
    const errorMessage = error.response?.data?.error?.message || 'An internal server error occurred.';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
