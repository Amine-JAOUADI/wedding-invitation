export type Language = 'fr' | 'en' | 'ar'

export interface ProgrammeItem {
  time: string
  label: { fr: string; en: string; ar: string }
  highlight?: boolean
}

export interface MenuCategory {
  icon: string
  name: { fr: string; en: string; ar: string }
  items: { fr: string; en: string; ar: string }[]
}

export interface GuideTip {
  title: string
  description: string
}

export interface GuideSection {
  emoji: string
  title: string
  intro?: string
  tips: GuideTip[]
  outro?: string
}

export interface GuideConfig {
  pageTitle: string
  pageSubtitle: string
  sections: GuideSection[]
  closingTitle: string
  closingText: string
}

export interface Translations {
  gate: {
    title: string
    subtitle: string
    placeholder: string
    button: string
    error: string
  }
  nav: {
    home: string
    programme: string
    menu: string
    guide: string
  }
  hero: {
    tagline: string
    cta: string
  }
  countdown: {
    title: string
    days: string
    hours: string
    minutes: string
    seconds: string
    married: string
  }
  details: {
    title: string
    date: string
    time: string
    venue: string
    dressCode: string
    directions: string
  }
  loveStory: {
    title: string
    amineName: string
    cyrineName: string
    classPhotoCaption: string
    body: string
  }
  rsvp: {
    title: string
    subtitle: string
    name: string
    attendees: string
    attendeesNote: string
    phone: string
    allergies: string
    notes: string
    submit: string
    submitting: string
    successTitle: string
    successMessage: string
    nameRequired: string
    attendeesRequired: string
    selectAttendees: string
  }
  programme: {
    title: string
    punctualityBanner: string
  }
  menu: {
    title: string
    subtitle: string
    allergyNote: string
    rsvpLink: string
  }
  footer: {
    love: string
  }
  whatsappTooltip: string
}
