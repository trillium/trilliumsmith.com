import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Logo from '@/data/logo.svg'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'
import OpenToWorkBadge from './ui/OpenToWorkBadge'
import { NavOptions } from './NavOptions'

const Header = () => {
  let headerClass = 'flex items-center w-full bg-white dark:bg-gray-950 justify-between py-10'
  if (siteMetadata.stickyNav) {
    headerClass += ' sticky top-0 z-50'
  }

  // The logo, name and buttons need a 368px window at full size, so they tighten below 375px to
  // fit a 320px phone.
  return (
    <header className={headerClass}>
      <div className="flex flex-row items-center">
        <Link href="/" aria-label={siteMetadata.headerTitle}>
          <div className="flex items-center justify-between">
            <div className="mr-3">
              <Logo className="h-16 max-[374px]:h-14" />
            </div>
            {typeof siteMetadata.headerTitle === 'string' ? (
              <div className="block h-6 whitespace-nowrap text-2xl font-semibold max-[374px]:text-xl">
                {siteMetadata.headerTitle}
              </div>
            ) : (
              siteMetadata.headerTitle
            )}
          </div>
        </Link>
        {siteMetadata.openToWork && <OpenToWorkBadge />}
      </div>
      <div className="flex items-center space-x-4 leading-5 max-[374px]:space-x-2">
        {/* The site name and these links need a window of about 730px, so they show from md.
            MobileNav's button must hide at the same breakpoint, or a width has both or neither. */}
        <div className="no-scrollbar hidden items-center space-x-4 overflow-x-auto pr-2 md:flex md:space-x-6">
          {headerNavLinks
            .filter((link) => link.href !== '/')
            .map((link) => (
              <Link
                key={link.title}
                href={link.href}
                className="m-1 block font-medium text-gray-900 hover:text-primary-500 dark:text-gray-100 dark:hover:text-primary-400"
              >
                {link.title}
              </Link>
            ))}
        </div>
        <SearchButton />
        <ThemeSwitch />
        <MobileNav />
      </div>
    </header>
  )
}

export default Header
