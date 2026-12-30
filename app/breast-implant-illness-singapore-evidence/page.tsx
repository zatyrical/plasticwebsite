import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ContactForm from '../ContactForm';
import '../procedureAnchors.css';
import { baseUrl, lastReviewedIso, physicianId, physicianJsonLd } from '../seoIdentity';

const slug = 'breast-implant-illness-singapore-evidence';
const modifiedIso = '2026-10-14';
const title = 'Breast Implant Illness Singapore: Evidence, Symptoms & Explantation';
const description = 'A balanced Singapore patient guide to breast implant illness symptoms, FDA safety communications, explantation outcomes, breast implant removal questions and what remains uncertain.';
const articleUrl = `${baseUrl}/${slug}`;

export const metadata: Metadata = {
  title: 'Breast Implant Illness Singapore: Evidence',
  description,
  keywords: [
    'breast implant illness Singapore',
    'BII Singapore',
    'breast implant illness symptoms',
    'breast implants autoimmune symptoms',
    'breast implant removal Singapore',
    'breast augmentation Singapore safety'
  ],
  alternates: { canonical: `/${slug}` },
  openGraph: {
    title,
    description,
    url: `/${slug}`,
    type: 'article',
    images: [
      {
        url: '/images/aesthetic-breast/breast-implant-illness-2025-systematic-review-infographic.png',
        width: 1600,
        height: 900,
        alt: 'Infographic summarising 2025 systematic review findings on breast implant illness'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/aesthetic-breast/breast-implant-illness-2025-systematic-review-infographic.png']
  }
};

const faqs = [
  {
    question: 'Is there a blood test for breast implant illness?',
    answer: 'There is no single validated blood test that diagnoses BII. Tests may still be useful to assess other possible causes of symptoms, such as thyroid disease, inflammatory markers, autoimmune markers or nutritional deficiencies, depending on the clinical situation.'
  },
  {
    question: 'Can BII happen with saline or silicone implants?',
    answer: 'Systemic symptoms have been reported by patients with different implant types. The evidence does not support a simple claim that one implant type completely removes the possibility of systemic symptoms.'
  },
  {
    question: 'Does capsulectomy have to be “en bloc”?',
    answer: '“En bloc” capsulectomy has a specific surgical meaning and is not always necessary or safely possible. The appropriate approach depends on the indication, capsule thickness, implant position, surrounding anatomy and whether there is concern for malignancy or rupture. This should be discussed with a qualified plastic surgeon.'
  },
  {
    question: 'Should I see a plastic surgeon or another doctor first?',
    answer: 'If you have breast implant-specific symptoms such as pain, firmness, distortion or suspected rupture, a plastic surgeon can assess the implants and capsule. If symptoms are mainly systemic, it is often useful to involve a general practitioner, physician or relevant specialist to look for other medical causes as well.'
  }
] as const;

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer
    }
  }))
};

const medicalArticleJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Aesthetic Surgery', item: `${baseUrl}/aesthetic-surgery` },
        { '@type': 'ListItem', position: 3, name: 'Breast Aesthetic Surgery', item: `${baseUrl}/breast-aesthetic-surgery-singapore` },
        { '@type': 'ListItem', position: 4, name: title, item: articleUrl }
      ]
    },
    physicianJsonLd,
    {
      '@type': 'MedicalWebPage',
      '@id': `${articleUrl}#webpage`,
      url: articleUrl,
      name: title,
      headline: title,
      description,
      inLanguage: 'en-SG',
      isPartOf: { '@type': 'WebSite', name: 'Dr Jeremy Sun Plastic Surgery', url: baseUrl },
      about: ['breast implant illness', 'breast implants', 'breast augmentation', 'breast implant removal', 'aesthetic breast surgery'],
      mentions: [
        { '@type': 'MedicalProcedure', name: 'Breast augmentation' },
        { '@type': 'MedicalProcedure', name: 'Breast implant removal' },
        { '@type': 'ScholarlyArticle', name: 'Breast Implant Illness: Symptoms, Outcomes with Explantation and Potential Etiologies—A Systematic Review and Meta-analysis', url: 'https://doi.org/10.1007/s00266-025-05142-x' }
      ],
      datePublished: lastReviewedIso,
      dateModified: modifiedIso,
      lastReviewed: lastReviewedIso,
      author: { '@id': physicianId },
      reviewedBy: { '@id': physicianId },
      publisher: { '@id': physicianId }
    }
  ]
};

