
import React from 'react';
import type { VideoInfo } from '../types';
import DownloadIcon from './icons/DownloadIcon';

interface VideoResultCardProps {
  videoInfo: VideoInfo;
}

const VideoResultCard: React.FC<VideoResultCardProps> = ({ videoInfo }) => {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-2xl border border-gray-700 animate-fade-in">
        <div className="md:flex">
            <div className="md:flex-shrink-0">
                <img className="h-48 w-full object-cover md:w-48" src={videoInfo.thumbnail} alt={videoInfo.title} />
            </div>
            <div className="p-6 flex flex-col justify-between">
                <div>
                    <div className="uppercase tracking-wide text-sm text-red-500 font-semibold">{videoInfo.author}</div>
                    <h2 className="block mt-1 text-lg leading-tight font-medium text-white">{videoInfo.title}</h2>
                    <p className="mt-2 text-gray-400">Duration: {videoInfo.duration}</p>
                </div>
            </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-700">
            <h3 className="text-md font-semibold text-gray-200 mb-3">Available Formats:</h3>
            <div className="space-y-3">
                {videoInfo.formats.map((format, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-700 p-3 rounded-lg">
                        <div className="flex items-center">
                            <span className={`px-2 py-1 text-xs font-semibold rounded-full mr-3 ${format.quality === 'Audio' ? 'bg-blue-500 text-white' : 'bg-red-500 text-white'}`}>{format.type}</span>
                            <p className="text-white font-medium">{format.quality}</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <p className="text-gray-400 text-sm">{format.size}</p>
                            <a
                                href={format.downloadUrl}
                                title="Download disabled in this demo"
                                onClick={(e) => e.preventDefault()}
                                className="flex items-center justify-center px-4 py-2 bg-gray-600 text-white text-sm font-semibold rounded-lg hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white transition-all duration-200 cursor-not-allowed opacity-50"
                            >
                                <DownloadIcon className="h-4 w-4 mr-2" />
                                Download
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default VideoResultCard;
