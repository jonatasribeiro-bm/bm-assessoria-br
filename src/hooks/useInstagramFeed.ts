import { useEffect, useState } from 'react';
import { instagramFeedUrl, type InstagramPostItem } from '../data/site';

export interface InstagramProfile {
  picture: string | null;
  followers: number | null;
}

interface BeholdPostSize {
  mediaUrl?: string;
}

interface BeholdRawPost {
  id?: string;
  timestamp?: string;
  permalink?: string;
  mediaType?: string;
  isReel?: boolean;
  thumbnailUrl?: string;
  mediaUrl?: string;
  caption?: string;
  prunedCaption?: string;
  sizes?: {
    small?: BeholdPostSize;
    medium?: BeholdPostSize;
    large?: BeholdPostSize;
    full?: BeholdPostSize;
  };
}

interface BeholdResponseObject {
  biography?: string;
  profilePictureUrl?: string;
  website?: string;
  followersCount?: number;
  followsCount?: number;
  posts?: unknown[];
}

interface CachedFeedPayload {
  timestamp: number;
  livePosts: InstagramPostItem[];
  profile: InstagramProfile | null;
}

const CACHE_KEY = 'bm-instagram-feed-v4';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
const FALLBACK_ALT = 'Publicação da BM Assessoria no Instagram';

function isValidFeedUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) {
    return false;
  }
  return /^https?:\/\//i.test(trimmed);
}

function parseBeholdResponse(rawData: unknown): {
  livePosts: InstagramPostItem[];
  profile: InstagramProfile | null;
} {
  let rawPosts: unknown[] = [];
  let profile: InstagramProfile | null = null;

  if (Array.isArray(rawData)) {
    rawPosts = rawData;
  } else if (rawData && typeof rawData === 'object') {
    const obj = rawData as BeholdResponseObject;
    if (Array.isArray(obj.posts)) {
      rawPosts = obj.posts;
    }

    const picture =
      typeof obj.profilePictureUrl === 'string' && obj.profilePictureUrl.trim()
        ? obj.profilePictureUrl.trim()
        : null;
    const followers =
      typeof obj.followersCount === 'number' && Number.isFinite(obj.followersCount)
        ? obj.followersCount
        : null;

    if (picture || followers !== null) {
      profile = { picture, followers };
    }
  }

  const mapped: InstagramPostItem[] = [];

  for (const item of rawPosts) {
    if (!item || typeof item !== 'object') continue;
    const raw = item as BeholdRawPost;

    const url = typeof raw.permalink === 'string' ? raw.permalink.trim() : '';
    if (!url) continue;

    let type: InstagramPostItem['type'] = 'image';
    if (raw.mediaType === 'CAROUSEL_ALBUM') {
      type = 'carousel';
    } else if (raw.mediaType === 'VIDEO' || raw.isReel === true) {
      type = 'video';
    }

    const image =
      raw.sizes?.medium?.mediaUrl || raw.thumbnailUrl || raw.mediaUrl || '';

    if (!image) continue;

    const rawCaption = (raw.prunedCaption || raw.caption || '').trim();
    const alt = rawCaption ? rawCaption.slice(0, 100) : FALLBACK_ALT;

    mapped.push({ image, url, type, alt });
  }

  return {
    livePosts: mapped.slice(0, 12),
    profile,
  };
}

export function useInstagramFeed(
  feedUrl: string = instagramFeedUrl
): {
  posts: InstagramPostItem[];
  profile: InstagramProfile | null;
  isLoading: boolean;
} {
  const validUrl = isValidFeedUrl(feedUrl);
  const [posts, setPosts] = useState<InstagramPostItem[]>([]);
  const [profile, setProfile] = useState<InstagramProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(validUrl);

  useEffect(() => {
    if (!validUrl) {
      setPosts([]);
      setProfile(null);
      setIsLoading(false);
      return;
    }

    // Clear legacy cache keys if present
    try {
      sessionStorage.removeItem('bm-instagram-feed-v2');
      sessionStorage.removeItem('bm-instagram-feed-v3');
      for (let i = sessionStorage.length - 1; i >= 0; i--) {
        const key = sessionStorage.key(i);
        if (key && key.startsWith('bm_behold_ig_feed')) {
          sessionStorage.removeItem(key);
        }
      }
    } catch {
      // Ignore sessionStorage cleanup errors
    }

    try {
      const cachedRaw = sessionStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw) as CachedFeedPayload;
        if (
          parsed &&
          typeof parsed.timestamp === 'number' &&
          Array.isArray(parsed.livePosts) &&
          Date.now() - parsed.timestamp < CACHE_TTL_MS
        ) {
          setPosts(parsed.livePosts);
          setProfile(parsed.profile ?? null);
          setIsLoading(false);
          return;
        }
      }
    } catch {
      // Ignore sessionStorage read errors
    }

    const controller = new AbortController();
    let isCancelled = false;

    async function loadFeed() {
      try {
        setIsLoading(true);
        const response = await fetch(feedUrl, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const json = (await response.json()) as unknown;
        const parsed = parseBeholdResponse(json);

        if (isCancelled) return;

        setPosts(parsed.livePosts);
        setProfile(parsed.profile);

        try {
          const payload: CachedFeedPayload = {
            timestamp: Date.now(),
            livePosts: parsed.livePosts,
            profile: parsed.profile,
          };
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
        } catch {
          // Ignore sessionStorage write errors
        }
      } catch (error) {
        if (!isCancelled) {
          if (!(error instanceof DOMException && error.name === 'AbortError')) {
            console.error('[instagram-feed]', error);
          }
          setPosts([]);
          setProfile(null);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadFeed();

    return () => {
      isCancelled = true;
      controller.abort();
    };
  }, [feedUrl, validUrl]);

  return { posts, profile, isLoading };
}
