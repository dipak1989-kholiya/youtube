
import React from 'react';
import type { PlaylistInfo } from '../types';
import DownloadIcon from './icons/DownloadIcon';

interface PlaylistResultProps {
  playlistInfo: PlaylistInfo;
}

const PlaylistResult: React.FC<PlaylistResultProps> = ({ playlistInfo }) => {
  const handleDownloadAll = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (window.confirm(`Are you sure you want to 'download' all ${playlistInfo.videoCount} videos from this playlist?\n\n(This is a UI demonstration and no files will be downloaded.)`)) {
      alert("Simulating download for all videos. Enjoy!");
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl shadow-2xl border border-gray-700 animate-fade-in">
      <div className="p-6 border-b border-gray-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">{playlistInfo.title}</h2>
          <p className="text-gray-400 mt-1">by {playlistInfo.author}</p>
          <p className="text-gray-400 mt-1">{playlistInfo.videoCount} videos</p>
        </div>
        <button
          onClick={handleDownloadAll}
          title="Simulate downloading all videos"
          className="flex-shrink-0 w-full sm:w-auto flex items-center justify-center px-5 py-3 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-red-500 transition-all duration-200"
        >
          <DownloadIcon className="h-5 w-5 mr-2" />
          Download All
        </button>
      </div>
      <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
        {playlistInfo.videos.map((video, index) => (
          <div key={video.id} className="flex items-center gap-4 bg-gray-700 p-3 rounded-lg hover:bg-gray-600 transition-colors duration-200">
            <span className="text-gray-400 font-mono text-sm w-6 text-center">{index + 1}</span>
            <img src={video.thumbnail} alt={video.title} className="w-28 h-16 object-cover rounded-md flex-shrink-0" />
            <div className="flex-grow overflow-hidden">
              <h3 className="text-white font-semibold truncate" title={video.title}>{video.title}</h3>
              <p className="text-gray-400 text-sm">Duration: {video.duration}</p>
            </div>
            <a
              href="#"
              title="Download disabled in this demo"
              onClick={(e) => e.preventDefault()}
              className="flex-shrink-0 flex items-center justify-center px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white transition-all duration-200 cursor-not-allowed opacity-50"
            >
              <DownloadIcon className="h-4 w-4 mr-2" />
              Download
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlaylistResult;
