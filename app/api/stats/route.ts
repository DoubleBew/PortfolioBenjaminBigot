import { NextResponse } from 'next/server';

type CountikStats = {
  followerCount?: number;
  heartCount?: number;
};

function formatCount(count: number): string {
  return count >= 1000 ? `${(count / 1000).toFixed(1)}K` : String(count);
}

const ONE_DAY = 86400;

// La route reste dynamique ; seul le resultat des appels externes est mis en cache 24 h
export const dynamic = 'force-dynamic';

export async function GET() {
  const stats = {
    tiktok: {
      handle: '@jour.de.stade',
      followers: '432',
      likes: '9.0K',
      views: '135.0K+',
    },
    instagram: {
      handle: '@jour_de_stade',
      followers: '140',
      views: '23.5K+',
    },
    isLive: true,
    updatedAt: new Date().toISOString(),
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2000);

  try {
    const ttRes = await fetch('https://countik.com/api/user/exist/jour.de.stade', {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: controller.signal,
      next: { revalidate: ONE_DAY },
    });

    if (ttRes.ok) {
      const ttData = (await ttRes.json()) as CountikStats;
      if (typeof ttData.followerCount === 'number' && Number.isFinite(ttData.followerCount) && ttData.followerCount >= 0) {
        stats.tiktok.followers = String(ttData.followerCount);
      }
      if (typeof ttData.heartCount === 'number' && Number.isFinite(ttData.heartCount) && ttData.heartCount >= 0) {
        stats.tiktok.likes = formatCount(ttData.heartCount);
      }
    }

    // Instagram n'a pas d'API publique : necessite un jeton Meta (variable INSTAGRAM_ACCESS_TOKEN)
    const igToken = process.env.INSTAGRAM_ACCESS_TOKEN;
    if (igToken) {
      const igRes = await fetch(
        `https://graph.instagram.com/me?fields=followers_count&access_token=${encodeURIComponent(igToken)}`,
        { signal: controller.signal, next: { revalidate: ONE_DAY } },
      );
      if (igRes.ok) {
        const igData = (await igRes.json()) as { followers_count?: number };
        if (typeof igData.followers_count === 'number' && Number.isFinite(igData.followers_count) && igData.followers_count >= 0) {
          stats.instagram.followers = String(igData.followers_count);
        }
      }
    }

    return NextResponse.json(stats);
  } catch {
    return NextResponse.json(stats);
  } finally {
    clearTimeout(timeoutId);
  }
}
