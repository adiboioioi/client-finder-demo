const finding = (label, detail, points) => ({ label, detail, points });

export const opportunities = [
  {
    id: 'oak-stone', name: 'Oak & Stone Garden Co.', initials: 'OS', industry: 'Home Services', location: 'Southampton',
    status: 'needs-work', tone: 'sage', findings: [
      finding('Slow homepage', 'Homepage response took 1.8 seconds in the sample audit.', 25),
      finding('Mobile layout issue', 'The enquiry link falls outside the visible area on a narrow screen.', 25),
      finding('Language missing', 'The page does not declare its document language.', 8),
      finding('Images lack alt text', 'Some project images are missing text alternatives.', 12),
      finding('Enquiry CTA hard to find', 'The enquiry action is absent from the services section.', 5)
    ]
  },
  {
    id: 'lavender-lane', name: 'Lavender Lane Bakery', initials: 'LL', industry: 'Food & Drink', location: 'Winchester',
    status: 'missing', tone: 'peach', findings: [
      finding('No website confirmed', 'In this fictional scenario, the owner confirmed customers can only order in person.', 90)
    ]
  },
  {
    id: 'motion-studio', name: 'Harbour Motion Studio', initials: 'HM', industry: 'Health & Wellness', location: 'Southampton',
    status: 'needs-work', tone: 'lavender', findings: [
      finding('Enquiry route unclear', 'Class information sits apart from the booking action.', 20),
      finding('Mobile layout issue', 'Class descriptions clip at narrow widths in the sample review.', 25),
      finding('Images lack alt text', 'The sample class photos have no text alternatives.', 12)
    ]
  },
  {
    id: 'juniper-house', name: 'Juniper House Goods', initials: 'JH', industry: 'Retail', location: 'Winchester',
    status: 'audited', tone: 'pink', findings: []
  },
  {
    id: 'reed-studio', name: 'Reed & Rue Studio', initials: 'RR', industry: 'Beauty & Personal Care', location: 'Romsey',
    status: 'unknown', tone: 'sand', findings: []
  },
  {
    id: 'millbank', name: 'Millbank Ledger Co.', initials: 'ML', industry: 'Professional Services', location: 'Romsey',
    status: 'needs-work', tone: 'blue', findings: [
      finding('Slow homepage', 'The sample homepage took 1.2 seconds to start responding.', 25),
      finding('Enquiry route unclear', 'The services section has no visible link to book a consultation.', 20)
    ]
  }
];

export function score(findings) {
  return Math.min(100, Math.max(0, findings.reduce((sum, item) => sum + item.points, 0)));
}
