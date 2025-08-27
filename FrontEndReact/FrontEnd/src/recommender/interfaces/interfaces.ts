export interface UserData {
  id: number;
  email: string;
  name: string;
  nickname: string;
  Picture?: string | null;
  XP: number;
  lvl: number;
}

export interface VideoRecommendation {
  id: number;
  title: string;
  description: string;
  url: string;
}

export interface RecommendationVideos {
  recomendaciones: VideoRecommendation[];
}

export interface VideoDetail {
  id: number;
  title: string;
  description: string;
  liked: boolean;
  uploaded_at: string;
  video_url: string;
}

export interface UserRankData {
  id: number;
  nickname: string;
  lvl: number;
  XP: number;
  courses_count: number;
}
