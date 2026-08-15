import { parseResumeJson } from "./schema";
import type { Resume, ResumeSettings } from "./types";

export type SharePayload = {
  resume: Resume;
  settings?: Partial<ResumeSettings>;
  jobDescription?: string;
  targetCompany?: string;
  targetRole?: string;
  coverLetter?: string;
};

function utf8ToBase64Url(text: string): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(text, "utf8").toString("base64url");
  }
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToUtf8(value: string): string {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((value.length + 3) % 4);
  if (typeof Buffer !== "undefined") {
    return Buffer.from(padded, "base64").toString("utf8");
  }
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function encodeSharePayload(payload: SharePayload): string {
  return utf8ToBase64Url(JSON.stringify(payload));
}

export function decodeSharePayload(raw: string): SharePayload {
  const parsed = JSON.parse(base64UrlToUtf8(raw.replace(/^#/, ""))) as SharePayload;
  return {
    ...parsed,
    resume: parseResumeJson(parsed.resume),
  };
}

export function buildShareUrl(origin: string, payload: SharePayload): string {
  return `${origin.replace(/\/$/, "")}/share#${encodeSharePayload(payload)}`;
}
