import { lowerBlepharoplastyArticle } from './lowerBlepharoplastyArticle';

export type ProcedureSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  items?: string[];
  comparison?: {
    caption: string;
    columns: [string, string, string];
    rows: Array<{
      label: string;
      values: [string, string];
    }>;
  };
  image?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
};

export type ProcedureFaq = {
  question: string;
  answer: string;
};

export type ProcedureArticle = {
  slug: string;
  title: string;
  eyebrow: string;
  lead: string;
  description: string;
  keywords: string[];
  reviewedIso?: string;
  modifiedIso?: string;
  publishedIso?: string;
  heroImage?: {
    src: string;
    alt: string;
    caption?: string;
  };
  backHref: string;
  backLabel: string;
  intro: string[];
  sections: ProcedureSection[];
  faqs: ProcedureFaq[];
};

export const procedureArticles: Record<string, ProcedureArticle> = {
  'eyebag-removal-lower-blepharoplasty-singapore': lowerBlepharoplastyArticle,
  'body-contouring-liposuction-singapore': {
    slug: 'body-contouring-liposuction-singapore',
    modifiedIso: '2026-10-16',
    title: 'Liposuction Singapore | Body Contouring Surgery, Cost & Recovery',
    eyebrow: 'Body contouring & liposuction',
    lead: 'A detailed guide to liposuction and body contouring treatment in Singapore, including abdominal, waist, arm and thigh contouring, suitability, surgical planning, recovery, scars, limitations and risks.',
    description: 'Liposuction Singapore and body contouring surgery guide: abdominal/tummy liposuction, waist/flank contouring, cost factors, consultation, recovery, risks and limits.',
    keywords: ['body contouring Singapore', 'body contouring treatment Singapore', 'liposuction Singapore', 'plastic surgeon liposuction Singapore', 'body sculpting Singapore', 'abdominal liposuction Singapore', 'tummy liposuction Singapore'],
    heroImage: { src: '/images/aesthetic-ai/body-contouring-consultation.webp', alt: 'Patient and clinician reviewing a body-contouring assessment worksheet during a consultation', caption: 'AI-generated editorial illustration of consultation planning; not a patient or treatment result.' },
    backHref: '/aesthetic-surgery',
    backLabel: 'Back to aesthetic surgery',
    intro: [
      'Body contouring treatment refers to procedures that reshape selected areas of the body. In Singapore, this may include surgical liposuction, tummy or abdominal liposuction, waist and flank contouring, arm or thigh contouring, or skin-excision procedures such as tummy tuck in selected patients.',
      'Liposuction is not a weight-loss operation. It is usually considered when a patient has relatively stable weight, reasonable skin quality and specific areas of disproportion or contour concern that do not respond adequately to lifestyle measures.',
      'The decision is not simply whether fat can be removed. Safe planning considers skin elasticity, muscle tone, previous scars, weight stability, medical fitness, anaesthesia, recovery time and the patient’s expectations about what contour change can realistically achieve.'
    ],
    sections: [
      {
        id: 'who-this-is-for',
        heading: 'Liposuction in Singapore: who this page is for',
        paragraphs: ['This page is intended for patients who want an assessment-led discussion rather than a package based only on the number of areas treated.', 'A useful consultation should clarify whether the concern is localised fat, loose skin, muscle separation, cellulite, weight fluctuation or a combination. These distinctions matter because liposuction, tummy tuck, skin excision, non-surgical body contouring and no procedure solve different problems.']
      },
      {
        id: 'suitability',
        heading: 'Who may be suitable for body contouring or liposuction?',
        paragraphs: ['Suitability depends on a clinical assessment rather than a fixed body size or a single photograph. A consultation helps determine whether liposuction, another body contouring operation, non-surgical treatment or no procedure is the most appropriate option.', 'Patients who do well with liposuction usually understand that the operation changes contour, not overall body weight. The most appropriate candidates often have localised fullness with enough skin recoil for the treated area to settle smoothly.'],
        items: ['localised fat deposits or contour imbalance', 'stable weight and realistic expectations', 'adequate skin elasticity in the treatment area', 'good general health for surgery and anaesthesia', 'understanding that loose skin, cellulite and stretch marks may not improve with liposuction alone']
      },
      {
        id: 'not-weight-loss',
        heading: 'Liposuction is not weight-loss surgery',
        paragraphs: ['Patients searching for liposuction in Singapore may be looking for abdominal, waist, arm, thigh, back or chin contouring. These are contour concerns, not substitutes for medical weight management.', 'Liposuction removes selected fat beneath the skin. It does not remove visceral fat around the organs. If the main concern is general weight gain or unstable weight, weight stabilisation, lifestyle treatment or no procedure may be discussed. Significant loose skin is a separate concern: assessment may include a discussion of a tummy tuck, another skin-excision procedure or no surgery.']
      },
      {
        id: 'areas',
        heading: 'Common areas discussed during body contouring consultation',
        paragraphs: ['The areas assessed depend on the patient’s anatomy and goals. Treatment should be planned in a way that respects natural body proportions rather than chasing maximal fat removal.', 'Patients searching for body contouring treatment in Singapore commonly ask about tummy liposuction, abdominal liposuction, waist and flank contouring, arm liposuction, thigh contouring or whether a tummy tuck is more appropriate when loose skin is present.'],
        items: ['abdomen or tummy liposuction', 'waist and flanks', 'upper arms', 'inner or outer thighs', 'back rolls or bra-line fullness', 'male chest contour in selected cases', 'neck or submental fullness in selected patients']
      },
      {
        id: 'consultation',
        heading: 'Consultation and planning',
        paragraphs: ['Consultation includes discussion of the patient’s goals, examination of the treatment areas, assessment of skin quality and review of medical history. The surgeon may discuss whether liposuction alone is reasonable or whether skin-tightening or excisional surgery is more appropriate.', 'Photographs may be taken for medical documentation and planning. Patients should be prepared to discuss medications, smoking, previous procedures, weight changes and any medical conditions that may affect safety or healing.']
      },
      {
        id: 'singapore-planning',
        heading: 'Body contouring surgery and treatment consultation in Singapore',
        paragraphs: ['Patients in Singapore often compare surgical liposuction with non-surgical fat reduction, radiofrequency, ultrasound or device-based contouring. These options are not interchangeable. Non-surgical treatments may be reasonable for selected minor concerns, while surgery may be considered when a more direct contour change is appropriate.', 'A plastic surgery consultation should clarify whether the concern is excess fat, loose skin, muscle separation, cellulite, weight fluctuation or a combination of factors. The discussion should include anaesthesia, recovery time, compression garments, scars, revision risk and realistic contour limits.'],
        comparison: {
          caption: 'A practical starting point for body-contouring assessment',
          columns: ['Main finding', 'Option that may be discussed', 'Important limitation'],
          rows: [
            { label: 'Localised fat with adequate skin recoil', values: ['Liposuction', 'Changes contour rather than overall body weight; it does not reliably tighten loose skin or repair muscle separation.'] },
            { label: 'Loose abdominal skin or abdominal-wall separation', values: ['Tummy tuck / abdominoplasty or another skin-excision procedure', 'Requires scar, recovery and safety planning; liposuction alone may disappoint.'] },
            { label: 'Selected minor contour concern', values: ['A non-surgical option may be considered', 'Device-based treatment is not interchangeable with surgery, and suitability depends on the individual concern.'] },
            { label: 'General weight gain, unstable weight or visceral fullness', values: ['Weight stabilisation, medical weight management or no procedure', 'Liposuction is not a weight-loss treatment and may not address the underlying concern.'] }
          ]
        }
      },
      {
        id: 'procedure',
        heading: 'How liposuction is performed',
        paragraphs: ['Liposuction is usually performed through small incisions. Fluid may be placed into the tissues before fat is removed with fine cannulas. The technique and anaesthesia depend on the number of areas treated, the expected volume, patient factors and surgical plan.', 'The goal is controlled contour change, not maximal fat removal. Over-aggressive treatment can increase risks and may lead to contour irregularity, skin laxity, prolonged swelling or unevenness.'],
        image: {
          src: '/images/body-contouring/liposuction-target-layer-map.svg',
          alt: 'Liposuction consultation diagram showing selected superficial fat between skin and muscle, with separate assessment questions for loose skin, muscle separation and deeper fullness',
          caption: 'A simplified cross-section: liposuction may address selected superficial fat, but loose skin, muscle separation and deeper fullness are separate assessment questions. This diagram is not to scale and does not recommend a procedure.',
          width: 1400,
          height: 900
        }
      },
      {
        id: 'cost-quotation',
        heading: 'Liposuction cost and quotation in Singapore',
        paragraphs: ['Liposuction cost in Singapore can vary because the safe plan may differ by treatment area, number of areas, expected volume, anaesthesia, facility, garments, medications, follow-up and whether another procedure such as tummy tuck is more appropriate.', 'A quotation should follow assessment. A low advertised price may not include every relevant component, and treating too many areas or removing too much fat to chase a package result can increase risk. Patients should ask what is included, what changes the cost and what recovery support is provided.']
      },
      {
        id: 'choosing-surgeon',
        heading: 'Choosing a liposuction or body contouring surgeon in Singapore',
        paragraphs: ['Useful comparison points include recognised plastic surgery training, assessment of fat versus loose skin, explanation of alternatives, anaesthesia and facility planning, compression-garment guidance, complication management and realistic contour limits.', 'For Dr Sun, the consultation route is assessment-led: define the anatomical problem first, then decide whether liposuction, tummy tuck, staged surgery, non-surgical treatment or no procedure best fits the patient’s goals and safety profile.']
      },
      {
        id: 'skin-quality',
        heading: 'Skin quality, loose skin and contour irregularity',
        paragraphs: ['Skin quality is one of the main limits of liposuction. If the skin has poor elasticity, stretch marks, previous pregnancy-related laxity or major weight-loss changes, removing fat may make looseness more obvious.', 'Contour irregularity can occur even with careful technique, especially when tissue quality is uneven or previous procedures have changed the fat layer. The consultation should address these limitations before surgery.']
      },
      {
        id: 'recovery',
        heading: 'Recovery after body contouring',
        paragraphs: ['Recovery varies with the number of areas treated and the extent of surgery. Bruising, swelling, numbness, tenderness and temporary firmness are common early changes. Compression garments may be recommended.', 'Many patients return gradually to light activities first, with exercise and heavier activity resumed only when advised. Final contour changes take time as swelling settles, and some firmness or unevenness can continue to change over months.']
      },
      {
        id: 'risks',
        heading: 'Risks and limitations',
        paragraphs: ['Risks include bleeding, infection, fluid collection, contour irregularity, asymmetry, altered sensation, skin laxity, scarring, pigmentation change, delayed healing, anaesthetic risks and need for revision surgery. Liposuction cannot assure a particular body shape and does not replace weight management.', 'Patients should seek prompt medical advice if they develop concerning symptoms after surgery such as increasing pain, shortness of breath, chest pain, fever, spreading redness, one-sided leg swelling or sudden deterioration.']
      },
      {
        id: 'questions',
        heading: 'Questions to ask before liposuction',
        items: ['Is my concern mainly fat, loose skin, muscle separation or weight-related change?', 'What contour change is realistic for my anatomy?', 'Where will the scars be placed?', 'What compression garment and activity restrictions are expected?', 'What complications should prompt urgent medical attention?', 'What are the alternatives if liposuction alone is unlikely to help?']
      }
    ],
    faqs: [
      { question: 'Is liposuction a weight-loss procedure?', answer: 'No. Liposuction is intended for contouring selected areas. It is not a treatment for obesity or a substitute for weight management.' },
      { question: 'Will liposuction tighten loose skin?', answer: 'Liposuction primarily removes fat. Skin tightening is variable and depends on skin quality, age, genetics, pregnancy history and the amount of fat removed. Loose skin may need a different procedure such as tummy tuck / abdominoplasty in selected patients.' },
      { question: 'Which areas can be treated with liposuction?', answer: 'Common areas include the abdomen, waist, flanks, arms, thighs, back, male chest and selected neck concerns. Suitability depends on anatomy, skin quality and safety considerations.' },
      { question: 'What is body contouring treatment in Singapore?', answer: 'Body contouring treatment may refer to surgical options such as liposuction or skin-excision procedures, and sometimes to non-surgical device-based treatments. These options are not interchangeable; assessment should clarify whether the concern is localised fat, loose skin, muscle laxity, weight change or a combination.' },
      { question: 'How much does liposuction cost in Singapore?', answer: 'Cost varies with the number and type of areas treated, surgical complexity, anaesthesia, facility, garments, medications, follow-up and whether a different procedure such as tummy tuck is needed. A meaningful quotation should follow clinical assessment rather than package comparison alone.' },
      { question: 'How should I choose a liposuction surgeon in Singapore?', answer: 'Useful points include specialist plastic surgery training, clear assessment of fat versus loose skin, realistic contour planning, explanation of alternatives, anaesthesia and facility safety, compression-garment guidance, follow-up and complication management.' },
      { question: 'Is body contouring in Singapore the same as liposuction?', answer: 'Not always. Liposuction is one form of surgical body contouring for selected localised fat. Body contouring can also include skin-excision procedures such as tummy tuck when loose skin or abdominal wall laxity is the main concern.' },
      { question: 'How do I compare body contouring procedures?', answer: 'Useful comparison points include whether the procedure treats fat, skin or muscle laxity; whether anaesthesia is needed; expected recovery; scars; compression garments; limitations; and complication risks. The safest option depends on examination and realistic goals rather than a generic package.' },
      { question: 'When will the final result be visible?', answer: 'Swelling improves gradually over weeks to months. The timeline varies by area treated, extent of surgery, garment use and individual healing.' },
      { question: 'Can liposuction be combined with other procedures?', answer: 'Sometimes, but combination surgery increases planning complexity and may affect anaesthesia, recovery and risk. The decision should be individualised.' }
    ]
  },
  'tummy-tuck-singapore': {
    slug: 'tummy-tuck-singapore',
    modifiedIso: '2026-11-24',
    title: 'Abdominoplasty Singapore | Tummy Tuck Surgery & Diastasis Repair',
    eyebrow: 'Tummy tuck & abdominoplasty',
    lead: 'A patient guide to abdominoplasty and tummy tuck surgery in Singapore, including loose abdominal skin, diastasis recti or divarication repair, mini versus full abdominoplasty, liposuction, recovery, scars and risks.',
    description: 'Abdominoplasty Singapore and tummy tuck surgery guide: loose abdominal skin, diastasis recti/divarication repair, mini vs full tummy tuck, cost factors, recovery, scars and risks.',
    keywords: ['tummy tuck Singapore', 'abdominoplasty Singapore', 'mini tummy tuck Singapore', 'diastasis recti repair Singapore', 'divarication surgery Singapore', 'post pregnancy tummy tuck Singapore', 'loose abdominal skin surgery Singapore', 'mommy makeover Singapore'],
    heroImage: { src: '/images/aesthetic-ai/tummy-tuck-consultation.webp', alt: 'Illustration of a woman preparing questions in a notebook before a tummy tuck consultation', caption: 'AI-generated editorial illustration of consultation preparation; not a patient or treatment result.' },
    backHref: '/aesthetic-surgery',
    backLabel: 'Back to aesthetic surgery',
    intro: [
      'A tummy tuck, also called abdominoplasty, is surgery to improve selected abdominal concerns such as loose lower-abdominal skin, stretched skin after pregnancy or weight change, abdominal wall laxity and selected scar or fold problems.',
      'It is different from liposuction. Liposuction removes localised fat, while tummy tuck surgery removes excess skin and may tighten the abdominal wall when diastasis recti, divarication or muscle separation is present. Some patients need liposuction, some need abdominoplasty, and some may need a combined or staged plan.',
      'This page explains how tummy tuck planning is approached in Singapore, including mini versus full abdominoplasty, diastasis recti or divarication repair, C-section scar considerations, recovery, scars, limitations and safety.'
    ],
    sections: [
      {
        id: 'what-it-treats',
        heading: 'What abdominoplasty or tummy tuck surgery can treat',
        paragraphs: ['A tummy tuck may be considered when the main concern is loose abdominal skin, a persistent lower-abdominal fold, stretch-related skin excess, abdominal wall laxity or a combination of skin, fat and muscle changes.', 'The operation is not a weight-loss procedure. It is usually planned when weight is reasonably stable and the concern is abdominal contour, skin excess or abdominal wall support rather than overall body weight.'],
        items: ['loose lower-abdominal skin after pregnancy or weight change', 'skin overhang or fold that does not respond to fat reduction alone', 'selected C-section scar tethering or lower-abdominal scar/fold concerns', 'diastasis recti, divarication or abdominal muscle separation in suitable patients', 'abdominal contour concerns where liposuction alone is unlikely to be enough']
      },
      {
        id: 'liposuction-vs-tummy-tuck',
        heading: 'Tummy tuck versus liposuction',
        paragraphs: ['Liposuction is useful for selected localised fat deposits when skin quality is good enough to settle after fat removal. It does not reliably tighten loose skin or repair separated abdominal muscles.', 'A tummy tuck addresses skin excess and may repair abdominal wall laxity. If a patient has significant loose skin, stretch marks, skin fold, poor skin recoil or diastasis recti, liposuction alone may worsen looseness or disappoint.']
      },
      {
        id: 'mini-full',
        heading: 'Mini tummy tuck versus full tummy tuck',
        paragraphs: ['A mini tummy tuck is usually limited to selected lower-abdominal skin excess below the belly button. It is not a smaller version of every tummy tuck and is only suitable for specific anatomy.', 'A full tummy tuck typically treats a larger area of abdominal skin and allows more comprehensive abdominal wall assessment and repair where appropriate. The belly button may need to be repositioned through the skin flap in a full abdominoplasty.'],
        comparison: {
          caption: 'How the main abdominal contouring options differ',
          columns: ['Option', 'Finding it may address', 'Important limitation'],
          rows: [
            { label: 'Liposuction', values: ['Selected localised fat with adequate skin recoil', 'Does not reliably remove loose skin or repair diastasis recti.'] },
            { label: 'Mini tummy tuck', values: ['Limited lower-abdominal skin excess below the belly button', 'Suitable only for specific anatomy; it is not a shortcut for broader abdominal laxity.'] },
            { label: 'Full tummy tuck', values: ['Broader abdominal skin excess with abdominal-wall assessment or repair where appropriate', 'Leaves a lower-abdominal scar and usually involves repositioning the belly button through the skin flap.'] },
            { label: 'Extended tummy tuck', values: ['Wider skin excess, including selected patients after major weight change', 'The plan and scar depend on examination and the distribution of excess skin.'] }
          ]
        }
      },
      {
        id: 'diastasis',
        heading: 'Diastasis recti, divarication and abdominal wall repair',
        paragraphs: ['Diastasis recti, also described by some patients as abdominal divarication, is separation or stretching of the midline abdominal muscles, commonly after pregnancy or major abdominal distension. It may contribute to a persistent abdominal bulge even when body fat is not the main problem.', 'When clinically appropriate, tummy tuck surgery may include repair of abdominal wall laxity or divarication. This is different from treating a true hernia, which may require separate assessment or combined planning depending on the case.']
      },
      {
        id: 'post-pregnancy',
        heading: 'Post-pregnancy abdominal changes and mommy makeover discussions',
        paragraphs: ['After pregnancy, patients may notice loose skin, stretch marks, a lower-abdominal fold, C-section scar tethering, separated abdominal muscles or changes in breast volume and shape. These concerns should be assessed separately rather than grouped automatically into a package.', 'A so-called mommy makeover may include abdominal and breast procedures in selected patients, but combination surgery increases anaesthesia time, recovery demands and risk. The decision should be individualised and safety-led.']
      },
      {
        id: 'consultation',
        heading: 'Consultation and planning',
        paragraphs: ['Consultation includes weight history, pregnancy history, plans for future pregnancy, previous abdominal surgery, C-section scars, hernia symptoms, smoking status, medications, medical conditions, skin quality, fat distribution and abdominal wall assessment.', 'A formal examination helps determine whether the issue is mainly loose skin, fat, muscle separation, scar tethering, visceral abdominal fullness or a combination. This distinction matters because different problems require different treatments.'],
        image: {
          src: '/images/body-contouring/tummy-tuck-assessment-layers.svg',
          alt: 'Abdominal contour consultation diagram separating skin and scars, superficial fat, abdominal wall or muscle separation, and deeper or visceral fullness',
          caption: 'A consultation separates skin, superficial fat, abdominal-wall findings and deeper fullness because these concerns can overlap and may require different plans. This is an assessment guide, not a treatment recommendation.',
          width: 1200,
          height: 760
        }
      },
      {
        id: 'cost-quotation',
        heading: 'Tummy tuck cost and quotation in Singapore',
        paragraphs: ['Tummy tuck cost in Singapore varies because mini, full and extended abdominoplasty are different operations. A quotation may also depend on whether the plan includes diastasis recti repair, liposuction, assessment or coordination for a suspected hernia, anaesthesia, facility, garments, medications, follow-up and whether treatment is combined or staged.', 'A meaningful quotation should follow examination. Patients should ask what is included, what could change the cost, and whether the proposed operation addresses skin, fat, abdominal wall laxity or a combination. An advertised starting price may not represent the plan that is appropriate for a particular patient.']
      },
      {
        id: 'scars-belly-button',
        heading: 'Scars and belly button considerations',
        paragraphs: ['Tummy tuck surgery leaves a lower-abdominal scar. The scar length and position depend on the amount and distribution of excess skin, previous scars and the surgical plan. A longer scar may sometimes be needed to avoid bunching or dog-ears.', 'In a full tummy tuck, the belly button is usually brought through the tightened skin flap. Belly button shape, scar visibility, asymmetry and healing changes should be discussed before surgery. No surgical scar can be expected to be invisible.']
      },
      {
        id: 'recovery',
        heading: 'Recovery after tummy tuck surgery',
        paragraphs: ['Plan time away from work and help at home before surgery. Your recovery plan depends on the extent of the operation, whether abdominal wall repair is included and how you are healing. You may need dressings, a drain, a compression garment or to walk slightly bent forward initially.', 'Swelling, tightness, bruising and changes in sensation are common early in recovery. Final contour and scar maturation take months.'],
        items: [
          'Desk work: Discuss when you may be comfortable sitting through a workday, taking breaks and managing the commute. Ask whether a phased return is appropriate.',
          'Driving: Follow your discharge instructions. Resume only when your surgical team clears you, you are off sedating medicines, and you can wear a seatbelt, turn and make an emergency stop comfortably.',
          'Childcare: Arrange help with lifting children, car seats and heavy household tasks during early recovery.',
          'Exercise: Ask when to start gentle walks and how to build up activity. Wait for your surgical team’s clearance before strenuous exercise, heavy lifting or abdominal training.'
        ]
      },
      {
        id: 'risks',
        heading: 'Risks and limitations',
        paragraphs: ['Risks include bleeding, haematoma, infection, seroma, wound breakdown, delayed healing, skin or umbilical circulation problems, visible or widened scars, dog-ears, asymmetry, altered sensation, contour irregularity, recurrent laxity, venous thromboembolism, anaesthetic risks and need for revision surgery.', 'Smoking, diabetes, high BMI, unstable weight, poor nutrition, previous scars and extensive combination surgery may increase risk. Patients should seek prompt medical advice after surgery if they develop increasing pain, fever, spreading redness, sudden swelling, shortness of breath, chest pain, calf pain or sudden deterioration.']
      },
      {
        id: 'questions',
        heading: 'Questions to ask before tummy tuck surgery',
        items: ['Is my concern mainly loose skin, fat, muscle separation, scar tethering or visceral fullness?', 'Am I a better candidate for liposuction, mini tummy tuck, full tummy tuck or staged surgery?', 'Do I have diastasis recti or a possible hernia that needs assessment?', 'Where will the scar sit and how long may it be?', 'Will the belly button be repositioned?', 'How much help at home will I need during recovery?', 'What factors increase my wound-healing or clot risk?']
      }
    ],
    faqs: [
      { question: 'Is tummy tuck the same as liposuction?', answer: 'No. Liposuction removes selected fat deposits. A tummy tuck removes excess skin and may repair abdominal wall laxity or diastasis recti in suitable patients.' },
      { question: 'Can tummy tuck repair diastasis recti?', answer: 'In suitable patients, abdominoplasty may include repair of abdominal wall separation. A true hernia is different and may need separate or combined assessment.' },
      { question: 'What is the difference between mini and full tummy tuck?', answer: 'A mini tummy tuck is limited to selected lower-abdominal skin excess. A full tummy tuck treats broader abdominal skin excess and may include more comprehensive abdominal wall repair and belly-button repositioning.' },
      { question: 'How should I choose a tummy tuck doctor in Singapore?', answer: 'Useful points to discuss include specialist training in plastic surgery, experience with abdominal contouring, assessment of loose skin versus fat versus diastasis recti, scar planning, anaesthesia safety, recovery support and how complications are handled. A consultation is needed to decide whether tummy tuck, liposuction, staged treatment or no surgery is appropriate.' },
      { question: 'Who may be suitable for a mini tummy tuck in Singapore?', answer: 'A mini tummy tuck may be considered only when the main concern is limited lower-abdominal skin excess below the belly button, with suitable tissue quality and abdominal-wall findings. It is not a shortcut for every abdominoplasty patient, and a full assessment is needed to decide whether mini tummy tuck, full tummy tuck, liposuction, staged treatment or no surgery is more appropriate.' },
      { question: 'Is abdominoplasty surgery in Singapore used for divarication?', answer: 'Abdominoplasty may include abdominal wall repair for diastasis recti or divarication in suitable patients, but it is not the same as hernia surgery. Assessment should confirm whether the concern is muscle separation, loose skin, fat, hernia or a combination.' },
      { question: 'What should patients understand about tummy tuck surgery in Singapore?', answer: 'Tummy tuck surgery, or abdominoplasty, is usually considered for selected loose abdominal skin, lower-abdominal folds or abdominal wall laxity rather than general weight loss. A Singapore consultation should clarify whether the concern is skin, fat, diastasis recti, hernia, visceral fullness or a combination, because each may need a different plan.' },
      { question: 'How much does tummy tuck cost in Singapore?', answer: 'Cost varies with whether the plan is a mini, full or extended abdominoplasty, whether diastasis repair or liposuction is included, surgical complexity, anaesthesia, facility, garments, medications, follow-up and whether procedures are combined or staged. A meaningful quotation should follow examination because the safest plan may differ between patients.' },
      { question: 'When can I consider tummy tuck after pregnancy?', answer: 'Timing depends on recovery from pregnancy, breastfeeding, weight stability, childcare demands, medical fitness and whether future pregnancy is planned. This should be discussed in consultation.' },
      { question: 'Will the tummy tuck scar be visible?', answer: 'Yes. A lower-abdominal scar is expected. Scar position and length depend on anatomy and skin excess, and scar maturation varies between individuals.' },
      { question: 'Is tummy tuck a weight-loss operation?', answer: 'No. It is a body-contouring operation for selected skin, fat and abdominal wall concerns. Weight should usually be reasonably stable before surgery.' }
    ]
  },


  'mommy-makeover-singapore': {
    slug: 'mommy-makeover-singapore',
    modifiedIso: '2026-10-14',
    title: 'Mommy / Mummy Makeover Singapore | Post-Pregnancy Surgery',
    eyebrow: 'Mommy makeover',
    lead: 'A patient guide to mommy / mummy makeover surgery in Singapore, including tummy tuck, abdominoplasty, diastasis recti repair, breast augmentation or lift, liposuction, staging, cost factors, recovery and risks.',
    description: 'Mommy / mummy makeover Singapore guide: post-pregnancy tummy tuck, abdominoplasty, diastasis recti repair, breast augmentation or lift, liposuction, cost factors, recovery and risks.',
    keywords: ['mommy makeover Singapore', 'mummy makeover Singapore', 'post pregnancy surgery Singapore', 'post pregnancy tummy tuck Singapore', 'tummy tuck and breast augmentation Singapore', 'abdominoplasty after pregnancy Singapore', 'diastasis recti repair Singapore', 'breast lift after pregnancy Singapore'],
    heroImage: { src: '/images/aesthetic-ai/mommy-makeover-consultation-planning.webp', alt: 'Patient and plastic surgeon reviewing separate post-pregnancy concerns and combined or staged planning options', caption: 'AI-generated editorial illustration of consultation planning; not a patient or treatment result.' },
    backHref: '/aesthetic-surgery',
    backLabel: 'Back to aesthetic surgery',
    intro: [
      'A mommy makeover, sometimes searched as mummy makeover in Singapore, is not one fixed operation. It is a planning term for selected post-pregnancy concerns that may involve the abdomen, breasts and localised fat deposits.',
      'Common discussions include tummy tuck or abdominoplasty for loose abdominal skin, diastasis recti or divarication repair, breast augmentation or breast lift for volume and shape changes, and liposuction for selected contour concerns.',
      'Combination surgery can increase anaesthesia time, recovery demands and complication risk. A safe plan may be combined, staged, limited to one area, delayed, or not recommended depending on anatomy, health, childcare demands and goals.'
    ],
    sections: [
      {
        id: 'who-this-is-for',
        heading: 'Mommy makeover in Singapore: who this page is for',
        paragraphs: ['This page is for patients comparing post-pregnancy surgery options in Singapore and trying to understand whether tummy tuck, abdominoplasty, breast augmentation, breast lift, liposuction or staged surgery is more appropriate.', 'The useful first step is not choosing a package. Consultation should separate skin excess, abdominal wall laxity, localised fat, breast volume loss, breast droop, scar tethering and future pregnancy plans.']
      },
      {
        id: 'what-it-may-include',
        heading: 'What a mommy makeover may include',
        paragraphs: ['A mommy makeover may include one or more procedures, but the plan should be individualised. Some patients need only abdominal surgery, some need breast surgery, and some are safer with staged treatment.'],
        items: ['tummy tuck or abdominoplasty for loose abdominal skin', 'diastasis recti or abdominal divarication repair in suitable patients', 'breast augmentation for postpartum volume loss in selected patients', 'breast lift when nipple position or loose skin is the main issue', 'liposuction for selected localised fat deposits', 'scar or C-section scar assessment when relevant']
      },
      {
        id: 'not-a-package',
        heading: 'Why mommy makeover should not be treated as a package',
        paragraphs: ['Marketing language can make mommy makeover sound like a standard bundle. Medically, the safest plan depends on examination, medical history, recovery capacity and whether combining procedures is reasonable.', 'Longer combined operations may increase blood clot, wound-healing, bleeding, infection and recovery risks. Staged surgery may be safer or more predictable for some patients.']
      },
      {
        id: 'consultation',
        heading: 'Consultation and planning after pregnancy',
        paragraphs: ['Consultation includes pregnancy and breastfeeding history, future pregnancy plans, weight stability, C-section scars, hernia symptoms, abdominal wall assessment, breast volume and nipple position, medications, smoking or nicotine exposure and childcare constraints during recovery.', 'Patients should be ready to discuss which concern matters most. That priority can determine whether abdominal contouring, breast surgery, liposuction, staged surgery or no surgery is the most appropriate starting point.']
      },
      {
        id: 'cost-quotation',
        heading: 'Mommy makeover cost and quotation in Singapore',
        paragraphs: ['Cost varies because mommy makeover is not a single procedure. The quotation may depend on whether the plan includes tummy tuck, breast augmentation, breast lift, liposuction, diastasis repair, anaesthesia, facility, garments, medications, drains, follow-up and whether treatment is staged.', 'A meaningful quotation should follow clinical assessment and should explain what is included, what may change the cost, and whether combining procedures is medically appropriate.']
      },
      {
        id: 'recovery',
        heading: 'Recovery and home support',
        paragraphs: ['Recovery depends on the procedures performed. Tummy tuck recovery is usually more involved than liposuction alone, and combined breast and abdominal surgery may require more help at home.', 'Patients with young children should plan support for lifting, driving, wound care, sleep positioning, clinic visits and activity restrictions. Final contour and scars mature over months.']
      },
      {
        id: 'risks',
        heading: 'Risks and limitations',
        paragraphs: ['Risks may include bleeding, infection, seroma, wound breakdown, delayed healing, visible scars, asymmetry, altered sensation, implant-related issues if implants are used, contour irregularity, blood clots, anaesthetic risks and need for revision surgery.', 'Surgery cannot restore a pre-pregnancy body exactly or guarantee symmetry, scar quality or a fixed long-term result. Future pregnancy, weight change and ageing can alter outcomes.']
      },
      {
        id: 'questions',
        heading: 'Questions to ask before mommy makeover surgery',
        items: ['Is my main concern loose skin, muscle separation, fat, breast volume loss or breast droop?', 'Should surgery be combined or staged?', 'Would tummy tuck, liposuction, breast augmentation, breast lift or no surgery be the safest option?', 'How much help at home will I need?', 'Where will scars be placed?', 'What risks increase with combination surgery?']
      }
    ],
    faqs: [
      { question: 'What is a mommy makeover in Singapore?', answer: 'Mommy makeover is a planning term, not one fixed operation. It may involve selected post-pregnancy procedures such as tummy tuck, abdominoplasty, diastasis recti repair, breast augmentation or lift, and liposuction depending on assessment.' },
      { question: 'Is mommy makeover the same as tummy tuck?', answer: 'No. Tummy tuck or abdominoplasty treats selected abdominal skin and abdominal wall concerns. Mommy makeover may include tummy tuck but may also involve breast surgery, liposuction or staged treatment.' },
      { question: 'Can mommy makeover include breast augmentation?', answer: 'In selected patients, breast augmentation may be discussed for postpartum volume loss. If nipple position or loose skin is the main concern, breast lift or staged planning may be more appropriate.' },
      { question: 'How much does mommy makeover cost in Singapore?', answer: 'Cost varies because the plan may involve one or several procedures, anaesthesia, facility, garments, medications and follow-up. A quotation should follow assessment and should explain whether combined or staged surgery is safer.' },
      { question: 'When can I consider post-pregnancy surgery?', answer: 'Timing depends on recovery from pregnancy, breastfeeding, weight stability, future pregnancy plans, childcare needs, medical fitness and the specific procedures being considered.' },
      { question: 'Is combination surgery always better?', answer: 'No. Combining procedures may reduce total separate recovery periods for selected patients, but it can increase surgical time, recovery demands and risk. Staged surgery may be safer in some cases.' }
    ]
  },

  'breast-augmentation-singapore': {
    slug: 'breast-augmentation-singapore',
    modifiedIso: '2026-11-24',
    title: 'Breast Augmentation Singapore | Breast Implant Surgery & Motiva Planning',
    eyebrow: 'Breast augmentation & implants',
    lead: 'A guide to breast augmentation in Singapore, from implant selection and cost factors to what the first evening and next day of recovery may look like.',
    description: 'Breast augmentation Singapore guide: breast implant surgery, Motiva implant planning, implant placement/profile, cost factors, recovery, screening, risks and long-term follow-up.',
    keywords: ['breast augmentation Singapore', 'breast implant Singapore', 'breast implants Singapore', 'breast enlargement Singapore', 'Motiva implants Singapore', 'Motiva breast augmentation Singapore', 'breast implant placement Singapore', 'breast implant shapes Singapore', 'boob job Singapore', 'aesthetic breast surgery Singapore'],
    heroImage: { src: '/images/aesthetic-breast/breast-implants-motiva-consultation-singapore.jpg', alt: 'Breast implant sizers and Motiva implant samples used during breast augmentation consultation planning in Singapore', caption: 'Breast implant samples used for patient education during consultation; not a before-and-after result or product endorsement.' },
    backHref: '/aesthetic-surgery',
    backLabel: 'Back to aesthetic surgery',
    intro: [
      'Breast augmentation is surgery to increase or restore breast volume and refine breast shape. In Singapore, patients may consider breast augmentation for naturally small breast volume, postpartum volume loss, asymmetry, body proportion concerns or reconstruction-related goals.',
      'The safest plan is not simply choosing a cup size. Breast augmentation planning should consider breast base width, soft-tissue thickness, chest wall shape, nipple position, skin quality, implant dimensions, incision, implant plane, recovery needs and long-term follow-up.'
    ],
    sections: [
      {
        id: 'rapid-recovery',
        heading: 'Breast augmentation recovery in the first 24 hours',
        paragraphs: [
          'For selected patients having first-time breast augmentation, Dr Sun uses a 24-hour recovery approach he learnt directly from Dr William P. Adams Jr. It combines careful surgical planning with guidance on pain relief and early movement.',
          'In Dr Sun’s practice, some patients have felt well enough to wash their hair or go out for dinner on the evening of surgery. Follow your discharge instructions and arrange for an adult to accompany you if you go out. Your activity plan depends on the operation, how you recover from anaesthesia and how you feel.',
          'Driving may be possible the next day if at least 24 hours have passed after general anaesthesia or sedation, your surgical team has cleared you, you are off sedating medicines and you can steer and make an emergency stop comfortably.'
        ]
      },
      {
        id: 'who-this-is-for',
        heading: 'Breast augmentation in Singapore: who this page is for',
        paragraphs: ['Patients searching for breast augmentation in Singapore are often comparing clinics, implant brands, surgeon experience, recovery time, scars and cost. This page is intended for patients who want a medically careful consultation rather than a package-style decision based only on implant volume or advertised price.', 'A useful first consultation should clarify whether the goal is volume increase, postpartum volume restoration, proportion change, correction of asymmetry, breast lift, fat grafting, implant revision or no surgery. It should also cover medical safety, breast screening, long-term implant monitoring and realistic limitations before any operation is planned.']
      },
      {
        id: 'what-it-can-do',
        heading: 'What breast augmentation can and cannot do',
        paragraphs: ['Breast augmentation can increase breast volume, improve selected proportions and help address mild asymmetry in suitable patients. It may also restore some volume lost after pregnancy, breastfeeding or weight change.', 'It cannot assure a specific cup size, perfect symmetry or a fixed long-term breast shape. If the main issue is significant drooping, loose skin or low nipple position, an implant alone may not be enough and a breast lift may need to be discussed.']
      },
      {
        id: 'which-option-fits',
        heading: 'Which breast procedure fits the concern being assessed?',
        paragraphs: ['The first decision is not implant brand or volume. It is identifying whether the main concern is breast volume, nipple position, loose skin, asymmetry or a preference to avoid an implant. More than one option may need to be discussed after examination.'],
        comparison: {
          caption: 'Breast concerns, options commonly discussed and important limitations',
          columns: ['Concern identified at assessment', 'Options that may be discussed', 'Important limitation'],
          rows: [
            { label: 'Small volume or postpartum volume loss', values: ['Implant augmentation or selected fat grafting', 'Neither option can assure a cup size; tissue measurements and safety narrow the suitable range.'] },
            { label: 'Low nipple position or significant loose skin', values: ['Breast lift, with or without augmentation', 'An implant alone may add volume without adequately correcting position or loose skin.'] },
            { label: 'Breast asymmetry', values: ['Different implant dimensions, fat grafting, lift or a tailored plan for each side', 'Surgery may improve asymmetry but cannot create perfect symmetry.'] },
            { label: 'Modest contour refinement without an implant', values: ['Fat grafting in selected patients', 'The result is limited by donor fat, tissue capacity and how much transferred fat persists.'] }
          ]
        }
      },
      {
        id: 'consultation',
        heading: 'Breast augmentation consultation and measurements in Singapore',
        paragraphs: ['Consultation includes breast measurements, skin and soft-tissue assessment, chest wall shape, nipple position, asymmetry, previous scars, pregnancy and breastfeeding history, weight changes, medical history and breast-screening history.', 'Implant planning should match the patient’s anatomy rather than forcing the tissues to fit a preferred size. Measurements such as breast base width and tissue thickness help narrow the range of implant dimensions that may be safer and more proportionate.', 'For patients comparing breast augmentation clinics in Singapore, this measurement-based discussion is one way to understand why two surgeons may recommend different implant sizes, planes or incision options for the same desired look.', 'For patients considering Dr Sun, the consultation route is deliberately assessment-led: understand the concern, examine the breast envelope and chest wall, discuss implant and non-implant options, explain risks and recovery, then decide whether surgery is appropriate.']
      },
      {
        id: 'implant-choices',
        heading: 'Implant size, profile, shape and feel',
        paragraphs: ['Breast implants differ in volume, base width, projection, profile, shell, gel characteristics and shape.', 'Both saline-filled and silicone gel-filled breast implants have a silicone outer shell. One contains sterile salt water; the other contains silicone gel. A leak in a saline implant can result in a noticeable loss of volume, whereas rupture of a silicone gel implant may not produce an obvious change in how the breast looks or feels. Some studies of cosmetic breast augmentation have reported higher rates of capsular contracture (tightening of the scar tissue around the implant) with saline implants, although pooled research has not established a consistent difference between the two filling materials. When comparing implants, discuss the fill, shell, dimensions and the follow-up appropriate for the specific device with your surgeon.', 'Trying different implant sizers in a bra can help you judge approximate volume and how that volume feels in a bra and clothes.', 'Sizers do not predict the final breast shape, nipple position, cleavage or how far apart the breasts and implants will sit. These features are largely constrained by your anatomical breast footprint; placing a sizer in a bra does not reproduce the final surgical result.', 'Patients may search for round versus anatomical-style breast implants, Motiva implants, implant projection or breast implant shapes in Singapore. These terms describe device and planning features, but the useful question is how the implant fits the breast envelope and chest wall safely.', 'The image on this page shows implant samples used for educational discussion. Brand names may come up during consultation, including Motiva implants, but implant choice should be based on anatomy, safety, device characteristics, surgeon judgement and patient goals rather than brand familiarity alone.'],
        items: ['base width and implant diameter', 'projection and profile', 'round versus anatomical-style planning considerations', 'surface and shell characteristics', 'gel feel and cohesivity', 'long-term monitoring and possible future surgery']
      },
      {
        id: 'plane-incision',
        heading: 'Implant pocket, placement and incision planning',
        paragraphs: ['Breast implant placement may be described as subglandular, subfascial, submuscular or dual-plane depending on the relationship between the implant, breast tissue, fascia and chest muscle. Each option has trade-offs involving implant visibility, animation, recovery, soft-tissue coverage and revision considerations.', 'There is no single best implant placement for every breast augmentation patient in Singapore. Thin soft-tissue coverage, athletic activity, desired shape, existing breast volume and revision risk may all influence the plane selected.', 'Incisions may be planned in different locations depending on anatomy and surgeon preference. Scar position, access, implant type, breast fold anatomy and long-term healing should be discussed before surgery.'],
        image: {
          src: '/images/aesthetic-breast/breast-implant-dimensions-pocket-map.svg',
          alt: 'Breast implant consultation diagram showing base width and projection measurements plus simplified subglandular, subfascial, dual-plane and submuscular pocket relationships',
          caption: 'Two separate planning questions: implant dimensions describe footprint and projection, while pocket selection describes the implant’s relationship to breast tissue, fascia and chest muscle. This simplified educational diagram is not to scale and does not recommend a particular plane.',
          width: 1600,
          height: 1000
        }
      },
      {
        id: 'fat-grafting-lift',
        heading: 'Implants, fat grafting and breast lift alternatives',
        paragraphs: ['Implants are a common way to increase breast volume, but they are not the only aesthetic breast option. Fat grafting may be considered for selected contour refinement or modest volume goals, but it is limited by donor fat, tissue capacity and how much transferred fat persists.', 'A breast lift addresses nipple position and loose skin rather than simply adding volume. Some patients need a lift, an augmentation, or a combined/staged plan depending on breast position, skin quality and desired change.']
      },
      {
        id: 'cost-quotation',
        heading: 'Breast augmentation cost and quotation in Singapore',
        paragraphs: ['Patients often compare breast augmentation cost in Singapore, but a safe quotation should follow assessment rather than precede it. Cost may vary with implant type, surgical complexity, anaesthesia, facility, investigations, garments, medications, follow-up and whether additional procedures such as lift, fat grafting, revision or asymmetry correction are needed.', 'Advertised starting prices may not reflect the operation that is appropriate for a particular patient. During consultation, patients should ask what is included in the quotation, what would change the cost, how complications or revisions are handled, and whether the proposed plan is medically suitable rather than simply the cheapest or fastest option.']
      },
      {
        id: 'choosing-surgeon',
        heading: 'Choosing a breast augmentation surgeon or clinic in Singapore',
        paragraphs: ['Rather than relying only on before-and-after images, implant brand or promotional claims, patients should look for a clear explanation of specialist training, breast assessment, sizing method, implant-plane choice, incision planning, breast-screening considerations, complication management and long-term follow-up.', 'Dr Sun is a Senior Consultant plastic surgeon in Singapore with aesthetic surgery training and public professional information available on this site. The consultation should still focus on whether the procedure fits the individual patient, what alternatives exist and what limitations or risks must be accepted.']
      },
      {
        id: 'screening-safety',
        heading: 'Breast screening and medical safety before cosmetic surgery',
        paragraphs: ['Elective breast augmentation should not bypass appropriate breast assessment. Patients with breast lumps, nipple discharge, skin changes, strong family history, abnormal imaging or unexplained symptoms may need imaging or breast specialist review before cosmetic surgery is considered.', 'Patients should also understand that implants are medical devices. They may require monitoring, can affect some imaging techniques, and may need future surgery for rupture, capsular contracture, malposition, infection, size change or other concerns.', 'Patients who are specifically worried about systemic symptoms or breast implant illness can read the dedicated evidence guide on breast implant illness in Singapore before consultation. The guide discusses reported symptoms, current uncertainty and why implant removal should not be presented as an assured treatment for systemic symptoms.']
      },
      {
        id: 'pregnancy-breastfeeding',
        heading: 'Future pregnancy and breastfeeding after breast augmentation',
        paragraphs: ['Future pregnancy and breastfeeding goals should be discussed before breast augmentation because breast surgery may affect milk production in some patients. Some women can breastfeed after augmentation and some cannot, so future breastfeeding should not be guaranteed.', 'Pregnancy, breastfeeding, weight change and ageing can also change the breast tissues and cosmetic result over time. Patients planning a future pregnancy should discuss timing, expectations and the possibility that later revision may be considered rather than assuming the result will remain unchanged.']
      },
      {
        id: 'recovery',
        heading: 'Recovery after breast augmentation',
        paragraphs: ['Recovery varies between patients. Swelling, tightness, bruising, temporary altered sensation and implant settling are expected early changes. Patients may need a supportive garment and should follow specific activity instructions.', 'Light daily activity may resume earlier in selected patients, but heavy lifting, strenuous exercise and contact activity should only resume when advised. Breast shape and scars continue to mature over weeks to months.']
      },
      {
        id: 'risks',
        heading: 'Risks and limitations',
        paragraphs: ['Risks include bleeding, infection, haematoma, wound healing problems, visible scars, asymmetry, altered nipple or skin sensation, implant malposition, capsular contracture, implant rupture, rippling, need for revision surgery and anaesthetic risks. Outcomes vary and cannot be promised in advance.', 'Patients should seek medical advice promptly after surgery if they develop rapidly increasing swelling, severe one-sided pain, fever, spreading redness, shortness of breath, chest pain, fainting or sudden deterioration.']
      },
      {
        id: 'questions',
        heading: 'Questions to ask before breast augmentation',
        items: ['Is my goal mainly volume increase, upper-pole fullness, symmetry, shape or correction of postpartum change?', 'What implant dimensions fit my breast base width and soft-tissue coverage?', 'Would implants, fat grafting, a breast lift or a staged plan best match my anatomy?', 'Do I need breast imaging or specialist review before elective surgery?', 'Where will the scar be and how may it mature?', 'What implant-specific risks and long-term follow-up should I understand?', 'What written implant information and device records will I receive to keep for future follow-up?', 'How might future pregnancy or breastfeeding goals affect timing and planning?']
      }
    ],
    faqs: [
      { question: 'What is the difference between breast augmentation and breast implants?', answer: 'Breast augmentation is the procedure. Breast implants are one method used to increase breast volume. Selected patients may also discuss fat grafting, breast lift or other aesthetic breast options depending on anatomy and goals.' },
      { question: 'How is breast implant placement chosen?', answer: 'Breast implant placement depends on soft-tissue coverage, chest wall shape, existing breast volume, implant dimensions, lifestyle and revision considerations. Commonly discussed planes include subglandular, subfascial, submuscular and dual-plane approaches, each with trade-offs.' },
      { question: 'Are Motiva implants the best option for everyone?', answer: 'No single implant brand or model is best for every patient. Motiva implants may be discussed during consultation, but implant choice should be based on anatomy, tissue quality, implant dimensions, safety considerations, surgeon judgement and patient goals.' },
      { question: 'Can breast augmentation correct sagging?', answer: 'Implants may improve selected mild volume-related deflation, but significant sagging or low nipple position often requires discussion of a breast lift rather than implant alone.' },
      { question: 'Do breast implants need to be replaced every 10 years?', answer: 'Not automatically. Implants are not lifetime devices for every patient, but replacement is usually based on symptoms, imaging findings, implant problems, patient preference or revision needs rather than a fixed date alone.' },
      { question: 'Can breast augmentation be planned for rapid recovery?', answer: 'Selected primary breast augmentation patients may be suitable for rapid recovery principles, but this is not assured for every patient. Recovery depends on anatomy, implant choice, surgical plan, anaesthesia recovery and individual healing.' },
      { question: 'What happens during breast augmentation surgery in Singapore?', answer: 'Breast augmentation surgery usually involves placing an implant through a planned incision into a pocket selected for the patient’s anatomy. Consultation should cover implant dimensions, placement plane, incision position, breast screening, anaesthesia, recovery instructions, long-term implant monitoring and risks such as bleeding, infection, capsular contracture, rupture or revision surgery.' },
      { question: 'What should I ask before a breast augmentation procedure in Singapore?', answer: 'Useful questions include how implant size is selected, whether the plan fits your breast base width and tissue thickness, implant plane and incision options, breast-screening needs, expected recovery, long-term implant monitoring and what complications would require urgent review.' },
      { question: 'How much does breast augmentation cost in Singapore?', answer: 'Cost varies with implant type, surgical complexity, anaesthesia, facility, investigations, medications, garments, follow-up and whether lift, fat grafting, revision or asymmetry correction is needed. A meaningful quotation should follow assessment because the safest plan may differ between patients.' },
      { question: 'How should I choose a breast augmentation surgeon in Singapore?', answer: 'Useful comparison points include recognised specialist training, a measurement-based sizing process, discussion of implant plane and incision options, breast-screening considerations, complication management, long-term implant follow-up and whether alternatives such as lift, fat grafting or no surgery are explained clearly.' },
      { question: 'How are Motiva breast augmentation decisions made?', answer: 'Motiva implants may be discussed during breast augmentation planning, but the decision should still be measurement-based. Breast base width, tissue thickness, implant dimensions, projection, desired shape, safety considerations and long-term follow-up all matter more than choosing an implant by brand name alone.' },
      { question: 'Can I breastfeed after breast augmentation?', answer: 'Some women can breastfeed after breast augmentation and some cannot. Breast surgery may affect milk production, so future breastfeeding cannot be guaranteed. Patients who plan future pregnancy or breastfeeding should discuss this during consultation before choosing an implant, incision and surgical plan.' },
      { question: 'Will breast augmentation affect breast screening?', answer: 'Breast implants can affect imaging technique and should be disclosed to screening providers. Patients with symptoms, family history or abnormal imaging may need assessment before elective cosmetic surgery.' }
    ]
  },

  'breast-aesthetic-surgery-singapore': {
    slug: 'breast-aesthetic-surgery-singapore',
    modifiedIso: '2026-10-14',
    title: 'Breast Augmentation & Aesthetic Breast Surgery in Singapore',
    eyebrow: 'Breast aesthetic surgery',
    lead: 'A detailed guide to breast augmentation, 24-hour rapid recovery principles, lift, reduction and asymmetry correction in Singapore, including planning, screening considerations, recovery and risks.',
    description: 'Detailed patient information on breast augmentation and aesthetic breast surgery in Singapore, including implants, 24-hour rapid recovery principles, lift, reduction, asymmetry correction, consultation and risks.',
    keywords: ['breast aesthetic surgery Singapore', 'breast augmentation Singapore', '24 hour rapid recovery breast augmentation Singapore', 'rapid recovery breast augmentation Singapore', 'breast lift Singapore', 'breast reduction Singapore', 'breast implant Singapore', 'breast asymmetry surgery Singapore'],
    heroImage: { src: '/images/aesthetic-ai/breast-aesthetic.jpg', alt: 'Editorial-style image representing breast aesthetic surgery consultation and planning', caption: 'Illustrative image for patient education; not a before-and-after result.' },
    backHref: '/aesthetic-surgery',
    backLabel: 'Back to aesthetic surgery',
    intro: [
      'Breast aesthetic surgery includes procedures that change breast size, shape, position or symmetry. Common operations include breast augmentation, breast lift, breast reduction and correction of asymmetry.',
      'The right operation depends on the patient’s anatomy, skin quality, breast volume, nipple position, chest wall shape, personal goals and health factors. Some patients need a single procedure, while others may need a combined or staged plan.',
      'Planning should be medically careful as well as aesthetic. Breast symptoms, family history, previous imaging, pregnancy plans, breastfeeding goals and long-term follow-up all matter when choosing an operation.'
    ],
    sections: [
      {
        id: 'options',
        heading: 'Common breast aesthetic surgery options',
        paragraphs: ['Different breast procedures address different concerns. A consultation helps identify which option matches the anatomy and goals.'],
        comparison: {
          caption: 'Breast concerns and the procedures that may be discussed after assessment',
          columns: ['Concern identified at assessment', 'Procedure that may be discussed', 'Important planning point'],
          rows: [
            { label: 'Increase or restore breast volume', values: ['Breast augmentation with an implant or selected fat grafting', 'The suitable option and achievable change depend on measurements, tissue quality and safety considerations.'] },
            { label: 'Drooping or low nipple position', values: ['Breast lift, with or without augmentation', 'Adding volume alone may not adequately address position or loose skin.'] },
            { label: 'Heavy or symptomatic breasts', values: ['Breast reduction', 'Scars, sensation changes and breastfeeding considerations should be discussed carefully.'] },
            { label: 'Differences in size, fold, nipple position or shape', values: ['Asymmetry correction using a tailored or staged plan', 'Different procedures may be needed on each side, and perfect symmetry is not realistic.'] },
            { label: 'Previous breast surgery with a new concern', values: ['Revision assessment', 'The plan depends on the previous operation, current anatomy, symptoms and long-term goals.'] }
          ]
        }
      },
      {
        id: 'assessment',
        heading: 'Assessment and planning',
        paragraphs: ['Assessment includes breast measurements, skin and soft-tissue evaluation, nipple-areola position, chest wall shape, previous scars and discussion of pregnancy, breastfeeding, weight changes and screening history.', 'Patients may be advised to complete age-appropriate breast screening or specialist breast assessment before elective surgery where clinically indicated. This is especially important when there are breast symptoms, family history or imaging concerns.']
      },
      {
        id: 'augmentation',
        heading: 'Breast augmentation planning',
        paragraphs: ['Breast augmentation is not only a question of implant size. Planning includes base width, soft-tissue thickness, chest wall shape, nipple position, desired upper-pole fullness, cleavage goals and how the breast may age over time.', 'Implant selection may involve discussion of shape, projection, surface, placement plane and incision. The plan should avoid choosing a size that exceeds what the tissues can safely support.']
      },
      {
        id: 'rapid-recovery-augmentation',
        heading: '24-hour rapid recovery breast augmentation',
        paragraphs: ['For selected breast augmentation patients, Dr Sun may discuss a 24-hour rapid recovery approach based on principles taught by Dr William Adams, from whom Dr Sun learnt directly during aesthetic breast surgery training.', 'The concept combines careful tissue handling, precise implant-pocket planning, bloodless dissection where possible, appropriate implant selection and a strict post-surgery activity protocol. The aim is to reduce unnecessary downtime while still respecting surgical safety and individual healing.', 'Under this type of protocol, suitable patients may be encouraged to move early, use their arms in a controlled way, go out for dinner on the same day, and wash their hair on the same night. These examples are not fixed recovery expectations for every patient; they depend on the operation performed, anaesthesia recovery, pain control, bleeding risk, patient confidence and the surgeon’s specific instructions.', 'Patients should follow the prescribed recovery protocol closely and seek medical advice promptly for concerning symptoms such as increasing pain, marked swelling, fever, spreading redness, shortness of breath or sudden deterioration.']
      },
      {
        id: 'lift-reduction',
        heading: 'Breast lift and breast reduction',
        paragraphs: ['A breast lift addresses drooping by reshaping the breast and repositioning the nipple-areola complex. It may be considered when breast volume is adequate but position and skin envelope are the main concerns.', 'Breast reduction removes breast tissue and skin to reduce size and weight. It may be considered for heavy breasts, discomfort, posture symptoms, skin irritation or proportion concerns. Scars, sensation changes and breastfeeding considerations should be discussed carefully.']
      },
      {
        id: 'asymmetry',
        heading: 'Breast asymmetry and combined procedures',
        paragraphs: ['Most patients have some natural breast asymmetry. Surgery may improve selected differences in volume, fold height, nipple position or breast shape, but perfect symmetry is not realistic.', 'Asymmetry correction may require different procedures on each side, such as augmentation on one side, reduction or lift on the other, or staged surgery. This should be explained clearly before surgery.']
      },
      {
        id: 'singapore-consultation',
        heading: 'Breast aesthetic surgery consultation in Singapore',
        paragraphs: ['A breast aesthetic consultation should be more detailed than choosing an implant size. Planning includes breast measurements, soft-tissue thickness, chest wall shape, nipple position, desired proportions, lifestyle, future pregnancy considerations and breast-screening history.', 'In Singapore, patients may also be balancing discretion, downtime, work commitments and family responsibilities. These practical factors should be discussed alongside surgical safety, scars, implant choices, revision possibilities and long-term follow-up.']
      },
      {
        id: 'screening',
        heading: 'Breast screening and medical safety',
        paragraphs: ['Elective breast aesthetic surgery should not bypass appropriate medical assessment. Patients with breast lumps, nipple discharge, skin changes, strong family history, abnormal imaging or unexplained symptoms may need breast specialist review or imaging before cosmetic surgery is considered.', 'Patients should keep future breast screening in mind. Implants and previous surgery can affect imaging technique and follow-up, so long-term communication with screening providers is important.']
      },
      {
        id: 'implants',
        heading: 'Implants, fat grafting and trade-offs',
        paragraphs: ['Implants can increase breast volume and shape, but involve implant-specific considerations such as capsular contracture, implant visibility, rupture, malposition, infection and possible future revision surgery.', 'Fat grafting uses the patient’s own fat and may be useful in selected circumstances, but the amount of reliable volume increase is limited and some transferred fat may not persist. It may be more suitable for contour refinement than large-volume enlargement.']
      },
      {
        id: 'recovery',
        heading: 'Recovery after breast aesthetic surgery',
        paragraphs: ['Recovery depends on the operation performed. Swelling, bruising, tightness, temporary altered sensation and scar maturation are expected after surgery. Activity restrictions, supportive garments and follow-up vary by procedure.', 'For selected breast augmentation cases using a rapid recovery protocol, early controlled arm movement and return to light daily activities may be encouraged rather than prolonged immobilisation. This is different from recovery after a lift, reduction, combined procedure or more complex revision, where restrictions may be more conservative.', 'Patients should avoid judging the final shape too early. Implants, scars and breast tissues may settle over weeks to months. Revision decisions, if needed, are usually considered only after adequate healing unless there is an urgent complication.']
      },
      {
        id: 'risks',
        heading: 'Risks and limitations',
        paragraphs: ['Risks include bleeding, infection, wound healing problems, scarring, asymmetry, altered nipple or skin sensation, implant-related problems, fat grafting changes, inability to breastfeed in some situations, need for future surgery and anaesthetic risks. Outcomes vary and cannot be promised in advance.', 'Implants are medical devices and may require monitoring or future surgery. Breast tissues also change with ageing, weight change, pregnancy and hormonal factors.']
      },
      {
        id: 'questions',
        heading: 'Questions to ask before breast aesthetic surgery',
        items: ['Which operation matches my anatomy: augmentation, lift, reduction, asymmetry correction or a combination?', 'Do I need breast imaging or specialist review before elective surgery?', 'Where will the scars be and how may they mature?', 'What are the implant-specific risks and long-term follow-up needs?', 'How might pregnancy, breastfeeding or weight change affect the result?', 'What revision risks should I understand before proceeding?']
      }
    ],
    faqs: [
      { question: 'Is breast augmentation always done with implants?', answer: 'Not always. Implants are a common option for volume increase, while fat grafting may be considered in selected patients. Each has different limitations and risks.' },
      { question: 'What is 24-hour rapid recovery breast augmentation?', answer: 'It refers to a selected-patient breast augmentation protocol based on careful surgical technique and structured early recovery instructions. Dr Sun learnt these principles directly from Dr William Adams. Some suitable patients may be able to go out for dinner on the day of surgery and wash their hair that night, but this is not assured and depends on the surgical plan, anaesthetic recovery, symptoms and individual circumstances.' },
      { question: 'Can a breast lift be combined with implants?', answer: 'Sometimes. A lift and implant can be combined when both breast position and volume need to be addressed, but this may increase complexity and requires careful planning.' },
      { question: 'Do I need breast screening before cosmetic breast surgery?', answer: 'Some patients may need age-appropriate screening, imaging or breast specialist review before elective surgery, especially if there are symptoms, family history or previous imaging concerns.' },
      { question: 'Will scars disappear?', answer: 'No surgical scar disappears completely. Scars usually mature over months and vary depending on the procedure, skin type, wound healing and individual biology.' },
      { question: 'Will implants need to be replaced in the future?', answer: 'Not every implant requires replacement at a fixed time, but implants are not lifetime devices for every patient. Monitoring and possible future surgery should be discussed before augmentation.' }
    ]
  },
  'asian-rhinoplasty-singapore': {
    slug: 'asian-rhinoplasty-singapore',
    modifiedIso: '2026-10-13',
    title: 'Rhinoplasty Singapore | Asian Nose Surgery & Rib Cartilage',
    eyebrow: 'Asian rhinoplasty',
    lead: 'A detailed guide to Asian rhinoplasty in Singapore, including nasal bridge and tip planning, structural support, rib cartilage considerations, recovery and risks.',
    description: 'Rhinoplasty Singapore guide: Asian nose surgery consultation, bridge and tip planning, rib cartilage, revision rhinoplasty, cost factors, recovery, risks and limits.',
    keywords: ['Asian rhinoplasty Singapore', 'rhinoplasty Singapore', 'rib cartilage rhinoplasty Singapore', 'nose surgery Singapore', 'structural rhinoplasty Singapore'],
    heroImage: { src: '/images/aesthetic-ai/asian-rhinoplasty.jpg', alt: 'Editorial-style image representing Asian rhinoplasty consultation and facial profile planning', caption: 'Illustrative image for patient education; individual anatomy and outcomes vary.' },
    backHref: '/aesthetic-surgery',
    backLabel: 'Back to aesthetic surgery',
    intro: [
      'Asian rhinoplasty is nose reshaping surgery planned around the anatomy and goals commonly seen in Asian patients, including nasal bridge height, tip projection, tip definition, nostril shape and facial balance.',
      'In many Asian noses, the septal cartilage inside the nose is not thick or strong enough to provide major support for augmentation rhinoplasty. That is why rib cartilage is often preferred when stronger framework is needed — it can support nasal height, projection, tip definition and long-term structural stability.',
      'Not every patient needs rib cartilage or a large structural operation. The plan should be tailored to the patient’s anatomy, skin thickness, existing cartilage support, previous surgery, airway symptoms and goals.'
    ],
    sections: [
      {
        id: 'who-this-is-for',
        heading: 'Rhinoplasty in Singapore: who this page is for',
        paragraphs: ['This guide is for patients who want to understand how the nose is assessed before deciding whether surgery is appropriate.', 'The useful starting point is not a preferred implant or technique. Consultation should clarify bridge height, tip projection, nostril shape, airway symptoms, skin thickness, previous fillers or surgery, and whether the patient’s goals can be met safely.']
      },
      {
        id: 'assessment',
        heading: 'Assessment for Asian rhinoplasty',
        paragraphs: ['Assessment includes facial proportions, nasal bridge height, tip support, nostril shape, septal deviation, airway symptoms, skin thickness and previous fillers or surgery.', 'Photographs and clinical examination help determine whether the concern is primarily bridge height, tip projection, nostril shape, asymmetry, breathing, revision issues or a combination of factors. A careful plan should balance appearance with nasal function and long-term support.'],
        image: {
          src: '/images/rhinoplasty/asian-rhinoplasty-assessment-map.svg',
          alt: 'Asian rhinoplasty consultation assessment map covering facial balance, bridge height and contour, tip and nostril shape, skin and cartilage support, breathing and septum, and previous fillers or surgery',
          caption: 'Consultation assessment map. These factors are reviewed together before deciding whether surgery is appropriate or how it may be planned; the diagram does not recommend a procedure or predict an outcome.',
          width: 1200,
          height: 760
        }
      },
      {
        id: 'singapore-asian-nose',
        heading: 'Asian rhinoplasty planning in Singapore',
        paragraphs: ['Patients considering rhinoplasty in Singapore often seek bridge refinement, tip projection, nostril balance or revision after fillers, implants or previous surgery. Asian rhinoplasty planning should consider the patient’s ethnic anatomy, skin thickness, cartilage strength, facial proportions and airway symptoms.', 'A structural plan may be preferred when the nose needs support rather than surface camouflage alone. However, the operation should still be proportionate: not every patient needs rib cartilage, major augmentation or an open approach.']
      },
      {
        id: 'goals',
        heading: 'Common concerns in Asian nose surgery',
        paragraphs: ['The requested change is often described in simple terms, but the surgical issue may involve several structures. Bridge height, radix shape, tip projection, nostril show, alar width, columella support and nasal airway should be assessed together.'],
        items: ['low or underprojected bridge', 'poor tip projection or definition', 'wide or flared nostrils', 'short nose appearance or poor support', 'asymmetry after previous surgery or fillers', 'airway concerns from septal deviation or structural narrowing']
      },
      {
        id: 'structural',
        heading: 'Structural rhinoplasty and cartilage support',
        paragraphs: ['Structural rhinoplasty uses cartilage framework to support the nose rather than relying only on surface augmentation. Cartilage sources may include septal cartilage, ear cartilage or rib cartilage depending on the required support.', 'In many Asian noses, septal cartilage may be limited in amount or strength for major augmentation. Rib cartilage can provide stronger material when substantial bridge, tip or revision support is needed. It also adds a donor-site incision, chest-wall discomfort and a small risk of donor-site issues, so the decision should be made carefully.']
      },
      {
        id: 'materials',
        heading: 'Rhinoplasty without an implant: cartilage grafts and other options',
        paragraphs: ['Some rhinoplasty plans use implants, some use the patient’s own cartilage and some use a combination. A rhinoplasty without a nasal implant may therefore be possible in selected patients, but no single material is suitable for every anatomy or intended change. The discussion should include previous treatments, desired degree of change, infection risk, long-term support and revision considerations.', 'Rib cartilage may be considered when stronger structural support is needed for nasal height, projection, tip definition or revision surgery. Ear cartilage may be useful for selected contour or support needs, but it is usually softer and more curved. Septal cartilage can be useful when available, particularly for internal support and septal correction.'],
        comparison: {
          caption: 'Materials that may be discussed during rhinoplasty planning — not a ranking of options',
          columns: ['Option', 'What it is', 'Planning consideration'],
          rows: [
            {
              label: 'Septal cartilage',
              values: ['The patient’s own cartilage from inside the nose.', 'Can be useful for internal support and septal correction when enough suitable cartilage is available.']
            },
            {
              label: 'Ear cartilage',
              values: ['The patient’s own cartilage from the ear.', 'May suit selected contour or support needs; it is usually softer and more curved than rib cartilage.']
            },
            {
              label: 'Rib cartilage',
              values: ['The patient’s own cartilage from the chest wall.', 'Can provide stronger structural support, but adds a donor-site incision and separate recovery.']
            },
            {
              label: 'Nasal implant',
              values: ['A manufactured implant used in selected augmentation plans.', 'Requires discussion of infection risk, long-term support and revision considerations.']
            }
          ]
        }
      },
      {
        id: 'revision-fillers',
        heading: 'Revision rhinoplasty and previous fillers',
        paragraphs: ['Revision rhinoplasty can be more complex because previous surgery, implants, grafts, scar tissue or filler can alter normal planes and blood supply. The limits of safe change may be different from a first-time operation.', 'Patients who have had nose fillers should disclose the product used, timing and any complications. Filler history can affect surgical planning, even if the filler is no longer obvious on the surface.']
      },
      {
        id: 'cost-quotation',
        heading: 'Rhinoplasty cost and quotation in Singapore',
        paragraphs: ['Rhinoplasty cost in Singapore varies because the operation may range from limited refinement to structural rhinoplasty, rib-cartilage harvest, airway/septal work or revision surgery. Anaesthesia, facility, graft material, donor-site needs, investigations, follow-up and complexity all affect quotation.', 'A safe quotation should follow assessment. Patients should ask what is included, whether rib cartilage or revision work changes the plan, how breathing concerns are handled and what follow-up is expected.']
      },
      {
        id: 'choosing-surgeon',
        heading: 'Choosing a rhinoplasty surgeon in Singapore',
        paragraphs: ['Useful comparison points include recognised plastic surgery training, experience with Asian nasal anatomy, ability to discuss both appearance and airway function, graft/implant options, revision limits, realistic recovery and complication management.', 'Patients should be cautious of plans that focus only on bridge height or a standardised “look” without explaining tip support, skin thickness, long-term structural stability and risks.']
      },
      {
        id: 'procedure',
        heading: 'Surgical planning and technique',
        paragraphs: ['Rhinoplasty may be performed through open or closed approaches depending on the goals and anatomy. The operation may involve bridge augmentation, tip grafting, septal correction, nostril refinement or revision of previous implants or grafts.', 'The safest plan is not simply the most dramatic change. Aesthetic goals must be balanced with nasal skin, long-term support, airway function and realistic healing.']
      },
      {
        id: 'recovery',
        heading: 'Recovery after rhinoplasty',
        paragraphs: ['Swelling, bruising, nasal blockage, tip firmness and numbness can occur after rhinoplasty. A splint or taping may be used early. Most swelling improves gradually, but tip definition can continue to refine over many months.', 'Rib cartilage harvest, when used, adds a separate donor-site recovery. Patients should avoid trauma to the nose during healing and follow specific instructions on exercise, glasses, wound care and follow-up.']
      },
      {
        id: 'risks',
        heading: 'Risks and limitations',
        paragraphs: ['Risks include bleeding, infection, scarring, asymmetry, contour irregularity, graft warping or visibility, implant or graft problems, breathing changes, altered sensation, donor-site scar if cartilage is harvested, and need for revision surgery. Perfect symmetry is not realistic.', 'A rhinoplasty result also depends on skin thickness and healing biology. Thick skin, scar tissue and previous procedures can limit how much definition is visible even when the underlying framework is changed.']
      },
      {
        id: 'questions',
        heading: 'Questions to ask before rhinoplasty',
        items: ['Is my goal mainly bridge height, tip projection, nostril refinement, airway improvement or revision?', 'What graft or implant material is being considered, and why?', 'Is rib cartilage needed in my case, or are other options reasonable?', 'How will the plan protect nasal breathing and long-term support?', 'What donor-site scar or recovery should I expect if rib cartilage is used?', 'What are the limits created by my skin thickness or previous procedures?']
      }
    ],
    faqs: [
      { question: 'Do all Asian rhinoplasty patients need rib cartilage?', answer: 'No. Rib cartilage is considered when stronger structural support is needed. Some patients may be suitable for other cartilage sources, implants, limited grafting or a different approach.' },
      { question: 'Why is rib cartilage often discussed in Asian rhinoplasty?', answer: 'In many Asian noses, septal cartilage may not provide enough strength or quantity for major augmentation. Rib cartilage can provide a stronger framework for height, projection, tip definition and support when those goals are appropriate.' },
      { question: 'Can rhinoplasty improve breathing?', answer: 'If there is septal deviation or structural airway obstruction, functional correction may be discussed. Cosmetic rhinoplasty alone is not the same as airway surgery.' },
      { question: 'What happens during an Asian rhinoplasty consultation?', answer: 'Consultation usually includes facial analysis, nasal airway symptoms, skin thickness, bridge and tip support, nostril shape, previous surgery or filler history, photographs and discussion of whether grafts, implants, septal correction or a more limited plan are appropriate.' },
      { question: 'How much does rhinoplasty cost in Singapore?', answer: 'Cost varies with whether the plan is primary or revision rhinoplasty, the degree of structural work, whether rib cartilage or septal/airway correction is needed, anaesthesia, facility and follow-up. A meaningful quotation should follow examination and surgical planning.' },
      { question: 'How should I choose a rhinoplasty surgeon in Singapore?', answer: 'Look for recognised plastic surgery training, clear explanation of Asian nasal anatomy, bridge and tip support, airway assessment, graft or implant options, revision limits, recovery, risks and how complications are managed.' },
      { question: 'Is an implant or cartilage better for Asian rhinoplasty?', answer: 'There is no single best material for every patient. Implants, septal cartilage, ear cartilage and rib cartilage each have different roles, benefits and risks. The safer choice depends on anatomy, desired change, skin thickness, infection risk, previous surgery and the need for structural support.' },
      { question: 'Can rhinoplasty be done without a nasal implant?', answer: 'Yes, selected rhinoplasty plans may use the patient’s own septal, ear or rib cartilage without a nasal implant. Suitability depends on the intended change, available cartilage, skin thickness, previous treatment and the support the nose needs; an implant-free plan is not automatically the right plan for every patient.' },
      { question: 'How long does swelling last?', answer: 'Early swelling improves over weeks, but nasal tip swelling and refinement can take months. Revision cases and thicker skin may take longer.' },
      { question: 'Is revision rhinoplasty more complex?', answer: 'Often yes. Scar tissue, previous implants, fillers, grafts and altered anatomy can make revision surgery more complex and may limit what can be safely changed.' }
    ]
  },

  'rib-rhinoplasty-singapore': {
    slug: 'rib-rhinoplasty-singapore',
    modifiedIso: '2026-11-14',
    title: 'Rhinoplasty Singapore | Rib Cartilage & Asian Nose Surgery',
    eyebrow: 'Rib rhinoplasty',
    lead: 'A patient guide to rib cartilage rhinoplasty in Singapore, including when rib cartilage may be considered, Asian nose surgery planning, donor-site scar, recovery, risks and alternatives.',
    description: 'Rib rhinoplasty Singapore guide: rib cartilage nose surgery for Asian rhinoplasty, bridge and tip support, revision rhinoplasty, donor-site scar, cost factors, recovery and risks.',
    keywords: ['rib rhinoplasty Singapore', 'rib cartilage rhinoplasty Singapore', 'Asian rhinoplasty Singapore', 'rhinoplasty Singapore', 'revision rhinoplasty Singapore', 'nose surgery Singapore', 'cartilage rhinoplasty Singapore'],
    heroImage: { src: '/images/aesthetic-ai/rib-rhinoplasty-consultation.webp', alt: 'Patient and clinician reviewing nose profile and rib donor-site planning during a rhinoplasty consultation', caption: 'AI-generated editorial illustration of rib-rhinoplasty consultation planning; not a patient or treatment result.' },
    backHref: '/aesthetic-surgery',
    backLabel: 'Back to aesthetic surgery',
    intro: [
      'Rhinoplasty, sometimes searched as nose surgery or a nose job, changes selected nasal shape or support after assessment of the bridge, tip, skin thickness, septum, airway symptoms and facial proportions. Rib rhinoplasty refers to rhinoplasty where rib cartilage is considered as a graft material for nasal support or augmentation.',
      'Not every rhinoplasty patient needs rib cartilage. Some patients may be better suited to septal cartilage, ear cartilage, implant-based bridge augmentation, limited refinement, non-surgical management or no surgery.',
      'The decision depends on nasal anatomy, skin thickness, bridge and tip goals, airway symptoms, previous surgery or fillers, donor-site considerations and the patient’s tolerance for scars and recovery.'
    ],
    sections: [
      {
        id: 'who-this-is-for',
        heading: 'Rib rhinoplasty in Singapore: who this page is for',
        paragraphs: ['This guide explains why different graft or implant materials may be discussed during rhinoplasty planning.', 'The key question is not whether rib cartilage is “better”. The consultation should ask what needs to be changed, whether the nose needs stronger structural support, whether simpler options are adequate, and whether donor-site risks are acceptable.']
      },
      {
        id: 'who-may-suit-rhinoplasty',
        heading: 'Who may be suitable for rhinoplasty or nose surgery?',
        paragraphs: ['Suitability depends on examination rather than a single photograph or desired style. A consultation should clarify whether the concern is bridge height, tip support, nostril shape, asymmetry, breathing, previous surgery, filler history or a combination.', 'Some patients may be advised to consider non-surgical management, a smaller procedure, revision planning, staged treatment or no surgery if the risks outweigh the likely benefit.'],
        items: ['patients with a specific bridge, tip, nostril or contour concern that can be assessed clinically', 'patients with realistic expectations about swelling, asymmetry, scars and revision risk', 'revision patients who understand that scar tissue and previous implants or fillers may limit safe change', 'patients willing to compare septal cartilage, ear cartilage, implant-based planning and rib cartilage rather than assuming one material is always best']
      },
      {
        id: 'when-rib-cartilage-is-discussed',
        heading: 'When rib cartilage may be discussed',
        paragraphs: ['Rib cartilage may be considered when septal or ear cartilage is insufficient for the planned change, when stronger support is needed, or when revision surgery has altered the available tissue.'],
        items: ['low nasal bridge with a need for substantial structural augmentation', 'tip projection or support requiring stronger graft material', 'revision rhinoplasty after previous implant, graft or filler history', 'selected cases where septal cartilage is limited', 'patients who understand donor-site scar and recovery trade-offs']
      },
      {
        id: 'alternatives',
        heading: 'Alternatives to rib cartilage rhinoplasty',
        image: {
          src: '/images/rhinoplasty/rib-cartilage-silicone-nasal-implant.webp',
          alt: 'Educational illustration of rib cartilage on the left and a silicone nasal implant on the right, on a green surgical drape',
          caption: 'Educational illustration: rib cartilage (left) and a silicone nasal implant (right). These materials have different roles, benefits and risks; suitability is assessed individually. The illustration does not show a treatment result or compare dimensions to scale.',
          width: 1536,
          height: 1024
        },
        paragraphs: ['Alternatives may include septal cartilage, ear cartilage, implant-based planning, combined materials, a more limited rhinoplasty or no surgery. Each option has different strengths, risks and limitations.', 'A patient with modest goals may not need rib cartilage. Conversely, a patient needing stronger support may not get a stable result from a smaller graft source.']
      },
      {
        id: 'consultation',
        heading: 'Consultation and planning for Asian rib rhinoplasty',
        paragraphs: ['Assessment includes facial proportions, nasal bridge, nasal tip support, nostril shape, skin thickness, septum, airway symptoms, previous fillers or surgery, photographs and discussion of graft or implant options.', 'The appointment pathway is assessment-led: define the nasal concern first, then decide whether septal cartilage, ear cartilage, implant-based planning, rib cartilage, limited refinement, revision surgery or no procedure is most appropriate.', 'If your own rib cartilage is being considered, discuss the donor site as well as the nose. Taking cartilage from the rib creates a chest-wall scar and can cause discomfort, contour changes or other donor-site issues.', 'Previous chest surgery does not automatically rule out harvesting rib cartilage. Calcification is an important planning consideration because it can make the cartilage more difficult to prepare. Cadaveric rib cartilage, meaning cartilage from a donor, is another option to discuss during consultation.']
      },
      {
        id: 'revision-planning',
        heading: 'Rib cartilage for revision rhinoplasty: what changes in the plan?',
        paragraphs: ['Start with the concern that matters to you now: the shape of the bridge or tip, breathing, or both. A photograph can help explain an appearance concern, while the examination also looks at nasal support, skin and the airway. Before comparing grafts, ask what needs support and what may be safer to leave alone.', 'Tell the surgeon about previous operations, implants, grafts or fillers. If you know which filler was used, when it was injected or whether there were complications, mention those details. If you are unsure, ask which information would help. Prior treatment and scar tissue can change the anatomy and blood supply. Together with skin thickness, these factors can limit what can safely be changed.', 'Rib cartilage may be discussed if suitable septal or ear cartilage is limited or stronger support is needed. A revision does not automatically require a rib graft. Discuss the proposed change alongside alternatives such as a more limited operation, staged treatment or no surgery. If your own rib is being considered, ask which part of the nose the graft would support and what separate chest recovery would involve.', 'Dr Sun usually considers staged revision when the skin and soft-tissue envelope is compromised, particularly when its blood supply is affected. In this situation, work on the cartilage framework may need to be separated from correction of the covering skin and soft tissues. The plan is individual; this does not mean every revision needs more than one operation.']
      },
      {
        id: 'cost-quotation',
        heading: 'Rib rhinoplasty cost factors in Singapore',
        paragraphs: ['Cost can vary with operative time, whether cartilage needs to be harvested, structural grafting, revision work, anaesthesia, facility, medications and follow-up. Revision cases are often more complex than primary surgery.', 'A quotation should follow assessment and should explain whether rib cartilage is genuinely needed, what alternatives exist, what is included and what factors may change the plan.']
      },
      {
        id: 'recovery',
        heading: 'Recovery after rib cartilage rhinoplasty',
        paragraphs: ['Nasal tip swelling can take months to settle, especially in thicker skin or revision surgery. If cartilage is taken from your own rib, there is also a separate chest donor site to recover from. It may be sore during movement, coughing or deep breathing early on.', 'Patients should follow wound care, activity restrictions and follow-up instructions closely. Final nasal refinement takes time and cannot be judged in the early swelling phase.']
      },
      {
        id: 'risks',
        heading: 'Risks and limitations',
        paragraphs: ['Risks include bleeding, infection, scarring, asymmetry, warping or resorption of cartilage, contour irregularity, airway symptoms, altered sensation, unsatisfactory appearance, need for revision surgery, and donor-site pain or scar concerns.', 'Rib rhinoplasty cannot guarantee a specific nose shape, perfect symmetry or a permanent unchanged result. Scar tissue, previous surgery, fillers and skin thickness can limit what is safely achievable.']
      },
      {
        id: 'questions',
        heading: 'Questions to ask before rib rhinoplasty',
        items: ['Is the priority appearance, breathing or both, and what does the examination show needs support?', 'What limits do my previous treatments place on the changes I want?', 'Why consider rib cartilage in my case, and what are the realistic alternatives, including no surgery?', 'Where would the proposed graft come from? If it is my own rib, what should I know about the chest scar and recovery?', 'What might make a smaller change or staged treatment worth discussing?', 'What would make another revision more likely?', 'What does the quote include and what could change it?']
      }
    ],
    faqs: [
      { question: 'What is rib rhinoplasty?', answer: 'Rib rhinoplasty is nose surgery where rib cartilage is used as graft material for selected bridge, tip or structural support needs. It is sometimes discussed in Asian rhinoplasty and revision rhinoplasty.' },
      { question: 'Do all Asian rhinoplasty patients need rib cartilage?', answer: 'No. Some patients may be suitable for septal cartilage, ear cartilage, implant-based planning, limited refinement or no surgery. Rib cartilage is considered when stronger or larger-volume structural support is needed.' },
      { question: 'Is rib cartilage better than an implant?', answer: 'There is no single better option for every patient. Rib cartilage and implants have different roles, benefits and risks. The choice depends on anatomy, goals, skin thickness, infection risk, revision history and the need for structural support.' },
      { question: 'How much does rib rhinoplasty cost in Singapore?', answer: 'Cost varies with primary versus revision surgery, complexity, whether cartilage needs to be harvested, anaesthesia, facility and follow-up. A quotation should follow assessment and should explain whether rib cartilage is necessary.' },
      { question: 'Will there be a rib scar?', answer: 'If cartilage is taken from your own rib, the chest-wall incision leaves a scar. Discuss scar length, position and maturation during consultation.' },
      { question: 'Is revision rhinoplasty with rib cartilage more complex?', answer: 'Often yes. Previous surgery, implants, fillers, grafts and scar tissue can alter anatomy and blood supply, making revision planning more complex and sometimes limiting what can be safely changed.' }
    ]
  },

  'face-neck-lift-singapore': {
    slug: 'face-neck-lift-singapore',
    modifiedIso: '2026-10-16',
    title: 'Facelift & Neck Lift Singapore | Face Lift Surgery',
    eyebrow: 'Face and neck lift',
    lead: 'A detailed guide to face lift and neck lift surgery in Singapore, including suitability, facial analysis, scars, recovery, risks and non-surgical alternatives.',
    description: 'Facelift / face lift and neck lift Singapore guide: lower face, jowls, jawline, neck laxity, consultation, cost factors, recovery, scars, risks and limits.',
    keywords: ['face lift Singapore', 'neck lift Singapore', 'facelift Singapore', 'lower face lift Singapore', 'jowl surgery Singapore', 'neck tightening surgery Singapore'],
    heroImage: { src: '/images/aesthetic-ai/face-neck-lift.jpg', alt: 'Editorial-style image representing face and neck lift consultation and ageing changes', caption: 'Illustrative image for patient education; not a treatment result.' },
    backHref: '/aesthetic-surgery',
    backLabel: 'Back to aesthetic surgery',
    intro: [
      'Face and neck lift surgery addresses selected age-related changes in the lower face, jawline and neck. It may improve laxity of deeper tissues and skin, but it does not stop ageing or create a standardised appearance.',
      'Modern planning focuses on facial balance, skin quality, tissue descent, neck anatomy and natural-looking proportions. The most appropriate approach varies between patients and should be based on examination rather than a package label.',
      'Some patients benefit from surgery, while others may be better served by non-surgical treatments, skin treatments, volume restoration or no procedure. A consultation should clarify which concern is actually driving the visible change.'
    ],
    sections: [
      {
        id: 'who-this-is-for',
        heading: 'Facelift in Singapore: who this page is for',
        paragraphs: ['This page is intended for patients who want to understand whether the visible concern is skin laxity, deeper tissue descent, jowls, neck bands, volume loss or skin quality before choosing treatment.', 'The right plan may be a face lift, neck lift, combined procedure, non-surgical treatment, staged treatment or no procedure. A consultation should make that selection process clear rather than presenting facelift as the answer for every ageing concern.']
      },
      {
        id: 'suitability',
        heading: 'Who may be suitable for a face and neck lift?',
        paragraphs: ['Face and neck lift surgery may be considered when there is lower-face laxity, jowling, neck skin laxity, platysmal banding or loss of jawline definition. Suitability depends on anatomy, skin quality, medical fitness and expectations.', 'The operation is usually less appropriate when the main concern is fine skin texture, pigmentation, early volume loss or mild laxity that may be better addressed by non-surgical or skin-focused treatments.']
      },
      {
        id: 'assessment',
        heading: 'Consultation and facial analysis',
        paragraphs: ['Consultation includes assessment of the face, jawline, neck, skin quality, hairline, scars, facial asymmetry and previous treatments. Medical history, smoking status and medications are important for safety planning.', 'A careful plan distinguishes between skin laxity, deeper tissue descent, fat distribution, volume loss, platysmal bands and skin-surface changes because these require different treatments. Photographs may be used for documentation and planning.']
      },
      {
        id: 'singapore-options',
        heading: 'Face lift, neck lift and non-surgical options in Singapore',
        paragraphs: ['Patients often compare face and neck lift surgery with injectables, thread lifting, lasers or device-based skin tightening. These options are not interchangeable. Non-surgical treatments may help selected texture, volume or mild laxity concerns, while surgery is considered when tissue laxity and neck contour changes are more significant.', 'A consultation should define the main problem before choosing treatment. This helps avoid repeated minor treatments for a concern that is fundamentally surgical, while also avoiding surgery when a smaller or non-surgical approach is more appropriate.']
      },
      {
        id: 'neck-lift-decision',
        heading: 'Neck lift, lower face lift, liposuction or non-surgical tightening?',
        paragraphs: ['A useful consultation separates the main visible issue before choosing treatment. Isolated fat fullness under the chin, loose neck skin, platysmal bands, jowls, jawline descent and skin-surface ageing can look similar online but may need different plans.', 'Neck liposuction may help selected patients whose main concern is fat fullness and whose skin tone is favourable. A neck lift is considered when loose skin, bands or deeper neck contour issues are more important. A lower face lift is usually discussed when jawline descent and jowls contribute to the concern. Non-surgical tightening or skin treatments may be more suitable when laxity is mild or the main issue is texture rather than tissue descent.'],
        image: {
          src: '/images/face-neck-lift-assessment-map.svg',
          alt: 'Side-profile consultation map marking the lower eyelid and cheek, jawline, under-chin area and neck as separate concerns to assess before choosing a procedure',
          caption: 'A patient-question map for consultation: lower-eyelid or volume concerns, jawline descent, under-chin fullness and neck laxity can look related but require separate assessment. This is an educational schematic, not a patient photograph or treatment result.',
          width: 1200,
          height: 760
        }
      },
      {
        id: 'anatomy',
        heading: 'What a face and neck lift can and cannot address',
        paragraphs: ['A face and neck lift may improve selected lower-face and neck contour concerns by repositioning deeper tissues and redraping skin. It does not change every sign of facial ageing.', 'Skin pigmentation, fine lines, acne scarring, eyelid heaviness, brow position and midface volume loss may need different treatments or no treatment depending on the patient’s goals. Combining procedures can be considered in selected patients but increases planning complexity and recovery.'],
        items: ['jowls and jawline soft-tissue descent', 'neck laxity or platysmal banding in selected cases', 'skin excess that cannot be corrected by devices alone', 'selected neck contour concerns where surgery is appropriate']
      },
      {
        id: 'procedure',
        heading: 'Surgical approach and scar planning',
        paragraphs: ['A face and neck lift may involve incisions around the ear and hairline, lifting and repositioning of deeper tissues, neck contouring and skin redraping. The exact technique depends on anatomy and goals.', 'Scar placement is planned around hairline, ear anatomy and the direction of tissue movement. Scars usually mature over months and are positioned to reduce visibility where possible, but no surgical scar disappears completely.'],
        image: {
          src: '/images/face-neck-lift-scar-planning-zones.svg',
          alt: 'Facelift consultation diagram highlighting broad scar-planning zones around the hairline and ear, with notes that exact placement varies and scars mature over time',
          caption: 'Broad scar-planning zones around the hairline and ear. Exact placement varies with anatomy and technique; scars mature over months and do not disappear completely. This simplified schematic is not an incision plan.',
          width: 1400,
          height: 900
        }
      },
      {
        id: 'cost-quotation',
        heading: 'Facelift and neck lift cost factors in Singapore',
        paragraphs: ['Facelift or neck lift cost in Singapore depends on the surgical plan, whether the lower face, neck or both are treated, anaesthesia, facility, operation complexity, medications, dressings, follow-up and whether other procedures are combined.', 'A quotation should follow facial and neck assessment. Patients should ask what areas are included, where scars are planned, what recovery support is expected, and whether non-surgical or smaller options are more appropriate for their concern.']
      },
      {
        id: 'choosing-surgeon',
        heading: 'Choosing a facelift or neck lift surgeon in Singapore',
        paragraphs: ['Useful comparison points include recognised plastic surgery training, facial-anatomy assessment, explanation of surgical versus non-surgical limits, scar planning, recovery support, complication management and realistic discussion of continued ageing.', 'Patients should avoid judging suitability from marketing terms alone. The consultation should explain which ageing components surgery may improve and which concerns may need skin, eyelid, brow, volume or no treatment instead.']
      },
      {
        id: 'recovery',
        heading: 'Recovery after face and neck lift',
        paragraphs: ['Bruising, swelling, tightness, numbness and scar maturation are expected after surgery. Patients usually need time away from strenuous activity and should follow wound-care instructions closely.', 'Early swelling and bruising improve gradually, but final refinement takes time. Numbness, firmness and scar redness may continue to change over months. Patients should avoid judging the final result too early.']
      },
      {
        id: 'safety',
        heading: 'Safety and medical planning',
        paragraphs: ['Safety planning includes review of blood pressure, bleeding risk, smoking or nicotine exposure, diabetes, medications, supplements and previous procedures. Some patients may need optimisation before elective surgery.', 'Patients should seek prompt medical attention after surgery if they develop rapidly increasing swelling, severe pain, shortness of breath, fever, spreading redness, wound concerns, facial weakness or sudden deterioration.']
      },
      {
        id: 'risks',
        heading: 'Risks and limitations',
        paragraphs: ['Risks include bleeding, haematoma, infection, wound healing problems, visible scars, altered sensation, hairline changes, asymmetry, facial nerve weakness, skin loss, prolonged swelling, contour irregularity and need for revision surgery.', 'Outcomes vary and continued ageing occurs. Surgery cannot assure symmetry, a particular degree of tightening or a permanent result.']
      },
      {
        id: 'questions',
        heading: 'Questions to ask before face and neck lift surgery',
        items: ['Is my main concern skin laxity, deeper tissue descent, neck bands, volume loss or skin quality?', 'Which concerns are likely to improve with surgery and which may not?', 'Where will the scars be placed and how will they mature?', 'What downtime and activity restrictions should I expect?', 'Would a non-surgical treatment, smaller procedure or no treatment be more appropriate?', 'What complications should prompt urgent medical attention?']
      }
    ],
    faqs: [
      { question: 'Is a face lift the same as skin tightening?', answer: 'No. A face lift may address deeper tissue laxity as well as skin redraping. Skin quality, pigmentation and surface texture may require separate treatments.' },
      { question: 'Will a face lift change how I look?', answer: 'The aim is usually refreshed facial contour rather than a different identity. The degree of change depends on anatomy, technique and healing.' },
      { question: 'Can non-surgical treatments replace surgery?', answer: 'Non-surgical treatments can help selected concerns, but they cannot reproduce the tissue repositioning and skin redraping of surgery in patients with significant laxity.' },
      { question: 'Where are face lift scars placed?', answer: 'Scar placement depends on the technique and anatomy, but incisions are commonly planned around the ear and hairline. Scars mature over months and do not disappear completely.' },
      { question: 'What is the difference between a face lift and a neck lift?', answer: 'A face lift mainly addresses lower-face and jawline soft-tissue descent, while a neck lift focuses on neck laxity, platysmal bands or neck contour. Many patients need both areas assessed together because jawline and neck ageing often overlap.' },
      { question: 'How much does a facelift cost in Singapore?', answer: 'Cost varies with whether the plan involves the lower face, neck or both, anaesthesia, facility, complexity, dressings, medications, follow-up and any combined procedures. A meaningful quotation should follow clinical assessment rather than package comparison alone.' },
      { question: 'How should I choose a facelift surgeon in Singapore?', answer: 'Useful points include recognised plastic surgery training, careful lower-face and neck assessment, explanation of surgical versus non-surgical limits, scar planning, recovery support, risk discussion and how complications are managed.' },
      { question: 'Who is not a good candidate for face and neck lift surgery?', answer: 'Patients with unstable medical conditions, active smoking or nicotine use, unrealistic expectations, mainly skin-surface concerns, or concerns better treated non-surgically may not be suitable until risk factors and goals are clarified.' },
      { question: 'How long is recovery after a face and neck lift?', answer: 'Recovery varies. Bruising, swelling, tightness and numbness are common early changes, while scar maturation and final contour refinement continue over months.' },
      { question: 'Can a neck lift be done without a face lift?', answer: 'Sometimes. The decision depends on whether the main concern is isolated to the neck or also involves the jawline and lower face. A consultation is needed to assess this properly.' }
    ]
  },
  'lasers-injectables-singapore': {
    slug: 'lasers-injectables-singapore',
    modifiedIso: '2026-10-15',
    title: 'Lasers and Injectables in Singapore',
    eyebrow: 'Lasers and injectables',
    lead: 'Patient information on aesthetic lasers, botulinum toxin, fillers, skin quality treatments, safety and risks.',
    description: 'Patient information on lasers and injectables in Singapore, including consultation, treatment planning, safety, recovery and risks.',
    keywords: ['lasers injectables Singapore', 'aesthetic laser Singapore', 'botulinum toxin filler Singapore'],
    heroImage: { src: '/images/aesthetic-ai/lasers-injectables.jpg', alt: 'Editorial-style image representing lasers and injectables consultation in Singapore', caption: 'Illustrative image for patient education; not a treatment result.' },
    backHref: '/aesthetic-surgery',
    backLabel: 'Back to aesthetic surgery',
    intro: [
      'Lasers and injectables are non-surgical or minimally invasive treatments used for selected skin, contour and ageing-related concerns. They include energy-based devices, botulinum toxin, dermal fillers and other skin-quality treatments.',
      'Although these treatments are common, they are still medical procedures with risks. Careful assessment, appropriate indications and anatomical knowledge are important for safety.',
      'A treatment plan should be individualised rather than based on trends or a fixed package.',
      'If you reached this page while searching for “LVA laser treatment”, note that LVA / LVB for lymphedema is not a laser procedure. It is a supermicrosurgical lymphovenous bypass operation assessed separately from aesthetic laser treatments.'
    ],
    sections: [
      { id: 'options', heading: 'Common treatment categories', paragraphs: ['Treatment categories vary by concern and device or product used. LVA / LVB for lymphedema is not part of this aesthetic laser category; it is a lymphatic microsurgery pathway with different assessment, imaging and recovery considerations.'], items: ['laser or light-based treatment for pigmentation, redness, texture or scars in selected cases', 'botulinum toxin for selected dynamic wrinkles or muscle-related concerns', 'dermal fillers for selected volume or contour concerns', 'skin-quality treatments such as biostimulators or hydration-focused injectables where appropriate', 'combination plans when several concerns are present'] },
      { id: 'assessment', heading: 'Consultation and skin assessment', paragraphs: ['Assessment includes skin type, pigmentation tendency, medical history, previous treatments, medications, allergies, pregnancy status where relevant and the specific concern being treated.', 'Patients should disclose previous fillers, skin reactions, cold sores, keloid tendency and any autoimmune or bleeding issues.'] },
      { id: 'safety', heading: 'Safety considerations', paragraphs: ['Injectables require detailed anatomical knowledge. Filler complications, although uncommon, can be serious and may include vascular compromise. Laser settings must be selected with skin type and pigmentation risk in mind.', 'Treatment should be delayed or avoided when the indication is unclear, expectations are unrealistic or medical factors increase risk.'] },
      { id: 'recovery', heading: 'Recovery and aftercare', paragraphs: ['Recovery varies by treatment. Redness, swelling, bruising, tenderness, pigmentation changes or temporary skin sensitivity may occur. Some laser treatments require sun avoidance and skincare modification.', 'Patients should receive clear instructions about aftercare and warning signs that need prompt medical attention.'] },
      { id: 'risks', heading: 'Risks and limitations', paragraphs: ['Risks include bruising, swelling, infection, allergic reaction, nodules, asymmetry, overcorrection, undercorrection, pigment change, burns, scarring, vascular compromise with fillers and need for further treatment. Results are variable and not permanent.'] }
    ],
    faqs: [
      { question: 'Are injectables low-risk because they are non-surgical?', answer: 'No. Injectables are medical procedures and can have complications. Safe treatment depends on anatomy, indication, product choice and technique.' },
      { question: 'Can lasers treat all pigmentation?', answer: 'No. Pigmentation has different causes. Some pigment can worsen if the diagnosis or settings are inappropriate, especially in darker Asian skin types.' },
      { question: 'How often are treatments needed?', answer: 'This depends on the treatment type, indication, dose, device, skin response and patient goals. Maintenance should be discussed individually.' }
    ]
  },
  'fat-grafting-singapore': {
    slug: 'fat-grafting-singapore',
    modifiedIso: '2026-10-14',
    title: 'Fat Grafting in Singapore',
    eyebrow: 'Fat grafting',
    lead: 'Patient information on fat transfer for contour refinement, reconstructive and aesthetic uses, recovery and risks.',
    description: 'Patient information on fat grafting and fat transfer in Singapore, including indications, consultation, recovery, limitations and risks.',
    keywords: ['fat grafting Singapore', 'fat transfer Singapore', 'autologous fat grafting Singapore'],
    heroImage: { src: '/images/aesthetic-ai/fat-grafting.jpg', alt: 'Editorial-style image representing facial fat grafting and volume restoration planning', caption: 'Illustrative image for patient education; not a treatment result.' },
    backHref: '/aesthetic-surgery',
    backLabel: 'Back to aesthetic surgery',
    intro: [
      'Fat grafting, also called fat transfer, uses a patient’s own fat to improve selected contour, volume or soft-tissue quality concerns. Fat is usually harvested with liposuction, processed and placed into the target area in small amounts.',
      'Fat grafting may be used in aesthetic surgery, reconstructive surgery or revision surgery. It is not a fully predictable volume replacement method because some transferred fat may not survive.',
      'The plan depends on donor-site availability, tissue quality, the recipient area, previous surgery or radiotherapy and realistic goals.'
    ],
    sections: [
      {
        id: 'uses',
        heading: 'Where fat grafting may be used',
        paragraphs: ['Fat grafting can be considered for selected contour or soft-tissue concerns. The target area and the donor site both need assessment because the same procedure has different roles and limits in the face, breast, scar and body.'],
        items: ['facial volume restoration or contour refinement', 'breast contour refinement in selected aesthetic or reconstructive cases', 'softening selected contour irregularities after surgery or trauma', 'scar or radiotherapy-related tissue quality concerns in selected cases', 'small-volume body contour refinement'],
        comparison: {
          caption: 'How common fat-grafting discussions differ by treatment goal',
          columns: ['Main concern', 'What may be discussed', 'Important limitation'],
          rows: [
            { label: 'Facial volume or contour', values: ['Selected facial fat transfer', 'Assessment should separate volume loss from tissue descent and skin changes; fat grafting does not address every facial-ageing concern.'] },
            { label: 'Breast contour refinement', values: ['Selected aesthetic or reconstructive fat grafting', 'Fat survival varies, and fat grafting usually cannot match the predictable large-volume change of an implant.'] },
            { label: 'Scar or tissue-quality concern', values: ['Selected fat grafting after surgery, trauma or radiotherapy', 'Previous treatment, tissue quality, scars and circulation affect whether fat grafting is appropriate.'] },
            { label: 'Small-volume body refinement', values: ['Fat harvest with liposuction and transfer to the planned area', 'Recovery involves both donor and recipient sites, and donor-site contour issues can occur.'] }
          ]
        }
      },
      { id: 'assessment', heading: 'Assessment and planning', paragraphs: ['Consultation includes assessment of both donor and recipient areas. The surgeon considers how much fat can safely be harvested, how much is needed, tissue quality, scars, circulation and whether staged treatment may be required.', 'Patients should understand that fat grafting is biological. Fat survival varies and overfilling or aggressive placement can increase complications.'] },
      { id: 'procedure', heading: 'How fat grafting is performed', paragraphs: ['Fat is harvested using liposuction through small incisions. It is then prepared and injected carefully into the target area in small parcels to encourage blood supply from surrounding tissues.', 'The approach differs depending on whether the goal is facial contouring, breast refinement, scar softening or reconstruction.'] },
      { id: 'cost-quotation', heading: 'Fat grafting cost and quotation factors in Singapore', paragraphs: ['Fat grafting cost in Singapore can vary with the donor and recipient areas, the amount of fat required, the number of areas treated, anaesthesia, facility, whether staged treatment may be needed, medications and follow-up.', 'A quotation should follow assessment of both sites. Patients should ask what is included, what may change the plan and whether the proposed volume or contour goal may require more than one procedure.'] },
      { id: 'recovery', heading: 'Recovery after fat grafting', paragraphs: ['Recovery involves both donor and recipient sites. Bruising, swelling, tenderness, numbness and firmness can occur. Compression may be used for donor areas, depending on the plan.', 'Some early volume is swelling and some transferred fat may resorb. Final assessment takes time and staged procedures may be discussed for selected patients.'] },
      { id: 'risks', heading: 'Risks and limitations', paragraphs: ['Risks include bleeding, infection, fat necrosis, oil cysts, calcification, contour irregularity, asymmetry, undercorrection, overcorrection, scarring, donor-site contour issues and need for further procedures. Fat grafting cannot assure a specific volume or long-term result.'] },
      { id: 'questions', heading: 'Questions to ask before fat grafting', items: ['What concern is fat grafting intended to address in my case?', 'Which donor and recipient areas need assessment?', 'How much volume change is realistic, and could staged treatment be needed?', 'What recovery should I expect at both the donor and recipient sites?', 'What alternatives should I compare for the same concern?', 'What is included in the quotation and follow-up plan?'] }
    ],
    faqs: [
      { question: 'Does all transferred fat survive?', answer: 'No. Some fat may be reabsorbed. Survival varies depending on technique, tissue quality, recipient blood supply and individual healing.' },
      { question: 'Can fat grafting replace implants?', answer: 'Sometimes fat grafting can provide modest volume or contour refinement, but it usually cannot match the predictable large-volume change of an implant.' },
      { question: 'Is fat grafting permanent?', answer: 'Fat that survives may persist, but volume can change with weight change, ageing and individual biology. Results vary between individuals.' },
      { question: 'How much does fat grafting cost in Singapore?', answer: 'Cost varies with the donor and recipient areas, the amount of fat required, the number of areas treated, anaesthesia, facility, medications, follow-up and whether staged treatment may be needed. A meaningful quotation should follow assessment of both sites.' }
    ]
  },
  'thread-lifting-singapore': {
    slug: 'thread-lifting-singapore',
    modifiedIso: '2026-10-14',
    title: 'Thread Lifting in Singapore',
    eyebrow: 'Thread lifting',
    lead: 'Patient information on thread lifting, face thread lift treatment, patient selection, expected limitations, recovery and risks.',
    description: 'Patient information on thread lifting in Singapore, including face thread lift suitability, dissolvable threads, consultation, recovery, risks and how it compares with surgery.',
    keywords: ['thread lift Singapore', 'thread lifting Singapore', 'face thread lift Singapore', 'face thread lift treatment Singapore', 'dissolvable thread lift', 'non surgical face lift Singapore'],
    heroImage: { src: '/images/aesthetic-ai/thread-lifting.jpg', alt: 'Editorial-style image representing thread lifting and facial rejuvenation consultation', caption: 'Illustrative image for patient education; not a treatment result.' },
    backHref: '/aesthetic-surgery',
    backLabel: 'Back to aesthetic surgery',
    intro: [
      'Thread lifting is a minimally invasive procedure that uses absorbable or dissolvable threads placed under the skin to provide selected lifting or support effects. It is sometimes considered for mild facial laxity, cheek or jawline support, or contour concerns.',
      'Thread lifting is not the same as a surgical face lift. It cannot remove significant loose skin or reposition deeper tissues to the same degree as surgery.',
      'Careful patient selection is important. The procedure may be unsuitable when laxity is advanced, expectations are unrealistic or tissue quality is not favourable.'
    ],
    sections: [
      { id: 'suitability', heading: 'Who may be suitable for face thread lift treatment?', paragraphs: ['Thread lifting may be considered for selected patients with mild soft-tissue descent who want a limited, non-surgical approach and understand the limitations. It is not a substitute for face and neck lift surgery when laxity is significant.', 'Common discussion areas include the cheeks, jawline, jowls and lower face. Suitability depends on facial anatomy, tissue heaviness, skin quality, asymmetry and whether a non-surgical thread lift can realistically address the patient’s concern.'] },
      { id: 'assessment', heading: 'Consultation and planning', paragraphs: ['Assessment includes facial anatomy, skin thickness, tissue heaviness, asymmetry, previous fillers or procedures and the patient’s goals. A safe plan considers thread type, vector, entry points and potential alternatives.', 'Some patients are better treated with skin-quality procedures, injectables, surgery or no procedure.'] },
      { id: 'procedure', heading: 'How dissolvable thread lifting is performed', paragraphs: ['Threads are inserted under local anaesthesia or other anaesthetic arrangements depending on the plan. They are positioned to create selected support or lifting vectors.', 'The degree of visible change is usually more limited than surgery. Overcorrection, dimpling or asymmetry may occur early and requires follow-up.'] },
      { id: 'recovery', heading: 'Recovery after thread lifting', paragraphs: ['Bruising, swelling, tenderness, tightness, dimpling or irregularity can occur after treatment. Patients may be advised to avoid vigorous facial massage, dental procedures, heavy exercise or wide mouth opening for a period of time.', 'The timeline varies depending on thread type, number of threads and individual healing.'] },
      { id: 'risks', heading: 'Risks and limitations', paragraphs: ['Risks include bruising, swelling, infection, thread visibility, dimpling, asymmetry, discomfort, thread extrusion, nerve irritation, unsatisfactory result and need for removal or further treatment. Effects are not permanent and outcomes vary.'] }
    ],
    faqs: [
      { question: 'Is thread lifting a replacement for a face lift?', answer: 'No. Thread lifting may help selected mild concerns, but it cannot reproduce the deeper tissue repositioning and skin redraping of surgery.' },
      { question: 'How long does a thread lift last?', answer: 'Duration varies depending on thread type, tissue quality, facial movement and ageing. It should not be viewed as permanent.' },
      { question: 'What is face thread lift treatment in Singapore?', answer: 'Face thread lift treatment uses absorbable or dissolvable threads placed under the skin to provide selected support for mild facial laxity, often around the cheeks, jawline or lower face. Suitability depends on anatomy, tissue heaviness, skin quality, expectations and whether surgery or another option would be more appropriate.' },
      { question: 'Can thread lifting be combined with other treatments?', answer: 'Sometimes, but sequencing and safety need to be planned carefully, especially if fillers, lasers or surgery are also being considered.' },
      { question: 'Who is not suitable for a face thread lift?', answer: 'Thread lifting may be unsuitable when facial laxity is advanced, skin is very thin or heavy, expectations are unrealistic, infection risk is increased, or surgery would be a more appropriate option. A consultation is needed to assess this.' }
    ]
  },
  'lower-limb-reconstruction-singapore': {
    slug: 'lower-limb-reconstruction-singapore',
    modifiedIso: '2026-10-15',
    title: 'Lower Limb Reconstruction in Singapore',
    eyebrow: 'Lower limb reconstruction',
    lead: 'Patient information on reconstruction for lower limb wounds, trauma, infection, cancer defects and complex soft-tissue problems.',
    description: 'Patient information on lower limb reconstruction in Singapore, including wound assessment, flap reconstruction, recovery, risks and multidisciplinary planning.',
    keywords: ['lower limb reconstruction Singapore', 'leg reconstruction Singapore', 'flap reconstruction leg Singapore'],
    backHref: '/reconstructive-surgery',
    backLabel: 'Back to reconstructive surgery',
    intro: [
      'Lower limb reconstruction addresses complex wounds or defects of the leg, ankle or foot after trauma, infection, cancer surgery, diabetic complications or previous surgery.',
      'The aim is to provide stable soft-tissue coverage, protect exposed structures and support function where possible. Reconstruction may involve skin grafts, local flaps, regional flaps or microsurgical free flaps.',
      'Planning often requires coordination with orthopaedic, vascular, infectious disease, rehabilitation or wound-care teams depending on the cause and severity of the problem.'
    ],
    sections: [
      { id: 'indications', heading: 'When lower limb reconstruction may be needed', paragraphs: ['Reconstruction may be considered when a wound cannot heal safely with dressings alone or when important structures need coverage.'], items: ['open fractures or traumatic soft-tissue loss', 'exposed bone, tendon, metalwork or vessels', 'infection-related wounds after debridement', 'cancer or tumour excision defects', 'diabetic or vascular-related wounds in selected cases after optimisation', 'unstable scars or chronic wounds'] },
      {
        id: 'assessment',
        heading: 'Assessment and multidisciplinary planning',
        paragraphs: ['Assessment includes wound cause, blood supply, sensation, infection control, bone stability, tendon function, patient mobility, diabetes control, smoking status and rehabilitation needs.', 'Vascular assessment is especially important. A technically good flap may still fail if blood supply, infection or pressure issues are not addressed.'],
        comparison: {
          caption: 'Questions to prepare for a lower-limb reconstruction consultation',
          columns: ['Planning area', 'What assessment considers', 'Question to discuss'],
          rows: [
            { label: 'Wound and coverage', values: ['Wound cause, defect size and location, exposed structures and infection control.', 'What needs coverage, and which reconstructive options are being considered?'] },
            { label: 'Blood supply and health', values: ['Blood supply, diabetes control, smoking status and other patient factors.', 'What needs assessment or optimisation before a reconstruction plan can be made?'] },
            { label: 'Function', values: ['Bone stability, tendon function, sensation and mobility.', 'How does the original injury affect the goals and limits of reconstruction?'] },
            { label: 'Rehabilitation', values: ['Wound care, restricted weight-bearing, physiotherapy and staged return to walking.', 'What restrictions and rehabilitation support would apply to my individual plan?'] }
          ]
        }
      },
      { id: 'options', heading: 'Reconstructive options', paragraphs: ['Options range from skin grafting to complex flap reconstruction. Local tissue may be used when suitable. Free flap reconstruction transfers tissue from another body area and reconnects its blood vessels using microsurgery.', 'The simplest safe option that provides durable coverage is usually preferred. The choice depends on defect size, location, exposed structures, blood supply and patient factors.'] },
      { id: 'recovery', heading: 'Recovery and rehabilitation', paragraphs: ['Recovery may involve hospital monitoring, wound care, elevation, restricted weight-bearing, splints, physiotherapy and staged return to walking. The timeline depends on the injury, reconstruction type and associated bone or tendon problems.', 'Long-term outcomes depend not only on the flap but also on nerve, tendon, bone, joint and vascular recovery.'] },
      { id: 'risks', heading: 'Risks and limitations', paragraphs: ['Risks include bleeding, infection, wound breakdown, flap or graft loss, donor-site problems, scarring, stiffness, pain, altered sensation, prolonged rehabilitation, need for further surgery and amputation in severe cases. Outcomes vary with injury severity and medical factors.'] }
    ],
    faqs: [
      { question: 'What is a free flap for leg reconstruction?', answer: 'A free flap transfers tissue from another body area to the leg and reconnects its blood vessels using microsurgery to provide soft-tissue coverage.' },
      { question: 'Is reconstruction always possible?', answer: 'Not always. Blood supply, infection, general health, wound severity and limb function all affect whether reconstruction is suitable.' },
      { question: 'Will leg reconstruction restore normal function?', answer: 'The goal is stable coverage and best possible function, but function depends on the original injury, bone, joints, nerves, tendons and rehabilitation.' }
    ]
  },
  'head-neck-reconstruction-singapore': {
    slug: 'head-neck-reconstruction-singapore',
    modifiedIso: '2026-10-16',
    title: 'Head and Neck Reconstruction in Singapore',
    eyebrow: 'Head and neck reconstruction',
    lead: 'Patient information on reconstruction after head and neck cancer, trauma or complex facial defects.',
    description: 'Patient information on head and neck reconstruction in Singapore, including flap reconstruction, microsurgery, recovery, risks and multidisciplinary planning.',
    keywords: ['head neck reconstruction Singapore', 'facial reconstruction Singapore', 'microsurgical reconstruction Singapore'],
    backHref: '/reconstructive-surgery',
    backLabel: 'Back to reconstructive surgery',
    intro: [
      'Head and neck reconstruction restores form and function after cancer surgery, trauma, infection or complex facial defects. It may involve skin, soft tissue, bone, nerve or lining reconstruction depending on the defect.',
      'Reconstruction in this region must consider appearance, speech, swallowing, breathing, facial movement, oral function and future cancer treatment where relevant.',
      'Planning is usually multidisciplinary, involving head and neck surgeons, oncologists, speech therapists, dietitians, dentists, rehabilitation teams and plastic surgeons as needed.'
    ],
    sections: [
      { id: 'indications', heading: 'When reconstruction may be needed', paragraphs: ['Head and neck reconstruction may be considered after removal of tumours, traumatic tissue loss, complex infection, facial wounds, burns or previous surgery complications.'], items: ['skin and soft-tissue defects of the face or scalp', 'oral cavity, tongue, jaw or throat defects after cancer surgery', 'facial trauma with tissue loss', 'exposed bone, tendon, vessels or hardware', 'scar contracture or contour deformity after previous treatment'] },
      {
        id: 'planning',
        heading: 'Functional and aesthetic planning',
        paragraphs: ['The plan depends on the location and tissues involved. For example, reconstruction of the mouth must consider speech and swallowing, while scalp or facial reconstruction must consider durable coverage and visible contour.', 'When cancer treatment is involved, reconstruction should support safe tumour clearance, timely recovery and coordination with radiotherapy or other treatments.'],
        image: {
          src: '/images/reconstructive-tiles/head-neck-planning-map.svg',
          alt: 'Planning map: defect and tissues, function and appearance, and cancer treatment when relevant inform an individual reconstructive plan and rehabilitation.',
          caption: 'Educational overview of the planning topics explained on this page. This is not a procedure-selection guide or a fixed treatment sequence; individual assessment and team coordination are needed.',
          width: 640,
          height: 1420
        }
      },
      { id: 'options', heading: 'Reconstructive options', paragraphs: ['Options may include local flaps, skin grafts, regional flaps or microsurgical free flaps. Some defects require tissue with skin, muscle, fascia or bone. The best option depends on defect needs and patient factors.', 'Microsurgical reconstruction may be needed for larger or three-dimensional defects where local tissue is insufficient.'] },
      { id: 'recovery', heading: 'Recovery and rehabilitation', paragraphs: ['Recovery varies widely. Patients may need wound care, flap monitoring, swallowing or speech therapy, dental planning, nutritional support and staged revisions.', 'Scars and contour changes mature over time. Additional refinements may be considered after healing and after any cancer treatment is completed.'] },
      { id: 'risks', heading: 'Risks and limitations', paragraphs: ['Risks include bleeding, infection, wound breakdown, flap or graft loss, fistula, scarring, contour irregularity, altered sensation, speech or swallowing difficulties, donor-site issues, need for further surgery and cancer-treatment related delays or complications.'] }
    ],
    faqs: [
      { question: 'Why is head and neck reconstruction multidisciplinary?', answer: 'The region affects speech, swallowing, breathing, facial movement and appearance, so several specialist teams may be needed.' },
      { question: 'What is microsurgical free flap reconstruction?', answer: 'It transfers tissue from another body area and reconnects blood vessels under a microscope to reconstruct a complex defect.' },
      { question: 'Can reconstruction be refined later?', answer: 'Often yes. Revision or contour-refinement procedures may be discussed after healing and after any required cancer treatment.' }
    ]
  },
  'child-facial-laceration-plastic-surgeon-singapore': {
    slug: 'child-facial-laceration-plastic-surgeon-singapore',
    modifiedIso: '2026-10-13',
    title: 'Child Facial Laceration Repair in Singapore',
    eyebrow: 'Child facial lacerations',
    lead: 'A parent-focused guide to facial cuts in children, including when plastic surgical assessment may be helpful, deeper structure checks, layered closure, wound-edge eversion, scar care and anaesthesia options.',
    description: 'Child facial laceration repair in Singapore: when a child may need plastic surgical assessment, layered closure, scar care, and local anaesthesia, sedation or general anaesthesia.',
    keywords: ['child facial laceration Singapore', 'kids facial stitches Singapore', 'plastic surgeon for child cut on face', 'child face cut stitches', 'paediatric facial laceration repair Singapore', 'facial laceration plastic surgeon Singapore'],
    heroImage: { src: '/images/child-facial-laceration-assessment.webp', alt: 'Parent beside a child while a clinician assesses a small eyebrow-area facial cut', caption: 'AI-generated editorial illustration of paediatric facial-wound assessment; not a patient or treatment result.' },
    backHref: '/reconstructive-surgery',
    backLabel: 'Back to reconstructive surgery',
    intro: [
      'Facial cuts in children are common after falls, sports injuries, playground accidents, bites or collisions at home. Many small wounds can be safely treated in an emergency department, but some facial lacerations need careful specialist assessment because the face contains delicate muscles, nerves, ducts and important cosmetic landmarks.',
      'A plastic surgeon assesses more than the visible skin gap. The depth of the wound, muscle involvement, sensation, movement, salivary duct injury, eyelid or lip border alignment and contamination all influence how the wound should be cleaned and repaired.',
      'The goal is safe wound management and accurate repair while keeping the child comfortable. Every cut through skin heals with a scar, but appropriate cleaning, layered closure, wound-edge alignment, aftercare and follow-up can help optimise healing.'
    ],
    sections: [
      { id: 'when-to-seek-help', heading: 'When should a child’s facial cut be assessed urgently?', paragraphs: ['Parents should seek prompt medical assessment when the wound is deep, gaping, contaminated, bleeding heavily, caused by a bite, or located near an important facial structure. Timing matters because cleaning, exploration and closure decisions may change as swelling, contamination or infection risk evolves.'], items: ['cuts crossing the lip border, eyelid, eyebrow, nose or ear', 'visible fat, muscle, cartilage, bone or foreign material', 'numbness, facial weakness, drooling or difficulty moving part of the face', 'possible salivary duct injury around the cheek or parotid area', 'animal or human bites, dirty wounds or road-rash injuries', 'heavy bleeding, rapidly increasing swelling or a child who cannot cooperate safely'] },
      { id: 'plastic-surgeon-assessment', heading: 'What does a plastic surgeon assess?', paragraphs: ['Assessment looks at the mechanism of injury, wound depth, tissue loss, contamination, tetanus status and whether important structures may be involved. This helps decide whether the wound can be closed simply or needs more careful exploration and layered repair.', 'Facial lacerations are not always just skin injuries. Depending on the location, the surgeon may check eyelid structures, the lip vermilion border, nose cartilage, facial muscles, sensory nerves, motor nerves, salivary ducts and the direction of relaxed skin tension lines.'], items: ['depth of the cut and whether muscle is divided', 'alignment of facial landmarks such as the lip border or eyelid margin', 'sensation and movement around the wound', 'possible nerve, duct, cartilage or deeper soft-tissue injury', 'contamination, bite risk and whether antibiotics or debridement are needed'] },
      { id: 'muscle-and-function', heading: 'Why muscle repair may matter', paragraphs: ['The muscles of facial expression are small, layered and direction-specific. If a cut passes through muscle, closing only the skin may leave deeper separation, contour irregularity or impaired function.', 'Where appropriate, repairing the muscle layer can help restore the deeper anatomy, reduce dead space and reduce tension on the skin closure. This is especially relevant around the lips, cheek, chin and forehead, where movement and expression can place repeated stress on a healing wound.'] },
      { id: 'layered-closure', heading: 'Layered closure and wound-edge eversion', paragraphs: ['Layered closure means closing the deeper tissues with absorbable sutures before closing the skin. This can reduce tension on the skin edges and support the wound while it heals.', 'For many facial wounds, the skin edges are gently turned outward, or everted, during repair. This may look slightly raised immediately after stitching, but properly everted edges often settle flatter as the wound contracts and matures. If the edges are turned inward, the final scar may become depressed or more noticeable.', 'Good repair also depends on careful tissue handling, accurate alignment, appropriate suture choice and follow-up. Even with meticulous repair, scars vary with injury severity, skin type, tension, infection risk and aftercare.'] },
      { id: 'anaesthesia-options', heading: 'Local anaesthesia, conscious sedation or general anaesthesia?', paragraphs: ['The safest anaesthetic option depends on the child’s age, cooperation, anxiety level, fasting status, medical history, wound location and wound complexity. The aim is not simply to “get the stitches done”, but to clean, assess and repair the wound accurately while keeping the child comfortable and still.', 'Older cooperative children with small, straightforward wounds may be repaired under local anaesthesia. This usually involves numbing the area with an injection, sometimes after topical numbing medicine if appropriate. The injection can be briefly uncomfortable, but the repair itself should not feel sharp pain.', 'Some children are old enough to avoid general anaesthesia but too anxious or distressed for local anaesthesia alone. Conscious sedation may be considered in a monitored setting with trained staff, especially when a wound is sensitive or needs a more precise repair.', 'Younger children, very distressed children or children with deep or complex facial wounds may need general anaesthesia. Being fully asleep can sometimes be the safest way to allow careful cleaning, exploration, muscle repair and accurate alignment of the lip, eyelid, nose or other facial landmarks.'], items: ['local anaesthesia: often suitable for older cooperative children and shorter, simpler repairs', 'conscious sedation: may help anxious children or moderately complex wounds when appropriate monitoring is available', 'general anaesthesia: may be safer for toddlers, very distressed children, deep wounds, multiple-layer repair or injuries involving important structures'] },
      { id: 'common-sites', heading: 'Common facial laceration sites in children', paragraphs: ['Forehead, eyebrow and chin cuts are common after falls. Lip lacerations need careful alignment when they cross the vermilion border, because even a small step can be noticeable. Eyelid wounds may need assessment for margin, tear drainage or deeper structure involvement. Cheek wounds may need consideration of facial nerves or salivary ducts depending on depth and location.'] },
      { id: 'first-aid', heading: 'What parents can do immediately', paragraphs: ['Apply gentle pressure with clean gauze or cloth to control bleeding. If there is obvious dirt on the surface, gentle rinsing may help, but avoid repeatedly probing a deep wound or applying harsh antiseptics into the cut. Cover the wound and seek medical assessment if it is deep, gaping, dirty, caused by a bite or near the eye, lip, nose or ear.'], items: ['keep the child calm and seated if possible', 'apply steady pressure for bleeding', 'bring any information about allergies, medications and tetanus immunisation', 'avoid giving food or drink if sedation or general anaesthesia may be needed, unless advised by the treating team'] },
      { id: 'scar-care', heading: 'Scar care after stitches', paragraphs: ['Scar care begins after the wound has sealed and the treating team confirms it is safe. Follow-up may include wound checks, suture removal timing, silicone gel or sheets, sun protection and massage when appropriate. Parents should watch for increasing redness, swelling, discharge, fever, wound opening or worsening pain.', 'Scar maturation takes months. Early redness or firmness does not necessarily represent the final scar. Later scar treatments or revision can be discussed if a mature scar remains raised, widened, tethered, painful or poorly aligned.'] },
      { id: 'limits', heading: 'Risks and limitations', paragraphs: ['Risks include infection, bleeding, wound breakdown, visible scarring, hypertrophic or keloid scar, altered sensation, contour irregularity, retained foreign body, need for revision, anaesthetic risks and functional impairment depending on injury severity. No repair can guarantee an invisible scar.', 'This page provides general information for parents and does not replace urgent clinical assessment for a child with a facial wound. The appropriate repair method and anaesthetic plan should be individualised by the treating team.'] }
    ],
    faqs: [
      { question: 'Does my child need a plastic surgeon for stitches on the face?', answer: 'Not every facial cut needs a plastic surgeon. Specialist assessment may be helpful for deep, gaping or contaminated wounds, cuts crossing the lip or eyelid, injuries near important structures, or wounds where layered repair and precise alignment are important.' },
      { question: 'Will my child need to be put to sleep for facial stitches?', answer: 'Some older cooperative children can have repair under local anaesthesia. Anxious children may need monitored sedation. Very young or distressed children, or wounds needing careful layered repair, may be safer under general anaesthesia.' },
      { question: 'Why is layered closure important?', answer: 'Layered closure repairs deeper tissues first so that the skin is not carrying all the tension. This can support healing, reduce dead space and help the skin edges align more accurately.' },
      { question: 'Will a facial cut leave a scar?', answer: 'Any cut through the skin heals with a scar. Careful cleaning, accurate repair, wound-edge eversion, follow-up and scar care can help optimise the scar, but outcomes vary.' },
      { question: 'What should parents do before going to hospital?', answer: 'Apply gentle pressure, cover the wound with clean gauze, avoid repeated probing, bring allergy and tetanus information, and avoid food or drink if sedation or general anaesthesia may be required unless advised otherwise.' }
    ]
  },

  'facial-laceration-repair-singapore': {
    slug: 'facial-laceration-repair-singapore',
    modifiedIso: '2026-10-14',
    title: 'Facial Laceration Repair Singapore | Face Cuts & Stitches',
    eyebrow: 'Facial laceration repair',
    lead: 'A practical guide to cuts on the face in Singapore, including when a facial laceration needs urgent assessment, layered closure, wound-edge eversion, scar care and when plastic surgical repair may be helpful.',
    description: 'Facial laceration repair in Singapore: when cuts on the face need stitches, plastic surgical assessment, layered closure, scar care and urgent medical attention.',
    keywords: ['facial laceration repair Singapore', 'cuts on face Singapore', 'cut on face stitches Singapore', 'face cut plastic surgeon Singapore', 'facial stitches Singapore', 'laceration care Singapore', 'facial injury plastic surgeon Singapore', 'child facial laceration Singapore'],
    heroImage: { src: '/images/reconstructive-tiles/trauma-lacerations.jpg', alt: 'Illustrative image representing facial laceration repair and scar care in Singapore', caption: 'Illustrative image for patient education; not a treatment result.' },
    backHref: '/reconstructive-surgery',
    backLabel: 'Back to reconstructive surgery',
    intro: [
      'A cut on the face can be worrying because facial wounds affect appearance, expression and important structures such as the eyelids, lips, nose, facial muscles, nerves and salivary ducts. Some small cuts can be cleaned and closed simply, while deeper or poorly aligned facial lacerations need more careful assessment.',
      'Facial laceration repair is not only about “putting stitches in”. A careful repair considers wound depth, contamination, tissue loss, landmark alignment, deeper muscle injury, skin tension and aftercare. Every cut through skin heals with a scar, but timely cleaning, layered closure, accurate alignment and scar care may help optimise healing.',
      'This page explains when to seek urgent help for cuts on the face, what a plastic surgeon checks, how layered closure and wound-edge eversion work, and what patients or parents can do before and after repair.'
    ],
    sections: [
      { id: 'urgent-assessment', heading: 'When does a cut on the face need urgent assessment?', paragraphs: ['Seek prompt medical attention if the wound is deep, gaping, dirty, bleeding heavily, caused by a bite, or close to an important facial landmark. Timing matters because cleaning, exploration and closure decisions may change if swelling, contamination or infection develops.'], items: ['cuts crossing the lip border, eyelid margin, eyebrow, nose or ear', 'visible fat, muscle, cartilage, bone or foreign material', 'numbness, facial weakness, drooling or difficulty moving part of the face', 'possible salivary duct injury around the cheek', 'animal or human bites, road-rash injuries or dirty wounds', 'heavy bleeding, rapidly increasing swelling or a child who cannot cooperate safely'] },
      { id: 'plastic-surgeon-role', heading: 'What does a plastic surgeon look for in facial laceration repair?', paragraphs: ['The assessment looks beyond the visible skin gap. The surgeon considers how the injury happened, how deep the cut is, whether important structures may be injured, how much contamination is present, and whether the wound can be closed safely at that time.', 'Facial wounds may involve small muscles of expression, sensory nerves, motor nerves, salivary ducts, eyelid structures, nose cartilage or the lip vermilion border. Missing these issues can affect function, contour or final scar position.'], items: ['depth of the wound and whether muscle is divided', 'alignment of facial landmarks such as the lip border or eyelid', 'sensation and movement around the wound', 'contamination, bite risk and whether debridement or antibiotics are needed', 'whether local anaesthesia, sedation or general anaesthesia is safer'] },
      { id: 'layered-closure', heading: 'Layered closure and wound-edge eversion', paragraphs: ['Layered closure means deeper tissues are repaired first with absorbable sutures before the skin is closed. This can reduce tension on the skin edges, close dead space and support the wound during healing.', 'Wound-edge eversion means gently turning the skin edges slightly outward during closure. The wound may look a little raised immediately after repair, but properly everted edges often settle flatter as contraction and scar maturation occur. Edges that turn inward can leave a depressed or more visible scar.', 'Good repair also depends on cleaning, tissue handling, suture choice, tension control and follow-up. No technique can guarantee an invisible scar, and outcomes vary with wound severity, infection risk, skin type and aftercare.'] },
      { id: 'children', heading: 'Facial cuts in children', paragraphs: ['Children often injure the forehead, eyebrow, chin or lip after falls and playground accidents. A child’s age, anxiety level and ability to remain still affect how safely the wound can be assessed and repaired.', 'Older cooperative children may manage with local anaesthesia. Anxious children may need monitored sedation. Toddlers, very distressed children or complex wounds involving the lip, eyelid, nose or deeper layers may be safer under general anaesthesia so the wound can be cleaned and aligned accurately.'], items: ['bring allergy, medication and tetanus information', 'avoid giving food or drink if sedation or general anaesthesia may be needed, unless advised otherwise', 'specialist assessment may be helpful for deep, gaping, contaminated or landmark-crossing wounds'] },
      { id: 'first-aid', heading: 'What should I do immediately after a facial cut?', paragraphs: ['Apply steady pressure with clean gauze or cloth to control bleeding. If there is obvious surface dirt, gentle rinsing may help, but avoid repeatedly probing a deep wound or pouring harsh antiseptic into the cut. Cover the wound and seek medical assessment if it is deep, gaping, dirty, caused by a bite or near the eye, lip, nose or ear.'], items: ['keep the person calm and seated if possible', 'apply firm steady pressure rather than repeatedly checking the wound', 'do not pull out deeply embedded foreign material yourself', 'seek urgent help for eye symptoms, facial weakness, numbness or heavy bleeding'] },
      { id: 'scar-care', heading: 'Scar care after facial stitches', paragraphs: ['Scar care usually begins after the wound has sealed and the treating team confirms it is safe. Follow-up may include wound checks, timing of suture removal, silicone gel or sheets, sun protection and massage when appropriate.', 'Scars mature over months. Early redness, firmness or slight elevation is common and does not necessarily represent the final scar. Later treatment or scar revision can be discussed if a mature scar remains raised, widened, tethered, painful or poorly aligned.'] },
      { id: 'limits', heading: 'Risks and limitations', paragraphs: ['Risks include infection, bleeding, wound breakdown, visible scarring, hypertrophic or keloid scar, altered sensation, contour irregularity, retained foreign body, need for revision and anaesthetic risks. This page provides general information and does not replace urgent clinical assessment for a facial wound.'] }
    ],
    faqs: [
      { question: 'How do I fix a cut on my face?', answer: 'Apply steady pressure, cover the wound and seek medical assessment if the cut is deep, gaping, dirty, caused by a bite, bleeding heavily or near the eye, lip, nose or ear. Some cuts can be closed simply; deeper facial lacerations may need careful cleaning, layered closure and follow-up scar care.' },
      { question: 'Can a face cut be changed after it heals?', answer: 'Sometimes. A mature facial scar that is raised, widened, depressed, painful, tethered or poorly aligned may be assessed for scar treatment or revision. The best option depends on scar maturity, location, skin type and symptoms.' },
      { question: 'What is the fastest way to heal a cut on the face?', answer: 'Fast healing depends on proper cleaning, timely assessment, appropriate closure when needed, avoiding infection, not picking the wound, sun protection and following wound-care advice. There is no safe shortcut that guarantees an invisible scar.' },
      { question: 'What is surgery on your face called?', answer: 'The term depends on the problem. Repair of a cut may be called facial laceration repair or wound closure. Later improvement of a mature scar may be called scar revision.' },
      { question: 'When should a child’s facial cut be seen by a plastic surgeon?', answer: 'Specialist assessment may be helpful for deep, gaping or contaminated wounds, cuts crossing the lip or eyelid, injuries near important structures, or wounds where layered repair and precise alignment are important.' },
      { question: 'Do facial cuts always need stitches?', answer: 'No. Some superficial cuts may be managed with cleaning, dressings, adhesive strips or tissue glue. Deeper, gaping, bleeding, contaminated or landmark-crossing cuts often need formal assessment and may need layered suturing.' },
      { question: 'What makes a facial cut higher risk for visible scarring?', answer: 'Higher-risk features include wound tension, infection, contamination, tissue loss, delayed treatment, inward-turned skin edges, cuts crossing relaxed skin tension lines or facial landmarks, and individual scar biology such as hypertrophic or keloid tendency.' },
      { question: 'Can a plastic surgeon guarantee a smaller scar?', answer: 'No. Every full-thickness skin cut heals with a scar. Plastic surgical repair may optimise cleaning, alignment, layered support and aftercare, but scar appearance still depends on the injury, healing biology, infection risk and scar care.' }
    ]
  },

  'trauma-lacerations-singapore': {
    slug: 'trauma-lacerations-singapore',
    modifiedIso: '2026-10-10',
    title: 'Trauma and Laceration Repair in Singapore',
    eyebrow: 'Trauma and lacerations',
    lead: 'Patient information on plastic surgical repair of lacerations, facial injuries, scars and soft-tissue trauma.',
    description: 'Patient information on trauma and laceration repair in Singapore, including wound assessment, repair, scar care, recovery and risks.',
    keywords: ['laceration repair Singapore', 'facial laceration Singapore', 'trauma reconstruction Singapore'],
    backHref: '/reconstructive-surgery',
    backLabel: 'Back to reconstructive surgery',
    intro: [
      'Trauma and laceration repair involves assessment and treatment of cuts, soft-tissue injuries and wounds caused by accidents, falls, bites, sports injuries or other trauma.',
      'Plastic surgical principles can be helpful when wounds involve the face, eyelids, lips, nose, hands, exposed structures, tissue loss or areas where scar placement and function are important.',
      'The priority is safe wound management: cleaning, removal of non-viable tissue where needed, protection of important structures, appropriate closure and follow-up scar care.'
    ],
    sections: [
      { id: 'urgent', heading: 'When urgent assessment is important', paragraphs: ['Some wounds need prompt medical attention because of infection risk, depth or involvement of important structures.'], items: ['deep facial cuts or wounds crossing the lip, eyelid, eyebrow or nose', 'wounds with numbness, weakness or loss of movement', 'exposed tendon, bone, cartilage or foreign material', 'animal or human bites', 'crush injuries, dirty wounds or delayed presentation', 'heavy bleeding or rapidly increasing swelling'] },
      { id: 'assessment', heading: 'Assessment of a traumatic wound', paragraphs: ['Assessment includes how the injury occurred, contamination, tetanus status, sensation, movement, blood supply, wound depth and whether imaging or other specialists are needed.', 'Not every wound should simply be stitched closed immediately. Some require cleaning, debridement, antibiotics, staged closure or specialist assessment first.'] },
      { id: 'repair', heading: 'Repair and reconstruction options', paragraphs: ['Simple lacerations may be repaired with layered closure. More complex injuries may require flap repair, grafting, tendon or nerve assessment, or staged reconstruction.', 'For facial wounds, repair aims to align important landmarks and place tension carefully, while recognising that every cut heals with a scar.'] },
      { id: 'scar-care', heading: 'Scar care and follow-up', paragraphs: ['Scar maturation takes months. Follow-up may include wound checks, suture removal, silicone gel or sheets, sun protection, massage when appropriate and monitoring for hypertrophic or keloid scarring.', 'Scar revision may be considered later if a mature scar remains raised, widened, painful, tight or poorly aligned.'] },
      { id: 'risks', heading: 'Risks and limitations', paragraphs: ['Risks include infection, bleeding, wound breakdown, visible scarring, hypertrophic or keloid scar, altered sensation, stiffness, contour irregularity, retained foreign body, need for revision and functional impairment depending on injury severity.'] }
    ],
    faqs: [
      { question: 'Will a plastic surgeon repair leave no scar?', answer: 'No. Any cut through the skin heals with a scar. Careful repair and scar care can help, but scars cannot be eliminated.' },
      { question: 'When should a facial cut be seen?', answer: 'Deep cuts, wounds near the eyelid, lip, nose or eyebrow, bites, contaminated wounds, numbness, weakness or heavy bleeding should be assessed promptly.' },
      { question: 'Can an old trauma scar be improved?', answer: 'Sometimes. Options depend on scar maturity, location, thickness, colour, tightness and symptoms. The degree of improvement varies between individuals.' }
    ]
  },
  'scar-reconstruction-singapore': {
    slug: 'scar-reconstruction-singapore',
    modifiedIso: '2026-10-10',
    title: 'Scar Reconstruction and Scar Revision in Singapore',
    eyebrow: 'Scar reconstruction',
    lead: 'Patient information on scar revision, keloid and hypertrophic scar management, assessment, treatment options and risks.',
    description: 'Patient information on scar reconstruction and scar revision in Singapore, including keloids, hypertrophic scars, consultation, treatment options and risks.',
    keywords: ['scar revision Singapore', 'keloid treatment Singapore', 'scar reconstruction Singapore'],
    backHref: '/reconstructive-surgery',
    backLabel: 'Back to reconstructive surgery',
    intro: [
      'Scar reconstruction and scar revision aim to improve selected scars that are raised, widened, tight, painful, itchy, unstable or functionally limiting. Scars may follow surgery, trauma, burns, acne, infection or piercings.',
      'No treatment can remove a scar completely. The realistic goal is improvement in symptoms, position, contour, function or appearance where possible.',
      'Different scar types require different strategies. Keloid scars, hypertrophic scars, contractures, depressed scars and widened scars behave differently and have different recurrence risks.'
    ],
    sections: [
      { id: 'scar-types', heading: 'Types of scars assessed', paragraphs: ['Assessment begins by identifying the scar type and the patient’s main concern.'], items: ['hypertrophic scars that are raised but remain within the wound boundary', 'keloid scars that grow beyond the original wound and may recur after treatment', 'widened or stretched scars', 'contracture scars that restrict movement', 'depressed or tethered scars', 'unstable or painful scars'] },
      { id: 'assessment', heading: 'Consultation and planning', paragraphs: ['Consultation includes scar history, cause, duration, symptoms, previous treatments, skin type, keloid tendency, scar location and whether function is affected.', 'A young, active scar may need non-surgical management first. Mature scars that remain problematic may be considered for revision or combination treatment.'] },
      { id: 'treatments', heading: 'Treatment options', paragraphs: ['Options may include silicone therapy, pressure therapy, steroid injection, other injections, laser treatment, surgical scar revision, release of contracture, fat grafting in selected tethered scars, or combination therapy.', 'Keloids require particular caution because excision alone may recur. A combined recurrence-reduction plan may be discussed depending on scar location and patient factors.'] },
      { id: 'recovery', heading: 'Recovery and scar maturation', paragraphs: ['After scar revision, the new scar still needs to mature. Redness, firmness and sensitivity can persist for months. Scar care, sun protection and follow-up are important.', 'Patients prone to keloids or hypertrophic scars may need prolonged monitoring and additional treatment.'] },
      { id: 'risks', heading: 'Risks and limitations', paragraphs: ['Risks include recurrence, worse scarring, infection, wound breakdown, pigment change, contour irregularity, pain, numbness, incomplete improvement and need for repeated treatments. Keloid recurrence is a particular limitation.'] }
    ],
    faqs: [
      { question: 'Can a scar be removed completely?', answer: 'No. Scar revision replaces or modifies a scar; it cannot make skin completely scar-free.' },
      { question: 'Why do keloids recur?', answer: 'Keloids are driven by abnormal scar biology. Even after removal, the skin may form another keloid, so combination treatment and follow-up may be needed.' },
      { question: 'When is scar revision considered?', answer: 'It is often considered after a scar has matured, unless the scar is causing functional restriction, breakdown or significant symptoms that need earlier attention.' }
    ]
  },

  'ftm-top-surgery-singapore': {
    slug: 'ftm-top-surgery-singapore',
    modifiedIso: '2026-11-13',
    title: 'FTM Top Surgery Singapore | Chest Masculinisation',
    eyebrow: 'Gender-affirming chest surgery',
    lead: 'A patient guide to FTM top surgery in Singapore, including female-to-male and transmasculine chest masculinisation, double-incision double-ellipse planning, nipple grafts, scar placement, dog-ear management, nerve blocks, day surgery and recovery.',
    description: 'FTM top surgery and chest masculinisation in Singapore, including female-to-male double-incision top surgery with nipple grafts, scar planning, dog-ear management, day surgery, nerve blocks, recovery and risks.',
    keywords: ['FTM top surgery Singapore', 'top surgery Singapore', 'female to male top surgery Singapore', 'female-to-male top surgery Singapore', 'transmasculine top surgery Singapore', 'chest masculinisation Singapore', 'chest masculinization Singapore', 'gender affirming chest surgery Singapore', 'double incision top surgery Singapore', 'nipple graft top surgery', 'mastectomy top surgery Singapore'],
    heroImage: { src: '/images/reconstructive-tiles/gender-affirming-chest-reconstruction.jpg', alt: 'Chest binder image representing gender-affirming chest reconstruction and FTM top surgery consultation in Singapore', caption: 'Illustrative image for patient education; not a treatment result.' },
    backHref: '/reconstructive-surgery',
    backLabel: 'Back to reconstructive surgery',
    intro: [
      'FTM top surgery, also called female-to-male top surgery, transmasculine top surgery or chest masculinisation surgery, is gender-affirming chest surgery intended to create a flatter, more masculine chest contour for suitable patients. Planning should be individualised and medically supervised.',
      'For patients with larger chest volume or skin excess, a double-incision approach with nipple grafts is commonly discussed. Dr Jeremy Sun may use a double-incision double-ellipse breast-reduction style pattern with nipple grafting in selected patients, adapting the design to chest shape, skin excess, nipple position, scar goals and safety.',
      'This page explains the principles behind that technique, including scar placement along the pectoralis major border, dog-ear control toward the axilla, a central inverted-V scar concept, small nipple-areola graft planning, nerve blocks, day-surgery recovery and limitations.'
    ],
    sections: [
      {
        id: 'dr-sun-experience',
        heading: 'Dr Jeremy Sun’s FTM top surgery experience',
        paragraphs: ['Dr Jeremy Sun has performed more than 50 FTM top surgery cases. He has given talks in Seoul and Japan on optimising aesthetic outcomes in female-to-male (FTM) top surgery. His Seoul presentation was at Aesthetic Plastic Surgery Korea (APS Korea) 2026.']
      },
      {
        id: 'what-it-addresses',
        heading: 'What FTM top surgery aims to address',
        paragraphs: ['FTM top surgery aims to reduce breast tissue and reshape the chest to better align with a masculine chest contour. The operation may involve removal of glandular tissue, skin reduction, nipple-areola resizing and repositioning, and contour refinement.', 'The appropriate technique depends on chest size, skin elasticity, nipple position, patient goals, scarring priorities, medical history and safety considerations. Smaller chests may sometimes be suitable for less extensive approaches, while larger chests more often require double-incision planning.'],
        items: ['chest volume reduction', 'skin-envelope tightening', 'nipple-areola resizing and repositioning', 'scar placement planning', 'lateral chest and axillary dog-ear management', 'balanced contour rather than maximal tissue removal alone']
      },
      {
        id: 'double-ellipse-technique',
        heading: 'Double-incision double-ellipse technique with nipple grafts',
        paragraphs: ['In selected patients, Dr Sun uses a double-incision double-ellipse breast-reduction style design with free nipple-areola grafts. The aim is to remove breast tissue and excess skin while shaping the scar and lateral excess in a way that suits the standing chest contour.', 'A key design principle is to channel the dog-ear tendency toward the axilla, where residual fullness or scar extension may be less conspicuous in a natural arm-down position. In contrast, some standard double-incision designs may push excess more laterally across the chest wall, which can lead to extended lateral chasing of dog-ears and residual standing-visible bunching.']
      },
      {
        id: 'scar-position',
        heading: 'Scar position along the pectoralis major border',
        paragraphs: ['Scar position is planned horizontally along or near the lower border of the pectoralis major muscle when anatomy allows. This aims to let the scar sit in a more anatomically expected chest line rather than appearing as an arbitrary straight line across the torso.', 'If the pectoralis major becomes more developed with training, a scar placed in relation to its border may be visually softened by the natural contour shadow. Scar visibility still varies with skin type, tension, healing biology, hypertrophic scarring tendency and post-operative care.']
      },
      {
        id: 'central-v',
        heading: 'Central inverted-V scar concept',
        paragraphs: ['Instead of a completely straight central scar across the chest, a central inverted-V configuration may be used in selected patients. The purpose is to make the central scar transition appear more anatomical in relation to the pectoralis major border and chest midline.', 'This is a planning concept rather than a universal rule. The final scar design depends on breast footprint, skin excess, chest width, inframammary fold position, asymmetry and how safely the tissues can be closed.']
      },
      {
        id: 'nipple-grafts',
        heading: 'Small nipple-areola graft planning',
        paragraphs: ['For double-incision top surgery, the nipple-areola complex is commonly resized and transferred as a free graft. Dr Sun may plan a small nipple-areola graft, around 2 cm in selected patients, to better match a masculine chest aesthetic.', 'Nipple grafts require careful handling and post-operative care. Possible limitations include partial graft loss, pigment change, flattening, asymmetry, altered or reduced sensation, delayed healing and need for revision.']
      },
      {
        id: 'anaesthesia-pain',
        heading: 'Nerve blocks and pain-minimising anaesthesia planning',
        paragraphs: ['Pain control is planned with the anaesthesia team. In suitable patients, regional nerve blocks such as parasternal blocks and pectoral nerve blocks may be used to reduce early post-operative pain and opioid requirement.', 'Nerve blocks do not remove all discomfort and are not suitable for every patient. Pain experience varies, and patients still need clear instructions for medications, dressings, movement, drain care if used and when to seek help.']
      },
      {
        id: 'day-surgery',
        heading: 'Day-surgery pathway in suitable patients',
        paragraphs: ['FTM top surgery may be performed as a day-surgery procedure in selected medically suitable patients when anaesthesia recovery, pain control, mobility, wound checks and home support are appropriate.', 'Some patients may require longer observation or admission depending on medical conditions, extent of surgery, bleeding risk, drains, anaesthesia recovery, pain, nausea, travel arrangements or surgeon/anaesthetist advice.']
      },
      {
        id: 'consultation',
        heading: 'Consultation and preparation',
        paragraphs: ['Consultation includes discussion of goals, chest examination, tissue and skin assessment, scar expectations, nipple size and position, medical history, smoking or vaping, medications, mental-health support, documentation requirements, fertility or hormonal considerations where relevant, and recovery logistics.', 'Patients should discuss whether they are planning future body-building or weight change, because pectoralis development, weight fluctuation and skin quality may influence long-term contour and scar appearance.']
      },
      {
        id: 'recovery',
        heading: 'Recovery after FTM top surgery',
        paragraphs: ['Recovery may involve dressings, compression, limited arm movement, time away from work or school, avoidance of heavy lifting, scar care and follow-up for nipple graft checks. Swelling and bruising are expected early and contour continues to settle over months.', 'Patients should arrange support for transport and early home recovery, especially if drains are used or if arm movement is restricted. Return to exercise should be staged and guided by clinical review.']
      },
      {
        id: 'risks',
        heading: 'Risks and limitations',
        paragraphs: ['Risks include bleeding, haematoma, infection, seroma, wound breakdown, delayed healing, visible or hypertrophic scars, dog-ears, contour irregularity, asymmetry, nipple graft loss or pigment change, altered sensation, residual tissue, dissatisfaction, anaesthetic risks and need for revision surgery.', 'No surgical technique can assure a scarless or perfectly symmetrical result. The aim is careful planning, safe tissue handling and realistic contour improvement matched to the individual patient.']
      },
      {
        id: 'questions',
        heading: 'Questions to ask before top surgery',
        items: ['Am I suitable for double-incision top surgery or another approach?', 'How will my dog-ear risk and axillary extension be managed?', 'Where will the scar sit relative to the pectoralis major border?', 'Is a central inverted-V scar appropriate for my anatomy?', 'What nipple-areola size and position are planned?', 'Will parasternal or pectoral nerve blocks be used?', 'Can this be done as day surgery in my case?', 'What revision risks should I understand?']
      }
    ],
    faqs: [
      { question: 'What is FTM top surgery?', answer: 'FTM top surgery is gender-affirming chest surgery for suitable transmasculine patients. It aims to reduce breast tissue and reshape the chest toward a flatter, more masculine contour.' },
      { question: 'What is double-incision top surgery with nipple grafts?', answer: 'It is a common approach for patients with larger chest volume or skin excess. Breast tissue and excess skin are removed through chest incisions, and the nipple-areola complex is resized and transferred as a free graft.' },
      { question: 'How is Dr Sun’s double-ellipse planning different?', answer: 'In selected patients, the double-ellipse design aims to direct dog-ear tendency toward the axilla, where residual fullness or scar extension may be easier to hide with the arms down, rather than chasing excess far laterally across the chest.' },
      { question: 'Why place the scar along the pectoralis major border?', answer: 'When anatomy allows, placing the scar near the lower pectoralis major border can make it relate to a natural masculine chest line. Scar visibility still depends on healing, skin type, tension and post-operative care.' },
      { question: 'Why use a central inverted-V scar?', answer: 'A central inverted-V transition may make the central scar look more anatomical in relation to the pectoralis border and chest midline in selected patients. It is not suitable or necessary for every anatomy.' },
      { question: 'Is FTM top surgery a day-surgery procedure?', answer: 'It can be day surgery for suitable patients if anaesthesia recovery, pain control, wound care and home support are appropriate. Some patients may require longer observation or admission.' },
      { question: 'Do nerve blocks remove all pain?', answer: 'No. Parasternal and pectoral nerve blocks may reduce early pain in selected patients, but discomfort still varies and patients still need medication instructions and follow-up.' }
    ]
  },
  'gender-affirming-chest-reconstruction-singapore': {
    slug: 'gender-affirming-chest-reconstruction-singapore',
    modifiedIso: '2026-11-13',
    title: 'Gender-Affirming Chest Reconstruction in Singapore',
    eyebrow: 'Gender-affirming chest reconstruction',
    lead: 'Patient information on chest reconstruction planning, surgical options, recovery, scars, risks and multidisciplinary care.',
    description: 'Patient information on gender-affirming chest reconstruction in Singapore, including assessment, surgical planning, recovery, scars and risks.',
    keywords: ['gender affirming chest reconstruction Singapore', 'chest reconstruction Singapore', 'top surgery Singapore'],
    backHref: '/reconstructive-surgery',
    backLabel: 'Back to reconstructive surgery',
    intro: [
      'Gender-affirming chest reconstruction is surgery to reshape the chest in a way that may better align with a person’s gender identity and goals. The operation and planning must be individualised.',
      'This page provides general information on surgical planning, scars, recovery and risks. It does not replace personalised assessment, counselling or multidisciplinary care where appropriate.',
      'Patients should be assessed in a respectful, medically appropriate and safety-focused way, with attention to physical anatomy, mental health support, expectations, consent and aftercare.'
    ],
    sections: [
      {
        id: 'dr-sun-experience',
        heading: 'Dr Jeremy Sun’s FTM top surgery experience',
        paragraphs: ['Dr Jeremy Sun has performed more than 50 FTM top surgery cases. He has given talks in Seoul and Japan on optimising aesthetic outcomes in female-to-male (FTM) top surgery. His Seoul presentation was at Aesthetic Plastic Surgery Korea (APS Korea) 2026.']
      },
      { id: 'assessment', heading: 'Assessment and care planning', paragraphs: ['Assessment includes chest size and skin quality, nipple-areola position, asymmetry, previous surgery, medical history, smoking status, medications, support at home and the patient’s goals.', 'Depending on the clinical context and local requirements, documentation, mental health support or multidisciplinary input may be relevant. Patients should receive clear counselling before surgery.'] },
      { id: 'options', heading: 'Surgical options', paragraphs: ['Surgical options depend on anatomy. Some patients may be suitable for smaller-incision approaches, while others require double-incision techniques with nipple-areola grafting or repositioning. Liposuction may be used as an adjunct in selected cases.', 'The appropriate technique balances chest contour, skin excess, nipple position, scar pattern, sensation and revision risk.'] },
      { id: 'recovery', heading: 'Recovery after chest reconstruction', paragraphs: ['Recovery may involve dressings, drains, compression garments, restricted arm movement and time away from strenuous activity. Swelling, bruising, tightness, altered sensation and scar maturation are expected.', 'Nipple-areola grafts or repositioned tissues require careful wound care and monitoring. Scar maturation takes months.'] },
      { id: 'risks', heading: 'Risks and limitations', paragraphs: ['Risks include bleeding, haematoma, infection, wound breakdown, nipple-areola loss or pigment change, altered sensation, asymmetry, contour irregularity, dog-ears, visible scars, need for revision and anaesthetic risks. Some changes are irreversible.'] },
      { id: 'support', heading: 'Support and expectations', paragraphs: ['Chest reconstruction can be a significant physical and emotional step. Patients should have realistic expectations about scars, sensation, symmetry and the possibility of revision. Support during recovery is important.', 'The discussion should be respectful and patient-centred while remaining clear about medical risks and limitations.'] }
    ],
    faqs: [
      { question: 'Which chest reconstruction technique is best?', answer: 'There is no single best technique for everyone. The choice depends on chest size, skin excess, nipple position, goals, scars and safety considerations.' },
      { question: 'Will nipple sensation be preserved?', answer: 'Sensation can change after surgery and may be reduced or lost, especially when nipple-areola grafting is required. This should be discussed before surgery.' },
      { question: 'Are revisions sometimes needed?', answer: 'Yes. Revision may be considered for contour irregularity, dog-ears, scars, asymmetry or nipple-areola concerns after healing.' }
    ]
  }
};

export const procedureArticleList = Object.values(procedureArticles);
