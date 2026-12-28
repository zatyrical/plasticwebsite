'use client';

import { usePathname } from 'next/navigation';

// Keep the footer link usable in the initial HTML, without a DOM lookup or click handler.
// The static fragment audit checks these routes against the rendered forms.
const enquiryPages = new Set([
  '/24-hour-rapid-recovery-breast-augmentation-singapore',
  '/asian-eyelid-surgery-singapore',
  '/asian-rhinoplasty-singapore',
  '/body-contouring-liposuction-singapore',
  '/breast-aesthetic-surgery-singapore',
  '/breast-augmentation-singapore',
  '/breast-implant-illness-singapore-evidence',
  '/breast-reconstruction-singapore',
  '/child-facial-laceration-plastic-surgeon-singapore',
  '/eyebag-removal-lower-blepharoplasty-singapore',
  '/face-neck-lift-singapore',
  '/facial-laceration-repair-singapore',
  '/fat-grafting-singapore',
  '/ftm-top-surgery-singapore',
  '/gender-affirming-chest-reconstruction-singapore',
  '/head-neck-reconstruction-singapore',
  '/how-to-choose-lymphedema-surgeon-singapore',
  '/journey-to-lymphedema-surgery-japan',
  '/lasers-injectables-singapore',
  '/lower-limb-reconstruction-singapore',
  '/lymphedema-surgery-singapore',
  '/lymphovenous-bypass-lva-surgery-singapore',
  '/mommy-makeover-singapore',
  '/plastic-surgeon-singapore',
  '/plastic-surgery-overseas-safety-singapore',
  '/rib-rhinoplasty-singapore',
  '/scar-reconstruction-singapore',
  '/thread-lifting-singapore',
  '/trauma-lacerations-singapore',
  '/tummy-tuck-singapore'
]);

export default function FooterEnquiryLink() {
  const pathname = usePathname();
  const path = pathname?.replace(/\/$/, '') || '/';
  const href = enquiryPages.has(path) ? '#enquire'
    : path === '/' || path === '/training-and-fellowships' ? '#contact'
    : '/#contact';

  return <a href={href} style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}>Enquire</a>;
}
