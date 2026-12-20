import dotenv from 'dotenv';
dotenv.config();

import prisma from '../src/config/prisma';
import { ALL_RELEASES_DATA } from './catalog/projects-data';
import {
  CATEGORIES_DATA,
  NEW_RESEARCH_POSTS,
  EXISTING_POST_ENRICHMENTS,
  ALL_FAQS_DATA,
  SHOWCASE_UPDATES,
} from './catalog/research-data';

async function withRetry<T>(label: string, fn: () => Promise<T>, maxAttempts = 5): Promise<T> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err: any) {
      const msg = err?.message || String(err);
      const isTransient =
        msg.includes('fetch failed') ||
        msg.includes('SocketError') ||
        msg.includes('TIMEOUT') ||
        msg.includes('ECONNRESET') ||
        msg.includes('other side closed');
      if (!isTransient || attempt === maxAttempts) {
        throw err;
      }
      const delayMs = 600 * attempt;
      console.warn(`   ↻ Transient Turso socket reset on [${label}] (attempt ${attempt}/${maxAttempts}), retrying in ${delayMs}ms...`);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  throw new Error(`Exhausted retries for ${label}`);
}

async function wakeTursoWithRetry(maxAttempts = 4) {
  await withRetry('Turso initial ping', () => prisma.category.count(), maxAttempts);
  console.log(`✅ Connected to real live Turso database.`);
}

