import { BLOGGER_API_KEY, BLOG_ID } from '../blogConfig';

export interface BlogPostSummary {
  id: string;
  title: string;
  content: string;
  published: string;
  updated?: string;
}

const BASE = `https://www.googleapis.com/blogger/v3/blogs/${BLOG_ID}`;

// Module-level cache: the full post list is ~500 posts with full HTML
// content each (a multi-megabyte payload). Without this, Blog.tsx and
// BlogPost.tsx each fetched it independently on every navigation, making
// every page/post view feel broken (multi-second blank/loading state) even
// though the data rarely changes within a session.
let allPostsCache: Promise<BlogPostSummary[]> | null = null;

/** Test-only escape hatch — production never needs to invalidate this within a session. */
export function clearPostsCache() {
  allPostsCache = null;
}

export function fetchAllPosts(): Promise<BlogPostSummary[]> {
  if (!allPostsCache) {
    allPostsCache = fetch(`${BASE}/posts?key=${BLOGGER_API_KEY}&maxResults=500`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch posts');
        return res.json();
      })
      .then((data) => data.items || [])
      .catch((err) => {
        allPostsCache = null; // allow retry on next call instead of caching a failure forever
        throw err;
      });
  }
  return allPostsCache;
}

/**
 * Fetches a single post directly instead of downloading the entire blog to
 * find one by id — the actual fix for BlogPost.tsx's slow/blank load.
 */
export function fetchPostById(postId: string): Promise<BlogPostSummary> {
  return fetch(`${BASE}/posts/${postId}?key=${BLOGGER_API_KEY}`).then((res) => {
    if (!res.ok) throw new Error('Post not found');
    return res.json();
  });
}
