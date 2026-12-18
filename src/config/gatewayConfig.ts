/**
 * ============================================================================
 * AIRWAYS AVIATION ACADEMY — GATEWAY CONFIGURATION
 * ============================================================================
 * Update the external destination links and official logo path below.
 * Both destination links open in a new browser tab while preserving the
 * student gateway page in its original tab.
 */

export const GATEWAY_LINKS = {
  /**
   * STEP 01 — Airways Aviation Academy Hyderabad Website
   */
  academyWebsiteUrl: 'https://airways-aviation-india.marketing-aviationacademy.workers.dev/',

  /**
   * STEP 02 — Student Pilot Interest Registration Google Form
   */
  googleFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSenqe-u82KUitWTS5cQdBmi82dM2X_H9A6FRsWXsN_u9Xa3Lw/viewform?usp=header',
} as const;

export const GATEWAY_ASSETS = {
  /**
   * OFFICIAL UPLOADED LOGO PATH
   * Place the exact Airways Aviation Academy logo image at /public/airways-aviation-logo.png
   * (or update this path). The image is rendered at its native proportions without
   * modification, distortion, or recolouring.
   */
  officialLogoSrc: '/assets/aistudio/images__1__521a170a.png',

  /**
   * High-resolution aviation photographs for the two journey steps.
   */
  step1FleetImage: '/src/assets/images/academy_fleet_apron_1797569963134.jpg',
  step2CockpitImage: '/src/assets/images/student_pilot_cockpit_1797569963168.jpg',
} as const;

export const GATEWAY_CONTENT = {
  academyName: 'Airways Aviation Academy',
  location: 'Hyderabad',
  heading: 'YOUR PILOT JOURNEY STARTS HERE.',
  subheading:
    'Every great pilot begins with a first step. Discover your possibilities and take your first step towards the skies.',
  footerTagline: "THE SKY IS NOT THE LIMIT. IT'S YOUR BEGINNING.",
  footerAcademy: 'Airways Aviation Academy | Hyderabad',
  step1: {
    numberLabel: 'STEP 01',
    title: 'EXPLORE THE ACADEMY',
    description:
      'Discover our training programmes, aircraft fleet, facilities and global opportunities.',
    buttonLabel: 'EXPLORE OUR WEBSITE',
    imageAlt:
      'Modern single-engine Diamond DA40 training aircraft parked in formation outside an international flight academy hangar',
  },
  step2: {
    numberLabel: 'STEP 02',
    title: 'TAKE YOUR FIRST STEP',
    description:
      'Share your details with us and let our academy team guide you towards your pilot training journey.',
    buttonLabel: 'REGISTER YOUR INTEREST',
    imageAlt:
      'Student pilot in uniform and aviation headset seated inside a modern glass-cockpit training aircraft facing the runway',
  },
} as const;
