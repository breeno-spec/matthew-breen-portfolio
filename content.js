/**
 * Matthew Breen — site content
 * Edit this file only to change copy, links, and placeholders.
 *
 * Work cards without a full https:// URL are hidden.
 * Leave contact.email as "" to keep contact LinkedIn-only.
 */
window.SITE = {
  meta: {
    title: "Matthew Breen — Music marketing & creative",
    description:
      "Matthew Breen is a music marketing and creative professional in Manchester and London, with campaign experience and a background in sound and video.",
    siteName: "Matthew Breen",
  },

  nav: [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "work", label: "Work" },
    { id: "writing", label: "Writing" },
    { id: "contact", label: "Contact" },
  ],

  hero: {
    kicker: "Open to coordinator roles",
    name: "Matthew Breen",
    role: "Music marketing & creative",
    location: "Manchester / London",
    intro:
      "Campaign experience, a sound-and-video degree, and a deep ear for UK and global club music. Looking for entry and early-career roles in music marketing and promotions.",
    primaryCta: { label: "See the work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
  },

  about: {
    heading: "About",
    lead: "Two years and three months in marketing, most recently at Numodo — now focused on music marketing and promotions.",
    paragraphs: [
      "I studied BSc (Hons) Professional Sound and Video Technology at the University of Salford, graduating with a 2:1 in 2021. That training sits under everything I do: how a record feels, how a room sounds, and how a campaign should look on a phone.",
      "The music I live with is afrobeats, R&B, drum and bass, bassline, dancehall, grime, garage and amapiano. I can go from Capital XTRA Reloaded to Smooth Radio, and I care about the audience on both sides of that dial.",
      "Away from campaigns I am a mental health ambassador and a community volunteer. That work keeps me close to people, which is the same instinct good music marketing needs.",
    ],
    facts: [
      { label: "Experience", value: "2 years 3 months in marketing" },
      { label: "Most recently", value: "Numodo" },
      { label: "Education", value: "BSc (Hons) Professional Sound and Video Technology, University of Salford, 2:1 (2021)" },
      { label: "Based", value: "Manchester, open to London" },
    ],
    genres: [
      "Afrobeats",
      "R&B",
      "Drum and bass",
      "Bassline",
      "Dancehall",
      "Grime",
      "Garage",
      "Amapiano",
    ],
  },

  skills: {
    heading: "Skills",
    lead: "Hands-on across campaigns, content, and the studio floor.",
    groups: [
      {
        title: "Marketing & content",
        items: ["Marketing", "Social content", "Wix", "PowerPoint"],
      },
      {
        title: "Picture & post",
        items: ["DaVinci Resolve editing", "Colour grading"],
      },
      {
        title: "Studio & live",
        items: ["Studio setup — mics, amps, PA", "QLab"],
      },
      {
        title: "Currently learning",
        items: ["Canva", "CapCut"],
      },
    ],
  },

  work: {
    heading: "Work",
    lead: "Music, playlists, and campaign work. Open a card to listen, watch, or read.",
    items: [
      {
        id: "youtube",
        kind: "YouTube",
        title: "Matthew Breen on YouTube",
        summary: "Covers, freestyles, and video work — the public reel.",
        url: "https://youtube.com/@matt_breeno",
        cta: "Watch on YouTube",
      },
      {
        id: "soundcloud",
        kind: "SoundCloud",
        title: "My tunes",
        summary: "Originals, freestyles, and covers on SoundCloud.",
        url: "https://soundcloud.com/matt_breeno/sets/my-tunes",
        cta: "Listen on SoundCloud",
      },
      {
        id: "playlist-lounge",
        kind: "Spotify playlist",
        title: "Breeno's Lounge — Chilled RnB",
        summary: "Smooth R&B and neo-soul for winding down.",
        url: "https://open.spotify.com/playlist/3D1Q1Tra09lO78QgQ1scOE",
        cta: "Open playlist",
      },
      {
        id: "playlist-afro",
        kind: "Spotify playlist",
        title: "Afro Brev",
        summary: "Afrobeats, amapiano, afroswing and dancehall.",
        url: "https://open.spotify.com/playlist/1FBNt46hiSua4MgWL1BpB3",
        cta: "Open playlist",
      },
      {
        id: "playlist-bassline",
        kind: "Spotify playlist",
        title: "UK Bassline 2026",
        summary: "UK bassline for pre-drinks and the dancefloor.",
        url: "https://open.spotify.com/playlist/50FRj7GRRfxHL1CynvqBkW",
        cta: "Open playlist",
      },
      {
        id: "magners-case-study",
        kind: "Campaign",
        title: "Magners Secret Orchard",
        summary: "DOOH case study from Numodo: geo-fenced screens, mobile retargeting, and four sold-out gigs.",
        url: "https://blog.viooh.com/case-study/magners",
        cta: "Read the case study",
      },
    ],
  },

  writing: {
    heading: "Writing",
    emptyTitle: "Notes coming soon",
    emptyBody:
      "This space is ready for the first post — campaign notes, nights out, and new music. Nothing published yet.",
  },

  contact: {
    heading: "Contact",
    lead: "For music marketing, promotions, and coordinator roles in Manchester or London.",
    // Leave email as "" until you want a public mailto on the site.
    email: "",
    emailPlaceholderNote: "",
    linkedin: "https://www.linkedin.com/in/matthew-breen1",
    linkedinLabel: "LinkedIn",
    youtube: "https://youtube.com/@matt_breeno",
    soundcloud: "https://soundcloud.com/matt_breeno",
  },

  footer: {
    note: "Matthew Breen · Music marketing & creative · Manchester / London",
  },
};
