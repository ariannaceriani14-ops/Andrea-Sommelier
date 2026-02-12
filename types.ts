
export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface WineInfo {
  name: string;
  description: string;
  foodPairings: string[];
  wineryInfo: string;
  purchaseLinks: Array<{title: string, url: string}>;
  wineryUrl: string;
}

export interface GeminiResponse {
  text: string;
  links: GroundingChunk[];
}
