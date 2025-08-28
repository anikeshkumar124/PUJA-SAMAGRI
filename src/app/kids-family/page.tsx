
"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Users,
  Search,
  BookOpen,
  Play,
  ChevronRight,
  Music,
  Heart,
  User,
  Book,
  Sparkles,
  RefreshCw,
  Clock,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

// YouTube Playlists Data - Replace with your actual playlist data
const youtubePlaylists = [
  {
    id: 1,
    title: "Bible Stories for Kids 📖",
    description: "Amazing Bible stories that teach important lessons",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
    color: "from-blue-400 to-purple-600",
    youtubePlaylistId: "PLwO2Kfa63UMa1Nipd4tmRkFGQcbq3XAa8", // Your actual playlist ID
    videoCount: 25,
    videos: [
      {
        id: 1,
        title: "Noah's Ark - The Great Flood 🌈",
        youtubeId: "AK0hu0Zxua4", // Replace with actual YouTube video ID
        thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
        duration: "12:34",
        description: "Join Noah and the animals on their amazing journey through the great flood!",
        views: "2.1M views",
        uploadDate: "2 weeks ago"
      },
      {
        id: 2,
        title: "David and Goliath - Faith Over Fear 💪",
        youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
        thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
        duration: "10:45",
        description: "How young David defeated the giant Goliath with faith and courage",
        views: "1.8M views",
        uploadDate: "1 month ago"
      },
      {
        id: 3,
        title: "Moses Parts the Red Sea 🌊",
        youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
        thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
        duration: "13:20",
        description: "The amazing miracle of the Red Sea crossing",
        views: "3.2M views",
        uploadDate: "3 weeks ago"
      },
      // Add more videos for this playlist...
    ]
  },
  {
    id: 2,
    title: "Jesus Stories for Children 💕",
    description: "Beautiful stories about Jesus and His love for children",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
    color: "from-yellow-400 to-orange-500",
    youtubePlaylistId: "YOUR_PLAYLIST_ID_2",
    videoCount: 18,
    videos: [
      {
        id: 4,
        title: "Jesus is Born - The Christmas Story 🌟",
        youtubeId: "dQw4w9WgXcQ",
        thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
        duration: "14:20",
        description: "The wonderful story of Jesus' birth in Bethlehem",
        views: "4.5M views",
        uploadDate: "1 week ago"
      },
      {
        id: 5,
        title: "Jesus Loves the Little Children 👶",
        youtubeId: "dQw4w9WgXcQ",
        thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
        duration: "8:45",
        description: "How Jesus welcomed and blessed the children",
        views: "2.7M views",
        uploadDate: "2 weeks ago"
      },
      // Add more videos...
    ]
  },
  {
    id: 3,
    title: "Kids Worship Songs 🎵",
    description: "Fun and uplifting worship songs for children",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
    color: "from-pink-400 to-purple-500",
    youtubePlaylistId: "YOUR_PLAYLIST_ID_3",
    videoCount: 30,
    videos: [
      {
        id: 6,
        title: "Jesus Loves Me - Kids Song 💖",
        youtubeId: "dQw4w9WgXcQ",
        thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
        duration: "3:45",
        description: "The classic song about God's love",
        views: "5.2M views",
        uploadDate: "4 days ago"
      },
      // Add more videos...
    ]
  },
  {
    id: 4,
    title: "Bible Heroes Adventures 🦸‍♂️",
    description: "Stories of brave heroes who trusted in God",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
    color: "from-green-400 to-blue-500",
    youtubePlaylistId: "YOUR_PLAYLIST_ID_4",
    videoCount: 15,
    videos: []
  },
  {
    id: 5,
    title: "Parables for Kids 🌱",
    description: "Jesus' teaching stories made simple for children",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
    color: "from-indigo-400 to-cyan-500",
    youtubePlaylistId: "YOUR_PLAYLIST_ID_5",
    videoCount: 12,
    videos: []
  },
  {
    id: 6,
    title: "Creation Story 🌍",
    description: "How God created the beautiful world in 7 days",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
    color: "from-emerald-400 to-teal-500",
    youtubePlaylistId: "YOUR_PLAYLIST_ID_6",
    videoCount: 8,
    videos: []
  },
  {
    id: 7,
    title: "Miracles of Jesus ✨",
    description: "Amazing miracles that Jesus performed",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
    color: "from-violet-400 to-purple-500",
    youtubePlaylistId: "YOUR_PLAYLIST_ID_7",
    videoCount: 20,
    videos: []
  },
  {
    id: 8,
    title: "Bible Bedtime Stories 🌙",
    description: "Peaceful Bible stories perfect for bedtime",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
    color: "from-slate-400 to-blue-600",
    youtubePlaylistId: "YOUR_PLAYLIST_ID_8",
    videoCount: 22,
    videos: []
  },
  {
    id: 9,
    title: "Kids Prayer Time 🙏",
    description: "Learning to pray and talk with God",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
    color: "from-rose-400 to-pink-500",
    youtubePlaylistId: "YOUR_PLAYLIST_ID_9",
    videoCount: 10,
    videos: []
  },
  {
    id: 10,
    title: "Bible Memory Verses 📚",
    description: "Fun ways to memorize important Bible verses",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
    color: "from-amber-400 to-orange-500",
    youtubePlaylistId: "YOUR_PLAYLIST_ID_10",
    videoCount: 16,
    videos: []
  }
];

