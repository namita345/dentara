import type { Area } from './clinic'

export type Treatment = {
  area: Area
  category: string
  name: string
  slug: string
  intro: string
  overview: string
  candidates: string
  assessment: string
  questions: [string, string][]
}

export const treatments: Treatment[] = [
  {
    area: 'dental', category: 'General', name: 'General Dentistry', slug: 'general-dentistry',
    intro: 'A starting point for routine check-ups, oral health questions and new dental concerns.',
    overview: 'General dentistry focuses on the health of your teeth, gums and mouth. A check-up is a chance to bring up changes you have noticed and discuss day-to-day care.',
    candidates: 'You might consider a visit if you are due for a check-up, have noticed sensitivity or changes in your gums, or are unsure where to start.',
    assessment: 'Discuss any changes in your mouth, your oral hygiene routine and whether an examination or further tests are appropriate.',
    questions: [
      ['What should I bring to a check-up?', 'A list of medicines, previous dental records if available and any questions you have can help guide the conversation.'],
      ['How often should I schedule a visit?', 'There is no one schedule for everyone. Ask about a review interval based on your dental history and current needs.'],
    ],
  },
  {
    area: 'dental', category: 'Orthodontics', name: 'Braces & Aligners', slug: 'braces-and-aligners',
    intro: 'Explore the differences between fixed braces and removable aligners for tooth alignment.',
    overview: 'Braces use brackets and wires, while clear aligners use a sequence of removable trays. The choice of approach depends on the position of your teeth and how your bite fits together.',
    candidates: 'If you have questions about spacing, crowding or your bite, an orthodontic assessment can help determine which options are appropriate.',
    assessment: 'Ask how your bite and gum health would be assessed, which records might be needed and how fixed and removable options differ.',
    questions: [
      ['Can I choose aligners rather than braces?', 'That depends on the tooth movements involved, your oral health and how a removable appliance would fit into your routine. A clinician can discuss the differences.'],
      ['How long does treatment take?', 'The timeline varies by case. Ask for an individual estimate, including planned reviews and care after active treatment.'],
    ],
  },
  {
    area: 'dental', category: 'Surgical', name: 'Dental Implants', slug: 'dental-implants',
    intro: 'Learn about implant-supported options and what to discuss when replacing missing teeth.',
    overview: 'A dental implant is a support placed in the jawbone for a replacement tooth or teeth. Planning can involve several stages, including assessment, surgery, healing and fitting a restoration.',
    candidates: 'People considering options for missing teeth may wish to ask about implants. Suitability depends on factors such as bone, gum and general health.',
    assessment: 'Discuss the site of the missing tooth, relevant imaging, medical history and alternatives such as a bridge or removable denture.',
    questions: [
      ['Is surgery always part of an implant procedure?', 'Placing a new implant involves surgery. If you would prefer to avoid surgery, ask about other ways to replace a tooth.'],
      ['Can the entire process take place in one visit?', 'Many plans involve separate appointments and healing time. A clinician needs to assess your individual circumstances before discussing timing.'],
    ],
  },
  {
    area: 'dental', category: 'Cosmetic', name: 'Teeth Whitening', slug: 'teeth-whitening',
    intro: 'Discuss tooth colour, types of staining and whether whitening is suitable for your smile.',
    overview: 'Whitening uses a bleaching agent on natural tooth structure. Stains can have different causes, and the way a tooth responds is individual.',
    candidates: 'If you are concerned about changes in tooth colour, consider discussing the cause first. Sensitivity, gum health and existing restorations can affect the advice you receive.',
    assessment: 'Review your dental history, the pattern of discolouration and the potential for sensitivity. Ask about realistic expectations and alternatives.',
    questions: [
      ['Do crowns and fillings change colour too?', 'Whitening natural teeth does not change the shade of crowns and fillings in the same way. Discuss visible restorations before making a decision.'],
      ['Can whitening cause sensitivity?', 'Temporary sensitivity is possible. Tell your clinician if you already have sensitive teeth and ask how any discomfort would be managed.'],
    ],
  },
  {
    area: 'dental', category: 'Restorative', name: 'Fillings', slug: 'fillings',
    intro: 'Find out how filling materials are used to restore areas of a tooth affected by damage or decay.',
    overview: 'A filling replaces a portion of tooth structure. The size and location of the affected area, the surrounding tooth and your bite all play a part in choosing a restoration.',
    candidates: 'A chipped tooth, an area of decay or a change around an existing filling may be reasons to arrange an assessment. Not all tooth damage can be managed with a filling.',
    assessment: 'Ask about the condition of the tooth, any tests that might help and the relative benefits and limitations of different materials.',
    questions: [
      ['Which filling material should I choose?', 'The position of the tooth, the size of the area and your preferences are all relevant. Ask which materials are available and suitable.'],
      ['Does an old filling have to be replaced?', 'Age alone does not determine the need for replacement. An examination can help distinguish a filling that needs attention from one that can be monitored.'],
    ],
  },
  {
    area: 'dental', category: 'Restorative', name: 'Root Canal Treatment', slug: 'root-canal-treatment',
    intro: 'Understand treatment of the soft tissue inside a tooth and questions to ask before proceeding.',
    overview: 'Root canal treatment involves removing affected tissue from inside a tooth, cleaning the canals and sealing them. The tooth may also need a separate restoration.',
    candidates: 'People with persistent tooth symptoms, an injured tooth or a referral for root canal assessment can ask whether this approach is appropriate. Symptoms alone do not establish the diagnosis.',
    assessment: 'Discuss your symptoms, the findings of any dental tests or imaging and whether the tooth can be restored after treatment.',
    questions: [
      ['How many visits might be involved?', 'The number varies with the tooth and the work needed. Ask about both canal treatment and the final restoration.'],
      ['Will I need a crown afterwards?', 'This depends on the tooth, your bite and how much sound structure remains. Ask which restoration your clinician would consider and why.'],
    ],
  },
  {
    area: 'dental', category: 'Cosmetic', name: 'Veneers & Smile Makeover', slug: 'veneers-and-smile-makeover',
    intro: 'A conversation about tooth shape, shade and the different options involved in smile planning.',
    overview: 'Veneers are thin coverings placed on the front of selected teeth. A smile makeover is a broad term for a plan that may combine different procedures rather than a single treatment.',
    candidates: 'You may wish to explore this if you have concerns about tooth shape or colour. The health of your teeth and gums, bite and preferences are important to the decision.',
    assessment: 'Identify the changes you are considering. Ask about preserving natural tooth structure, less invasive choices and long-term maintenance.',
    questions: [
      ['Are veneers reversible?', 'Some approaches involve removing enamel, which is permanent. Ask how much preparation would be needed and what that means over time.'],
      ['Does smile planning always involve veneers?', 'No. The discussion can include different approaches, including no treatment, depending on your goals and oral health.'],
    ],
  },
  {
    area: 'dental', category: 'Surgical', name: 'Extractions', slug: 'extractions',
    intro: 'Discuss when tooth removal might be considered, other options and planning for aftercare.',
    overview: 'Extraction is the removal of a tooth. The approach depends on the tooth’s position, its roots and the surrounding tissues. The first question is whether removal is necessary.',
    candidates: 'An assessment may be appropriate for a severely damaged tooth, a problematic wisdom tooth or a referral for removal as part of another dental plan.',
    assessment: 'Review the reason for removal, alternatives for keeping the tooth, relevant medicines, any imaging needed and the expected aftercare.',
    questions: [
      ['Do all wisdom teeth need to be removed?', 'No. A clinician can discuss whether there is a reason for removal and how monitoring might compare.'],
      ['What should I ask about recovery?', 'Ask for individual guidance on eating, daily activities, follow-up and which symptoms would need prompt attention.'],
    ],
  },
  {
    area: 'aesthetic', category: 'Facial care', name: 'HydraFacial', slug: 'hydrafacial',
    intro: 'An introduction to a device-based facial and the steps to discuss before a session.',
    overview: 'HydraFacial is a device-based facial involving cleansing, exfoliation and the application of topical solutions. The products and individual steps matter when considering skin sensitivities.',
    candidates: 'If you are exploring facial care, discuss your current routine, any skin conditions, sensitivities and recent procedures before considering a session.',
    assessment: 'Ask which steps and ingredients would be considered for your skin, how irritation is assessed and when a session might be deferred.',
    questions: [
      ['What if my skin is sensitive?', 'Share any history of reactions and the products you use. A clinician can advise whether a facial is suitable or should be postponed.'],
      ['Should I change my skincare beforehand?', 'Bring a list of the products and prescriptions you use and request individual instructions. Do not change prescribed care without professional advice.'],
    ],
  },
  {
    area: 'aesthetic', category: 'Consultation', name: 'PRP Therapy', slug: 'prp-therapy',
    intro: 'Learn what platelet-rich plasma means and which questions to raise at a consultation.',
    overview: 'PRP stands for platelet-rich plasma. It is prepared from a person’s own blood. Methods, intended uses and the evidence for those uses differ, so an individual discussion is important.',
    candidates: 'People considering PRP for a particular aesthetic concern can ask about evidence, alternatives and risks. Medical history and medications matter when assessing suitability.',
    assessment: 'Discuss the area of concern, any relevant health conditions or medicines and the evidence and limitations for the proposed use.',
    questions: [
      ['Does PRP involve a blood draw?', 'Yes. A blood sample is part of preparing platelet-rich plasma. Ask about each step and any concerns you have before deciding.'],
      ['Is there a standard number of sessions?', 'There is no single schedule for all uses. Discuss the reasoning behind any proposed plan, its uncertainties and the option of not proceeding.'],
    ],
  },
  {
    area: 'aesthetic', category: 'Skin care', name: 'Skin Rejuvenation', slug: 'skin-rejuvenation',
    intro: 'Explore the range of approaches described as rejuvenation and how to compare your options.',
    overview: 'Skin rejuvenation is an umbrella term rather than a single procedure. A consultation can narrow the discussion to your particular skin concern and explain the differences between approaches.',
    candidates: 'If you have questions about changes in texture, tone or appearance, start with an assessment. The cause of the change and your skin history guide what is appropriate.',
    assessment: 'Describe any changes, discuss your current skincare and ask which options, if any, fit your priorities and tolerance for recovery time.',
    questions: [
      ['What procedure does this term refer to?', 'It can mean different things. Ask for the exact name, method, risks and supporting evidence for any option under consideration.'],
      ['Will I need recovery time?', 'Recovery varies with the approach and your skin. Ask for individual guidance before arranging treatment around an event.'],
    ],
  },
  {
    area: 'aesthetic', category: 'Skin care', name: 'Chemical Peels', slug: 'chemical-peels',
    intro: 'Discuss peel types, skin sensitivity and the preparation and aftercare a peel may involve.',
    overview: 'A chemical peel uses a topical solution for controlled exfoliation. Peels vary in formulation and depth, and these differences affect suitability, risks and recovery.',
    candidates: 'A consultation may be useful if you are considering a peel for a texture or tone concern. Your skin type, past reactions, medical history and current products are relevant.',
    assessment: 'Review your skin history, including irritation or pigmentation changes. Ask about the proposed peel, alternatives and specific aftercare.',
    questions: [
      ['How is the type of peel chosen?', 'The decision depends on the skin assessment, the area being considered and the balance of risks and potential benefits.'],
      ['What aftercare should I plan for?', 'Ask for a written plan for skincare, sun protection, recovery and symptoms that need attention. Advice depends on the peel and your skin.'],
    ],
  },
]
