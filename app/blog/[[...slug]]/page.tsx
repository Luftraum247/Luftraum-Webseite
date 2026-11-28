import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata, ResolvingMetadata } from "next"
import { cache } from "react"
import type { Post } from "@opinly/backend"
import { OpinlyContent } from "@opinly/react"
import { OpinlyJsonLd, buildBlogPostingJsonLd, buildFaqJsonLd, generateOpinlyMetadata } from "@opinly/next"
import { imageUrl, postPath, categoryPath, authorPath } from "@opinly/shared"
import { getOpinly, hasOpinlyKey, blogConfig, formatDatum } from "@/lib/opinly"

export const revalidate = 3600

type Params = { slug?: string[] }

const CATEGORY = blogConfig.categoryPrefix ?? "category"
const AUTHORS = blogConfig.authorPrefix ?? "authors"
const TAG = blogConfig.tagPrefix ?? "tag"

// Ein gemeinsamer Lader für Seite und Metadaten. Next.js fasst die Abrufe zusammen.
const load = cache(async (slug: string[] = []) => {
  try {
    return await loadFromOpinly(slug)
  } catch (err) {
    // Opinly nicht erreichbar oder Schlüssel ungültig: Seite nicht abstürzen lassen.
    console.error("[opinly] Blog konnte nicht geladen werden:", err)
    return slug.length === 0 ? { type: "home" as const, posts: [] as Post[] } : { type: "not-found" as const }
  }
})

async function loadFromOpinly(slug: string[]) {
  if (!hasOpinlyKey) {
    return slug.length === 0 ? { type: "home" as const, posts: [] as Post[] } : { type: "not-found" as const }
  }
  const [first, second] = slug

  if (slug.length === 0) {
    const { data } = await getOpinly().posts({ limit: 30 })
    return { type: "home" as const, posts: data }
  }
  if (first === CATEGORY && second && slug.length === 2) {
    const cats = await getOpinly().categories()
    const cat = cats.find((c) => c.slug === second)
    if (!cat) return { type: "not-found" as const }
    const { data } = await getOpinly().posts({ category: second, limit: 30 })
    return {
      type: "category" as const,
      data: { name: cat.title, slug: cat.slug, description: cat.description },
      posts: data,
    }
  }
  if (first === TAG && second && slug.length === 2) {
    const tags = await getOpinly().tags()
    const tag = tags.find((t) => t.slug === second)
    if (!tag) return { type: "not-found" as const }
    const { data } = await getOpinly().posts({ tag: second, limit: 30 })
    return { type: "tag" as const, data: { name: tag.name, slug: tag.slug, description: null }, posts: data }
  }
  if (first === AUTHORS && second && slug.length === 2) {
    const author = await getOpinly().author(second)
    if (author.type !== "author") return { type: "not-found" as const }
    return { type: "author" as const, data: author.data, posts: author.data.posts }
  }
  if (slug.length === 1) {
    const post = await getOpinly().post(first)
    if (!post) return { type: "not-found" as const }
    return { type: "post" as const, data: post }
  }
  return { type: "not-found" as const }
}

export async function generateMetadata(
  { params }: { params: Promise<Params> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params
  const resolved = await load(slug)
  if (resolved.type === "home") {
    return {
      title: "Blog | Luftraum247 – Wissen rund um Drohneninspektionen",
      description:
        "Fachbeiträge von Luftraum247 zu PV-Thermografie, Gebäudeinspektion, 3D-Vermessung und Industrieinspektion per Drohne.",
      alternates: { canonical: `${blogConfig.siteUrl}${blogConfig.blogPrefix}` },
    }
  }
  if (resolved.type === "not-found") return { title: "Beitrag nicht gefunden | Luftraum247" }
  // Opinly baut Titel, Beschreibung, Canonical und Open Graph aus den Beitragsdaten.
  return generateOpinlyMetadata(resolved as Parameters<typeof generateOpinlyMetadata>[0], parent)
}

function PostCard({ post }: { post: Post }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 transition-colors hover:border-blue-400">
      <Link href={postPath(blogConfig, post)} className="flex h-full flex-col">
        {post.image?.fileKey && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl(post.image.fileKey, blogConfig)}
            alt={post.image.alt ?? post.title}
            className="aspect-video w-full object-cover"
            loading="lazy"
          />
        )}
        <div className="flex flex-1 flex-col gap-3 p-5">
          {post.category && <span className="text-sm font-medium text-blue-400">{post.category.name}</span>}
          <h2 className="text-xl font-bold leading-snug text-white">{post.title}</h2>
          <p className="line-clamp-3 text-zinc-300">{post.description}</p>
          <span className="mt-auto text-sm text-zinc-400">{formatDatum(post.firstPublishedAt)}</span>
        </div>
      </Link>
    </article>
  )
}

