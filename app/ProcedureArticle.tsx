import Image from 'next/image';
import Link from 'next/link';
import ContactForm from './ContactForm';
import ProcedureQuickLinks from './ProcedureQuickLinks';
import { procedurePagePresentation } from './procedurePagePresentation';
import type { ProcedureArticle } from './procedureArticles';
import { procedureArticleList } from './procedureArticles';
import { baseUrl, lastReviewedIso, physicianId, physicianJsonLd } from './seoIdentity';

type Props = {
  article: ProcedureArticle;
};

// Keep the process shortcut tied to the existing answer, not its position in the FAQ list.
const augmentationProcess = procedureArticleList
  .find((item) => item.slug === 'breast-augmentation-singapore')
  ?.faqs.find((faq) => faq.question === 'What happens during breast augmentation surgery in Singapore?');

const establishedArticles = [
  {
    title: 'Compression and Recovery After Liposuction',
    href: '/compression-foam-lymphatic-massage-after-liposuction',
    category: 'Liposuction recovery',
    group: 'aesthetic'
  },
  {
    title: 'Breast Augmentation in Singapore',
    href: '/breast-augmentation-singapore',
    category: 'Breast augmentation & implants',
    group: 'aesthetic'
  },
  {
    title: '24-Hour Rapid Recovery Breast Augmentation in Singapore',
    href: '/24-hour-rapid-recovery-breast-augmentation-singapore',
    category: 'Breast augmentation recovery',
    group: 'aesthetic'
  },
  {
    title: 'Breast Implant Illness: Is It Real? What the Evidence Says',
    href: '/breast-implant-illness-singapore-evidence',
    category: 'Breast implant safety',
    group: 'aesthetic'
  },
  {
    title: 'Tummy Tuck / Abdominoplasty in Singapore',
    href: '/tummy-tuck-singapore',
    category: 'Tummy tuck & abdominoplasty',
    group: 'aesthetic'
  },
  {
    title: 'Mommy Makeover in Singapore',
    href: '/mommy-makeover-singapore',
    category: 'Post-pregnancy surgery',
    group: 'aesthetic'
  },
  {
    title: 'Body Contouring & Liposuction in Singapore',
    href: '/body-contouring-liposuction-singapore',
    category: 'Body contouring & liposuction',
    group: 'aesthetic'
  },
  {
    title: 'Thread Lifting in Singapore',
    href: '/thread-lifting-singapore',
    category: 'Facial rejuvenation',
    group: 'aesthetic'
  },
  {
    title: 'Rib Rhinoplasty in Singapore',
    href: '/rib-rhinoplasty-singapore',
    category: 'Rib cartilage rhinoplasty',
    group: 'aesthetic'
  },
  {
    title: 'Asian Eyelid Surgery in Singapore',
    href: '/asian-eyelid-surgery-singapore',
    category: 'Aesthetic surgery',
    group: 'aesthetic'
  },
  {
    title: 'FTM Top Surgery in Singapore',
    href: '/ftm-top-surgery-singapore',
    category: 'Gender-affirming chest surgery',
    group: 'reconstructive'
  },
  {
    title: 'Breast Reconstruction in Singapore',
    href: '/breast-reconstruction-singapore',
    category: 'Breast reconstruction',
    group: 'reconstructive'
  },
  {
    title: 'Lymphedema Surgery in Singapore',
    href: '/lymphedema-surgery-singapore',
    category: 'Lymphedema surgery',
    group: 'reconstructive'
  },
  {
    title: 'Lymphovenous Bypass / LVA Surgery in Singapore',
    href: '/lymphovenous-bypass-lva-surgery-singapore',
    category: 'Lymphatic surgery',
    group: 'reconstructive'
  }
];

