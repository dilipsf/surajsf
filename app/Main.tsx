import Link from '@/components/Link'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import { formatDate } from 'pliny/utils/formatDate'
import AuthorLayout from '@/layouts/AuthorLayout'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import { Authors, allAuthors } from 'contentlayer/generated'
import { coreContent } from 'pliny/utils/contentlayer'
import { genPageMetadata } from 'app/seo'
import Image from 'next/image'

const MAX_DISPLAY = 5

export default function Home({ posts }) {
  const author = allAuthors.find((p) => p.slug === 'default') as Authors
  const mainContent = coreContent(author)

  const featured = [
    {
      name: 'WPX',
      image: '/static/images/wpx.webp',
      link: '',
    },
    {
      name: 'Hupsot',
      image: '/static/images/hupsot.webp',
      link: '',
    },
    {
      name: 'Godaddy',
      image: '/static/images/godaddy.webp',
      link: '',
    },
    {
      name: 'Ahref',
      image: '/static/images/ahref.webp',
      link: '',
    },
    {
      name: 'Featured',
      image: '/static/images/featured.avif',
      link: '',
    },
  ]

  return (
    <>
      <div className="divide-y divide-gray-200 dark:divide-gray-800">
        <div className="grid gap-10 py-10">
          <div className="flex flex-col items-center text-center">
            <Image
              src="/static/images/avatar.webp"
              alt="Suraj Shrivastava"
              width={192}
              height={192}
              priority
              className="h-48 w-48 rounded-full object-cover"
            />

            <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
              Suraj Shrivastava
            </h1>

            <p className="mt-1 text-gray-600 dark:text-gray-400">
              Founder | Fractional CMO | SaaS Growth Strategist
            </p>
          </div>

          <div className="prose dark:prose-invert max-w-none">
            <p>
              I help SaaS & WordPress brands grow with smart marketing — Growth Hacks, SEO, Product
              Marketing & Content Marketing that actually work.
            </p>

            <p>
              I keep things simple, scale what matters, and call out bad SEO takes along the way.
            </p>

            <p>
              I built my own startup, scaled it, and learned the hard way when things didn’t work
              out. That’s where the real lessons came from — understanding what works, what wastes
              time, and how to grow without guesswork.
            </p>

            <p>
              Now I help founders refine their positioning, messaging, and go-to-market strategy to
              scale faster and smarter.
            </p>

            <p>
              Want to discuss something?{' '}
              <a href="mailto:connect@surajshrivastava.com">connect@surajshrivastava.com</a>
            </p>
          </div>
        </div>
      </div>
      <div className="divide-y divide-gray-200 dark:divide-gray-800">
        {/* Header */}
        <div className="space-y-3 py-8">
          <h2 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-4xl md:leading-14 dark:text-gray-100">
            Featured In
          </h2>

          <p className="text-lg text-gray-600 dark:text-gray-400">Popular websites</p>
        </div>

        <div className="flex flex-wrap gap-4 py-8">
          {featured.map((featured) => (
            <Link
              key={featured.name}
              href={featured.link}
              className="flex items-center gap-3 rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-700 transition-all duration-200 hover:border-gray-400 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:border-gray-500 dark:hover:bg-gray-800"
            >
              <Image
                src={featured.image}
                alt={featured.name}
                width={120}
                height={24}
                className="rounded-md grayscale transition duration-300 ease-in-out hover:grayscale-0"
              />
            </Link>
          ))}
        </div>
      </div>
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        <div className="space-y-2 pt-6 pb-8 md:space-y-5">
          <h2 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-4xl md:leading-14 dark:text-gray-100">
            Latest
          </h2>
          <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
            {siteMetadata.description}
          </p>
        </div>
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {!posts.length && 'No posts found.'}
          {posts.slice(0, MAX_DISPLAY).map((post) => {
            const { slug, date, title, summary, tags } = post
            return (
              <li key={slug} className="py-12">
                <article>
                  <div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
                    <dl>
                      <dt className="sr-only">Published on</dt>
                      <dd className="text-base leading-6 font-medium text-gray-500 dark:text-gray-400">
                        <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
                      </dd>
                    </dl>
                    <div className="space-y-5 xl:col-span-3">
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-2xl leading-8 font-bold tracking-tight">
                            <Link
                              href={`/blog/${slug}`}
                              className="text-gray-900 dark:text-gray-100"
                            >
                              {title}
                            </Link>
                          </h2>
                          <div className="flex flex-wrap">
                            {tags.map((tag) => (
                              <Tag key={tag} text={tag} />
                            ))}
                          </div>
                        </div>
                        <div className="prose max-w-none text-gray-500 dark:text-gray-400">
                          {summary}
                        </div>
                      </div>
                      <div className="text-base leading-6 font-medium">
                        <Link
                          href={`/blog/${slug}`}
                          className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
                          aria-label={`Read more: "${title}"`}
                        >
                          Read more &rarr;
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
      {posts.length > MAX_DISPLAY && (
        <div className="flex justify-end text-base leading-6 font-medium">
          <Link
            href="/blog"
            className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
            aria-label="All posts"
          >
            All Posts &rarr;
          </Link>
        </div>
      )}
    </>
  )
}
