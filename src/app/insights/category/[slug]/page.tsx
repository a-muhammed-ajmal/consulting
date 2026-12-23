import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { BookConversationButton, ConversationCTABand } from '@/components/layout/ConversationCta';
import { Button } from '@/components/ui/Button';
import { CardGrid, CardGridItem } from '@/components/ui/CardGrid';
import { PageHero } from '@/components/ui/PageHero';
import { PhotoFrame } from '@/components/ui/PhotoFrame';
import { Section } from '@/components/ui/Section';
import { Surface } from '@/components/ui/Surface';
import {
  CATEGORIES,
  getArticlesByCategory,
  getReadingTime,
  type Article,
} from '@/lib/articles';
import { pageMetadata } from '@/lib/metadata';
import { articleCover, categoryCover } from '@/lib/photos';
import { formatDate } from '@/lib/utils';

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) return {};
  return pageMetadata({
    title: `${category.name} | Insights`,
    absoluteTitle: true,
    description: category.desc,
    path: `/insights/category/${category.slug}`,
  });
}

/** Same tinted-header card as the Insights index, so the two listings match. */
function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/insights/${article.slug}`} className="block h-full">
      <Surface
        interactive
        className="h-full"
        media={
          <PhotoFrame
            photo={articleCover(article.slug)}
            sizes="(min-width: 1024px) 325px, (min-width: 640px) 50vw, calc(100vw - 48px)"
            className="rounded-none"
          />
        }
        header={
          <span className="font-body text-[length:var(--step--1)] font-medium uppercase text-brand-ink">
            {article.category}
          </span>
        }
      >
        <h2 className="font-heading text-[length:var(--step-1)] font-bold text-ink">{article.title}</h2>
        <p className="mb-3 mt-2 font-body text-[length:var(--step-0)] leading-relaxed text-muted">{article.excerpt}</p>
        <p className="font-body text-xs text-muted">{formatDate(article.publishedAt)} · {getReadingTime(article)} min read</p>
      </Surface>
    </Link>
  );
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  const articles = getArticlesByCategory(category.slug);

  return (
    <>
      <PageHero
        eyebrow="Category"
        title={category.name}
        lead={category.desc}
        accent="amber"
        photo={categoryCover(category.slug)}
        actions={
          <Button href="/insights" variant="quiet">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Insights
          </Button>
        }
      />

      <Section tone="light" width="narrow">
        {articles.length > 0 ? (
          <CardGrid columns={3} scrollReveal>
            {articles.map((a) => (
              <CardGridItem key={a.slug} scrollReveal>
                <ArticleCard article={a} />
              </CardGridItem>
            ))}
          </CardGrid>
        ) : (
          <div className="glass-panel mx-auto max-w-md rounded-2xl p-8">
            <p className="mb-2 font-heading text-[length:var(--step-1)] font-bold text-ink">Nothing published here yet.</p>
            <p className="mb-6 font-body text-[length:var(--step-0)] leading-relaxed text-muted">
              In the meantime, book a conversation to talk through what to fix first.
            </p>
            <BookConversationButton />
          </div>
        )}
      </Section>

      <ConversationCTABand eyebrow="Next step" title="Reading is a start. A conversation is better." />
    </>
  );
}
