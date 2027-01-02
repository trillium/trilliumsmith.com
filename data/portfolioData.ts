export interface PortfolioProject {
  title: string
  description: string
  stack: string[]
  href: string
  // Words on the main link. Defaults to "Visit the site"; a code repository says "See the code".
  linkLabel?: string
  // A card can go without a picture until a screenshot exists.
  imgSrc?: string
  imgAlt?: string
  writeUp?: { href: string; label: string }
}

// Order is the order shown on /portfolio.
const portfolioData: PortfolioProject[] = [
  {
    title: 'Person Blur',
    description:
      'Background blur for live video that does 86% less work per frame than where it started, with identical output. A Rust library with a GPU path and a matching CPU path, shipped as a video filter for OBS Studio, and every pull request is timed on a real Apple machine before it lands.',
    stack: ['Rust', 'wgpu', 'C API', 'OBS Studio'],
    href: 'https://github.com/trillium/person-blur',
    linkLabel: 'See the code',
    imgSrc: '/static/images/portfolio/person-blur-split.webp',
    imgAlt:
      'A speaker on video, the left half as filmed and the right half with the background blurred by Person Blur',
  },
  {
    title: 'Barterboo',
    description:
      'A service-for-service exchange for neighbors in Los Angeles: trade what you can do for what you need, with no money changing hands. I built the listings, trade proposals, messaging, vouches, and invite-only communities.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    href: 'https://barterboo.com',
    imgSrc: '/static/images/portfolio/barterboo.webp',
    imgAlt: 'The Barterboo home page headline, Trade skills, help each other',
  },
  {
    title: 'Parlay',
    description:
      'Talk to your coding agents from your phone: each long-running agent gets its own chat, and you can drive it by voice. It is the project behind my Voice First talk at AI Tinkerers Los Angeles, and over 350 test files stand behind it.',
    stack: ['Go', 'TypeScript', 'Talon Voice'],
    href: 'https://github.com/trillium/parlay',
    linkLabel: 'See the code',
    imgSrc: '/static/images/portfolio/parlay-diagram.webp',
    imgAlt:
      'A diagram of Parlay: a phone sends spoken messages to the Parlay server, which gives each coding agent its own chat channel',
    writeUp: {
      href: '/blog/parlay-a-chat-server-for-your-ai-agents',
      label: 'Read how I built it',
    },
  },
  {
    title: 'Bellbottom House',
    description:
      'A community house in Westchester, Los Angeles. I built its site: room listings with an availability calendar, booking requests, the housemate application, and alerts that reach the house by Discord, GroupMe, and email.',
    stack: ['Next.js', 'TypeScript', 'Bun', 'Tailwind CSS'],
    href: 'https://bellbottom.house',
    imgSrc: '/static/images/portfolio/bellbottom.webp',
    imgAlt: 'The Bellbottom House home page beside a photo of its living room',
  },
  {
    title: 'Trillium Massage',
    description:
      'Booking software I built for my own massage practice, now run by five businesses in three industries. Clients book against live calendar availability, each booking is checked for clashes inside a single database transaction, and each business keeps its data in its own separate database schema.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'MapLibre', 'Tailwind CSS'],
    href: 'https://trilliummassage.la',
    imgSrc: '/static/images/portfolio/trillium-massage.webp',
    imgAlt: 'The Trillium Massage home page, Let the spa come to you',
    writeUp: { href: '/blog/trillium-massage', label: 'Read how I built it' },
  },
  {
    title: 'Beads Bridge',
    description:
      'A secure front door that lets ChatGPT, Claude and Gemini work with my private task and note stores. It runs its own OAuth 2.1 sign-in server and an MCP gateway, and the AI assistants I work with go through it every day.',
    stack: ['TypeScript', 'Express', 'MCP', 'OAuth 2.1'],
    href: 'https://github.com/trillium/beads-bridge',
    linkLabel: 'See the code',
    imgSrc: '/static/images/portfolio/beads-bridge-diagram.webp',
    imgAlt:
      'A diagram of Beads Bridge: AI assistants reach a tool gateway and task stores only through its OAuth-protected front door',
  },
]

export default portfolioData
