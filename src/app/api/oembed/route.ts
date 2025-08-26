
import { NextRequest, NextResponse } from 'next/server';

// In a real application, you would use a secure way to store and access this token,
// for example, using environment variables. For this prototype, it's hardcoded.
// This is a placeholder and will need to be replaced with a valid token.
const ACCESS_TOKEN = process.env.INSTAGRAM_ACCESS_TOKEN || 'EAAGn0z340SkBOzSnZCgD9kZD'; // Placeholder

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');

  if (!url) {
    return NextResponse.json({ error: 'URL parameter is required' }, { status: 400 });
  }

  try {
    // This is a placeholder API call. In a real scenario, you would fetch from:
    // `https://graph.facebook.com/v18.0/instagram_oembed?url=${encodeURIComponent(url)}&access_token=${ACCESS_TOKEN}`
    // For now, we return a mock response to simulate a successful fetch.
    const mockHtml = `
      <blockquote class="instagram-media" data-instgrm-permalink="${url}" data-instgrm-version="14">
        <a href="${url}"></a>
      </blockquote>
      <script async src="//www.instagram.com/embed.js"></script>
    `;

    return NextResponse.json({ html: mockHtml });

  } catch (error) {
    console.error('oEmbed fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch oEmbed data' }, { status: 500 });
  }
}