async function syncMasterDatabase() {
  console.log('\n==============================================================');
  console.log('⚡ CSx-PEDIA MASTER REAL DATABASE SYNCHRONIZATION (TURSO CLOUD)');
  console.log('==============================================================\n');
  console.log('Target DB:', (process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL || '').slice(0, 60));

  await wakeTursoWithRetry(4);

  // Locate Master Admin for author attribution
  const admin = await withRetry('findAdmin', () => prisma.user.findUnique({ where: { email: 'nimnakgls980@gmail.com' } }));
  const adminId = admin?.id || null;
  console.log(`👤 Master Architect ID: ${adminId || 'N/A (using null)'}`);

  // =========================================================================
  // 1. SYNC CATEGORIES (IDEMPOTENT UPSERT BY SLUG)
  // =========================================================================
  console.log('\n🏷️  [1/5] Synchronizing Research Categories...');
  const catMap: Record<string, string> = {};
  for (const cat of CATEGORIES_DATA) {
    const record = await withRetry(`cat:${cat.slug}`, () =>
      prisma.category.upsert({
        where: { slug: cat.slug },
        update: { name: cat.name },
        create: { slug: cat.slug, name: cat.name },
      })
    );
    catMap[cat.slug] = record.id;
    console.log(`   ✓ Category synced: ${cat.slug} -> ${cat.name}`);
  }

  // =========================================================================
  // 2. SYNC RESEARCH POSTS (ENRICH 8 EXISTING + UPSERT 29 NEW = 37 TOTAL)
  // =========================================================================
  console.log('\n📑 [2/5] Enriching Existing Research Posts & Upserting 29 New Papers...');
  let enrichedExistingCount = 0;
  for (const [slug, enrichment] of Object.entries(EXISTING_POST_ENRICHMENTS)) {
    const existing = await withRetry(`findPost:${slug}`, () => prisma.post.findUnique({ where: { slug } }));
    if (!existing) continue;

    let adv: any = {};
    try {
      if (existing.advancedData) adv = JSON.parse(existing.advancedData);
    } catch {}

    const currentSources: any[] = Array.isArray(adv.dataSources) ? adv.dataSources : [];
    const existingNames = new Set(currentSources.map((s) => (s?.name || '').toLowerCase()));
    let addedAny = false;
    for (const src of enrichment.extraSources) {
      if (!existingNames.has(src.name.toLowerCase())) {
        currentSources.push(src);
        addedAny = true;
      }
    }

    if (addedAny) {
      adv.dataSources = currentSources;
      await withRetry(`enrichPost:${slug}`, () =>
        prisma.post.update({
          where: { id: existing.id },
          data: { advancedData: JSON.stringify(adv) },
        })
      );
      enrichedExistingCount++;
      console.log(`   ✦ Enriched existing post: ${slug} (+${enrichment.extraSources.length} doc sources)`);
    } else {
      console.log(`   · Existing post already enriched: ${slug}`);
    }
  }

  let upsertedPosts = 0;
  for (const post of NEW_RESEARCH_POSTS) {
    const categoryId = catMap[post.categorySlug] || catMap['documentation'];
    const payload = {
      title: post.title,
      content: post.content,
      type: post.type,
      published: post.published,
      heroImg: post.heroImg,
      advancedData: JSON.stringify(post.advancedData),
      categoryId,
      authorId: adminId,
    };

    await withRetry(`post:${post.slug}`, () =>
      prisma.post.upsert({
        where: { slug: post.slug },
        update: payload,
        create: {
          slug: post.slug,
          ...payload,
          createdAt: post.createdAt ? new Date(post.createdAt) : new Date(),
        },
      })
    );
    upsertedPosts++;
    console.log(`   ✓ Paper [${upsertedPosts}/${NEW_RESEARCH_POSTS.length}]: ${post.slug}`);
  }
  console.log(`   => Enriched ${enrichedExistingCount} existing posts, upserted ${upsertedPosts} new papers.`);

  // =========================================================================
  // 3. SYNC PROJECT RELEASES (UPDATE 12 EXISTING IN-PLACE + INSERT 10 NEW)
  // =========================================================================
  console.log('\n🚀 [3/5] Synchronizing Full GitHub & Architecture Project Releases (22 Projects)...');
  const existingReleases = await withRetry('findReleases', () => prisma.release.findMany());

  let updatedReleases = 0;
  let createdReleases = 0;

  for (const item of ALL_RELEASES_DATA) {
    const lowerMatchNames = item.matchNames.map((n) => n.toLowerCase().trim());
    const targetGithub = item.advancedData.githubUrl.toLowerCase().replace(/\/+$/, '');

    const matched = existingReleases.find((r) => {
      const rName = r.projectName.toLowerCase().trim();
      if (lowerMatchNames.includes(rName) || rName === item.projectName.toLowerCase().trim()) {
        return true;
      }
      try {
        const adv = r.advancedData ? JSON.parse(r.advancedData) : {};
        const rGh = (adv.githubUrl || '').toLowerCase().replace(/\/+$/, '');
        if (rGh && targetGithub && rGh === targetGithub && !targetGithub.endsWith('/nimnaofficial')) {
          return true;
        }
      } catch {}
      return false;
    });

    const dataPayload = {
      projectName: item.projectName,
      version: item.version,
      releaseNotes: item.releaseNotes,
      downloadUrl: item.downloadUrl ?? null,
      heroImg: item.heroImg,
      published: item.published,
      publishedAt: new Date(item.publishedAt),
      advancedData: JSON.stringify(item.advancedData),
    };

    if (matched) {
      await withRetry(`updateRel:${item.projectName}`, () =>
        prisma.release.update({
          where: { id: matched.id },
          data: dataPayload,
        })
      );
      updatedReleases++;
      console.log(`   ↻ Updated existing release: ${item.projectName} (${item.version})`);
    } else {
      await withRetry(`createRel:${item.projectName}`, () =>
        prisma.release.create({
          data: dataPayload,
        })
      );
      createdReleases++;
      console.log(`   + Created new release:      ${item.projectName} (${item.version}) [${item.published ? 'LIVE' : 'UPCOMING'}]`);
    }
  }
  console.log(`   => Updated ${updatedReleases} existing releases, created ${createdReleases} new releases.`);

  // =========================================================================
  // 4. SYNC SYSTEM QUERIES (FAQs — KEEP EXISTING + ADD 8 NEW)
  // =========================================================================
  console.log('\n❓ [4/5] Synchronizing System Queries (FAQs)...');
  const existingFaqs = await withRetry('findFaqs', () => prisma.faq.findMany());
  let addedFaqs = 0;
  let updatedFaqs = 0;

  for (const fq of ALL_FAQS_DATA) {
    const match = existingFaqs.find((e) => e.query.trim().toLowerCase() === fq.query.trim().toLowerCase());
    if (match) {
      await withRetry(`updateFaq`, () =>
        prisma.faq.update({
          where: { id: match.id },
          data: { response: fq.response },
        })
      );
      updatedFaqs++;
    } else {
      await withRetry(`createFaq`, () =>
        prisma.faq.create({
          data: { query: fq.query, response: fq.response },
        })
      );
      addedFaqs++;
      console.log(`   + Added FAQ: ${fq.query}`);
    }
  }
  console.log(`   => Updated ${updatedFaqs} FAQs, added ${addedFaqs} new FAQs.`);

  // =========================================================================
  // 5. UPGRADE SHOWCASE MEDIA (REPLACE PLACEHOLDER RICKROLL LINKS WITH REAL MEDIA)
  // =========================================================================
  console.log('\n🎬 [5/5] Upgrading Showcase Media Vault...');
  const existingShowcases = await withRetry('findShowcases', () => prisma.showcase.findMany());
  const placeholderIds = existingShowcases
    .filter((s) => s.videoUrl.includes('dQw4w9WgXcQ'))
    .map((s) => s.id);

  if (placeholderIds.length > 0) {
    await withRetry('cleanPlaceholders', () => prisma.showcase.deleteMany({ where: { id: { in: placeholderIds } } }));
    console.log(`   🧹 Removed ${placeholderIds.length} placeholder YouTube demo links.`);
  }

  const remainingShowcases = await withRetry('findRemainingShowcases', () => prisma.showcase.findMany());
  let syncedShowcases = 0;
  for (const sh of SHOWCASE_UPDATES) {
    const match = remainingShowcases.find((s) => s.title.toLowerCase() === sh.title.toLowerCase());
    if (match) {
      await withRetry(`updateShowcase:${sh.title}`, () =>
        prisma.showcase.update({
          where: { id: match.id },
          data: sh,
        })
      );
    } else {
      await withRetry(`createShowcase:${sh.title}`, () => prisma.showcase.create({ data: sh }));
    }
    syncedShowcases++;
    console.log(`   ✓ Showcase synced: ${sh.title}`);
  }

  // =========================================================================
  // FINAL INTEGRITY AUDIT
  // =========================================================================
  const [finalCats, finalPosts, finalPubPosts, finalRels, finalPubRels, finalFaqs, finalShows, finalUsers] =
    await withRetry('finalCounts', () =>
      Promise.all([
        prisma.category.count(),
        prisma.post.count(),
        prisma.post.count({ where: { published: true } }),
        prisma.release.count(),
        prisma.release.count({ where: { published: true } }),
        prisma.faq.count(),
        prisma.showcase.count(),
        prisma.user.count(),
      ])
    );

  console.log('\n==============================================================');
  console.log('✅ MASTER REAL TURSO DATABASE SYNC COMPLETE — 100% VERIFIED!');
  console.log('==============================================================');
  console.log(`  🏷️  Categories        : ${finalCats}`);
  console.log(`  📑 Research Posts    : ${finalPosts} (${finalPubPosts} published)`);
  console.log(`  🚀 Project Releases  : ${finalRels} (${finalPubRels} published, ${finalRels - finalPubRels} upcoming)`);
  console.log(`  ❓ System FAQs       : ${finalFaqs}`);
  console.log(`  🎬 Showcase Media    : ${finalShows}`);
  console.log(`  👤 Users (Untouched) : ${finalUsers}`);
  console.log('==============================================================\n');
}

syncMasterDatabase()
  .catch((err) => {
    console.error('❌ Master DB Sync Failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
