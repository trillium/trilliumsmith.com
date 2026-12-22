import { genPageMetadata } from 'app/seo'
import Image from '@/components/Image'
import Link from '@/components/Link'
import portfolioData from '@/data/portfolioData'

export const metadata = genPageMetadata({
  title: 'Portfolio',
  description:
    "Live sites and apps I've built for clients and for my own business, and open-source tools I build and use every day.",
})

export default function PortfolioPage() {
  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="space-y-2 pb-8 pt-6 md:space-y-5">
        <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
          Portfolio
        </h1>
        <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
          Live sites and apps I've built for clients and for my own business, and open-source tools
          I build and use every day.
        </p>
      </div>
      <ul className="grid gap-8 py-12 md:grid-cols-2">
        {portfolioData.map((project) => (
          <li
            key={project.href}
            className="flex flex-col overflow-hidden rounded-md border-2 border-gray-200 border-opacity-60 dark:border-gray-700"
          >
            {project.imgSrc ? (
              // The title link below is the one a keyboard or screen reader reaches; this one only widens the click target.
              <Link href={project.href} aria-hidden="true" tabIndex={-1}>
                <Image
                  src={project.imgSrc}
                  alt={project.imgAlt ?? ''}
                  width={1280}
                  height={720}
                  className="aspect-video h-auto w-full object-cover object-top"
                />
              </Link>
            ) : null}
            <div className="flex flex-1 flex-col p-6">
              <h2 className="text-2xl font-bold leading-8 tracking-tight text-gray-900 dark:text-gray-100">
                <Link href={project.href}>{project.title}</Link>
              </h2>
              <p className="mt-1 text-base font-medium text-primary-500">
                {new URL(project.href).hostname}
              </p>
              <p className="mt-3 text-base leading-7 text-gray-600 dark:text-gray-300">
                {project.description}
              </p>
              <ul aria-label="Built with" className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tool) => (
                  <li
                    key={tool}
                    className="rounded bg-gray-100 px-2 py-0.5 text-sm text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6">
                <Link
                  href={project.href}
                  className="text-base font-medium leading-6 text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
                >
                  {project.linkLabel ?? 'Visit the site'}&nbsp;&rarr;
                </Link>
                {project.writeUp ? (
                  <Link
                    href={project.writeUp.href}
                    className="text-base font-medium leading-6 text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    {project.writeUp.label}&nbsp;&rarr;
                  </Link>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
