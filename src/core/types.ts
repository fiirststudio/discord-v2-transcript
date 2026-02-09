export interface TranscriptMessage {
  id: string;
  timestamp: string;
  content: string;
  author: {
    id: string;
    username: string;
    avatar: string;
    bot: boolean;
    color: string;
  };
  embeds: any[];
  attachments: Array<{
    id: string;
    url: string;
    name?: string | null;
    contentType?: string | null;
  }>;
  components: any[];
}

export interface TranscriptPayload {
  serverId: string;
  channelId: string;
  channelName: string;
  userId: string;
  userName: string;
  userAvatar: string;
  messageCount: number;
  messages: TranscriptMessage[];
}

export type RenderOptions = {
  title?: string;              // header title
  maxWidth?: number;           // page width
  panelMaxWidth?: number;      // V2 container width
  themeCss?: string;           // override CSS
  resolveMention?: (id: string, payload: TranscriptPayload) => string; // ex: "@pit"
  resolveEmojiUrl?: (id: string) => string; // CDN override
};
