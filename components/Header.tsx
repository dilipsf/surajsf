// import siteMetadata from '@/data/siteMetadata'
// import headerNavLinks from '@/data/headerNavLinks'
// // import Logo from '@/images/avatar.webp'
// import Link from './Link'
// import MobileNav from './MobileNav'
// import ThemeSwitch from './ThemeSwitch'
// import SearchButton from './SearchButton'
// import Image from 'next/image'

// const Header = () => {
//   let headerClass = 'flex items-center w-full bg-white dark:bg-gray-950 justify-between py-10'
//   if (siteMetadata.stickyNav) {
//     headerClass += ' sticky top-0 z-50'
//   }

//   return (
//     <header className={headerClass}>
//       <Link href="/" aria-label={siteMetadata.headerTitle}>
//         <div className="flex items-center justify-between">
//           <div className="mr-3">
//             {/* <Logo /> */}
//     <Image
//   src="/static/images/avatar.webp"
//   height={40}
//   width={40}
//    className="rounded-full"
//   alt="Avatar Logo"
// />

//           </div>
//           {typeof siteMetadata.headerTitle === 'string' ? (
//             <div className="hidden h-6 text-2xl font-semibold sm:block">
//               {siteMetadata.headerTitle}
//             </div>
//           ) : (
//             siteMetadata.headerTitle
//           )}
//         </div>
//       </Link>
//       <div className="flex items-center space-x-4 leading-5 sm:-mr-6 sm:space-x-6">
//         <div className="no-scrollbar hidden max-w-40 items-center gap-x-4 overflow-x-auto sm:flex md:max-w-72 lg:max-w-96">
//           {headerNavLinks
//             .filter((link) => link.href !== '/')
//             .map((link) => (
//               <Link
//                 key={link.title}
//                 href={link.href}
//                 className="hover:text-primary-500 dark:hover:text-primary-400 m-1 font-medium text-gray-900 dark:text-gray-100"
//               >
//                 {link.title}
//               </Link>
//             ))}
//         </div>
//         {/* <SearchButton /> */}
//         {/* <ThemeSwitch /> */}
//         <MobileNav />
//       </div>
//     </header>
//   )
// }

// export default Header
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
// import Logo from '@/images/avatar.webp'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'
import Image from 'next/image'

const Header = () => {
  let headerClass = 'flex items-center w-full bg-[#EEEEEE] dark:bg-gray-950 justify-between py-10'

  if (siteMetadata.stickyNav) {
    headerClass += ' sticky top-0 z-50'
  }

  // Remove Home link
  const navLinks = headerNavLinks.filter((link) => link.href !== '/')

  // First 4 links
  const visibleLinks = navLinks.slice(0, 4)

  // Remaining links inside More
  const moreLinks = navLinks.slice(4)

  return (
    <header className={headerClass}>
      {/* Logo + Title */}
      <Link href="/" aria-label={siteMetadata.headerTitle}>
        <div className="flex items-center justify-between">
          <div className="mr-3">
            {/* <Logo /> */}
            <Image
              src="/static/images/avatar.webp"
              height={40}
              width={40}
              className="rounded-full"
              alt="Avatar Logo"
            />
          </div>

          {typeof siteMetadata.headerTitle === 'string' ? (
            <div className="hidden h-6 text-2xl leading-none font-semibold sm:block">
              {siteMetadata.headerTitle}
            </div>
          ) : (
            siteMetadata.headerTitle
          )}
        </div>
      </Link>

      {/* Navigation */}
      <div className="flex items-center space-x-4 leading-5 sm:-mr-6 sm:space-x-6">
        <div className="relative hidden items-center gap-x-4 sm:flex">
          {/* Visible Nav Links */}
          {visibleLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="hover:text-primary-500 dark:hover:text-primary-400 m-1 font-medium whitespace-nowrap text-gray-900 dark:text-gray-100"
            >
              {link.title}
            </Link>
          ))}

          {/* More Dropdown */}
          {moreLinks.length > 0 && (
            <div className="group relative">
              <button className="hover:text-primary-500 dark:hover:text-primary-400 m-1 font-medium whitespace-nowrap text-gray-900 dark:text-gray-100">
                More
              </button>

              <div className="invisible absolute top-full right-0 z-50 mt-1 min-w-[220px] translate-y-2 rounded-xl border border-gray-200 bg-white py-2 opacity-0 shadow-xl transition-all delay-100 duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 dark:border-gray-700 dark:bg-gray-900">
                {moreLinks.map((link) => (
                  <Link
                    key={link.title}
                    href={link.href}
                    className="block px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                  >
                    {link.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Optional Buttons */}
        {/* <SearchButton /> */}
        {/* <ThemeSwitch /> */}

        {/* Mobile Navigation */}
        <MobileNav />
      </div>
    </header>
  )
}

export default Header
