export interface UsesItem {
  name: string
  href?: string
  note: string
}

export interface UsesSection {
  title: string
  items: UsesItem[]
}

// Order is the order shown on /uses.
const usesData: UsesSection[] = [
  {
    title: 'Voice',
    items: [
      {
        name: 'RØDE Wireless GO II',
        href: 'https://rode.com/en/products/wireless-go-ii',
        note: 'My microphone. I hold it on a baseball cap with a binder clip so it stays in front of my face.',
      },
      {
        name: 'Talon Voice',
        href: 'https://talonvoice.com',
        note: 'How I run my computer without my hands.',
      },
      {
        name: 'Cursorless',
        href: 'https://www.cursorless.org',
        note: 'Voice editing in VS Code. It puts a mark over every word so I can name the one I mean.',
      },
      {
        name: 'Rango',
        href: 'https://rango.click',
        note: 'The same idea for the web: every link gets letters, and I say them to click.',
      },
      {
        name: 'Handy',
        href: 'https://handy.computer',
        note: 'Longer dictation. It runs offline with the Parakeet speech model.',
      },
      {
        name: 'Speak',
        href: 'https://github.com/trillium/speak',
        note: 'My own tool that reads text aloud, so I can listen to what an agent wrote.',
      },
    ],
  },
  {
    title: 'Hardware',
    items: [
      {
        name: 'MacBook Pro 16-inch, M1 Max',
        note: 'My main computer, with 64 GB of memory.',
      },
      {
        name: 'Toshiba C350 Fire TV, 65-inch',
        note: 'My big screen. I can read code on it from the rowing machine.',
      },
      {
        name: 'Concept2 Model D rowing machine',
        href: 'https://www.concept2.com/support/indoor-rowers/model-d',
        note: 'Bought used, then upgraded with a PM5 monitor. I row and code by voice at the same time.',
      },
      {
        name: 'Two Mac Studios and three Mac minis',
        note: 'They run coding agents, builds and tests so the MacBook stays free.',
      },
      {
        name: 'Samsung Galaxy Book3 Pro 360',
        href: 'https://omarchy.org',
        note: 'My Linux laptop, running Omarchy.',
      },
      {
        name: 'iPhone 17 Pro Max',
        note: 'For talking to my agents away from the computer, and for testing the iPhone apps I build.',
      },
      {
        name: 'Jabra Evolve2 85',
        href: 'https://www.jabra.com/business/office-headsets/jabra-evolve/jabra-evolve2-85',
        note: 'My headphones.',
      },
      {
        name: 'Razer Mamba Wireless',
        note: 'My mouse, for when voice is not the fastest way. My keyboard is the one built into the MacBook.',
      },
    ],
  },
  {
    title: 'AI agents',
    items: [
      {
        name: 'Claude and Claude Code',
        href: 'https://claude.com/product/claude-code',
        note: 'The assistant and coding agent I use most.',
      },
      {
        name: 'Infinitary',
        href: 'https://getinfinitary.com',
        note: 'Where I hand work to a crew of agents and review what comes back.',
      },
      {
        name: 'ChatGPT Voice',
        href: '/blog/bringing-voice-to-more-of-the-software-development-stack',
        note: 'For thinking through a design out loud, away from my workspace.',
      },
      {
        name: 'OpenCode',
        href: 'https://opencode.ai',
        note: 'Runs free models on my open source work.',
      },
      {
        name: 'Codex',
        href: 'https://openai.com/codex',
        note: 'My second coding agent.',
      },
      {
        name: 'Brain',
        href: '/blog/brain-beads-as-a-domain-based-task-store',
        note: 'My fork of beads. It holds the tasks and notes that my agents and I share.',
      },
      {
        name: 'Parlay',
        href: '/blog/parlay-a-chat-server-for-your-ai-agents',
        note: 'My chat server for talking to coding agents from my phone.',
      },
      {
        name: 'Interceptor',
        href: 'https://github.com/trillium/Interceptor',
        note: 'Lets an agent work in a real Chrome window.',
      },
    ],
  },
  {
    title: 'Editor and terminal',
    items: [
      {
        name: 'Visual Studio Code',
        href: 'https://code.visualstudio.com',
        note: 'My editor, with the Dark+ theme.',
      },
      {
        name: 'WezTerm',
        href: 'https://wezterm.org',
        note: 'My terminal, with Hack Nerd Font and the Rosé Pine Moon theme.',
      },
      {
        name: 'Herdr',
        href: 'https://herdr.dev',
        note: 'Keeps many terminal sessions open at once, one for each agent.',
      },
      {
        name: 'Neovim',
        href: 'https://neovim.io',
        note: 'My editor inside the terminal, in the same Rosé Pine Moon theme.',
      },
      {
        name: 'zsh, tmux, lazygit, fzf, ripgrep, zoxide and bat',
        note: 'The command-line tools I put on every computer.',
      },
      {
        name: 'nix-darwin and Home Manager',
        href: 'https://github.com/nix-darwin/nix-darwin',
        note: 'One private repository sets up all my Macs.',
      },
      {
        name: 'Raycast',
        href: 'https://www.raycast.com',
        note: 'My launcher on the Mac.',
      },
      {
        name: 'Karabiner-Elements',
        href: 'https://karabiner-elements.pqrs.org',
        note: 'Turns Caps Lock into a Hyper key.',
      },
      {
        name: 'Tailscale',
        href: 'https://tailscale.com',
        note: 'Connects my computers and my phone wherever I am.',
      },
    ],
  },
  {
    title: 'Building and streaming',
    items: [
      {
        name: 'Next.js, React, TypeScript, Tailwind CSS and Supabase',
        href: 'https://github.com/trillium/canon',
        note: 'What I start most web projects with. My canon repository has the full list.',
      },
      {
        name: 'Biome, Vitest and Playwright',
        note: 'Formatting, linting and tests.',
      },
      {
        name: 'Vercel and PostHog',
        note: 'Hosting and analytics, for this site too.',
      },
      {
        name: 'GitHub Actions on my own Macs',
        href: 'https://github.com/trillium/runner-up',
        note: 'The runner-up tool runs the jobs on computers I own.',
      },
      {
        name: 'Xcode',
        href: 'https://developer.apple.com/xcode/',
        note: 'For my iPhone apps.',
      },
      {
        name: 'OBS Studio',
        href: 'https://obsproject.com',
        note: 'For streaming to Twitch and YouTube, with the built-in MacBook camera and a background blur filter I wrote.',
      },
    ],
  },
]

export default usesData
