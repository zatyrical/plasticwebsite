import type { Metadata } from 'next';
import Image from 'next/image';

const socialImage = '/images/media/waps-cd-2026-lymphedema-talk-jeremy-sun.webp';
const socialTitle = 'Media & Education | Dr Jeremy Sun';
const socialDescription = 'Selected media interviews, expert commentary and professional education contributions by Dr Jeremy Sun.';

type MediaFeature = {
  source: string;
  title: string;
  description: string;
  href: string;
  label: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  portrait?: boolean;
  wide?: boolean;
};

const featuredMedia: MediaFeature[] = [
  {
    source: 'The Straits Times',
    title: 'New surgery to treat Alzheimer’s disease',
    description: 'Quoted as a clinical co-investigator on lymphatic bypass principles and the potential role of neck lymphatic-to-vein connections in brain waste-clearance research.',
    href: 'https://www.straitstimes.com/singapore/health/new-surgical-procedure-shown-to-improve-symptoms-of-moderate-alzheimers-disease',
    label: 'Read feature',
    image: '/images/media/straits-times-alzheimers-feature.webp',
    imageAlt: 'The Straits Times feature image on lymphatic bypass research',
    imageWidth: 1140,
    imageHeight: 760
  },
  {
    source: 'CNA interview',
    title: 'Treating swelling of limbs',
    description: 'CNA interview segment on lymphedema screening and treatment, including CGH screening work for patients with limb swelling.',
    href: 'https://youtu.be/l0aKzwLbhKM?is=6yeOKGDbJLhfljmH',
    label: 'Watch feature',
    image: '/images/media/cna-lymphedema-interview-screenshot.jpg',
    imageAlt: 'CNA interview screenshot showing Dr Jeremy Sun discussing treatment for swelling of limbs',
    imageWidth: 1280,
    imageHeight: 500,
    wide: true
  },
  {
    source: 'The Straits Times Forum',
    title: 'All medical procedures carry risks, including injectable treatments',
    description: 'Co-signed professional commentary on patient safety, aesthetic treatments and balanced decision-making in medical procedures.',
    href: 'https://www.straitstimes.com/opinion/forum/forum-all-medical-procedures-carry-risks-including-injectable-treatments',
    label: 'Read forum letter',
    image: '/images/media/straits-times-forum-injectables-risk.webp',
    imageAlt: 'The Straits Times Forum article image for commentary on injectable treatment risks',
    imageWidth: 1140,
    imageHeight: 760
  },
  {
    source: 'NHK documentary',
    title: 'Lymphedema surgeons in Japan',
    description: 'Featured in an NHK documentary segment on lymphedema surgeons and lymphatic surgery in Japan.',
    href: 'https://www3.nhk.or.jp/nhkworld/en/shows/4003187/',
    label: 'View NHK programme page',
    image: '/images/media/nhk-lymphedema-documentary.jpg',
    imageAlt: 'Thumbnail for NHK documentary feature on lymphedema surgeons in Japan',
    imageWidth: 1024,
    imageHeight: 600
  }
];