// Playlist Card Component
function PlaylistCard({ playlist, onSelect }: { playlist: any, onSelect: (p: any) => void }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group cursor-pointer"
      onClick={() => onSelect(playlist)}
    >
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
        <div className={`h-40 bg-gradient-to-br ${playlist.color} relative flex items-center justify-center`}>
          <div className="text-4xl opacity-70">📺</div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
            {playlist.videoCount} videos
          </div>
          <div className="absolute bottom-3 left-3 right-3">
            <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 mx-auto w-fit opacity-0 group-hover:opacity-100 transition-opacity">
              <Play className="w-5 h-5 text-gray-800 fill-gray-800" />
            </div>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">{playlist.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">{playlist.description}</p>
          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="text-xs">
              Playlist
            </Badge>
            <div className="flex items-center text-gray-600 group-hover:translate-x-1 transition-transform">
              <span className="text-sm">View all</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Video Card Component for playlist view
function VideoCard({ video, index, isActive, onPlay }: { video: any, index: number, isActive: boolean, onPlay: (v: any, i: number) => void }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`group cursor-pointer ${isActive ? 'bg-blue-50 border-blue-200' : 'bg-white hover:bg-gray-50'} rounded-lg border p-3 transition-all`}
      onClick={() => onPlay(video, index)}
    >
      <div className="flex gap-3">
        <div className="flex-shrink-0 relative">
          <div className="w-32 h-20 bg-gray-200 rounded-lg overflow-hidden">
            <img 
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-1 right-1 bg-black/80 text-white px-1 text-xs rounded">
            {video.duration}
          </div>
          {!isActive && (
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 rounded-lg">
              <div className="bg-white rounded-full p-2">
                <Play className="w-4 h-4 text-gray-800 fill-gray-800" />
              </div>
            </div>
          )}
          {isActive && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-lg">
              <div className="bg-blue-600 rounded-full p-2">
                <Play className="w-4 h-4 text-white fill-white" />
              </div>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-1">
            <h4 className={`text-sm font-medium line-clamp-2 ${isActive ? 'text-blue-700' : 'text-gray-900'}`}>
              {video.title}
            </h4>
            <span className="text-xs text-gray-500 ml-2 flex-shrink-0">#{index + 1}</span>
          </div>
          <p className="text-xs text-gray-600 line-clamp-2 mb-2">{video.description}</p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>{video.views}</span>
            <span>•</span>
            <span>{video.uploadDate}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Main Video Player Component
function VideoPlayer({ video, playlist, currentIndex, onNext, onPrevious }: { video: any, playlist: any, currentIndex: number, onNext: () => void, onPrevious: () => void }) {
  if (!video) return null;

  const hasNext = currentIndex < playlist.videos.length - 1;
  const hasPrevious = currentIndex > 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      <div className="relative">
        <div className="w-full aspect-video">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded-t-xl"
          />
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900 mb-2">{video.title}</h2>
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
              <span>{video.views}</span>
              <span>•</span>
              <span>{video.uploadDate}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {video.duration}
              </span>
            </div>
            <p className="text-gray-700 mb-4">{video.description}</p>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className={`bg-gradient-to-r ${playlist.color} text-white border-0`}>
                {playlist.title}
              </Badge>
              <Badge variant="secondary">
                Video {currentIndex + 1} of {playlist.videos.length}
              </Badge>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              onClick={onPrevious}
              disabled={!hasPrevious}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>
            <Button
              onClick={onNext}
              disabled={!hasNext}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Heart className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function KidsFamilyPage() {
  const [selectedPlaylist, setSelectedPlaylist] = useState<any>(null);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [query, setQuery] = useState("");
  const [tagFilter, setTagFilter] = useState<string | null>(null);

  const tags = [
      { name: "Stories", icon: BookOpen, color: "bg-blue-100 text-blue-800" },
      { name: "Songs", icon: Music, color: "bg-pink-100 text-pink-800" },
      { name: "Heroes", icon: User, color: "bg-green-100 text-green-800" },
      { name: "Prayers", icon: Heart, color: "bg-purple-100 text-purple-800" },
      { name: "Learning", icon: Book, color: "bg-yellow-100 text-yellow-800" },
  ];

  const selectPlaylist = (playlist: any) => {
    setSelectedPlaylist(playlist);
    setCurrentVideoIndex(0);
  };

  const playVideo = (video: any, index: number) => {
    setCurrentVideoIndex(index);
  };

  const nextVideo = () => {
    if (selectedPlaylist && currentVideoIndex < selectedPlaylist.videos.length - 1) {
      setCurrentVideoIndex(currentVideoIndex + 1);
    }
  };

  const previousVideo = () => {
    if (currentVideoIndex > 0) {
      setCurrentVideoIndex(currentVideoIndex - 1);
    }
  };

  const backToPlaylists = () => {
    setSelectedPlaylist(null);
    setCurrentVideoIndex(0);
  };

  const currentVideo = selectedPlaylist?.videos[currentVideoIndex];
  const filteredPlaylists = youtubePlaylists.filter(playlist => 
    (playlist.title.toLowerCase().includes(query.toLowerCase()) ||
    playlist.description.toLowerCase().includes(query.toLowerCase())) &&
    (!tagFilter || playlist.title.toLowerCase().includes(tagFilter.toLowerCase()) || playlist.description.toLowerCase().includes(tagFilter.toLowerCase()))
  );

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-background to-muted/20">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={selectedPlaylist ? backToPlaylists : undefined}
              asChild={!selectedPlaylist}
              className="shrink-0"
            >
              {selectedPlaylist ? (
                <div>
                  <ArrowLeft className="h-5 w-5" />
                  <span className="sr-only">Back to Playlists</span>
                </div>
              ) : (
                <Link href="/">
                  <ArrowLeft className="h-5 w-5" />
                  <span className="sr-only">Back to Home</span>
                </Link>
              )}
            </Button>
            <div className="flex items-center gap-2">
              <Users className="h-7 w-7 text-primary" />
              <h1 className="font-headline text-xl font-bold leading-none tracking-tight md:text-2xl">
                {selectedPlaylist ? selectedPlaylist.title : "Kids & Family"}
              </h1>
            </div>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <Button variant="outline" size="sm" className="gap-2" onClick={() => { setQuery(""); setTagFilter(null); }}>
              <RefreshCw className="h-4 w-4" /> Reset
            </Button>
            <Button variant="default" size="sm" className="gap-2">
              <Sparkles className="h-4 w-4" />
              Surprise me
            </Button>
          </div>
        </div>
      </header>

      {!selectedPlaylist ? (
        // Playlist Selection View
        <>
          {/* Hero Section */}
            <section className="border-b">
                <div className="container py-8 md:py-12">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="p-8 rounded-2xl bg-gradient-to-br from-yellow-50 via-peach-50 to-orange-50 text-center"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold font-headline bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent mb-2">
                            Spiritual Adventures for Kids
                        </h2>
                        <p className="text-muted-foreground mb-6">
                           ✨ Explore our carefully selected playlists for young hearts.
                        </p>

                        <div className="max-w-xl mx-auto mb-6">
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input
                                    className="pl-12 h-12 rounded-full shadow-sm hover:bg-gray-50 transition-colors"
                                    placeholder="🔍 Search kids’ playlists..."
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    aria-label="Search kids playlists"
                                />
                            </div>
                        </div>

                        <motion.div 
                            className="flex flex-wrap items-center justify-center gap-3"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                        >
                            {tags.map((tag) => (
                                <motion.button
                                    key={tag.name}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setTagFilter(tagFilter === tag.name ? null : tag.name)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all duration-200 shadow-sm border-2 ${
                                        tagFilter === tag.name 
                                        ? `${tag.color} border-current` 
                                        : 'bg-white hover:shadow-md'
                                    }`}
                                >
                                    <tag.icon className="h-4 w-4" />
                                    {tag.name}
                                </motion.button>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </section>

          <main className="flex-1">
            <div className="container py-8">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filteredPlaylists.map((playlist) => (
                  <PlaylistCard
                    key={playlist.id}
                    playlist={playlist}
                    onSelect={selectPlaylist}
                  />
                ))}
              </motion.div>

              {filteredPlaylists.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No playlists found</h3>
                  <p className="text-gray-600">Try adjusting your search terms</p>
                </div>
              )}
            </div>
          </main>
        </>
      ) : (
        // Playlist Video View
        <main className="flex-1">
          <div className="container py-8">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Main Video Player */}
              <div className="xl:col-span-2">
                <VideoPlayer
                  video={currentVideo}
                  playlist={selectedPlaylist}
                  currentIndex={currentVideoIndex}
                  onNext={nextVideo}
                  onPrevious={previousVideo}
                />
              </div>

              {/* Playlist Sidebar */}
              <div className="xl:col-span-1">
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                  <div className={`bg-gradient-to-r ${selectedPlaylist.color} p-4 text-white`}>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-lg flex items-center gap-2">
                        <BookOpen className="w-5 h-5" />
                        Playlist
                      </h3>
                    </div>
                    <p className="text-sm opacity-90">{selectedPlaylist.videos.length} videos</p>
                  </div>

                  <div className="max-h-96 overflow-y-auto p-4 space-y-3">
                    {selectedPlaylist.videos.map((video: any, index: number) => (
                      <VideoCard
                        key={video.id}
                        video={video}
                        index={index}
                        isActive={index === currentVideoIndex}
                        onPlay={playVideo}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      )}

      <Separator />

      {/* Footer */}
      <footer className="bg-background">
        <div className="container flex flex-col items-center justify-between gap-4 py-6 text-center text-sm text-muted-foreground md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} Family Space · Crafted with care</p>
          <div className="flex items-center gap-3">
            <Button variant="link" asChild size="sm">
              <Link href="#accessibility">Accessibility</Link>
            </Button>
            <Button variant="link" asChild size="sm">
              <Link href="#safety">Safety</Link>
            </Button>
            <Button variant="link" asChild size="sm">
              <Link href="#contact">Contact</Link>
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