export default function ProcedureArticlePage({ article }: Props) {
  const reviewedIso = article.reviewedIso ?? lastReviewedIso;
  const modifiedIso = article.modifiedIso ?? reviewedIso;
  const publishedIso = article.publishedIso ?? lastReviewedIso;
  const presentation = procedurePagePresentation[article.slug];
  const heading = presentation?.heading ?? article.title;
  const description = presentation?.description ?? article.description;
  const articleUrl = `${baseUrl}/${article.slug}`;
  const group = article.backHref.includes('aesthetic') ? 'aesthetic' : 'reconstructive';
  const hubHref = article.backHref;
  const generatedRelated = procedureArticleList
    .filter((item) => item.slug !== article.slug)
    .filter((item) => (item.backHref.includes('aesthetic') ? 'aesthetic' : 'reconstructive') === group)
    .map((item) => ({
      title: procedurePagePresentation[item.slug]?.heading ?? item.title,
      href: `/${item.slug}`,
      category: item.eyebrow,
      group
    }));
  const relatedByProcedure: Record<string, string[]> = {
    'eyebag-removal-lower-blepharoplasty-singapore': ['asian-eyelid-surgery-singapore', 'face-neck-lift-singapore'],
    'breast-augmentation-singapore': ['24-hour-rapid-recovery-breast-augmentation-singapore', 'breast-aesthetic-surgery-singapore', 'breast-implant-illness-singapore-evidence', 'mommy-makeover-singapore'],
    'breast-aesthetic-surgery-singapore': ['breast-augmentation-singapore', '24-hour-rapid-recovery-breast-augmentation-singapore', 'fat-grafting-singapore', 'breast-implant-illness-singapore-evidence'],
    'tummy-tuck-singapore': ['body-contouring-liposuction-singapore', 'mommy-makeover-singapore', 'compression-foam-lymphatic-massage-after-liposuction'],
    'mommy-makeover-singapore': ['tummy-tuck-singapore', 'breast-augmentation-singapore', 'breast-aesthetic-surgery-singapore', 'body-contouring-liposuction-singapore'],
    'body-contouring-liposuction-singapore': ['tummy-tuck-singapore', 'compression-foam-lymphatic-massage-after-liposuction', 'fat-grafting-singapore', 'mommy-makeover-singapore'],
    'asian-rhinoplasty-singapore': ['rib-rhinoplasty-singapore'],
    'rib-rhinoplasty-singapore': ['asian-rhinoplasty-singapore'],
    'lower-limb-reconstruction-singapore': ['trauma-lacerations-singapore', 'scar-reconstruction-singapore'],
    'head-neck-reconstruction-singapore': ['facial-laceration-repair-singapore', 'trauma-lacerations-singapore', 'scar-reconstruction-singapore', 'child-facial-laceration-plastic-surgeon-singapore'],
    'facial-laceration-repair-singapore': ['trauma-lacerations-singapore', 'child-facial-laceration-plastic-surgeon-singapore', 'scar-reconstruction-singapore', 'head-neck-reconstruction-singapore'],
    'scar-reconstruction-singapore': ['trauma-lacerations-singapore', 'facial-laceration-repair-singapore', 'head-neck-reconstruction-singapore', 'lower-limb-reconstruction-singapore'],
    'ftm-top-surgery-singapore': ['gender-affirming-chest-reconstruction-singapore'],
    'gender-affirming-chest-reconstruction-singapore': ['ftm-top-surgery-singapore'],
    'lasers-injectables-singapore': ['face-neck-lift-singapore', 'thread-lifting-singapore', 'fat-grafting-singapore'],
    'face-neck-lift-singapore': ['eyebag-removal-lower-blepharoplasty-singapore', 'thread-lifting-singapore', 'fat-grafting-singapore', 'asian-eyelid-surgery-singapore'],
    'thread-lifting-singapore': ['face-neck-lift-singapore', 'fat-grafting-singapore', 'lasers-injectables-singapore'],
    'fat-grafting-singapore': ['face-neck-lift-singapore', 'breast-augmentation-singapore', 'body-contouring-liposuction-singapore', 'thread-lifting-singapore']
  };
  const preferredHrefs = (relatedByProcedure[article.slug] ?? []).map((slug) => `/${slug}`);
  const seenRelated = new Set<string>();
  const relatedArticles = [...generatedRelated, ...establishedArticles.filter((item) => item.group === group)]
    .filter((item) => item.href !== `/${article.slug}`)
    .filter((item) => preferredHrefs.length === 0 || preferredHrefs.includes(item.href))
    .filter((item) => {
      if (seenRelated.has(item.href)) return false;
      seenRelated.add(item.href);
      return true;
    })
    .sort((a, b) => {
      const rank = (href: string) => {
        const index = preferredHrefs.indexOf(href);
        return index < 0 ? preferredHrefs.length : index;
      };
      return rank(a.href) - rank(b.href);
    })
    .slice(0, 4);

  const findSection = (ids: string[]) => ids.map((id) => article.sections.find((section) => section.id === id)).find(Boolean)
    ?? article.sections.find((section) => ids.some((id) => section.id.includes(id)));
  const shortcutSections = [
    { label: 'Suitability', section: findSection(['suitability', 'who-may-suit-rhinoplasty', 'who-this-is-for', 'candidate']) },
    { label: 'Consultation', section: findSection(['consultation', 'assessment', 'planning']) },
    { label: 'Cost factors', section: findSection(['cost-quotation']) },
    { label: 'Recovery', section: findSection(['recovery']) },
    { label: 'Risks', section: findSection(['risks']) }
  ].filter((item): item is { label: string; section: NonNullable<typeof item.section> } => Boolean(item.section));
  const seenShortcuts = new Set<string>();
  const shortcutLinks = shortcutSections.filter((item) => {
    if (seenShortcuts.has(item.section.id)) return false;
    seenShortcuts.add(item.section.id);
    return true;
  }).map((item) => ({ label: item.label, href: `#${item.section.id}` }));

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  const medicalPageJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: baseUrl
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: group === 'aesthetic' ? 'Aesthetic Surgery' : 'Reconstructive Surgery',
            item: `${baseUrl}/${group === 'aesthetic' ? 'aesthetic-surgery' : 'reconstructive-surgery'}`
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: heading,
            item: articleUrl
          }
        ]
      },
      physicianJsonLd,
      {
        '@type': 'MedicalWebPage',
        '@id': `${articleUrl}#webpage`,
        url: articleUrl,
        name: heading,
        headline: heading,
        description,
        inLanguage: 'en-SG',
        isPartOf: {
          '@type': 'WebSite',
          name: 'Dr Jeremy Sun Plastic Surgery',
          url: baseUrl
        },
        about: article.keywords,
        ...(article.heroImage ? {
          image: {
            '@type': 'ImageObject',
            url: `${baseUrl}${article.heroImage.src}`,
            contentUrl: `${baseUrl}${article.heroImage.src}`,
            caption: article.heroImage.caption ?? article.heroImage.alt,
            description: article.heroImage.alt
          }
        } : {}),
        ...(article.slug === 'breast-augmentation-singapore' ? {
          mentions: [
            { '@type': 'MedicalProcedure', name: 'Breast augmentation' },
            { '@type': 'MedicalProcedure', name: 'Breast implant surgery' },
            { '@type': 'MedicalDevice', name: 'Breast implant' },
            { '@type': 'MedicalDevice', name: 'Motiva breast implant' },
            { '@type': 'MedicalProcedure', name: 'Fat grafting' },
            { '@type': 'Person', name: 'William P. Adams Jr.', url: 'https://www.dr-adams.com/dr-william-adams/' }
          ]
        } : {}),
        ...(article.slug === 'tummy-tuck-singapore' ? {
          mentions: [
            { '@type': 'MedicalProcedure', name: 'Tummy tuck' },
            { '@type': 'MedicalProcedure', name: 'Abdominoplasty' },
            { '@type': 'MedicalCondition', name: 'Diastasis recti' },
            { '@type': 'MedicalCondition', name: 'Abdominal divarication' },
            { '@type': 'MedicalProcedure', name: 'Liposuction' }
          ]
        } : {}),
        ...(article.slug === 'body-contouring-liposuction-singapore' ? {
          mentions: [
            { '@type': 'MedicalProcedure', name: 'Liposuction' },
            { '@type': 'MedicalProcedure', name: 'Body contouring' },
            { '@type': 'MedicalProcedure', name: 'Abdominoplasty' }
          ]
        } : {}),
        ...(article.slug === 'asian-rhinoplasty-singapore' ? {
          mentions: [
            { '@type': 'MedicalProcedure', name: 'Rhinoplasty' },
            { '@type': 'MedicalProcedure', name: 'Revision rhinoplasty' },
            { '@type': 'MedicalProcedure', name: 'Cartilage grafting' }
          ]
        } : {}),
        ...(article.slug === 'rib-rhinoplasty-singapore' ? {
          mentions: [
            { '@type': 'MedicalProcedure', name: 'Rhinoplasty' },
            { '@type': 'MedicalProcedure', name: 'Rib cartilage grafting' },
            { '@type': 'MedicalProcedure', name: 'Revision rhinoplasty' }
          ]
        } : {}),
        ...(article.slug === 'face-neck-lift-singapore' ? {
          mentions: [
            { '@type': 'MedicalProcedure', name: 'Facelift' },
            { '@type': 'MedicalProcedure', name: 'Rhytidectomy' },
            { '@type': 'MedicalProcedure', name: 'Neck lift' },
            { '@type': 'MedicalProcedure', name: 'Lower rhytidectomy' }
          ]
        } : {}),
        ...(article.slug === 'ftm-top-surgery-singapore' ? {
          mentions: [
            { '@type': 'MedicalProcedure', name: 'FTM top surgery' },
            { '@type': 'MedicalProcedure', name: 'Female-to-male top surgery' },
            { '@type': 'MedicalProcedure', name: 'Chest masculinisation surgery' },
            { '@type': 'MedicalProcedure', name: 'Chest masculinization surgery' },
            { '@type': 'MedicalProcedure', name: 'Gender-affirming chest reconstruction' },
            { '@type': 'MedicalProcedure', name: 'Double-incision top surgery' },
            { '@type': 'MedicalProcedure', name: 'Free nipple graft' },
            { '@type': 'MedicalProcedure', name: 'Pectoral nerve block' }
          ]
        } : {}),
        datePublished: publishedIso,
        dateModified: modifiedIso,
        lastReviewed: reviewedIso,
        reviewedBy: { '@id': physicianId },
        author: { '@id': physicianId },
        publisher: { '@id': physicianId }
      }
    ]
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalPageJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <article className="article-page">
        <section className="article-hero">
          <div className="container article-hero-grid">
            <div>
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <Link href={hubHref}>{group === 'aesthetic' ? 'Aesthetic surgery' : 'Reconstructive surgery'}</Link>
              </nav>
              <div className="eyebrow">{article.eyebrow}</div>
              <h1>{heading}</h1>
              <p className="lead">{article.lead}</p>
              <div className="hero-actions">
                <a href="#enquire" className="btn btn-primary">Enquire about assessment</a>
                {article.slug === 'breast-augmentation-singapore' ? (
                  <a href="#rapid-recovery" className="btn btn-ghost">Read the first-day recovery guide</a>
                ) : (
                  <Link href={hubHref} className="btn btn-ghost">{article.backLabel}</Link>
                )}
              </div>
              <div className="article-trust-strip" aria-label="What this page is designed to answer">
                <span>Specialist plastic surgery assessment</span>
                <span>Suitability, process, recovery and risks</span>
                <span>Singapore patient consultation pathway</span>
              </div>
            </div>
            <aside className="article-summary-card">
              {article.heroImage ? (
                <figure className="article-hero-image-card">
                  <Image src={article.heroImage.src} alt={article.heroImage.alt} width={720} height={860} priority sizes="(max-width: 600px) calc(100vw - 78px), (max-width: 1180px) 420px, 276px" />
                  {article.heroImage.caption ? <figcaption>{article.heroImage.caption}</figcaption> : null}
                </figure>
              ) : null}
              <nav aria-labelledby="procedure-contents-heading">
                <h2 id="procedure-contents-heading">On this page</h2>
                <ul>
                  {article.slug === 'breast-augmentation-singapore' && augmentationProcess ? (
                    <li><a href="#augmentation-procedure">What happens during surgery?</a></li>
                  ) : null}
                  {article.sections.map((section) => (
                    <li key={section.id}><a href={`#${section.id}`}>{section.heading}</a></li>
                  ))}
                  <li><a href="#faq">FAQs</a></li>
                  <li><a href="#related">Related pages</a></li>
                </ul>
              </nav>
            </aside>
          </div>
        </section>

        <section className="section article-content">
          <div className="container article-narrow">
            {article.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p className="notice-text">
              This page provides general information and should not replace consultation with a qualified medical practitioner. Suitability, risks, recovery and outcomes vary between individuals.
            </p>
            <div className="reviewer-card" aria-label="Medical review information">
              <strong>{article.publishedIso ? 'Clinically reviewed by Dr Jeremy Sun' : 'Clinically authored and reviewed by Dr Jeremy Sun'}</strong>
              <span>Senior Consultant Plastic Surgeon, Singapore • Last reviewed {reviewedIso}</span>
              <nav className="reviewer-evidence-links" aria-label="About the clinical reviewer">
                <Link href="/plastic-surgeon-singapore">Surgeon profile</Link>
                <Link href="/training-and-fellowships">Training and fellowships</Link>
                <Link href="/publications">Selected publications</Link>
              </nav>
            </div>

            <ProcedureQuickLinks links={shortcutLinks} />

            {article.slug.includes('lymphedema') || article.slug.includes('lymphovenous') ? (
              <div className="reviewer-card" aria-label="Related LymphedAsia education links">
                <strong>Related lymphedema education hub</strong>
                <span>
                  For broader patient education, see Dr Sun’s LymphedAsia resources on{' '}
                  <a href="https://lymphedasia.com/lva-surgery-singapore/" target="_blank" rel="noreferrer">LVA / lymphovenous bypass surgery</a>,{' '}
                  <a href="https://lymphedasia.com/lymphedema-surgery-singapore/" target="_blank" rel="noreferrer">lymphedema surgery options</a> and{' '}
                  <a href="https://lymphedasia.com/private-lymphedema-consultation-singapore/" target="_blank" rel="noreferrer">private lymphedema consultation in Singapore</a>.
                </span>
              </div>
            ) : null}

            {article.sections.map((section) => (
              <section className="article-reading-section" key={section.id}>
                <h2 id={section.id}>{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => {
                  if (article.slug === 'tummy-tuck-singapore' && section.id === 'scars-belly-button') {
                    const scarLabel = 'scar visibility';
                    const scarIndex = paragraph.indexOf(scarLabel);
                    if (scarIndex >= 0) {
                      return <p key={paragraph}>{paragraph.slice(0, scarIndex)}<Link href="/scar-reconstruction-singapore#assessment">{scarLabel}</Link>{paragraph.slice(scarIndex + scarLabel.length)}</p>;
                    }
                  }
                  const evidenceLabel = 'breast implant illness in Singapore';
                  const evidenceIndex = article.slug === 'breast-augmentation-singapore' && section.id === 'screening-safety'
                    ? paragraph.indexOf(evidenceLabel)
                    : -1;
                  return (
                    <p key={paragraph}>
                      {evidenceIndex < 0 ? paragraph : <>{paragraph.slice(0, evidenceIndex)}<Link href="/breast-implant-illness-singapore-evidence">{evidenceLabel}</Link>{paragraph.slice(evidenceIndex + evidenceLabel.length)}</>}
                    </p>
                  );
                })}
                {(article.slug === 'ftm-top-surgery-singapore' || article.slug === 'gender-affirming-chest-reconstruction-singapore') && section.id === 'dr-sun-experience' ? (
                  <p>Conference speaker listing: <a href="https://apskorea.or.kr/program/daily.php">APS Korea 2026 scientific programme</a>.</p>
                ) : null}
                {section.image ? (
                  <figure className="article-material-figure">
                    <Image
                      src={section.image.src}
                      alt={section.image.alt}
                      width={section.image.width}
                      height={section.image.height}
                      sizes="(max-width: 820px) calc(100vw - 44px), 776px"
                    />
                    <figcaption>
                      {section.image.caption}
                      {section.image.src.endsWith('.svg') ? (
                        <a className="article-diagram-fullsize" href={section.image.src} target="_blank" rel="noreferrer" aria-label={`Open full-size educational diagram: ${section.heading} (new tab)`}>
                          Open full-size educational diagram (new tab)
                        </a>
                      ) : null}
                    </figcaption>
                  </figure>
                ) : null}
                {section.comparison ? (
                  <div className="article-comparison-wrap" tabIndex={0} role="region" aria-label={section.comparison.caption}>
                    <table className="article-comparison-table">
                      <caption>{section.comparison.caption}</caption>
                      <thead>
                        <tr>
                          {section.comparison.columns.map((column) => <th scope="col" key={column}>{column}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {section.comparison.rows.map((row) => (
                          <tr key={row.label}>
                            <th scope="row">{row.label}</th>
                            {row.values.map((value) => <td key={value}>{value}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
                {article.slug === 'lower-limb-reconstruction-singapore' && section.id === 'options' ? (
                  <aside className="reviewer-card" aria-label="Lower-limb reconstruction research and patient information">
                    <strong>Related published research</strong>
                    <p>Dr Jeremy Sun, listed as Jeremy Mingfa Sun, is a coauthor of <a href="https://pubmed.ncbi.nlm.nih.gov/38645632/">Utilizing the Subunit Concept to Achieve Better Outcomes in Lower Limb Reconstruction: A Clinical Experience in an Asian Population</a> (PRS Global Open, 2024). The PubMed record identifies the authors and study. This research reference does not predict an individual patient&apos;s outcome or establish which operation is suitable.</p>
                    <p>For a separate Singapore patient overview, see the <a href="https://www.saps.org.sg/limb-reconstruction">Singapore Association of Plastic Surgeons: limb reconstruction</a>.</p>
                  </aside>
                ) : null}
                {article.slug === 'body-contouring-liposuction-singapore' && section.id === 'risks' ? (
                  <>
                    <p>Serious complications can include blood clots in the legs or lungs, fluid-related problems affecting the lungs, and injury to deeper tissues or internal organs. Individual risk depends on the treatment extent, medical history and surgical plan and should be discussed before consent.</p>
                    <p>Singapore patient information: <a href="https://www.saps.org.sg/liposuction">Singapore Association of Plastic Surgeons: liposuction</a>.</p>
                    <p>Further patient information: <a href="https://www.plasticsurgery.org/cosmetic-procedures/liposuction/safety">ASPS liposuction risks and safety</a>, <a href="https://www.plasticsurgery.org/cosmetic-procedures/liposuction/candidates">ASPS liposuction suitability</a>, and <a href="https://www.nhs.uk/tests-and-treatments/cosmetic-procedures/cosmetic-surgery/liposuction/">NHS liposuction overview</a>.</p>
                  </>
                ) : null}
                {article.slug === 'tummy-tuck-singapore' && section.id === 'diastasis' ? (
                  <p>For more on how abdominal muscle separation is assessed when a hernia may also be present, see the <a href="https://europeanherniasociety.eu/guidelines-for-management-of-rectus-diastasis/">European Hernia Society guideline on rectus diastasis</a>.</p>
                ) : null}
                {article.slug === 'tummy-tuck-singapore' && section.id === 'recovery' ? (
                  <>
                    <p>If your plan includes a drain, ask who will show you how to care for it and whom to contact with questions. Follow your surgical team’s instructions and see the <a href="https://www.plasticsurgery.org/cosmetic-procedures/tummy-tuck/recovery">ASPS tummy tuck recovery guidance</a> for general background.</p>
                    <p><a href="#enquire">Enquire about a tummy tuck assessment</a> to discuss how recovery may fit around your work and childcare.</p>
                  </>
                ) : null}
                {article.slug === 'breast-augmentation-singapore' && section.id === 'recovery' ? (
                  <p>The rapid recovery guide explains <Link href="/24-hour-rapid-recovery-breast-augmentation-singapore#pain-relief">how pain is managed at home after breast augmentation</Link>.</p>
                ) : null}
                {['asian-rhinoplasty-singapore', 'rib-rhinoplasty-singapore', 'breast-augmentation-singapore', 'body-contouring-liposuction-singapore', 'tummy-tuck-singapore', 'face-neck-lift-singapore'].includes(article.slug) && section.id === 'recovery' ? (
                  <p>Comparing overseas clinics? Read the <Link href="/plastic-surgery-overseas-safety-singapore">plastic surgery in Korea and overseas follow-up checklist</Link> to prepare questions about anaesthesia arrangements, records and in-person care after returning to Singapore.</p>
                ) : null}
                {(article.slug === 'asian-rhinoplasty-singapore' || article.slug === 'rib-rhinoplasty-singapore') && section.id === 'recovery' ? (
                  <p>If you wear glasses, ask how to manage them while your nose heals. For general background, see the <a href="https://www.singhealth.com.sg/symptoms-treatments/nose-rhinoplasty">SingHealth: nose (rhinoplasty)</a> and the <a href="https://www.plasticsurgery.org/cosmetic-procedures/rhinoplasty/recovery">ASPS rhinoplasty recovery guidance</a>. Follow the instructions from your own surgical team.</p>
                ) : null}
                {article.slug === 'body-contouring-liposuction-singapore' && section.id === 'recovery' ? (
                  <p>For a focused explanation of garments, foam padding, short-stretch bandages and manual lymphatic drainage, read the <Link href="/compression-foam-lymphatic-massage-after-liposuction">compression and recovery after liposuction guide</Link>. The exact recovery plan should follow the treating surgeon&apos;s instructions.</p>
                ) : null}
                {article.slug === 'eyebag-removal-lower-blepharoplasty-singapore' && section.id === 'recovery' ? (
                  <p>If you wear contact lenses, ask your surgical team when you can wear them again. For general questions to discuss about aftercare, activity and follow-up, see the <a href="https://www.plasticsurgery.org/cosmetic-procedures/eyelid-surgery/recovery">ASPS eyelid surgery recovery resource</a>. This general information does not replace your surgical team&apos;s individual instructions.</p>
                ) : null}
                {article.slug === 'tummy-tuck-singapore' && section.id === 'scars-belly-button' ? (
                  <p>If you have a C-section scar, ask how it might affect the position of the new scar. For general background, see <a href="https://www.mayoclinic.org/tests-procedures/tummy-tuck/about/pac-20384892">Mayo Clinic&apos;s tummy tuck guide on previous C-section scars</a>.</p>
                ) : null}
                {article.slug === 'tummy-tuck-singapore' && section.id === 'risks' ? (
                  <p>Further patient information: <a href="https://www.saps.org.sg/tummy-tuck">Singapore Association of Plastic Surgeons: tummy tuck / abdominoplasty</a>, <a href="https://www.plasticsurgery.org/cosmetic-procedures/tummy-tuck/safety">ASPS tummy tuck risks and safety</a> and <a href="https://www.plasticsurgery.org/cosmetic-procedures/tummy-tuck/candidates">ASPS tummy tuck suitability</a>.</p>
                ) : null}
                {article.slug === 'mommy-makeover-singapore' && section.id === 'risks' ? (
                  <p>Further patient information: <a href="https://www.plasticsurgery.org/cosmetic-procedures/mommy-makeover/safety">ASPS mommy makeover risks and safety</a> and <a href="https://www.saps.org.sg/tummy-tuck">Singapore Association of Plastic Surgeons: tummy tuck / abdominoplasty</a>.</p>
                ) : null}
                {(article.slug === 'asian-rhinoplasty-singapore' || article.slug === 'rib-rhinoplasty-singapore') && section.id === 'risks' ? (
                  <p>Further patient information: <a href="https://www.saps.org.sg/rhinoplasty">Singapore Association of Plastic Surgeons: rhinoplasty</a> and <a href="https://www.plasticsurgery.org/cosmetic-procedures/rhinoplasty/safety">ASPS rhinoplasty risks and safety</a>.</p>
                ) : null}
                {article.slug === 'breast-augmentation-singapore' && section.id === 'risks' ? (
                  <p>Further patient information: <a href="https://www.plasticsurgery.org/cosmetic-procedures/breast-augmentation/safety">ASPS breast augmentation risks and safety</a>, <a href="https://www.plasticsurgery.org/cosmetic-procedures/breast-augmentation/recovery">ASPS breast augmentation recovery guidance</a>, and the <a href="https://www.fda.gov/medical-devices/implants-and-prosthetics/breast-implants">FDA breast implant information hub</a>.</p>
                ) : null}
                {article.slug === 'face-neck-lift-singapore' && section.id === 'singapore-options' ? (
                  <p>Comparing a surgical lift with threads? Read the <Link href="/thread-lifting-singapore">thread lifting guide</Link> for patient selection, recovery and limitations before your consultation.</p>
                ) : null}
                {article.slug === 'face-neck-lift-singapore' && section.id === 'anatomy' ? (
                  <p>For the separate concerns mentioned above, explore <Link href="/fat-grafting-singapore">fat grafting and volume restoration</Link>, <Link href="/eyebag-removal-lower-blepharoplasty-singapore">eyebag removal and lower blepharoplasty</Link>, or <Link href="/lasers-injectables-singapore#assessment">skin-treatment assessment</Link>. These guides explain their own assessment, risks and recovery; reading them does not mean a combined procedure is needed.</p>
                ) : null}
                {article.slug === 'face-neck-lift-singapore' && section.id === 'choosing-surgeon' ? (
                  <p>For a broader comparison, use the <Link href="/plastic-surgeon-singapore#evaluate">credential-evaluation checklist</Link> and the <Link href="/plastic-surgeon-singapore#consultation">consultation questions</Link> alongside the facelift-specific points above.</p>
                ) : null}
                {article.slug === 'thread-lifting-singapore' && section.id === 'suitability' ? (
                  <p>If you are comparing threads with surgery, the <Link href="/face-neck-lift-singapore#neck-lift-decision">face and neck lift decision guide</Link> explains the different concerns assessed before choosing a plan.</p>
                ) : null}
                {article.slug === 'thread-lifting-singapore' && section.id === 'assessment' ? (
                  <p>If the assessment points instead to skin-quality or injectable options, the <Link href="/lasers-injectables-singapore#assessment">lasers and injectables assessment guide</Link> explains that separate planning pathway. Reading both guides does not mean either treatment is suitable.</p>
                ) : null}
                {article.slug === 'thread-lifting-singapore' && section.id === 'risks' ? (
                  <p>Further patient information: <a href="https://www.saps.org.sg/thread-lift">Singapore Association of Plastic Surgeons: thread lift</a>.</p>
                ) : null}
                {article.slug === 'fat-grafting-singapore' && section.id === 'assessment' ? (
                  <p>For facial rejuvenation planning, the <Link href="/face-neck-lift-singapore#assessment">face and neck lift consultation guide</Link> explains how assessment separates volume loss, tissue descent and skin changes.</p>
                ) : null}
                {article.slug === 'fat-grafting-singapore' && section.id === 'risks' ? (
                  <p>Further patient information: <a href="https://www.singhealth.com.sg/tests-procedures/fat-injection">SingHealth: fat injection / fat grafting</a>, <a href="https://www.saps.org.sg/facial-fat-grafting">Singapore Association of Plastic Surgeons: facial fat grafting</a>, and <a href="https://www.saps.org.sg/fat-transfer-breast-augmentation62823491">Singapore Association of Plastic Surgeons: fat-transfer breast augmentation</a>.</p>
                ) : null}
                {article.slug === 'face-neck-lift-singapore' && section.id === 'procedure' ? (
                  <p>If you are considering a neck lift, ask whether your plan would include a separate incision under the chin. For general background, see the <a href="https://www.plasticsurgery.org/cosmetic-procedures/neck-lift/procedure">American Society of Plastic Surgeons&apos; guide to neck lift incisions</a>.</p>
                ) : null}
                {article.slug === 'face-neck-lift-singapore' && section.id === 'recovery' ? (
                  <p>If your work involves meeting people or appearing on camera, ask what visible swelling or bruising to plan for and when it is safe to wear makeup. For general information when planning aftercare, see <a href="https://www.plasticsurgery.org/cosmetic-procedures/facelift/recovery">ASPS facelift recovery guidance</a> or <a href="https://www.plasticsurgery.org/cosmetic-procedures/neck-lift/recovery">ASPS neck lift recovery guidance</a>.</p>
                ) : null}
                {article.slug === 'face-neck-lift-singapore' && section.id === 'risks' ? (
                  <>
                    <p>Singapore patient information: <a href="https://www.saps.org.sg/face-lift">Singapore Association of Plastic Surgeons: face lift</a> and <a href="https://www.saps.org.sg/neck-lift">Singapore Association of Plastic Surgeons: neck lift</a>.</p>
                    <p>Further patient information: <a href="https://www.plasticsurgery.org/cosmetic-procedures/facelift/safety">ASPS facelift risks and safety</a> and <a href="https://www.plasticsurgery.org/cosmetic-procedures/neck-lift/safety">ASPS neck lift risks and safety</a>.</p>
                  </>
                ) : null}
                {article.slug === 'eyebag-removal-lower-blepharoplasty-singapore' && section.id === 'consultation' ? (
                  <p>For separate upper-eyelid crease concerns, read the <Link href="/asian-eyelid-surgery-singapore">Asian eyelid surgery guide</Link>. If the concern is part of broader facial rejuvenation planning, the <Link href="/face-neck-lift-singapore#anatomy">face and neck assessment guide</Link> explains how eyelid, volume and lifting decisions are separated. Reading these guides does not mean procedures need to be combined.</p>
                ) : null}
                {article.slug === 'eyebag-removal-lower-blepharoplasty-singapore' && section.id === 'questions' ? (
                  <p>Use the <Link href="/plastic-surgeon-singapore#evaluate">credential-evaluation checklist</Link> and <Link href="/plastic-surgeon-singapore#consultation">broader consultation questions</Link> alongside the lower-eyelid-specific questions above.</p>
                ) : null}
                {article.slug === 'lasers-injectables-singapore' && section.id === 'options' ? (
                  <p>If your search was about “LVA laser treatment”, read the <Link href="/lymphovenous-bypass-lva-surgery-singapore">LVA / LVB lymphovenous bypass surgery guide</Link> instead. LVA is not a laser treatment; it is a supermicrosurgical lymphatic bypass procedure considered after lymphedema assessment.</p>
                ) : null}
                {article.slug === 'asian-rhinoplasty-singapore' && section.id === 'materials' ? (
                  <p>For a focused discussion of cartilage harvest, donor-site scars and alternatives, read the <Link href="/rib-rhinoplasty-singapore">rib cartilage rhinoplasty guide</Link>.</p>
                ) : null}
                {article.slug === 'asian-rhinoplasty-singapore' && section.id === 'assessment' ? (
                  <p>If you have diagnosed obstructive sleep apnoea, ask how it affects your surgical plan and how to manage any CPAP treatment during recovery. The <a href="https://aao-hnsfjournals.onlinelibrary.wiley.com/doi/10.1177/0194599816683153">AAO-HNSF rhinoplasty guideline</a> explains why this discussion matters.</p>
                ) : null}
                {article.slug === 'asian-rhinoplasty-singapore' && section.id === 'choosing-surgeon' ? (
                  <>
                  <p>When comparing surgeons, use the <Link href="/plastic-surgeon-singapore#evaluate">credential-evaluation checklist</Link> and the <Link href="/plastic-surgeon-singapore#consultation">broader consultation questions</Link> alongside the rhinoplasty-specific points above.</p>
                  <p>Patient reading: <a href="https://www.plasticsurgery.org/news/articles/can-you-trust-that-transformation-reading-before-and-after-photos-in-the-age-of-ai">American Society of Plastic Surgeons: interpreting before-and-after photographs and AI editing</a>. This is general information about evaluating images.</p>
                  </>
                ) : null}
                {article.slug === 'breast-augmentation-singapore' && section.id === 'choosing-surgeon' ? (
                  <p>For a broader comparison, use the <Link href="/plastic-surgeon-singapore#evaluate">credential-evaluation checklist</Link> and the <Link href="/plastic-surgeon-singapore#consultation">consultation questions</Link> alongside the breast-augmentation-specific points above.</p>
                ) : null}
                {article.slug === 'rib-rhinoplasty-singapore' && section.id === 'revision-planning' ? (
                  <>
                    <p>See the <Link href="/asian-rhinoplasty-singapore#revision-fillers">previous surgery and filler discussion</Link> and the <Link href="#recovery">nasal and rib donor-site recovery section</Link> when preparing questions for assessment.</p>
                    <p>If your earlier surgery was overseas, see <Link href="/plastic-surgery-overseas-safety-singapore#follow-up">which operation records and implant details to request</Link>.</p>
                  </>
                ) : null}
                {article.slug === 'rib-rhinoplasty-singapore' && section.id === 'questions' ? (
                  <p>Use the <Link href="/plastic-surgeon-singapore#evaluate">credential-evaluation checklist</Link> and <Link href="/plastic-surgeon-singapore#consultation">broader consultation questions</Link> alongside the rib-rhinoplasty-specific questions above.</p>
                ) : null}
                {article.slug === 'asian-rhinoplasty-singapore' && section.id === 'revision-fillers' ? (
                  <p>If rib cartilage is being discussed for revision, read the <Link href="/rib-rhinoplasty-singapore#revision-planning">revision rib-cartilage planning questions</Link> alongside the <Link href="/rib-rhinoplasty-singapore#alternatives">graft alternatives</Link>.</p>
                ) : null}
                {article.slug === 'scar-reconstruction-singapore' && section.id === 'treatments' ? (
                  <>
                    <p>For planning and risks when laser treatment is being discussed, read the <Link href="/lasers-injectables-singapore#safety">laser treatment safety guide</Link>. The <Link href="/fat-grafting-singapore#assessment">fat grafting assessment guide</Link> explains donor- and recipient-site planning when fat transfer is being considered. These guides do not establish which treatment is suitable for a particular scar.</p>
                    <p>Further patient information: <a href="https://www.saps.org.sg/scar-management">Singapore Association of Plastic Surgeons: scar management</a>.</p>
                  </>
                ) : null}
                {article.slug === 'facial-laceration-repair-singapore' && section.id === 'urgent-assessment' ? (
                  <p>Singapore first-aid and escalation guidance: <a href="https://www.moh.gov.sg/seeking-healthcare/getting-medical-help/conditions/cuts-and-open-wounds/">Ministry of Health: cuts and open wounds</a>.</p>
                ) : null}
                {article.slug === 'facial-laceration-repair-singapore' && section.id === 'children' ? (
                  <p>For the separate parent-focused pathway, read the <Link href="/child-facial-laceration-plastic-surgeon-singapore">child facial laceration assessment guide</Link>, including age, cooperation and anaesthesia considerations.</p>
                ) : null}
                {article.slug === 'facial-laceration-repair-singapore' && section.id === 'scar-care' ? (
                  <p>If a healed wound leaves a raised, widened, tethered, painful or poorly aligned scar, the <Link href="/scar-reconstruction-singapore#assessment">scar assessment and revision guide</Link> explains the separate later-stage pathway.</p>
                ) : null}
                {article.slug === 'facial-laceration-repair-singapore' && section.id === 'limits' ? (
                  <p>Further patient information: <a href="https://www.saps.org.sg/facial-trauma">Singapore Association of Plastic Surgeons: facial trauma</a> and <a href="https://www.singhealth.com.sg/symptoms-treatments/facial-trauma">SingHealth: facial trauma and facial fractures</a>.</p>
                ) : null}
                {article.slug === 'trauma-lacerations-singapore' && section.id === 'scar-care' ? (
                  <p>If a healed injury leaves a raised, widened, tight, painful or poorly aligned scar, the <Link href="/scar-reconstruction-singapore#assessment">scar assessment and revision guide</Link> explains the factors reviewed before treatment is considered.</p>
                ) : null}
                {article.slug === 'fat-grafting-singapore' && section.id === 'uses' ? (
                  <p>For scar-related concerns, read the <Link href="/scar-reconstruction-singapore#assessment">scar assessment and treatment-planning guide</Link> before discussing the available options.</p>
                ) : null}
                {article.slug === 'lasers-injectables-singapore' && section.id === 'options' ? (
                  <p>If the concern is a scar, the <Link href="/scar-reconstruction-singapore#scar-types">scar types and assessment guide</Link> explains why the treatment discussion starts with identifying the scar and the main concern.</p>
                ) : null}
                {article.slug === 'lasers-injectables-singapore' && section.id === 'assessment' ? (
                  <p>For broader facial ageing concerns, read the <Link href="/face-neck-lift-singapore#anatomy">face and neck assessment guide</Link>, which separates skin-surface, volume and lifting questions. Comparing these options does not mean surgery is needed.</p>
                ) : null}
                {article.slug === 'lasers-injectables-singapore' && section.id === 'safety' ? (
                  <p>Singapore consumer resource: <a href="https://www.hsa.gov.sg/announcements/dangers-diy-aesthetic-injectable-kits/">Health Sciences Authority: dangers of DIY aesthetic injectable kits</a>. This is general consumer safety information, not an endorsement of a clinic or treatment.</p>
                ) : null}
                {article.slug === 'body-contouring-liposuction-singapore' && section.id === 'cost-quotation' ? (
                  <p><strong>Can MediSave be used?</strong> CPF Board states that optional or cosmetic treatments generally cannot be paid from MediSave. Read <a href="https://ask.gov.sg/cpf/questions/cm0f52l0401o3pz7ayxuxunis">CPF Board's MediSave guidance for cosmetic treatments</a> and check with your attending doctor about the proposed treatment. This guide does not confirm individual claim eligibility.</p>
                ) : null}
                {article.slug === 'rib-rhinoplasty-singapore' && section.id === 'alternatives' ? (
                  <p>For the broader decision between nasal implants, septal cartilage, ear cartilage and rib cartilage, read the <Link href="/asian-rhinoplasty-singapore#materials">Asian rhinoplasty materials guide</Link>.</p>
                ) : null}
                {article.slug === 'breast-augmentation-singapore' && section.id === 'rapid-recovery' ? (
                  <p>Read the <Link href="/24-hour-rapid-recovery-breast-augmentation-singapore">full breast augmentation recovery guide</Link> or <a href="#enquire">enquire about an assessment</a> to discuss a recovery plan for your procedure.</p>
                ) : null}
                {article.slug === 'breast-augmentation-singapore' && section.id === 'fat-grafting-lift' ? (
                  <p>If avoiding an implant or discussing modest contour refinement is part of the consultation, the <Link href="/fat-grafting-singapore">fat grafting guide</Link> explains donor- and recipient-site assessment, recovery at both sites and important volume limitations. Reading it does not mean fat transfer is suitable or planned.</p>
                ) : null}
                {article.slug === 'breast-aesthetic-surgery-singapore' && section.id === 'augmentation' ? (
                  <>
                    <p>For a focused discussion of implant sizing, placement, screening, cost factors and long-term follow-up, read the <Link href="/breast-augmentation-singapore">breast augmentation and implant-planning guide</Link>.</p>
                    {augmentationProcess ? (
                      <p>See <Link href="/breast-augmentation-singapore#augmentation-procedure">what happens during breast augmentation surgery</Link>.</p>
                    ) : null}
                  </>
                ) : null}
                {article.slug === 'breast-aesthetic-surgery-singapore' && section.id === 'rapid-recovery-augmentation' ? (
                  <p>The <Link href="/24-hour-rapid-recovery-breast-augmentation-singapore">rapid recovery breast augmentation guide</Link> explains patient selection, early movement, activity limits and why 24 hours is not a guaranteed recovery timeline.</p>
                ) : null}
                {article.slug === 'breast-aesthetic-surgery-singapore' && section.id === 'lift-reduction' ? (
                  <p>Further patient information: <a href="https://www.saps.org.sg/breast-lift-mastopexy">Singapore Association of Plastic Surgeons: breast lift / mastopexy</a> and <a href="https://www.saps.org.sg/breast-reduction">Singapore Association of Plastic Surgeons: breast reduction</a>.</p>
                ) : null}
                {article.slug === 'breast-aesthetic-surgery-singapore' && section.id === 'implants' ? (
                  <>
                    <p>For a focused comparison of donor-site assessment, volume limits and recovery at both sites, read the <Link href="/fat-grafting-singapore">fat grafting guide</Link>. Reading it does not mean fat transfer is suitable or planned.</p>
                    <p>Further patient information: <a href="https://www.saps.org.sg/breast-augmentation">Singapore Association of Plastic Surgeons: breast augmentation</a> and <a href="https://www.saps.org.sg/fat-transfer-breast-augmentation62823491">Singapore Association of Plastic Surgeons: fat-transfer breast augmentation</a>. Patients specifically concerned about reported systemic symptoms can also read the <Link href="/breast-implant-illness-singapore-evidence">breast implant illness evidence guide</Link> before consultation.</p>
                  </>
                ) : null}
                {article.slug === 'body-contouring-liposuction-singapore' && section.id === 'skin-quality' ? (
                  <p>Compare the <Link href="/tummy-tuck-singapore#liposuction-vs-tummy-tuck">tummy tuck versus liposuction section</Link> when discussing loose abdominal skin and abdominal wall concerns.</p>
                ) : null}
                {article.slug === 'body-contouring-liposuction-singapore' && section.id === 'procedure' ? (
                  <p>If fat transfer is part of the consultation discussion, the <Link href="/fat-grafting-singapore">fat grafting guide</Link> explains assessment of both the donor and recipient areas, recovery at both sites and important limitations. Reading it does not mean fat transfer is suitable or planned.</p>
                ) : null}
                {article.slug === 'body-contouring-liposuction-singapore' && section.id === 'choosing-surgeon' ? (
                  <p>For a broader comparison, use the <Link href="/plastic-surgeon-singapore#evaluate">credential-evaluation checklist</Link> and the <Link href="/plastic-surgeon-singapore#consultation">consultation questions</Link> alongside the liposuction-specific points above.</p>
                ) : null}
                {article.slug === 'tummy-tuck-singapore' && section.id === 'liposuction-vs-tummy-tuck' ? (
                  <p>Read the liposuction guide’s <Link href="/body-contouring-liposuction-singapore#skin-quality">section on skin quality and loose skin</Link> for more on the limits of fat removal.</p>
                ) : null}
                {article.slug === 'tummy-tuck-singapore' && section.id === 'post-pregnancy' ? (
                  <p>For a broader discussion of combined versus staged abdominal and breast procedures after pregnancy, read the <Link href="/mommy-makeover-singapore">mommy / mummy makeover planning guide</Link>.</p>
                ) : null}
                {article.slug === 'mommy-makeover-singapore' && section.id === 'what-it-may-include' ? (
                  <p>Compare the dedicated guides to <Link href="/tummy-tuck-singapore">tummy tuck and abdominoplasty</Link>, <Link href="/breast-augmentation-singapore">breast augmentation</Link>, and <Link href="/body-contouring-liposuction-singapore">liposuction and body contouring</Link> when a concern needs more detailed discussion.</p>
                ) : null}
                {article.slug === 'breast-augmentation-singapore' && section.id === 'what-it-can-do' ? (
                  <p>If breast and abdominal changes are being considered together after pregnancy, see the <Link href="/mommy-makeover-singapore">mommy / mummy makeover guide</Link> for combined-versus-staged planning considerations.</p>
                ) : null}
                {article.slug === 'face-neck-lift-singapore' && section.id === 'neck-lift-decision' ? (
                  <p>Related guides cover <Link href="/body-contouring-liposuction-singapore">liposuction planning</Link> and <Link href="/thread-lifting-singapore">thread lifting</Link>. Discuss which option fits the concern identified at assessment.</p>
                ) : null}
                {section.items ? <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul> : null}
                {article.slug === 'body-contouring-liposuction-singapore' && section.id === 'areas' ? (
                  <p>For under-chin or neck concerns, read the <Link href="/face-neck-lift-singapore#neck-lift-decision">neck liposuction, neck lift and lower face lift comparison</Link> before consultation. The guide explains the different concerns assessed; it does not recommend a procedure for an individual patient.</p>
                ) : null}
              </section>
            ))}

            {article.slug === 'eyebag-removal-lower-blepharoplasty-singapore' ? (
              <>
                <p>Anatomy reference: <a href="https://pubmed.ncbi.nlm.nih.gov/22634656/">Wong, Hsieh and Mendelson: the tear trough ligament and its anatomical relationship to the lower-eyelid groove</a> (Plastic and Reconstructive Surgery, 2012). This anatomical study explains tissue attachments; it does not predict an individual treatment result.</p>
                <p>Further patient information: <a href="https://www.saps.org.sg/lower-eyelid-surgery">Singapore Association of Plastic Surgeons: lower eyelid surgery</a>, <a href="https://www.plasticsurgery.org/cosmetic-procedures/eyelid-surgery/procedure">ASPS eyelid surgery approaches</a> and <a href="https://www.plasticsurgery.org/cosmetic-procedures/eyelid-surgery/safety">ASPS eyelid surgery risks</a>. These general resources do not determine individual suitability.</p>
              </>
            ) : null}

            <h2 id="faq">FAQs</h2>
            {article.faqs.map((faq) => (
              <section
                className="article-faq-card"
                key={faq.question}
                id={article.slug === 'breast-augmentation-singapore' && faq.question === augmentationProcess?.question ? 'augmentation-procedure' : undefined}
              >
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </section>
            ))}

            <h2 id="related">Related pages</h2>
            <div className="related-grid">
              {relatedArticles.map((item) => (
                <Link href={item.href} className="related-card" key={item.href}>
                  <small>{item.category}</small>
                  <strong>{item.title}</strong>
                  <span>Read page</span>
                </Link>
              ))}
            </div>

            <h2 id="enquire">Enquire about assessment</h2>
            <p>
              If you would like to discuss whether this procedure or treatment area is relevant to your situation, please submit an enquiry. A formal consultation is needed before any personalised advice can be given.
            </p>
            <ContactForm defaultEnquiryType={group === 'aesthetic' ? 'Aesthetic surgery' : 'Reconstructive surgery'} />
          </div>
        </section>
      </article>
    </main>
  );
}
