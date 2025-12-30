
export enum SyncStatus {
  IDLE = 'IDLE',
  SYNCING = 'SYNCING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export interface TelegramPost {
  id: string;
  text: string;
  mediaUrl: string;
  timestamp: string;
}

export interface PinJob {
  id: string;
  telegramPostId: string;
  pinterestBoardId: string;
  status: SyncStatus;
  aiOptimizedTitle?: string;
  aiOptimizedDescription?: string;
  aiTags?: string[];
  errorMessage?: string;
}

export interface AppSettings {
  telegramToken: string;
  channelUsername: string;
  pinterestAccessToken: string;
  autoSync: boolean;
  aiOptimization: boolean;
}
