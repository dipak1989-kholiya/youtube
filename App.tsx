
import React, { useState, useCallback } from 'react';
import { VideoInfo, PlaylistInfo } from './types';
import UrlInputForm from './components/UrlInputForm';
import VideoResultCard from './components/VideoResultCard';
import PlaylistResult from './components/PlaylistResult';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [url, setUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [playlistInfo, setPlaylistInfo] = useState<PlaylistInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const extractVideoId = (youtubeUrl: string): string | null => {
    const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = youtubeUrl.match(regex);
    return match ? match[1] : null;
  };

  const extractPlaylistId = (youtubeUrl: string): string | null => {
    const regex = /[?&]list=([^&]+)/;
    const match = youtubeUrl.match(regex);
    return match ? match[1] : null;
  };

  const handleFetchVideoInfo = useCallback(() => {
    setError(null);
    setVideoInfo(null);
    setPlaylistInfo(null);
    
    const playlistId = extractPlaylistId(url);
    const videoId = extractVideoId(url);

    if (!playlistId && !videoId) {
      setError('Invalid YouTube URL. Please enter a valid video or playlist link.');
      return;
    }

    setIsLoading(true);

    // Simulate API call to a backend service
    setTimeout(() => {
      if (playlistId) {
        const mockPlaylistInfo: PlaylistInfo = {
            title: 'Awesome Coding Tutorials',
            author: 'CodeMaster',
            videoCount: 3,
            videos: [
                {
                    id: 'dQw4w9WgXcQ',
                    title: 'Introduction to React Hooks',
                    thumbnail: `https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg`,
                    author: 'CodeMaster',
                    duration: '15:45',
                    formats: [{ quality: '1080p', type: 'MP4', size: '200 MB', downloadUrl: '#' }],
                },
                {
                    id: '3JZ_D3ELwOQ',
                    title: 'Advanced TypeScript Techniques',
                    thumbnail: `https://img.youtube.com/vi/3JZ_D3ELwOQ/hqdefault.jpg`,
                    author: 'CodeMaster',
                    duration: '25:10',
                    formats: [{ quality: '1080p', type: 'MP4', size: '350 MB', downloadUrl: '#' }],
                },
                {
                    id: 'L_LUpnjgPso',
                    title: 'Building a Full-Stack App with Next.js',
                    thumbnail: `https://img.youtube.com/vi/L_LUpnjgPso/hqdefault.jpg`,
                    author: 'CodeMaster',
                    duration: '1:10:22',
                    formats: [{ quality: '1080p', type: 'MP4', size: '1.2 GB', downloadUrl: '#' }],
                }
            ]
        };
        setPlaylistInfo(mockPlaylistInfo);
      } else if (videoId) {
        const mockVideoInfo: VideoInfo = {
          id: videoId,
          title: 'Your Awesome YouTube Video Title Goes Here',
          thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
          author: 'Video Creator',
          duration: '10:32',
          formats: [
            { quality: '1080p', type: 'MP4', size: '152.3 MB', downloadUrl: '#' },
            { quality: '720p', type: 'MP4', size: '85.1 MB', downloadUrl: '#' },
            { quality: '480p', type: 'MP4', size: '40.5 MB', downloadUrl: '#' },
            { quality: '360p', type: 'MP4', size: '25.8 MB', downloadUrl: '#' },
            { quality: 'Audio', type: 'MP3', size: '9.7 MB', downloadUrl: '#' },
          ],
        };
        setVideoInfo(mockVideoInfo);
      }
      setIsLoading(false);
    }, 2000);
  }, [url]);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700 mb-2">
                YouTube Video Downloader
            </h1>
            <p className="text-gray-400 text-lg">
                Paste a link to get started.
            </p>
        </header>
        
        <main>
          <UrlInputForm
            url={url}
            setUrl={setUrl}
            onSubmit={handleFetchVideoInfo}
            isLoading={isLoading}
            error={error}
          />
          
          <div className="mt-8 transition-all duration-500">
            {isLoading && <Spinner />}
            {videoInfo && !isLoading && <VideoResultCard videoInfo={videoInfo} />}
            {playlistInfo && !isLoading && <PlaylistResult playlistInfo={playlistInfo} />}
          </div>
        </main>

        <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} YT Downloader UI. All rights reserved.</p>
            <p className="mt-1">This is a UI demonstration and does not perform actual video downloads from YouTube.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
