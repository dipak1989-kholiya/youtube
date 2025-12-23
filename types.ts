
export interface VideoFormat {
  quality: string;
  type: string;
  size: string;
  downloadUrl: string;
}

export interface VideoInfo {
  id: string;
  title: string;
  thumbnail: string;
  author: string;
  duration: string;
  formats: VideoFormat[];
}

export interface PlaylistInfo {
  title: string;
  author: string;
  videoCount: number;
  videos: VideoInfo[];
}
