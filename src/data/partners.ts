// Campaign partners (influencers) with their own donation links.
// Link format: /d/<slug> -> donate page with ?ref=<slug> and UTM tags (see netlify.toml).
// The ref is remembered for 30 days and sent to GA4 (via GTM) and to Stripe as metadata.
export const PARTNERS: { slug: string; name: string }[] = [
  { slug: 'katty', name: 'Katty Ferrer' },
  { slug: 'neyda', name: 'Neyda Lugo' },
  { slug: 'teacherandysandy', name: 'Teacher Andy Sandy' },
  { slug: 'susan', name: 'Susan Montoya' },
  { slug: 'joan', name: 'Joan Figuera' },
  { slug: 'greg', name: 'Greg Useche' },
];
