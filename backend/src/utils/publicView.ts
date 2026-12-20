/**
 * Public & Guest sanitizers.
 *
 * Security tiers:
 * 1. Admin: sees all drafts and full payloads.
 * 2. Authenticated User: sees full published research/projects, and body-less teasers for drafts.
 * 3. Unauthenticated Guest: sees ONLY safe card-preview metadata on catalog listings
 *    (title, type/category, truncated plain-text preview, explorer stats) — never full content,
 *    methodology, conclusions, source code, or download links.
 */

const parseJson = (raw?: string | null): Record<string, any> => {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
};

const pick = (source: Record<string, any>, keys: string[]) => {
  const out: Record<string, any> = {};
  for (const key of keys) if (source[key] !== undefined) out[key] = source[key];
  return out;
};

const toPlainPreview = (raw?: string | null, maxLen = 200): string => {
  if (!raw) return '';
  const clean = raw
    .replace(/<[^>]*>?/gm, '')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/([*~_`#])/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return clean.length > maxLen ? `${clean.slice(0, maxLen).trimEnd()}...` : clean;
};

export const isAdminRequester = (user?: { role?: string } | null): boolean => user?.role === 'admin';
export const isAuthenticatedRequester = (user?: { id?: string } | null): boolean => Boolean(user?.id);

export const sanitizePostForPublic = <T extends { published: boolean; advancedData?: string | null }>(post: T): T => {
  if (post.published) return post;

  const adv = parseJson(post.advancedData);
  const teaserAdv: Record<string, any> = pick(adv, ['routing']);
  if (adv.metadata?.topics) teaserAdv.metadata = { topics: adv.metadata.topics };

  return {
    ...post,
    content: '',
    advancedData: JSON.stringify(teaserAdv),
  };
};

export const sanitizePostForGuest = <
  T extends { published: boolean; content?: string | null; heroImg?: string | null; advancedData?: string | null }
>(
  post: T
): T => {
  const adv = parseJson(post.advancedData);
  const previewAdv: Record<string, any> = {
    isPreviewOnly: true,
    metadata: {
      explorerRating: adv.metadata?.explorerRating || '4.9',
      explorerViews: adv.metadata?.explorerViews || '12.0k',
      topics: Array.isArray(adv.metadata?.topics) ? adv.metadata.topics.slice(0, 4) : [],
    },
  };

  return {
    ...post,
    content: post.published ? toPlainPreview(post.content, 200) : '',
    heroImg: null,
    advancedData: JSON.stringify(previewAdv),
  };
};

export const sanitizeReleaseForPublic = <T extends { published: boolean; advancedData?: string | null }>(release: T): T => {
  if (release.published) return release;

  const adv = parseJson(release.advancedData);

  return {
    ...release,
    releaseNotes: '',
    downloadUrl: null,
    advancedData: JSON.stringify(pick(adv, ['routing', 'techStack', 'leadDev'])),
  };
};

export const sanitizeReleaseForGuest = <
  T extends {
    published: boolean;
    releaseNotes?: string | null;
    downloadUrl?: string | null;
    heroImg?: string | null;
    advancedData?: string | null;
  }
>(
  release: T
): T => {
  const adv = parseJson(release.advancedData);
  const previewAdv: Record<string, any> = {
    isPreviewOnly: true,
    explorerRating: adv.explorerRating || '4.9',
    explorerViews: adv.explorerViews || '15.0k',
    techStack: Array.isArray(adv.techStack) ? adv.techStack.slice(0, 5) : [],
  };

  return {
    ...release,
    releaseNotes: release.published ? toPlainPreview(release.releaseNotes, 200) : '',
    downloadUrl: null,
    heroImg: null,
    advancedData: JSON.stringify(previewAdv),
  };
};
