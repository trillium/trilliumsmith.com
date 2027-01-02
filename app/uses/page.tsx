import { genPageMetadata } from 'app/seo'
import Link from '@/components/Link'
import usesData from '@/data/usesData'

export const metadata = genPageMetadata({
  title: 'Uses',
  description: 'The gear, software and setup I work with, most of it driven by voice.',
})

export default function UsesPage() {
  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="space-y-2 pb-8 pt-6 md:space-y-5">
        <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
          Uses
        </h1>
        <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
          The gear, software and setup I work with. I drive most of it by voice, often from a rowing
          machine.
        </p>
      </div>
      {usesData.map((section) => (
        <section key={section.title} className="py-8">
          <h2 className="text-2xl font-bold leading-8 tracking-tight text-gray-900 dark:text-gray-100">
            {section.title}
          </h2>
          <ul className="mt-4 space-y-4">
            {section.items.map((item) => (
              <li key={item.name}>
                <h3 className="text-base font-medium text-gray-900 dark:text-gray-100">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    item.name
                  )}
                </h3>
                <p className="mt-1 text-base leading-7 text-gray-600 dark:text-gray-300">
                  {item.note}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
