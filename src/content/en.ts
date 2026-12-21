/**
 * English copy for the whole site.
 *
 * - `{club}`, `{fullName}` and `{singlePrice}` are replaced from
 *   `src/config/site.ts` and `src/config/plans.ts`, so a rename or a price
 *   change is a one-line edit.
 * - Arabic is the default language: `ar.ts` must keep exactly this shape
 *   (`Messages`), and TypeScript will tell you if a key is missing.
 * - Keep it plain. Short sentences, real details, no hype.
 */

export const en = {
  meta: {
    title: "{club} — a technical book club in Egypt",
    titleTemplate: "%s | {club}",
    description:
      "{fullName} is a book club for people who work with technology. We read a book, talk about it over coffee, and spend time with people who like this stuff as much as we do.",
    ogAlt: "{club}: good books, good conversations, good company.",
  },

  common: {
    toBeAnnounced: "To be announced",
    comingSoon: "Coming soon",
    backToHome: "Back to the home page",
  },

  nav: {
    label: "Main navigation",
    skip: "Skip to the main content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    switchLabel: "Switch to Arabic",
    join: "Join the Club",
    items: [
      { label: "Home", href: "/" },
      { label: "About the Club", href: "/#about" },
      { label: "Activities", href: "/#activities" },
      { label: "Reading List", href: "/#reading-list" },
      { label: "Membership", href: "/#membership" },
      { label: "Events", href: "/#events" },
      { label: "Contact", href: "/#contact" },
    ],
  },

  hero: {
    kicker: "A technical book club in Egypt",
    headline: { before: "A place for people who love", em: "technology", mid: "and", emEnd: "books." },
    body: "Spend a few hours each week away from your usual routine. Read something interesting, meet fellow engineers, share ideas, and enjoy good conversations.",
    primary: "Join the Club",
    secondary: "Discover the Experience",
    facts: ["Books in English", "Conversations in Arabic and English", "No expertise needed"],
    sceneAlt:
      "A drawing of a table with a stack of books, a cup of coffee, an open notebook and a sticky note, with two speech bubbles above it.",
    note: "chapter 4: who disagrees?",
  },

  story: {
    kicker: "our story",
    title: "Why we started this",
    paragraphs: [
      "A lot of people in tech spend their days in front of a screen. We learn on our own, many of us work remotely, and it's rare to have someone to talk to about the interesting things we read.",
      "A book is a good excuse to change that. Read a few chapters, show up, and talk about what stuck with you, what you disagree with, and how it connects to your own work.",
      "{club} is a place to do that in person, with coffee, among people who enjoy the same things. Some of the conversation will be about architecture and security. Some of it will be about nothing in particular. Both count.",
    ],
    signoff: "From the person who started it",
    asideTitle: "You don't need to be an expert",
    aside:
      "Curiosity, showing up, and joining in matter more than job titles. If you're interested in technology and like learning with other people, you'll fit in.",
    sceneAlt: "A drawing of four people sitting around a round table with books and coffee, talking.",
  },

  activities: {
    kicker: "what happens",
    title: "What happens at the club?",
    intro: "Reading is the reason we meet. The rest is what makes people want to come back.",
    items: {
      discussions: {
        title: "Book discussions",
        body: "We pick an interesting technical book, read selected chapters, and meet to talk about what we learned, what we disagree with, and how the ideas relate to our work.",
      },
      experts: {
        title: "Meet the experts",
        body: "We invite experienced engineers, industry professionals and book authors to share their experience and answer members' questions, when they're available.",
      },
      conversations: {
        title: "Technical conversations",
        body: "Software architecture, artificial intelligence, cybersecurity, cloud computing, engineering practices, and whichever new technology everyone is curious about.",
      },
      games: {
        title: "Games and social activities",
        body: "Not everything has to be technical. Expect board games, friendly competitions, icebreakers, and other small things that help you get to know people.",
      },
      community: {
        title: "Community discussions",
        body: "A private WhatsApp group keeps the conversation going between meetings. Share resources, recommend books, and organise things together.",
      },
      gatherings: {
        title: "Special gatherings",
        body: "Now and then we'll organise workshops, guest talks, networking evenings and other community events.",
      },
    },
    whatsappLabel: "WhatsApp group",
    specialLabel: "Now and then",
  },

  meeting: {
    kicker: "a typical meeting",
    title: "What a weekly gathering looks like",
    intro:
      "Every meeting mixes learning with plain enjoyment. This is the rough shape of an evening. The details may change once we settle on a venue.",
    stepsTitle: "The programme",
    steps: {
      arrival: {
        title: "Arrival, coffee and casual conversation",
        body: "Come in, get a drink, say hello. The first part is just chatting.",
      },
      intro: {
        title: "Introduction to the reading",
        body: "A quick recap of the chapters and the questions we'll come back to.",
      },
      discussion: {
        title: "Open discussion",
        body: "What worked for you, what didn't, and how it compares with what you do at work.",
      },
      activity: {
        title: "A short technical or group activity",
        body: "Something small that we do together. It might be technical, it might not.",
      },
      social: {
        title: "Games, networking and social time",
        body: "Play something, meet someone new, keep talking.",
      },
      next: {
        title: "The next reading",
        body: "We share what's coming up and which chapters to read before next time.",
      },
    },
    detailsTitle: "The practical bits",
    details: { day: "Day", time: "Time", duration: "Length", venue: "Venue" },
    detailsNote: "We'll confirm the day, time, length and venue before launch.",
    minutes: "{n} min",
  },

  bookshelf: {
    kicker: "our bookshelf",
    title: "What we're reading",
    intro:
      "This is our starting list. The reading order will be announced together with the first gatherings, and it will change as members make suggestions.",
    discussionTheme: "We'll talk about",
    statuses: {
      "currently-reading": "Currently reading",
      "coming-next": "Coming next",
      "previously-discussed": "Previously discussed",
      "community-suggestion": "Community suggestion",
    },
    byline: "by {authors}",
    items: {
      "pragmatic-programmer": {
        intro: "Practical habits and attitudes for people who write software for a living, from small daily decisions to the bigger picture.",
        theme: "Which habits actually survive a real deadline?",
      },
      ddia: {
        intro: "A careful look at how data systems work: storage, replication, partitioning, and the trade-offs that come with each.",
        theme: "The trade-offs we have accepted without noticing.",
      },
      "software-architecture": {
        intro: "A broad guide to architectural styles, characteristics and trade-offs, and how architects make and explain their decisions.",
        theme: "What an architect really does all day.",
      },
      "phoenix-project": {
        intro: "A novel about an IT department in trouble and the ideas from DevOps that help turn things around.",
        theme: "Which parts of the story feel uncomfortably familiar?",
      },
      "ai-engineering": {
        intro: "A guide to building applications on top of foundation models, from evaluation to deployment.",
        theme: "Where AI helps in real products, and where it doesn't.",
      },
      "thinking-in-systems": {
        intro: "A short, readable introduction to systems thinking: feedback loops, delays, and why well-meant fixes sometimes backfire.",
        theme: "Systems around us that behave in surprising ways.",
      },
    } as Record<string, { intro: string; theme: string }>,
    coverNote: "Covers are our own simple designs, not the publishers' artwork.",
    suggest: {
      title: "Suggest a book",
      body: "Read something recently that you'd like to talk about? Tell us. We'll look at every suggestion when we plan the next meetings.",
      success: "Thank you. We've got your suggestion and we'll look at it when we plan the next reading.",
      submit: "Send suggestion",
      fields: {
        title: "Book title",
        author: "Author",
        reason: "Why would it make a good discussion?",
        name: "Your name",
        email: "Email",
      },
    },
  },

  events: {
    kicker: "upcoming gatherings",
    title: "Upcoming gatherings",
    intro: "Dates, venues and hosts appear here as soon as they're confirmed.",
    emptyTitle: "The next gathering will be announced soon.",
    emptyBody:
      "We're still finalising the venue and the first date. If you'd like to hear about it first, register your interest below and we'll message you.",
    emptyCta: "Register your interest",
    typesTitle: "What we plan to host",
    types: {
      "book-discussion": "Weekly book discussions",
      "author-meeting": "Author meetings",
      "expert-talk": "Expert talks",
      social: "Social gatherings",
      games: "Games and competitions",
      workshop: "Special workshops",
    },
    fields: { date: "Date", time: "Time", location: "Location", host: "Hosted by" },
    register: "Register",
    registerHere: "Save my place",
    registerSuccess: "Thanks. We've noted your request and we'll confirm by message.",
    registerFields: { name: "Full name", email: "Email", whatsapp: "WhatsApp number" },
  },

  membership: {
    kicker: "membership",
    title: "What it costs",
    intro:
      "We aim to hold four meetings every month. Prices are in Egyptian pounds. You can try one meeting first, and there's no pressure to commit.",
    draftNotice:
      "These are the prices and benefits we're planning for launch. We'll confirm them before we take any payment.",
    currency: "EGP",
    choose: "Choose this",
    singleTitle: "Want to try it first?",
    plans: {
      single: {
        name: "Single meeting",
        unit: "for one meeting",
        blurb:
          "For people who would like to experience the club before committing to a subscription. Availability depends on the meeting and venue capacity.",
        benefits: [] as string[],
      },
      monthly: {
        name: "Monthly membership",
        unit: "per month",
        blurb: "The simplest way to join.",
        benefits: [
          "Four regular meetings per month",
          "Book discussions",
          "Community activities",
          "Private WhatsApp group",
          "Access to regular member gatherings",
        ],
      },
      quarterly: {
        name: "Quarterly membership",
        unit: "for three months",
        blurb: "Three months with the club.",
        benefits: ["Three months of membership", "All regular membership benefits"],
      },
      annual: {
        name: "Annual membership",
        unit: "for twelve months",
        blurb: "A full year with the club.",
        benefits: ["Twelve months of membership", "All regular membership benefits"],
      },
    },
    save: "Save {amount} compared with monthly billing",
    perMonth: "about {amount} a month",
    inclusionsTitle: "What's included, and what isn't",
    inclusionsIntro: "We'd rather be clear than surprise you later.",
    inclusionLabels: {
      books: "Books",
      food: "Food and drinks",
      specialEvents: "Special events",
      other: "Other expenses",
    },
    inclusionStatus: { included: "Included", separate: "Paid separately", tbc: "To be confirmed" },
    inclusionNotes: {
      books: {
        included: "A copy of each book is included.",
        separate: "You'll need your own copy of each book.",
        tbc: "We haven't decided yet. Please don't assume a copy is included.",
      },
      food: {
        included: "Food and drinks are included.",
        separate: "Food and drinks are paid for separately at the venue.",
        tbc: "This depends on the venue, which isn't confirmed yet.",
      },
      specialEvents: {
        included: "Special events are included in membership.",
        separate: "Workshops and special events may be charged separately.",
        tbc: "We'll say clearly which events are included before you pay.",
      },
      other: {
        included: "There are no other costs.",
        separate: "Any other costs will be listed before you pay.",
        tbc: "We'll list anything else before you pay for anything.",
      },
    },
  },

  join: {
    kicker: "join the club",
    title: "Join the club",
    intro:
      "Pick a membership, tell us a bit about yourself, and check everything before you send it. It takes a couple of minutes.",
    steps: ["Membership", "About you", "Review"],
    stepLabel: "Step {current} of {total}",
    stepPlan: {
      title: "Which membership suits you?",
      next: "Continue",
    },
    stepDetails: {
      title: "A bit about you",
      back: "Back",
      next: "Review",
    },
    fields: {
      fullName: "Full name",
      email: "Email address",
      whatsapp: "WhatsApp number",
      whatsappHint: "Include the country code, like +20.",
      profession: "Profession or field of study",
      city: "City or preferred meeting location",
      plan: "Membership",
      interests: "Technical interests",
      interestsHint: "Pick any that apply.",
      heardFrom: "How did you hear about the club?",
      heardFromPlaceholder: "Choose one",
      message: "Anything you'd like to tell us?",
      terms: "I've read and accept the membership terms and the privacy policy.",
      termsPrefix: "I've read and accept the",
      termsLink: "membership terms",
      termsAnd: "and the",
      privacyLink: "privacy policy",
    },
    interestOptions: {
      software: "Software engineering",
      architecture: "Software architecture",
      devops: "DevOps and cloud",
      security: "Cybersecurity",
      ai: "AI and machine learning",
      data: "Data engineering",
      management: "Engineering management",
      learning: "Learning and careers",
    },
    heardFromOptions: {
      friend: "A friend or colleague",
      whatsapp: "A WhatsApp group",
      instagram: "Instagram",
      facebook: "Facebook",
      linkedin: "LinkedIn",
      university: "University",
      event: "An event",
      other: "Somewhere else",
    },
    review: {
      title: "Check your details",
      edit: "Edit",
      membership: "Membership",
      price: "Price",
      details: "Your details",
      empty: "Not provided",
      paymentTitle: "About payment",
      paymentOff:
        "Online payment isn't open yet. For now, you'll be registering your interest. Nothing is charged, and we'll get in touch with the next steps before you pay anything.",
      paymentOn: "After you submit, you'll continue to payment.",
      submitInterest: "Register my interest",
      submitPay: "Continue to payment",
      sending: "Sending…",
    },
    result: {
      title: "We've got your details",
      body: "Thank you. This is not a confirmed membership yet. Here's where things stand:",
      reference: "Your reference",
      referenceHint: "Quote this if you contact us.",
      registration: "Registration",
      payment: "Payment",
      registrationStatus: {
        interest_received: "Interest received",
        pending_payment: "Waiting for payment",
        confirmed: "Confirmed",
      },
      paymentStatus: {
        not_started: "Not started. Payment isn't open yet.",
        pending: "Waiting for you to pay",
        paid: "Paid",
        failed: "Failed",
      },
      nextTitle: "What happens next",
      next: [
        "We'll message you on WhatsApp or email to say hello and confirm the details.",
        "Once payment is available, we'll tell you how to pay. You won't be charged before that.",
        "After your registration and payment are confirmed, we'll send you instructions for joining the community WhatsApp group.",
      ],
      continuePay: "Continue to payment",
      again: "Register someone else",
    },
    errors: {
      unavailable:
        "Registration isn't open on the website just yet, so we couldn't save your details. Please message us instead and we'll add you to the list.",
      rateLimited: "That's a lot of submissions in a short time. Please wait a few minutes and try again.",
      network: "We couldn't reach the server. Please check your connection and try again.",
      server: "Something went wrong on our side. Please try again in a moment.",
      fixFields: "Please check the highlighted fields.",
    },
  },

  partnerships: {
    kicker: "facilities and partnerships",
    title: "Let's create a space for good conversations.",
    body: "We're interested in working with organisations that can host gatherings, provide meeting facilities, sponsor activities, or contribute to the community in other ways.",
    whoTitle: "We'd love to hear from",
    who: ["Cafés, restaurants and other businesses", "Coworking spaces", "Libraries and cultural centres", "Universities", "Companies and other organisations"],
    note: "This form is separate from individual membership. Nothing here signs anyone up as a member.",
    formTitle: "Tell us about your space or idea",
    submit: "Send enquiry",
    success: "Thank you. We've received your enquiry and we'll reply personally.",
    fields: {
      organisation: "Organisation name",
      contactPerson: "Contact person",
      email: "Email",
      phone: "Phone or WhatsApp",
      location: "Location",
      type: "Type of facility or partnership",
      typePlaceholder: "Choose one",
      capacity: "Available capacity (people)",
      details: "Anything else we should know?",
    },
    types: {
      venue: "A venue for gatherings",
      coworking: "Coworking or meeting space",
      library: "Library or cultural centre",
      university: "University or student society",
      sponsor: "Sponsoring activities",
      company: "Company collaboration",
      other: "Something else",
    },
  },

  team: {
    kicker: "the people behind the club",
    title: "Who's behind this",
    emptyTitle: "We're a small team just getting started.",
    emptyBody:
      "Photos and short introductions will go here as soon as everyone is happy to share them. Until then, you can reach the person who started the club directly through any of the contact options below.",
    helpTitle: "Want to help organise?",
    helpBody: "If you'd like to give a hand with gatherings, tell us when you get in touch.",
  },

  faq: {
    kicker: "questions",
    title: "Frequently asked questions",
    intro: "Where we haven't decided something yet, we say so instead of guessing.",
    tbc: "To be announced before launch",
    items: [
      {
        q: "Do I need to be a software engineer to join?",
        a: "No. The club is open to anyone interested in technology: engineers, students, security people, data people, managers, and curious people from other fields. You don't have to be an expert.",
        tbc: false,
      },
      {
        q: "Do I need to finish the entire book before attending?",
        a: "No. We read selected chapters for each meeting, and we tell you which ones in advance. Reading them helps the conversation, and you're welcome even if you didn't manage everything.",
        tbc: false,
      },
      {
        q: "Where do the meetings take place?",
        a: "We're still choosing the venue and we'll announce it before launch. If you know a good space, please tell us through the facilities form.",
        tbc: true,
      },
      {
        q: "Can I attend a single meeting?",
        a: "Yes. A single meeting is {singlePrice}, so you can see what the club is like first. Availability depends on the meeting and the capacity of the venue.",
        tbc: false,
      },
      {
        q: "Are books included in the subscription?",
        a: "We haven't decided yet. Please don't assume they are. We'll say clearly before you pay.",
        tbc: true,
      },
      {
        q: "Are food and drinks included?",
        a: "This depends on the venue, which isn't confirmed yet. We'll let you know before launch.",
        tbc: true,
      },
      {
        q: "What happens if I miss a meeting?",
        a: "We'll publish the policy before launch. In the meantime, the private WhatsApp group is where members keep conversations going between meetings.",
        tbc: true,
      },
      {
        q: "What language do members use?",
        a: "The books are in English. Discussions naturally mix Arabic and English, so use whichever feels comfortable.",
        tbc: false,
      },
      {
        q: "Can I suggest a book?",
        a: "Yes, please. Use the suggestion form on the reading list. We look at every one.",
        tbc: false,
      },
      {
        q: "Can I invite a friend?",
        a: "A friend can try the club with a single meeting, subject to availability. We'll confirm whether there will be any other guest arrangements.",
        tbc: true,
      },
      {
        q: "How can I cancel or renew my membership?",
        a: "We'll explain cancellation and renewal clearly when registration opens, before you pay for anything.",
        tbc: true,
      },
      {
        q: "Can my company collaborate with the club?",
        a: "Yes. We'd like to hear from companies and organisations. Fill in the partnership form and we'll get back to you.",
        tbc: false,
      },
    ],
  },

  contact: {
    kicker: "say hello",
    title: "Contact",
    intro: "Questions, ideas, or just want to know more? Message us in whichever way is easiest.",
    channels: {
      whatsapp: "WhatsApp",
      email: "Email",
      instagram: "Instagram",
      facebook: "Facebook",
      linkedin: "LinkedIn",
    },
    whatsappMessage: "Hi! I'd like to know more about {club}.",
    formTitle: "Send us a message",
    submit: "Send message",
    success: "Thank you. We've got your message and we'll reply soon.",
    fields: { name: "Your name", email: "Email", message: "Message" },
  },

  footer: {
    description:
      "{fullName} is a book club for people who work with technology. We meet in person in Egypt to read, talk and spend time together.",
    exploreTitle: "Explore",
    membershipTitle: "Membership",
    membershipBody: "Four meetings a month, planned. Single meetings from {price}.",
    membershipLink: "See membership options",
    followTitle: "Follow along",
    privacy: "Privacy policy",
    terms: "Terms and conditions",
    closing: "See you at the next gathering.",
    rights: "© {year} {club}.",
  },

  forms: {
    required: "required",
    optional: "optional",
    honeypot: "Leave this empty",
    errors: {
      required: "Please fill this in.",
      email: "That email address doesn't look right.",
      phone: "Please enter a phone number with the country code, like +20 100 000 0000.",
      tooLong: "That's a bit too long.",
      terms: "Please accept to continue.",
      invalid: "Please check this one.",
    } as Record<string, string>,
    general: {
      unavailable:
        "The website can't save messages just yet. Please contact us on WhatsApp or by email instead.",
      rateLimited: "That's a lot of submissions in a short time. Please wait a few minutes and try again.",
      network: "We couldn't reach the server. Please check your connection and try again.",
      server: "Something went wrong on our side. Please try again in a moment.",
      fixFields: "Please check the highlighted fields.",
    },
    sending: "Sending…",
  },

  legal: {
    draftBanner:
      "Draft. This text still needs to be reviewed by a lawyer and finalised before launch.",
    updated: "Last updated: draft",
    back: "Back to the home page",
    privacy: {
      title: "Privacy policy",
      sections: [
        {
          h: "What we collect",
          p: [
            "When you register your interest, join, suggest a book, send a message or contact us about a partnership, we collect the details you type into the form: for example your name, email address, WhatsApp number, profession, city and message.",
            "We don't ask for payment card details on this website. If online payment is added, card details will be handled by the payment provider, not stored by us.",
          ],
        },
        {
          h: "Why we collect it",
          p: [
            "To reply to you, to organise gatherings, to manage memberships, and to add members to the community WhatsApp group. We use your details only for running the club.",
          ],
        },
        {
          h: "Who sees it",
          p: [
            "The people organising the club, and the service providers we use to store messages and, in future, process payments. We don't sell personal data.",
          ],
        },
        {
          h: "How long we keep it",
          p: ["We'll confirm retention periods before launch. You can ask us to delete or correct your details at any time."],
        },
        {
          h: "Your choices",
          p: ["To see, correct or delete what we hold about you, contact us using the details on the contact section of the home page."],
        },
      ],
    },
    terms: {
      title: "Membership terms and conditions",
      sections: [
        {
          h: "About these terms",
          p: [
            "These are the basic terms for taking part in {club}. Details such as venue, schedule, cancellations and what is included in each membership will be added before launch.",
          ],
        },
        {
          h: "Membership and payment",
          p: [
            "Prices are in Egyptian pounds. Registering your interest on the website does not create a paid membership. A membership starts only after your registration and payment have both been confirmed.",
          ],
        },
        {
          h: "Being part of the club",
          p: [
            "We want every gathering to be friendly and respectful. Please be kind to other members, listen as well as talk, and keep community spaces such as the WhatsApp group welcoming.",
            "We may ask someone to leave a gathering or the group if they repeatedly make others uncomfortable.",
          ],
        },
        {
          h: "Changes and cancellations",
          p: ["Rules for cancelling, renewing and missing meetings will be published before launch."],
        },
      ],
    },
  },

  notFound: {
    title: "We couldn't find that page.",
    body: "It may have moved, or the link might be a little off.",
  },
};

export type Messages = typeof en;