function PostList({ title, intro, posts }: { title: string; intro?: string | null; posts: Post[] }) {
  return (
    <main className="min-h-screen bg-black pb-20 pt-32 text-white">
      <div className="container mx-auto px-4">
        <nav className="mb-6 text-sm text-zinc-400">
          <Link href="/" className="hover:text-blue-400">Home</Link> /{" "}
          <Link href={blogConfig.blogPrefix ?? "/blog"} className="hover:text-blue-400">Blog</Link>
        </nav>
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">{title}</h1>
        {intro && <p className="mb-10 max-w-3xl text-lg text-zinc-300">{intro}</p>}
        {posts.length === 0 ? (
          <p className="text-zinc-400">Hier erscheinen bald unsere ersten Fachbeiträge.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default async function BlogPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const resolved = await load(slug)

  if (resolved.type === "not-found") notFound()

  if (resolved.type === "home") {
    return (
      <PostList
        title="Blog"
        intro="Praxiswissen zu Drohneninspektionen: PV-Thermografie, Dach- und Gebäudeprüfung, 3D-Vermessung und Industrieinspektion."
        posts={resolved.posts}
      />
    )
  }
  if (resolved.type === "category" || resolved.type === "tag") {
    return <PostList title={resolved.data.name} intro={resolved.data.description} posts={resolved.posts} />
  }
  if (resolved.type === "author") {
    return <PostList title={`Beiträge von ${resolved.data.name}`} intro={resolved.data.bio} posts={resolved.posts} />
  }

  const post = resolved.data
  return (
    <main className="min-h-screen bg-black pb-20 pt-32 text-white">
      <OpinlyJsonLd data={buildBlogPostingJsonLd(post)} />
      {post.faqs && post.faqs.length > 0 && <OpinlyJsonLd data={buildFaqJsonLd(post.faqs)} />}
      <article className="container mx-auto max-w-3xl px-4">
        <nav className="mb-6 text-sm text-zinc-400">
          <Link href="/" className="hover:text-blue-400">Home</Link> /{" "}
          <Link href={blogConfig.blogPrefix ?? "/blog"} className="hover:text-blue-400">Blog</Link>
          {post.category && (
            <>
              {" "}/{" "}
              <Link href={categoryPath(blogConfig, post.category.slug)} className="hover:text-blue-400">
                {post.category.name}
              </Link>
            </>
          )}
        </nav>
        <h1 className="mb-4 text-3xl font-bold leading-tight md:text-5xl">{post.title}</h1>
        <p className="mb-8 text-zinc-400">
          {formatDatum(post.firstPublishedAt)}
          {post.author && (
            <>
              {" · "}
              <Link href={authorPath(blogConfig, post.author.slug)} className="hover:text-blue-400">
                {post.author.name}
              </Link>
            </>
          )}
        </p>
        {post.titleFile?.fileKey && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl(post.titleFile.fileKey, blogConfig)}
            alt={post.titleFile.altText ?? post.title}
            className="mb-10 w-full rounded-lg"
          />
        )}
        <div className="blog-inhalt">
          <OpinlyContent content={post.content as never} config={blogConfig} />
        </div>
        <div className="mt-16 rounded-lg border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="mb-2 text-2xl font-bold">Sie möchten eine Inspektion anfragen?</h2>
          <p className="mb-4 text-zinc-300">
            Wir melden uns innerhalb von 24 bis 48 Stunden mit einem Angebot.
          </p>
          <Link
            href="/kontakt"
            className="inline-block rounded-md bg-blue-500 px-5 py-3 font-medium text-white hover:bg-blue-600"
          >
            Kontakt aufnehmen
          </Link>
        </div>
      </article>
    </main>
  )
}
