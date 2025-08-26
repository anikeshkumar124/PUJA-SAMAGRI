
"use client";

import { useEffect, useState, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { Skeleton } from '../ui/skeleton';

interface InstagramEmbedProps {
    permalink: string;
}

interface OEmbedResponse {
    html: string;
    // other properties like author_name, etc. are available but we only need html
}

const cache = new Map<string, OEmbedResponse>();

const InstagramEmbed = ({ permalink }: InstagramEmbedProps) => {
    const [html, setHtml] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const { ref, inView } = useInView({
        triggerOnce: true,
        rootMargin: '200px 0px', // Start loading when it's 200px from the viewport
    });
    const hasFetched = useRef(false);

    useEffect(() => {
        if (inView && !hasFetched.current) {
            hasFetched.current = true;
            
            const fetchEmbed = async () => {
                if (cache.has(permalink)) {
                    setHtml(cache.get(permalink)!.html);
                    setIsLoading(false);
                    return;
                }

                setIsLoading(true);
                try {
                    // Note: This fetch needs to be proxied in production to avoid CORS issues
                    // if the Instagram API doesn't support direct client-side requests.
                    // For development, browser extensions can disable CORS.
                    // A proper implementation would use a Next.js API route as a proxy.
                    const response = await fetch(`https://graph.facebook.com/v18.0/instagram_oembed?url=${permalink}&access_token=EAAGn0z340SkBO05e8V3QhQ37W7ZC9nZCk978cJZBeZBZAo20YyWc8ZCHgHXZAq2lWlK13NnZAXu1XJ8Jv2ZC1x9ZBZBeZB1nZA0eXg1gCgH5ZBZA2ZBZA5rN6jZB1K9e5JgL78ZALH2ZAyZAZA9ZCZA0iXyZBwZDZD`);
                    if (!response.ok) {
                        throw new Error('Failed to fetch oEmbed');
                    }
                    const data: OEmbedResponse = await response.json();
                    cache.set(permalink, data);
                    setHtml(data.html);
                } catch (error) {
                    console.error("Error fetching Instagram oEmbed:", error);
                    setHtml('<p class="text-center text-destructive-foreground">Could not load Reel.</p>');
                } finally {
                    setIsLoading(false);
                }
            };

            fetchEmbed();
        }
    }, [inView, permalink]);

     useEffect(() => {
        // After the HTML is set, find the script and execute it to initialize the embed
        if (html) {
            const container = document.getElementById(`embed-container-${permalink.split('/')[4]}`);
            if (container) {
                const script = container.querySelector('script');
                if (script) {
                    const newScript = document.createElement('script');
                    newScript.src = script.src;
                    newScript.async = true;
                    newScript.onload = () => {
                         if (window.instgrm) {
                            window.instgrm.Embeds.process();
                         }
                    }
                    document.body.appendChild(newScript);
                }
            }
        }
    }, [html, permalink]);

    return (
        <div ref={ref} className="w-full aspect-[9/16] bg-muted rounded-lg overflow-hidden relative">
            {isLoading && (
                 <div className="w-full h-full flex flex-col items-center justify-center">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <Skeleton className="h-4 w-32 mt-4" />
                    <Skeleton className="h-4 w-24 mt-2" />
                </div>
            )}
            {html && (
                <div
                    id={`embed-container-${permalink.split('/')[4]}`}
                    className="w-full h-full [&>iframe]:!m-0 [&>iframe]:!min-w-full [&>iframe]:h-full"
                    dangerouslySetInnerHTML={{ __html: html }}
                />
            )}
        </div>
    );
};

export default InstagramEmbed;
