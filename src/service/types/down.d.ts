export interface Media {
  media_type: string;
  resource_url: string;
  preview_url: string;
  headers: {
    'User-Agent': string;
  };
}

export interface ApiResponse {
  text: string;
  medias: Media[];
  overseas: number;
}
