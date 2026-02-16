import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Analiza SaaS Startupa',
  description: 'Detaljne analize 11 SaaS startupa i zajedničke zakonitosti uspešnih online biznisa',
  lang: 'sr-Latn',
  base: '/analiza-saas-startupa/',
  cleanUrls: true,

  head: [
    ['meta', { name: 'author', content: 'Ludus Digital' }],
    ['meta', { name: 'keywords', content: 'SaaS, startup, analiza, marketing, konverzija, Meta Ads, Google Analytics' }],
  ],

  themeConfig: {
    nav: [
      { text: 'Početna', link: '/' },
      { text: 'Analize', link: '/analize/cometly' },
      { text: 'Zaključci i Preporuke', link: '/preporuke' }
    ],

    sidebar: [
      {
        text: 'Uvod',
        items: [
          { text: 'O projektu', link: '/' },
          { text: 'Zaključci i Preporuke', link: '/preporuke' }
        ]
      },
      {
        text: 'SaaS Platforme',
        collapsed: false,
        items: [
          { text: 'Cometly', link: '/analize/cometly' },
          { text: 'Rezi.ai', link: '/analize/rezi' },
          { text: 'Stan.store', link: '/analize/stan-store' },
          { text: 'TrustMRR', link: '/analize/trustmrr' },
          { text: 'DM Champ', link: '/analize/dmchamp' },
        ]
      },
      {
        text: 'EdTech & Info-produkti',
        collapsed: false,
        items: [
          { text: 'Codedex.io', link: '/analize/codedex' },
          { text: 'CodeFast', link: '/analize/codefast' },
          { text: 'NauciDizajn', link: '/analize/naucidizajn' },
        ]
      },
      {
        text: 'Kreatorski Biznisi',
        collapsed: false,
        items: [
          { text: 'PhotoAI', link: '/analize/photoai' },
          { text: 'Zamurovic Brothers', link: '/analize/zamurovic' },
          { text: 'Istok Pavlovic', link: '/analize/istokpavlovic' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/ludusdigital/analiza-saas-startupa' }
    ],

    footer: {
      message: 'Analiza sprovedena u februaru 2026.',
      copyright: '© 2026 Ludus Digital'
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Pretraži',
            buttonAriaLabel: 'Pretraži'
          },
          modal: {
            noResultsText: 'Nema rezultata za',
            resetButtonTitle: 'Poništi pretragu',
            footer: {
              selectText: 'za izbor',
              navigateText: 'za navigaciju',
              closeText: 'za zatvaranje'
            }
          }
        }
      }
    },

    editLink: {
      pattern: 'https://github.com/ludusdigital/analiza-saas-startupa/edit/main/docs/:path',
      text: 'Izmeni ovu stranicu na GitHub-u'
    },

    docFooter: {
      prev: 'Prethodna stranica',
      next: 'Sledeća stranica'
    },

    outline: {
      label: 'Na ovoj stranici',
      level: [2, 3]
    },

    returnToTopLabel: 'Nazad na vrh',

    lastUpdated: {
      text: 'Poslednja izmena'
    }
  },

  lastUpdated: true
})
