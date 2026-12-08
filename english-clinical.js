if(portfolioEnglish){
  clinicalResearch.locale='en';
  Object.assign(clinicalResearch.labels,{
    columns:['Study','Phase / Type','Patient population','Study treatment','Biomarkers / Technology','Sponsor','References'],
    fullTitle:'Full study title',objective:'Study objective',treatment:'Study treatment',comparator:'Comparator',modality:'Therapeutic modality',biomarkers:'Patient classification biomarkers',targets:'Therapeutic targets',technology:'Diagnostic technology',subtype:'Molecular subtype',scope:'Study scope',group:'Research group',publications:'Publications and references',reference:'Reference'
  });
  clinicalResearch.populationLines=[
    ['ER+/HER2− advanced breast cancer','No prior systemic treatment for advanced disease'],
    ['HR+/HER2− metastatic breast cancer · ESR1 mutation','Mutation detected without progression during first-line endocrine therapy plus a CDK4/6 inhibitor'],
    ['Stage I–III triple-negative breast cancer','Residual invasive disease in the breast or axillary nodes at surgery after neoadjuvant systemic therapy'],
    ['HER2-positive breast cancer with brain metastases','Progression after HER2-directed therapy'],
    ['Early breast cancer · HER2-enriched','Molecular subtype identified by PAM50'],
    ['Breast cancer','High risk of local recurrence'],
    ['HR+ metastatic breast cancer · High TMB','Confirmed through whole-exome sequencing'],[]
  ];
  const objectives=[
    'Compare a next-generation oral SERD plus a CDK4/6 inhibitor with existing endocrine therapy in ER+/HER2− advanced breast cancer.',
    'Evaluate switching endocrine therapy to a next-generation oral SERD when an ESR1 mutation is detected before disease progression.',
    'Evaluate a TROP2-targeted ADC, alone or with immunotherapy, for triple-negative breast cancer with residual invasive disease after neoadjuvant therapy.',
    'Evaluate a CDK4/6 inhibitor combined with HER2-directed therapy in HER2-positive breast cancer with brain metastases progressing after HER2-directed treatment.',
    'Evaluate anti-HER2 therapy in early breast cancer classified as the HER2-enriched molecular subtype through gene expression analysis.',
    'Compare targeted intraoperative radiotherapy boost with an external-beam radiotherapy boost in patients at high risk of local recurrence.',
    'Evaluate immunotherapy combined with chemotherapy in HR+ metastatic breast cancer with high TMB identified through whole-exome sequencing.',
    'Collect post-marketing information on ribociclib use in routine clinical practice in Korea.'
  ];
  clinicalResearch.studies.forEach((s,i)=>{s.patientPopulation=clinicalResearch.populationLines[i].join('. ')||null;s.studyObjective=objectives[i];});
  clinicalResearch.studies[1].comparator='Continue aromatase inhibitor + CDK4/6 inhibitor';
  clinicalResearch.notes={
    'TROPION-Breast03':'TROP2 is the study treatment’s therapeutic target. It is not presented as a required patient-selection biomarker.',
    'HER2E-PAM':'The PAM50 HER2-enriched molecular subtype is distinct from HER2-positive classification based on IHC or ISH.',
    'TARGIT-B':'The international randomized trial design is distinct from the local operational classification. Unconfirmed phase and local classifications are omitted.'
  };
  const duties=[
    'Checked inclusion and exclusion criteria and supported informed consent and enrollment.',
    'Coordinated patient visits, tests, clinical appointments, and study drug administration schedules; communicated with participants.',
    'Managed source documents, entered eCRF data, and checked data accuracy and consistency.',
    'Supported CRA monitoring visits and source data verification (SDV).'
  ];clinicalResearch.responsibilities.forEach((item,i)=>{item[2]=duties[i];});
}
