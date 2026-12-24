import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ConversationCTABand } from '@/components/layout/ConversationCta';
import { NewsletterForm } from '@/components/newsletter/NewsletterForm';
import { CardGrid, CardGridItem } from '@/components/ui/CardGrid';
import { Chip } from '@/components/ui/Chip';
import { PageHero } from '@/components/ui/PageHero';
import { PhotoFrame } from '@/components/ui/PhotoFrame';
import { Section } from '@/components/ui/Section';
import { Surface, SectionHeader } from '@/components/ui/Surface';
import { pageMetadata } from '@/lib/metadata';
import { formatDate } from '@/lib/utils';
import { ARTICLES, CATEGORIES, getReadingTime, type Article } from '@/lib/articles';
import { PHOTOS, articleCover, categoryCover } from '@/lib/photos';

export const metadata = pageMetadata({
  title: 'Insights for Founder-Led UAE SMEs | Muhammed Ajmal Consulting',
  absoluteTitle: true,
  description: 'Practical insight on building a successful and scalable business: committed & competent teams, simple & sustainable AI systems, and profitable & magnetic strategies.',
  path: '/insights',
});

/** Article meta line. One definition so the featured and compact cards stay in step. */
function ArticleMeta({ article }: { article: Article }) {
  return (
    <p className="font-body text-xs text-muted">
      {formatDate(article.publishedAt)} · {getReadingTime(article)} min read
    </p>
  );
}

function FeaturedCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/insights/${article.slug}`}
      className="card-interactive group block overflow-hidden rounded-2xl border border-line bg-white shadow-1"
    >
      <div className="grid md:grid-cols-12">
        <PhotoFrame
          photo={articleCover(article.slug)}
          sizes="(min-width: 1024px) 512px, (min-width: 768px) 50vw, calc(100vw - 48px)"
          className="rounded-none md:col-span-6 md:aspect-auto md:min-h-80"
        />
        <div className="p-6 md:col-span-6 md:self-center md:p-8">
          <Chip>{article.category}</Chip>
          <h2 className="mb-3 mt-4 font-heading text-[length:var(--step-3)] font-extrabold text-ink">{article.title}</h2>
          <p className="mb-3 font-body text-[length:var(--step-0)] leading-relaxed text-muted">{article.excerpt}</p>
          <ArticleMeta article={article} />
          <span className="mt-6 inline-flex items-center gap-2 font-heading text-[length:var(--step-0)] font-bold text-brand-ink">
            Read the article
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/** Tinted-header card: category strip above, title and dek on white below. */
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
        <h3 className="font-heading text-[length:var(--step-1)] font-bold text-ink">{article.title}</h3>
        <p className="mb-3 mt-2 font-body text-[length:var(--step-0)] leading-relaxed text-muted">{article.excerpt}</p>
        <ArticleMeta article={article} />
      </Surface>
    </Link>
  );
}

export default function InsightsPage() {
  // Newest first. The newest article renders as the featured card; the rest fill a grid
  // below it. The page must read as intentional at any article count, so nothing here
  // announces how many there are.
  const sorted = [...ARTICLES].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
  const [featured, ...rest] = sorted;

  // A category with nothing behind it links to an empty listing, so it is not offered.
  const populatedCategories = CATEGORIES.filter((cat) =>
    ARTICLES.some((article) => article.categorySlug === cat.slug),
  );

  return (
    <>
      <PageHero
        eyebrow="Practical thinking"
        title="Insights"
        lead="Practical insight on building a successful and scalable business — teams, systems, AI implementation, and strategy."
        photo={PHOTOS.notebookDesk}
      />

      {/*
        Filter row. Links rather than client-side filters: each category already
        has a real route at /insights/category/[slug], so filtering here would
        duplicate a page that is in WEB §4's register.
      */}
      {populatedCategories.length > 1 && (
        <Section tone="light" width="narrow" compact aria-label="Browse by topic">
          <nav className="flex flex-wrap gap-2" aria-label="Article categories">
            <Chip href="/insights" active>
              All
            </Chip>
            {populatedCategories.map((cat) => (
              <Chip key={cat.slug} href={`/insights/category/${cat.slug}`}>
                {cat.name}
              </Chip>
            ))}
          </nav>
        </Section>
      )}

      <Section width="narrow">
        <SectionHeader eyebrow="Latest" title="The most recent writing." />
        <div className="mt-10">{featured && <FeaturedCard article={featured} />}</div>

        {rest.length > 0 && (
          <CardGrid className="mt-6" columns={3} scrollReveal>
            {rest.map((article) => (
              <CardGridItem key={article.slug} scrollReveal>
                <ArticleCard article={article} />
              </CardGridItem>
            ))}
          </CardGrid>
        )}
      </Section>

      {populatedCategories.length > 1 && (
        <Section width="narrow" tone="light">
          <SectionHeader eyebrow="Browse by topic" accent="amber" title="Start from a theme." />
          <CardGrid className="mt-10" columns={2} scrollReveal>
            {populatedCategories.map((cat) => (
              <CardGridItem key={cat.slug} scrollReveal>
                <Link
                  href={`/insights/category/${cat.slug}`}
                  className="card-interactive block h-full overflow-hidden rounded-2xl border border-line bg-white shadow-1"
                >
                  <PhotoFrame
                    photo={categoryCover(cat.slug)}
                    sizes="(min-width: 640px) 488px, calc(100vw - 48px)"
                    className="aspect-[16/9] rounded-none"
                  />
                  <div className="p-5">
                    <h3 className="mb-2 font-heading text-[length:var(--step-1)] font-bold text-ink">{cat.name}</h3>
                    <p className="font-body text-[length:var(--step-0)] leading-relaxed text-muted">{cat.desc}</p>
                  </div>
                </Link>
              </CardGridItem>
            ))}
          </CardGrid>
        </Section>
      )}

      {/* Stays on a light band: NewsletterForm carries its own muted privacy line
          and error text, which are built for light ground. */}
      <Section tone="tint" width="wide" orbs>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
          <PhotoFrame
            photo={PHOTOS.insightEnvelope}
            sizes="(min-width: 1024px) 36vw, calc(100vw - 48px)"
            className="rounded-3xl shadow-2 lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <p className="eyebrow mb-3">Newsletter</p>
            <h2 className="heading-reveal font-heading text-[length:var(--step-4)] font-extrabold text-ink">
              Get insights delivered
            </h2>
            <p className="mt-4 font-body text-[length:var(--step-0)] leading-relaxed text-muted">
              Practical operating insight for founder-led UAE SMEs. Delivered when there is something worth sending.
            </p>
            <div className="mt-6">
              <NewsletterForm />
            </div>
            <p className="mt-4 font-body text-xs text-muted">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </Section>

      <ConversationCTABand eyebrow="Next step" title="Reading is a start. A conversation is better." />
    </>
  );
}