export default function BreastImplantIllnessPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalArticleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <article className="article-page">
        <section className="article-hero">
          <div className="container article-hero-grid">
            <div>
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link><span>/</span><Link href="/aesthetic-surgery">Aesthetic surgery</Link><span>/</span><Link href="/breast-aesthetic-surgery-singapore">Breast aesthetic surgery</Link>
              </nav>
              <div className="eyebrow">Breast implant safety</div>
              <h1>{title}</h1>
              <p className="lead">A respectful, evidence-based guide for patients who are worried about systemic symptoms, autoimmune-like concerns, and the uncertainties around breast implants.</p>
              <div className="hero-actions">
                <a href="#enquire" className="btn btn-primary">Enquire about assessment</a>
                <Link href="/breast-augmentation-singapore" className="btn btn-ghost">Breast augmentation implant guide</Link>
              </div>
            </div>
            <aside className="article-summary-card">
              <nav aria-labelledby="article-contents-heading">
                <h2 id="article-contents-heading">On this page</h2>
                <ul>
                  <li><a href="#short-answer">Short answer</a></li>
                  <li><a href="#symptoms">Reported symptoms</a></li>
                  <li><a href="#fda">What regulators say</a></li>
                  <li><a href="#evidence">What studies show</a></li>
                  <li><a href="#explantation">Does removing implants help?</a></li>
                  <li><a href="#before-augmentation">Before augmentation</a></li>
                  <li><a href="#when-to-seek-help">Medical review and urgent help</a></li>
                  <li><a href="#faq">FAQs</a></li>
                </ul>
              </nav>
            </aside>
          </div>
        </section>

        <section className="section article-content">
          <div className="container article-narrow">
            <p className="notice-text">This article provides general medical information and does not replace consultation with a qualified medical practitioner. Systemic symptoms should be assessed properly because many medical conditions can cause similar symptoms.</p>
            <div className="reviewer-card" aria-label="Medical review information">
              <strong>Clinically authored and reviewed by Dr Jeremy Sun</strong>
              <span>Senior Consultant Plastic Surgeon, Singapore • Last reviewed {lastReviewedIso}</span>
              <nav className="reviewer-evidence-links" aria-label="About the clinical reviewer">
                <Link href="/plastic-surgeon-singapore">Surgeon profile</Link>
                <Link href="/training-and-fellowships">Training and fellowships</Link>
                <Link href="/publications">Selected publications</Link>
              </nav>
            </div>

            <section id="short-answer">
              <h2>Short answer: is breast implant illness real?</h2>
              <p>The symptoms reported by patients are real. Many women describe fatigue, brain fog, joint pain, muscle pain, rashes, sleep disturbance, hair loss, anxiety, or autoimmune-like symptoms after breast implant surgery. These experiences should not be dismissed.</p>
              <p>The more difficult question is whether breast implants are the proven cause in every patient who has these symptoms. At present, breast implant illness, or BII, does not have one universally accepted diagnostic test, one established disease mechanism, or one predictable treatment outcome. The evidence suggests a complex picture rather than a simple yes-or-no answer.</p>
            </section>

            <figure className="article-material-figure">
              <Image src="/images/aesthetic-breast/breast-implant-illness-2025-systematic-review-infographic.png" alt="Infographic summarising 2025 systematic review findings on breast implant illness symptoms and explantation outcomes" width={1600} height={900} sizes="(max-width: 760px) calc(100vw - 46px), (max-width: 1180px) 714px, 774px" />
              <figcaption>Summary of findings from Ferreira et al.’s 2025 systematic review and meta-analysis on breast implant illness symptoms and outcomes after explantation. Data source: <em>Aesthetic Plastic Surgery</em>, 2025;49:6600–6620. doi:10.1007/s00266-025-05142-x. <a href="/images/aesthetic-breast/breast-implant-illness-2025-systematic-review-infographic.png" style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}>View full-size infographic</a>.</figcaption>
            </figure>

            <section id="symptoms">
              <h2>What symptoms are reported with breast implant illness?</h2>
              <p>BII is a patient-reported term used to describe systemic symptoms that some women attribute to breast implants. Commonly reported symptoms include:</p>
              <ul>
                <li>fatigue or low energy</li>
                <li>brain fog, memory difficulty or poor concentration</li>
                <li>joint pain or muscle aches</li>
                <li>rashes or skin symptoms</li>
                <li>sleep disturbance</li>
                <li>hair loss</li>
                <li>anxiety, mood changes or reduced wellbeing</li>
                <li>autoimmune-like symptoms or concerns about immune dysregulation</li>
              </ul>
              <p>These symptoms can be distressing. They can also overlap with thyroid disease, autoimmune conditions, nutritional deficiencies, chronic fatigue syndromes, medication effects, stress, poor sleep and other medical issues. That is why careful medical assessment matters.</p>
            </section>

            <section id="fda">
              <h2>What do regulators say?</h2>
              <p>The United States Food and Drug Administration recognises that some patients with breast implants report systemic symptoms such as fatigue, memory or concentration problems, joint and muscle pain, hair loss, weight changes, anxiety and depression. These symptoms have been reported with all types of breast implants.</p>
              <p>However, adverse-event reports and patient reports do not by themselves prove causation. They are important safety signals, but they cannot determine how often symptoms are caused by implants, which patients are most vulnerable, or whether implant removal will predictably resolve symptoms.</p>
              <p>External reference: <a href="https://www.fda.gov/medical-devices/breast-implants/medical-device-reports-systemic-symptoms-women-breast-implants" target="_blank" rel="noreferrer">FDA information on medical device reports of systemic symptoms in women with breast implants</a>.</p>
            </section>

            <section id="evidence">
              <h2>What does the research show?</h2>
              <p>A 2025 systematic review and meta-analysis by Ferreira, Barros and Marques reviewed 33 studies involving 6048 women with BII symptoms. The authors reported that 81.9% of patients experienced symptom improvement after explantation. Fatigue, joint pain and muscle pain were among the most commonly reported symptoms.</p>
              <p>The same review discussed possible contributors including immune dysregulation, chronic inflammation, microbial or biofilm-related factors, and biopsychosocial factors. These possibilities are biologically plausible in some patients, but they do not mean that every patient’s systemic symptoms are caused by implants.</p>
              <p>External reference: <a href="https://doi.org/10.1007/s00266-025-05142-x" target="_blank" rel="noreferrer">Ferreira S, Barros AS, Marques M. Breast Implant Illness: Symptoms, Outcomes with Explantation and Potential Etiologies—A Systematic Review and Meta-analysis</a>.</p>
            </section>

            <section id="explantation">
              <h2>Does removing implants help?</h2>
              <p>Some patients report meaningful improvement after implant removal. For a patient who strongly believes implants are contributing to symptoms, explantation may be part of a shared decision after proper counselling.</p>
              <p>But explantation should not be marketed as an assured treatment for systemic symptoms. Studies vary in design, patient selection, symptom measurement, capsulectomy technique, follow-up duration and expectation effects. Some women improve, some partially improve, and some may continue to have symptoms because another condition is contributing.</p>
              <p>The decision should consider implant-related findings such as rupture, capsular contracture, pain, cosmetic concerns, anxiety about implants, personal values and the risks of further surgery.</p>
              <p>For definitions of the different capsule-removal procedures, see the <a href="https://www.plasticsurgery.org/documents/medical-professionals/BSCC-Capsulectomy-Terminology-Management-Consensus-Statement.pdf">Breast Surgery Collaborative Community capsulectomy terminology statement (PDF)</a>.</p>
            </section>

            <section id="before-augmentation">
              <h2>How should patients think about BII before breast augmentation?</h2>
              <p>Patients considering <Link href="/breast-augmentation-singapore">breast augmentation in Singapore</Link> should receive balanced information. Breast implants can be appropriate for many women, but they are not lifetime devices and they carry known risks such as capsular contracture, rupture, infection, implant malposition, altered sensation, scarring, need for revision surgery and rare implant-associated conditions.</p>
              <p>It is reasonable to discuss:</p>
              <ul>
                <li>personal or family history of autoimmune disease</li>
                <li>previous unexplained systemic symptoms</li>
                <li>comfort with long-term implant surveillance and possible future revision surgery</li>
                <li>implant type, size and expected trade-offs</li>
                <li>non-implant alternatives where relevant</li>
              </ul>
              <p>A responsible consultation should neither dismiss patient concerns nor use fear-based marketing. The aim is informed consent: understanding both the benefits and the uncertainties before deciding.</p>
              <p>Further patient information: <a href="https://www.fda.gov/medical-devices/breast-implants/things-consider-getting-breast-implants" target="_blank" rel="noreferrer">FDA considerations before getting breast implants</a>.</p>
            </section>

            <section id="when-to-seek-help">
              <h2>When to seek medical review or urgent help</h2>
              <p>Patients with systemic symptoms should consider review by a medical practitioner to exclude common and treatable causes. Patients with breast implant-specific concerns should seek assessment if they notice breast pain, distortion, increasing firmness, swelling, a new lump, skin changes, suspected rupture, infection symptoms, or a major change in breast shape.</p>
              <p>In Singapore, call 995 immediately if you develop shortness of breath, chest pain or fainting. These symptoms are not typical of breast implant illness and may signal serious conditions such as a heart attack or pulmonary embolism (a blood clot in the lung). Do not assume they are related to your implants. Seek urgent medical review for rapidly increasing swelling, fever, spreading redness or sudden deterioration.</p>
              <p>Singapore patient information: <a href="https://www.hsa.gov.sg/announcements/risk-of-breast-implant-associated-anaplastic-large-cell-lymphoma--bia-alcl-/" target="_blank" rel="noreferrer">Health Sciences Authority guidance on breast implant-associated anaplastic large cell lymphoma</a>.</p>
            </section>

            <section id="faq">
              <h2>FAQs</h2>
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </section>

            <section id="related">
              <h2>Related pages</h2>
              <div className="related-grid">
                <Link href="/breast-augmentation-singapore" className="related-card"><small>Breast augmentation</small><strong>Breast augmentation and implant planning in Singapore</strong><span>Read page</span></Link>
                <Link href="/24-hour-rapid-recovery-breast-augmentation-singapore" className="related-card"><small>Recovery</small><strong>24-hour rapid recovery breast augmentation principles</strong><span>Read guide</span></Link>
                <Link href="/breast-aesthetic-surgery-singapore" className="related-card"><small>Breast surgery</small><strong>Breast aesthetic surgery in Singapore</strong><span>Read page</span></Link>
                <Link href="/plastic-surgeon-singapore" className="related-card"><small>Patient guide</small><strong>How to choose a plastic surgeon safely</strong><span>Read guide</span></Link>
              </div>
            </section>

            <h2 id="enquire">Enquire about assessment</h2>
            <p>If you are concerned about breast implants, systemic symptoms, breast implant removal, or the risks and uncertainties before breast augmentation, a formal consultation is needed before personalised advice can be given.</p>
            <ContactForm defaultEnquiryType="Aesthetic surgery" />
          </div>
        </section>
      </article>
    </main>
  );
}