const educationFeatures: MediaFeature[] = [
  {
    source: 'Invited speaker · 18 December 2026',
    title: 'JSPRS 2026 — CLyVeB-AD-1 research',
    description: 'The organisers of the Japan Society of Plastic and Reconstructive Surgery’s 35th Research Council Meeting invited Dr Jeremy Sun to share his team’s research on deep neck lymphatic surgery. He was one of four speakers from institutions outside Japan in the International Session in Naha. His talk focused on CLyVeB-AD-1, a study of cervical lymphatic-venous bypass in Alzheimer’s disease.',
    href: 'https://img01.ace-cms.jp/usr/35jsprs-kiso/img/261214174902.pdf#page=6',
    label: 'View the JSPRS programme (PDF, session ISO1-4)',
    image: '/images/media/jsprs-2026-jeremy-sun-clyveb-ad-1.webp',
    imageAlt: 'Dr Jeremy Sun at the lectern beside the CLyVeB-AD-1 title slide at JSPRS 2026 in Naha, Japan',
    imageWidth: 1536,
    imageHeight: 1152,
    wide: true
  },
  {
    source: 'Invited speaker · October 2026',
    title: '36th Annual Meeting of ThPRS & ThSAPS 2026',
    description: 'Presented on lymphovenous anastomosis (LVA) for lymphoedema at the joint annual meeting in Thailand.',
    href: 'https://lymphedasia.com/publications/#thprs-thsaps-2026-lva',
    label: 'View presentation photos and details',
    image: '/images/media/thprs-thsaps-2026-jeremy-sun-lva-podium.jpg',
    imageAlt: 'Dr Jeremy Sun presenting at the lectern at the 36th Annual Meeting of ThPRS and ThSAPS 2026 in Thailand',
    imageWidth: 1152,
    imageHeight: 1536,
    portrait: true
  },
  {
    source: 'Organising co-chairperson · 2026',
    title: 'PASM 2026 — Plastic Aesthetic Surgery Meeting',
    description: 'Dr Jeremy Sun was an organising co-chairperson for PASM 2026. The 18–19 November pre-congress programme at Singapore General Hospital included a workshop with IFAAS on open and endoscopic approaches to brow, face and neck lifting. MedTech Spectrum quoted him on the surgical education partnership in its 10 November preview.',
    href: 'https://www.pasm.sg/committee',
    label: 'View official committee listing'
  },
  {
    source: 'Invited speaker · 24 October 2026',
    title: 'Korean Society for Reconstructive Microsurgery — KSRM 2026',
    description: 'Presented “Evolution in Lymphedema Management: An Algorithmic Approach from Mild to Advanced Disease” in the Advanced Lymphedema session in Seoul. The LymphedAsia profile entry links to the official programme and speaker listing.',
    href: 'https://lymphedasia.com/dr-jeremy-sun-lymphedema-specialist/#ksrm-2026-presentation',
    label: 'View presentation details and sources',
    image: '/images/media/ksrm-2026-jeremy-sun-podium.webp',
    imageAlt: 'Dr Jeremy Sun speaking at the lectern at the 45th KSRM 2026 meeting',
    imageWidth: 960,
    imageHeight: 1280,
    portrait: true
  },
  {
    source: 'International congress lecture',
    title: 'World Congress for Plastic Surgeons of Chinese Descent',
    description: 'Conference lecture on lymphatic surgery decision-making and improving patient selection in breast cancer-related lymphedema.',
    href: '/images/media/waps-cd-2026-lymphedema-talk-jeremy-sun.webp',
    label: 'View conference photo',
    image: '/images/media/waps-cd-2026-lymphedema-talk-jeremy-sun.webp',
    imageAlt: 'Dr Jeremy Sun speaking at the World Congress for Plastic Surgeons of Chinese Descent on lymphedema surgery and patient selection',
    imageWidth: 1280,
    imageHeight: 720,
    wide: true
  },
  {
    source: 'Professional education',
    title: 'CLyVeB-AD-1 study presentation',
    description: 'Professional congress presentation on early human evidence of glymphatic modulation and lymphatic bypass research.',
    href: '/images/media/waps-cd-2026-clyveb-ad-study-talk-jeremy-sun.webp',
    label: 'View conference photo',
    image: '/images/media/waps-cd-2026-clyveb-ad-study-talk-jeremy-sun.webp',
    imageAlt: 'Dr Jeremy Sun presenting the CLyVeB-AD-1 study on early human evidence of glymphatic modulation at a professional congress',
    imageWidth: 960,
    imageHeight: 1280,
    portrait: true
  },
  {
    source: 'Conference faculty',
    title: 'Breast Plastic Surgery Forum certificate presentation',
    description: 'Certificate presentation following a professional education session at the Breast Plastic Surgery Forum.',
    href: '/images/media/waps-cd-2026-breast-plastic-surgery-forum-certificate.webp',
    label: 'View conference photo',
    image: '/images/media/waps-cd-2026-breast-plastic-surgery-forum-certificate.webp',
    imageAlt: 'Dr Jeremy Sun receiving a certificate after a Breast Plastic Surgery Forum professional education session',
    imageWidth: 1280,
    imageHeight: 720,
    wide: true
  },
  {
    source: 'Conference faculty',
    title: 'World Congress faculty acknowledgement',
    description: 'Faculty acknowledgement and certificate presentation at the World Congress for Plastic Surgeons of Chinese Descent.',
    href: '/images/media/waps-cd-2026-jeremy-sun-certificate-presentation.webp',
    label: 'View conference photo',
    image: '/images/media/waps-cd-2026-jeremy-sun-certificate-presentation.webp',
    imageAlt: 'Dr Jeremy Sun receiving a certificate at the World Congress for Plastic Surgeons of Chinese Descent',
    imageWidth: 960,
    imageHeight: 1280,
    portrait: true
  },
  {
    source: 'Invited speaker',
    title: 'St Luke’s ElderCare CommCare Symposium 2026',
    description: 'Programme-listed Wound Care track lecture on recognition and management of lymphoedema and its impact on chronic wounds, 4 September 2026.',
    href: '/st-lukes-eldercare-symposium-lymphoedema-wound-care-2026',
    label: 'View lecture note'
  },
  {
    source: 'Invited panelist',
    title: 'Executive Edge Series: Innovative AI-Powered CX Leadership',
    description: 'Invited cross-industry panel discussion on AI-powered customer experience and customer-centric leadership, held at NUS in August 2026.',
    href: '/images/media/executive-edge-ai-cx-leadership-jeremy-sun-2026.webp',
    label: 'View event poster',
    image: '/images/media/executive-edge-ai-cx-leadership-jeremy-sun-2026.webp',
    imageAlt: 'Executive Edge Series poster listing Dr Jeremy Sun as Head of Plastic Surgery and invited panelist for Innovative AI-Powered CX Leadership',
    imageWidth: 914,
    imageHeight: 1280,
    portrait: true
  },
  {
    source: 'Webinar speaker · 9 May 2026',
    title: '9th APRAS Education Committee Webinar — Lymphedema',
    description: 'The official APRAS webinar archive lists Jeremy Sun Mingfa, Changi General Hospital (Singapore), as a speaker for the lymphoedema session on 9 May 2026.',
    href: 'https://apras-asia.org/education/',
    label: 'View official webinar listing'
  },
  {
    source: 'Invited speaker',
    title: 'SingHealth Duke-NUS Scientific Congress 2025',
    description: 'Professional speaker profile covering Dr Sun’s plastic, reconstructive, aesthetic and lymphatic surgery work.',
    href: 'https://www.singhealthdukenus.com.sg/conference/sdc2025/our-speakers/Jeremy-Sun',
    label: 'View profile',
    image: '/images/media/singhealth-speaker-jeremy-sun.jpg',
    imageAlt: 'Dr Jeremy Sun speaker profile photograph for SingHealth Duke-NUS Scientific Congress',
    imageWidth: 295,
    imageHeight: 354,
    portrait: true
  },
  {
    source: 'Programme listing · 30 August 2025',
    title: 'ASVS 2025 — lymphatic surgery education',
    description: 'The ASVS 2025 programme lists Jeremy Sun (Singapore) for “Lymphaticovenular anastomosis for lymphedema management” in its Lymphedema session.',
    href: 'https://airdrive.eventsair.com/eventsairaueprod/production-themeetinglab-public/2676600ae0cb4f4a928e152277510725',
    label: 'View conference programme (PDF)'
  },
  {
    source: 'ISAPS congress committee',
    title: 'ISAPS Olympiad Singapore 2025',
    description: 'Dr Jeremy Sun is listed on the Local Committee for the 2025 congress in the official ISAPS congress committee directory.',
    href: 'https://www.isaps.org/education/events/olympiad-singapore-2025/scientific-program/congress-committees/',
    label: 'View official committee listing'
  },
  {
    source: 'LymphedAsia',
    title: 'Lymphedema education resource',
    description: 'Patient-facing educational resource on lymphedema, lymphatic surgery and specialist assessment.',
    href: 'https://lymphedasia.com/dr-jeremy-sun-lymphedema-specialist/',
    label: 'View resource'
  }
];

