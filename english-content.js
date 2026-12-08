// English editorial content; original study records and image assets are shared.
if (portfolioEnglish) {
  const titles=[
    'AI Agent for Inter-Hospital Transfer Summaries',
    'AI-Powered Medical Record Summaries for Patients',
    'User Activation & Clinical Operations',
    'HCP Engagement & Product Marketing',
    'AI-Powered Quality Assurance for Clinical Consultations',
    'Breast Cancer Clinical Research Operations'
  ];
  const leads=[
    'Planning an AI assistant to help physicians prepare for an initial consultation with a patient transferred from another hospital.',
    'Helping patients understand their test results and treatment histories through plain-language medical record summaries.',
    'Improving enrollment and designing the channels, workflows, and staffing model for nurse consultations.',
    'Product marketing, demonstrations, direct sales, congress activities, and sales training for healthcare professionals.',
    'Automating the collection, transcription, review, and storage of nurse consultation records.',
    'Coordinating patient schedules, study procedures, and clinical data across eight breast cancer studies.'
  ];
  const scopes=[
    'Physician-informed golden notes · AI agent configuration · Technical and operational pilots · Clinical operations QA',
    'Patient and physician research · PRD · Text MVP · PDF summaries · In-app prototype',
    'Consultation service design · Channel expansion · Patient journeys · Nurse recruitment and onboarding · SOPs',
    'HCP segmentation · Product messaging and content · HCP engagement and sales · Sales enablement',
    'Consultation record collection · STT integration · LLM review · Feedback templates · Automated storage',
    'Clinical research operations · Patient coordination · Clinical data management'
  ];
  const dates=['Aug 2025 – Jan 2026','Nov 2024 – Mar 2025','Jun 2024 – May 2025','Jun 2023 – Jan 2026','Apr 2025 – Jun 2025','Apr 2022 – May 2023'];
  projects.forEach((p,i)=>{p[0]=portfolioText(p[0]);p[1]=(i===5?'Gangnam Severance Hospital, Medical Oncology':'NEED')+' · '+dates[i];p[2]=titles[i];p[3]=leads[i];p[5]=scopes[i];});
  const cardCopy=[
    ['Record review: 60–90 min to 5–10 min','AI-assisted summaries for physicians preparing for an initial consultation.'],
    ['Enrollment conversion: +5 pp','Personalized medical record summaries delivered to approximately 500 patients.'],
    ['Enrollment: +20 pp · Consultation volume: 2.2×','Redesigned enrollment and nurse consultation operations.'],
    ['120+ HCP meetings · 10+ assets · 50 sales personnel trained','From HCP segmentation to product messaging, sales, and enablement.'],
    ['Feedback preparation: 30 min to 5 min','Designed an automated workflow to reduce manual QA and inconsistent feedback.'],
    ['Eight breast cancer studies','Patient coordination and clinical data management across sponsored and investigator-initiated studies.']
  ];
  window.portfolioCardCopy=cardCopy;
  if(typeof projectPages!=='undefined'){
    const p=projectPages;
    Object.values(p).forEach((page)=>{const i=page.id-1;Object.assign(page.header,{category:projects[i][0],title:titles[i],organization:i===5?'Gangnam Severance Hospital, Medical Oncology':'NEED',period:dates[i],lead:leads[i]});page.facts[1][1]=scopes[i];page.highlightNote='';page.takeaways=[];});
    p[1].highlights=[{value:'60–90 min to 5–10 min',label:'Medical record review time'},{value:'5',label:'Cancer-specific templates'},{value:'120+',label:'HCP meetings',note:'Cumulative activity across my NEED tenure'}];
    p[2].highlights=[{value:'+5 pp',label:'Service enrollment conversion',note:'Compared with the preceding three months'},{value:'~500 patients',label:'Received personalized PDF summaries'}];
    p[3].highlights=[{value:'40% to 60%',label:'Service enrollment rate',note:'+20 percentage points'},{value:'90 to 200/day',label:'Consultation volume',note:'Approximately 2.2×'},{value:'+3',label:'Consultation channels',note:'In-app · SMS · KakaoTalk'},{value:'40',label:'Freelance nurses recruited and onboarded'}];
    p[4].highlights=[{value:'120+',label:'HCP meetings',note:'Across my NEED tenure'},{value:'10+',label:'Marketing assets'},{value:'50',label:'Sales personnel trained'},{value:'4+',label:'Medical conferences'}];
    p[5].highlights=[{value:'30 min to 5 min',label:'Consultation feedback preparation time'},{value:'~83%',label:'Reduction in feedback preparation time'}];
    p[6].highlights=[{value:'8',label:'Breast cancer studies'},{value:'3',label:'Global Phase III trials'},{value:'4',label:'Investigator-initiated studies'},{value:'1',label:'Post-marketing surveillance study'}];
    p[1].outcomeHighlights=p[1].highlights.slice(0,1);p[2].outcomeHighlights=p[2].highlights;p[3].outcomeHighlights=p[3].highlights.slice(0,2);p[5].outcomeHighlights=p[5].highlights;
    p[2].overview=['I planned a medical record summary service for patients with cancer. My work covered patient and physician research, product requirements, PDF summary design and distribution, and the subsequent in-app prototype.'];
    p[2].sections[0].paragraphs=['Patients needed to understand test results and treatment records from their hospitals, but medical terminology and numerical results were difficult to interpret. Physicians also faced the burden of explaining these records. Patients needed an explanation they could access after uploading documents, alongside the existing nurse consultation service.'];
    p[2].sections[1].paragraphs=['I defined a plain-language summary for patients who uploaded hospital records. After reviewing medical-law risks and writing the PRD, I tested the concept through a text- and PDF-based MVP before planning an in-app experience.'];
    p[2].sections[2].paragraphs=['I designed PDF templates explaining key test results and treatment histories and provided personalized summaries to approximately 500 patients. I then used their feedback to develop an in-app prototype with Vercel AI.'];
    p[2].sections[2].blocks[0].text='I designed a flow from the home screen to a treatment timeline and date-specific treatment details. Patients could browse by year and record type and tap medical terms for definitions. I prototyped the flow in Vercel, finalized the UI with a designer in Figma, and handed the specifications to engineering.';
    p[2].sections[2].blocks[1].text='I specified requirement IDs, behaviors, and exception states for the home screen, treatment timeline, record details, and medical dictionary. These included preparing summaries, prompting document uploads when records were missing, and hiding empty schedule cards. The content policy limited summaries to documented facts and excluded diagnostic or prescribing judgments.';
    p[2].sections[3].feedback=[
      {insight:'I was frustrated because I could not understand my CT report. After reading the summary, I could understand my test results.',attribution:'45-year-old woman with breast cancer'},
      {insight:'I am a cancer patient and work as a hospital chairman, but this is the first service of its kind I have seen. I think patients with cancer really need a service like this.',attribution:'62-year-old man with prostate cancer'},
      {insight:'It was difficult to explain things to my family after appointments. Now we can look at the summarized treatment records together and talk about them.',attribution:'63-year-old man with colorectal cancer'}
    ];
    p[3].overview=['I planned and operated nurse consultations within an insurer-distributed cancer support service. I redesigned enrollment messaging, added in-app, SMS, and KakaoTalk channels, mapped consultations to treatment stages, and developed nurse onboarding and standard operating procedures.'];
    p[3].sections[0].paragraphs=['Insurers introduced the service to patients, but its value after enrollment was unclear. Enrollment remained around 40%. Consultations relied on phone calls, lacked consistent guidance by cancer type and treatment stage, and were difficult to scale with the existing full-time staff.','I used cancer patient community research, competitor analysis, and feedback from outbound calls to identify four areas for improvement: enrollment messaging, consultation access, consultation quality, and staffing.'];
    const b=p[3].sections[1].blocks;
    b[0].text='I hypothesized that explaining the benefits of nurse consultations during enrollment would improve conversion. I planned and operated the consultation service and incorporated the offer into enrollment guidance.';
    b[1].text='I added in-app, SMS, and KakaoTalk consultations alongside phone calls. I designed an in-app touchpoint where patients could enter symptoms and connect with a nurse.';
    b[2].text='I mapped actual consultations across pre-treatment, active treatment, and recovery. The user flow covered initial messages, participation, missed contacts, and follow-up. Treatment and Recovery modes reflected the patient’s treatment status, with transitions based on patient consent.';
    b[3].text='I recruited and onboarded 40 freelance nurses and created onboarding manuals, training sessions, and SOPs. Cancer-specific and treatment-stage-specific scenarios and message templates gave nurses a consistent basis for consultations.';
    p[4].overview=['NEED provided cancer support services through insurers and other businesses under a B2B2C model. Clinician understanding and cooperation were important for patient use and discussions about hospital adoption. I planned and executed product marketing and sales activities for healthcare professionals (HCPs) within this model.'];
    const marketing=p[4].sections[0];
    const summaries=[
      'I analyzed service demand by cancer type and specialty to prioritize HCPs, then designed engagement approaches based on service use and the stage of collaboration.',
      'I defined product messaging and created HCP presentations, brochures, email content, and a product demo video. I reviewed medical content against NCCN and ESMO clinical practice guidelines.',
      'I introduced and demonstrated the product to HCPs and conducted direct sales. I discussed potential service adoption and collaboration at the hospital level.',
      'I created congress exhibition content and supported booth operations and scientific sessions.',
      'I created five sales enablement materials, delivered product and sales training, and wrote SOPs to guide new team members.'
    ];marketing.items.forEach((item,i)=>{item.summary=summaries[i];if(item.events)item.events=['GBCC 2024','Korean Breast Cancer Society Fall Conference 2023','Best of WCLC 2023','Other medical conferences'];});
    p[5].overview=['I designed an automated workflow for reviewing nurse consultations and preparing feedback. My scope included record collection, speech-to-text transcription, LLM-based summarization and evaluation, standardized feedback templates, and storage. I coordinated the implementation approach with engineering.'];
    p[5].sections[0].paragraphs=['Operations staff spent approximately 30 minutes per consultation reading records and preparing feedback. Inconsistent criteria produced variable feedback, while review workload grew with consultation volume. Structured examples for training new nurses were also limited.'];
    p[5].sections[1].blocks[0].text='I designed a shared evaluation template for transcribed consultations. It standardized the review around the consultation summary, improvement areas, and issue categories.';
    p[5].sections[1].blocks[1].text='I designed a workflow connecting consultation records from the Channel.io API with Naver Clova STT. The subsequent steps merged transcripts, used an LLM through AWS Bedrock for summarization and evaluation, and automatically recorded results in Excel. I coordinated the automation requirements with engineering.';
    p[6].overview=['As a clinical research coordinator, I supported eight breast cancer studies at Gangnam Severance Hospital. I coordinated screening and enrollment support, visits, tests, study drug administration schedules, source documentation, clinical data, and monitoring. The portfolio included sponsor-initiated trials, investigator-initiated research, and post-marketing surveillance.'];
    p[1].related=[{id:2,label:titles[1]}];
    // Preserve the current KR structure: the user removed the domain-knowledge section.
    const artifacts={
      'transfer-service-flow.png':['Service flow for transfer summaries','Workflow for physician-facing transfer summaries.'],
      'transfer-golden-note.png':['Physician-informed golden-note requirements','Cancer-specific summary requirements and golden-note structure.'],
      'transfer-prototype.png':['Physician-facing web prototype with fictional data','Web prototype for reviewing a patient summary before an outpatient appointment.'],
      'improvement-framework.png':['Consultation operations improvement framework','Enrollment messaging, consultation channels, quality, and staffing improvements.'],
      'patient-user-flow.png':['Patient journey and treatment-stage transitions','Patient journey defining consultation participation and treatment-stage transitions.'],
      'touchpoint-map.png':['Consultation contact timing and channel map','Contact timing and channels by treatment type and stage.'],
      'consultation-storyboard.png':['Nurse consultation storyboard','Conversation sequence and checkpoints for nurse consultations.'],
      'screen-spec.png':['Patient treatment timeline and record detail specifications','Patient treatment timeline, record details, terminology, and feature definitions.'],
      'screen-spec-detail.png':['Specifications for four patient-facing screens','Screen requirements, behaviors, and exception states.'],
      'hcp-segmentation.png':['HCP segmentation and engagement strategy','HCP segmentation and engagement strategy (Reconstructed Sample)'],
      'hcp-product-demo-redacted.png':['Product demo showing medical imaging, a summary, and the presenter; identifiers and dates are obscured','Product demo for healthcare professionals'],
      'product-brochure.png':['Printed NEED product brochure for healthcare professionals','Product brochure for healthcare professionals'],
      'congress-session.jpg':['Audience and presentation at the Best of WCLC 2023 scientific session','Best of WCLC 2023 scientific session'],
      'research-poster.png':['Scientific research poster displayed at a medical congress','Scientific exhibition materials'],
      'congress-team.jpg':['On-site congress activities with NEED product materials','On-site congress activities'],
      'consultation-qa-report.png':['Consultation QA report','QA report organizing consultation summaries, improvement areas, and issue categories.']
    };
    const localizeArtifact=f=>{if(!f?.src)return;const file=f.src.split('/').pop();const a=artifacts[file];if(a){f.alt=a[0];f.caption=a[1];if(/[가-힣]/.test(f.title))f.title=a[1];}else{f.alt=portfolioText(f.title)||'Project artifact';f.caption=portfolioText(f.title)||'Project artifact';}if(/[가-힣]/.test(f.alt))f.alt='Project artifact';};
    Object.values(projectFigures).forEach(items=>items.forEach(localizeArtifact));
    const visit=data=>{(data.figures||[]).forEach(localizeArtifact);(data.deliverables||[]).forEach(localizeArtifact);(data.blocks||[]).forEach(visit);};Object.values(p).forEach(page=>page.sections.forEach(visit));
    p[5].sections[1].figures.forEach(f=>{f.alt='Consultation QA report with structured summaries, improvement areas, and issue categories';f.caption='QA report organizing consultation summaries, improvement areas, and issue categories.';});
  }
  // Original photos, product screens, and Korean source documents stay unchanged.
  projectThumbnailData.forEach((item,i)=>{item.message=titles[i];item.status=['Prototype · Fictional data','PDF MVP and in-app prototype','Operational outcomes','Congress fieldwork and reconstructed strategy','Workflow concept · Not a product screen','Clinical research experience'][i];item.html=item.html.replace(/alt="[^"]*"/g,'alt="'+titles[i]+'"').replace(/aria-label="[^"]*"/g,'aria-label="'+titles[i]+'"').replace(/검토 시간/g,'Review time').replace(/5~10/g,'5–10').replace(/30분/g,'30 min').replace(/5분/g,'5 min').replace(/>분</g,'> min<').replace(/%p/g,' pp');});
}
