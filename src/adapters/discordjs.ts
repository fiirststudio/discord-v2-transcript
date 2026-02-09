import fs from "node:fs";
import path from "node:path";
import { Collection, Message, TextChannel, User } from "discord.js";
import type { TranscriptPayload } from "../core/types.js";
import { renderTranscriptHTML } from "../core/render.js";

export type CreateFromChannelOptions = {
  outDir?: string;     // default: ./data/transcripts
  saveJson?: boolean;  // default: true
  limit?: number;      // default: 1000
  filterOnlyThisBot?: boolean; // default: true
};

async function fetchAllMessages(channel: TextChannel, limit = 1000, filterOnlyThisBot = true) {
  let messages: Message[] = [];
  let lastId: string | undefined;

  while (messages.length < limit) {
    const fetched: Collection<string, Message> = await channel.messages.fetch({
      limit: 100,
      before: lastId,
    });
    if (!fetched.size) break;

    const currentBotId = channel.client.user?.id;

    const filtered = Array.from(fetched.values()).filter((msg) => {
      if (!filterOnlyThisBot) return true;
      if (msg.author.bot) return msg.author.id === currentBotId;
      return true;
    });

    messages.push(...filtered);
    lastId = fetched.last()?.id;

    if (fetched.size < 100) break;
  }

  return messages.reverse();
}

function buildPayload(channel: TextChannel, owner: User, msgs: Message[]): TranscriptPayload {
  return {
    serverId: channel.guild.id,
    channelId: channel.id,
    channelName: channel.name,
    userId: owner.id,
    userName: owner.username,
    userAvatar: owner.displayAvatarURL(),
    messageCount: msgs.length,
    messages: msgs.map((msg) => ({
      id: msg.id,
      timestamp: msg.createdAt.toISOString(),
      content: msg.content ?? "",
      author: {
        id: msg.author.id,
        username: msg.author.username,
        avatar: msg.author.displayAvatarURL(),
        bot: msg.author.bot,
        color: msg.member?.displayHexColor ?? "#FFFFFF",
      },
      embeds: msg.embeds.map((e) => (typeof (e as any).toJSON === "function" ? (e as any).toJSON() : e)),
      attachments: msg.attachments.map((a) => ({
        id: a.id,
        url: a.url,
        name: a.name,
        contentType: a.contentType,
      })),
      components: msg.components.map((c) => (typeof (c as any).toJSON === "function" ? (c as any).toJSON() : c)),
    })),
  };
}

export async function createTranscriptFromChannel(channel: TextChannel, owner: User, opts: CreateFromChannelOptions = {}) {
  const outDir = opts.outDir ?? path.join(process.cwd(), "data", "transcripts");
  const saveJson = opts.saveJson ?? true;
  const limit = opts.limit ?? 1000;
  const filterOnlyThisBot = opts.filterOnlyThisBot ?? true;

  const msgs = await fetchAllMessages(channel, limit, filterOnlyThisBot);
  const payload = buildPayload(channel, owner, msgs);

  const html = renderTranscriptHTML(payload);

  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const stamp = Date.now();
  const base = `${channel.id}-${stamp}`;

  const htmlPath = path.join(outDir, `${base}.html`);
  fs.writeFileSync(htmlPath, html, "utf8");

  let jsonPath: string | null = null;
  if (saveJson) {
    jsonPath = path.join(outDir, `${base}.json`);
    fs.writeFileSync(jsonPath, JSON.stringify(payload, null, 2), "utf8");
  }

  return { html, payload, htmlPath, jsonPath };
}
