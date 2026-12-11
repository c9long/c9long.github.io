const CONFIG = {
  github: {
    username: 'c9long', // Your GitHub org/user name. (This is the only required config)
  },
  base: '/',
  projects: {
    github: {
      display: true, // Display GitHub projects?
      header: 'Github Projects',
      mode: 'manual', // Mode can be: 'automatic' or 'manual'
      automatic: {
        sortBy: 'stars', // Sort projects by 'stars' or 'updated'
        limit: 8, // How many projects to display.
        exclude: {
          forks: false, // Forked projects will not be displayed if set to true.
          projects: [], // These projects will not be displayed. example: ['c9long/my-project1', 'c9long/my-project2']
        },
      },
      manual: {
        // Properties for manually specifying projects
        projects: [
          'c9long/lc_game',
          'c9long/c9long.github.io',
          'c9long/let-me-cook',
          'c9long/lord-vader',
          'c9long/discord-fishing',
          'c9long/profile',
          'c9long/fruitbox',
        ], // List of repository names to display. example: ['c9long/my-project1', 'c9long/my-project2']
      },
    },
    external: {
      header: 'My Projects',
      // To hide the `External Projects` section, keep it empty.
      projects: [
        {
          title: 'Commit City (NeetCode 150 Game)',
          description:
            "A gamified version of the NeetCode 150 built to make consistent LeetCode practice stick. Topics form a tech tree kept fresh with spaced repetition, accepted solves grow a city, and an in-app Monaco editor submits straight to LeetCode's judge. Includes syntax drills generated from the CPython docs. SvelteKit on Cloudflare Workers + D1 with passkey login.",
          imageUrl: '/lc-game.svg',
          link: 'https://lc-game.c9long.workers.dev/',
        },
        {
          title: 'Better Theatre for YouTube',
          description:
            "A Chrome extension that replaces YouTube's theatre mode with a full-window player and a collapsible side panel for chat, comments and recommendations. Published on the Chrome Web Store.",
          imageUrl: '/better-theatre.png',
          link: 'https://chromewebstore.google.com/detail/better-theatre-for-youtub/dagdjefgckkhcflipnpephdagdgimpip',
        },
        {
          title: "LinkedList's Wallpaper Tool",
          description:
            'Animated wallpapers for Windows 10/11 that sit behind the desktop icons: video, image, web, GLSL shader and layered-scene wallpapers, with playlists, per-monitor settings, audio-reactive scenes, and built-in scene and shader editors. Electron with a native Win32 bridge.',
          imageUrl: '/wallpaper-tool.png',
          link: 'https://github.com/c9long/linkedlist-wallpaper-tool',
        },
        {
          title: 'Civilization Chess',
          description:
            'A four-player chess variant on a 16×16 board with nine civilizations, bots at selectable strength, multiplayer lobbies and ranked Elo. Rust rules engine compiled to WASM and shared by browser, server and bots; React + PixiJS client; Node + Colyseus server.',
          imageUrl: '/civ-chess.png',
          link: 'https://github.com/c9long/chess_game',
        },
        {
          title: 'Deprecate Legacy Authentication',
          description:
            'Deprecated legacy authentication into the main Clio customer application (Clio Manage), which was later used to also deprecate Clio Grow. This allowed for future IAM security policies, such as mandatory MFA to be enforced as all users were successfully migrated to a unified Identity service.',
          imageUrl: '/clio.png',
        },
        {
          title: 'Enterprise-Level SAML',
          description:
            'Participated in architectural discussions, built backend and frontend components for firm-wide SAML, integrated Google, Microsoft, and Okta SAML authentication into existing in-house SSO solution.',
          imageUrl: '/clio.png',
        },
        {
          title: 'Jarvis-like AI Assistant',
          description:
            'Take-home technical assignment completed for a Stealth Startup as part of the interview process. Resulted in employment offer for a Software Developer position.',
          imageUrl: '/aelven.avif',
          link: 'https://github.com/c9long/Aelven-AI-Assignment',
        },
        {
          title: 'Image Converter',
          description:
            'A tool for converting images between different formats. Built out of curiosity and for a personal interest in converting images from iPhone HEIC format to more widely supported formats like PNG and JPEG.',
          imageUrl: '/img-converter.png',
          link: 'https://github.com/c9long/image-converter/releases',
        },
      ],
    },
  },
  seo: {
    title: 'Portfolio of Christopher Long',
    description:
      'Christopher Long — Software developer. React, TypeScript, Node.js, Docker. Portfolio showcasing projects, experience, and publications.',
    imageURL: 'https://via.placeholder.com/1200x630.png?text=Christopher+Long',
  },
  social: {
    linkedin: 'c-r-long',
    website: 'https://c9long.github.io',
    phone: '905-621-3275',
    email: 'chris.r.long03@gmail.com',
  },
  resume: {
    fileUrl: 'resume.pdf', // Empty fileUrl will hide the `Download Resume` button.
  },
  skills: [
    'Ruby/Rails',
    'C#/.NET',
    'TypeScript',
    'JavaScript',
    'React.js',
    'Node.js',
    'Nest.js',
    'MySQL',
    'PostgreSQL',
    'Git',
    'Docker',
    'CSS',
    'Tailwind',
  ],
  experiences: [
    {
      company: 'Optimize Financial Group',
      position: 'Full-Stack Software Developer',
      from: 'September 2026',
      to: 'Present',
    },
    {
      company: 'Stealth AI Startup',
      position: 'Software Developer (Contract)',
      from: 'June 2026',
      to: 'Present',
    },
    {
      company: 'Clio',
      position: 'Software Developer (Co-op)',
      from: 'January 2025',
      to: 'August 2025',
      companyLink: 'https://www.clio.com/',
    },
    {
      company: 'Flightline Training Services',
      position: 'VR Developer (Contract)',
      from: 'May 2024',
      to: 'December 2024',
      companyLink: 'https://www.flightlinetraining.com/',
    },
    {
      company: 'Manulife Financial',
      position: 'Cloud Platforms Engineering (Co-op)',
      from: 'May 2023',
      to: 'August 2023',
      companyLink: 'https://www.manulife.com',
    },
    {
      company: 'Manulife Financial',
      position: 'Cyber Security Analyst (Co-op)',
      from: 'May 2022',
      to: 'August 2022',
      companyLink: 'https://www.manulife.com',
    },
  ],
  certifications: [{}],
  educations: [
    {
      institution: 'University of Waterloo',
      degree: "Bachelor's Degree in Computer Science",
      from: '2021',
      to: '2026',
    },
    {
      institution: 'Tohoku University',
      degree: 'Tohoku University Japanese Program',
      from: '2026',
      to: '2026',
    },
  ],
  publications: [{}],
  googleAnalytics: {},
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: {},
  themeConfig: {
    defaultTheme: 'dark',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: false,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Display the ring in Profile picture
    displayAvatarRing: true,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'caramellatte',
      'abyss',
      'silk',
      'procyon',
    ],
  },
  enablePWA: true,
};

export default CONFIG;