const educationAreas = [
  'Plastic and reconstructive surgery education',
  'Lymphedema and lymphatic surgery awareness',
  'Aesthetic surgery decision-making and patient education',
  'Professional education through invited talks and conference platforms'
];

export const metadata: Metadata = {
  title: 'Media & Education',
  description: 'Selected media features, expert commentary and public education contributions by Dr Jeremy Sun, Plastic, Reconstructive and Aesthetic Surgeon in Singapore.',
  alternates: {
    canonical: '/media'
  },
  openGraph: {
    title: socialTitle,
    description: socialDescription,
    url: '/media',
    type: 'article',
    images: [{
      url: socialImage,
      width: 1280,
      height: 720,
      alt: 'Dr Jeremy Sun presenting lymphatic surgery education at a professional congress'
    }]
  },
  twitter: {
    card: 'summary_large_image',
    title: socialTitle,
    description: socialDescription,
    images: [socialImage]
  }
};

export default function MediaPage() {
  return (
    <main className="article-page">
      <section className="article-hero">
        <div className="container article-hero-grid">
          <div>
            <div className="eyebrow">Media & public education</div>
            <h1>Selected media and education features.</h1>
            <p className="lead">Media interviews, expert commentary, professional features and educational resources related to plastic, reconstructive, aesthetic and lymphatic surgery.</p>
          </div>
          <div className="article-summary-card">
            <h2>Focus areas</h2>
            <ul>
              <li>Plastic and reconstructive surgery</li>
              <li>Lymphedema and lymphatic surgery</li>
              <li>Aesthetic surgery education</li>
              <li>Professional and public education</li>
            </ul>
          </div>
        </div>
      </section>

      <article className="article-content">
        <div className="container article-narrow media-page-content">
          <p className="notice-text">This page presents selected public-facing features and educational contributions. The information is general in nature and does not replace a personalised medical consultation.</p>

          <h2>Featured media</h2>
          <div className="media-list">
            {featuredMedia.map((item) => (
              <a className="card linked-card media-feature-card media-visual-card" href={item.href} key={item.title} target="_blank" rel="noreferrer">
                {item.image && item.imageAlt && item.imageWidth && item.imageHeight ? <div className={`media-card-image ${item.portrait ? 'portrait-media-image' : ''} ${item.wide ? 'wide-media-image' : ''}`}><Image src={item.image!} alt={item.imageAlt!} width={item.imageWidth!} height={item.imageHeight!} sizes="(max-width: 900px) calc(100vw - 44px), 776px" /></div> : null}
                <small>{item.source}</small>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <h2>Professional commentary and education platforms</h2>
          <div className="media-list">
            {educationFeatures.map((item) => (
              <a className="card linked-card media-feature-card media-visual-card" href={item.href} key={item.title} target="_blank" rel="noreferrer">
                {item.image && item.imageAlt && item.imageWidth && item.imageHeight ? <div className={`media-card-image ${item.portrait ? 'portrait-media-image' : ''} ${item.wide ? 'wide-media-image' : ''}`}><Image src={item.image!} alt={item.imageAlt!} width={item.imageWidth!} height={item.imageHeight!} sizes="(max-width: 900px) calc(100vw - 44px), 776px" /></div> : null}
                <small>{item.source}</small>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <p>For institutional context on the CLyVeB-AD-1 study, read <a href="https://www.cgh.com.sg/news/research/landmark-cgh-surgical-trial-explores-new-treatment-approach-for-persons-living-with-alzheimers-disease-and-their-families" target="_blank" rel="noreferrer">CGH’s research announcement (7 April 2026)</a>.</p>

          <h2>Areas of public education</h2>
          <p>Dr Sun’s public-facing education work is organised around practical, patient-relevant and professional topics in plastic surgery.</p>
          <ul>
            {educationAreas.map((category) => <li key={category}>{category}</li>)}
          </ul>
        </div>
      </article>
    </main>
  );
}
