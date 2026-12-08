// Unknown optional fields stay null and are omitted from the public view.
const experienceCredentials = {
  education: {institution:'삼육대학교',degree:'간호학 학사',englishDegree:'B.S. in Nursing',minor:'중독심리학',period:'2016.03 – 2021.02'},
  license: {title:'Registered Nurse (RN)',description:'대한민국 간호사 면허'},
  training: [
    {name:'임상시험 코디네이터(CRC) 신규자 교육',englishName:null,institution:'KONET',hours:16,completionYear:2022,completionDate:'2022.04',visible:true},
    {name:'임상시험 코디네이터(CRC) 교육',englishName:null,institution:'Bigstudy',hours:4,completionYear:2022,completionDate:'2022.04',visible:true},
    {name:'임상시험 관리기준(GCP) 교육',englishName:null,institution:'세브란스병원',hours:null,completionYear:2022,completionDate:'2022.11',visible:true},
    {name:'임상시험 모니터요원(CRA) 신규자 교육',englishName:null,institution:null,hours:20,completionYear:null,completionDate:null,visible:false}
  ],
  // Retained for later editing; not rendered in Experience.
  archivedActivities: [
    {description:'간호학과 학과대표',period:'2016.09–2017.08'},
    {description:'논문동아리 ‘페이퍼’ 동아리장',period:null}
  ],
  pendingSideProjects: [
    {description:'간호사 탈임상 커리어 멘토링'},
    {description:'커리어 및 헬스케어 콘텐츠 기획·제작'}
  ]
};
const trainingList=document.querySelector('#professional-training-list');
if(trainingList){
  experienceCredentials.training.filter(training=>training.visible!==false).forEach(training=>{
    const item=document.createElement('li');
    const copy=document.createElement('div');copy.className='credentials-training-copy';
    const name=document.createElement('p');name.className='credentials-training-name';name.textContent=training.name;copy.append(name);
    if(training.englishName){const english=document.createElement('p');english.className='credentials-secondary';english.lang='en';english.textContent=training.englishName;copy.append(english);}
    const metadata=[training.institution,training.hours!==null?`${training.hours}시간`:null,training.completionDate || (training.completionYear?`${training.completionYear}년 수료`:null)].filter(Boolean);
    if(metadata.length){const meta=document.createElement('p');meta.className='credentials-secondary';meta.textContent=metadata.join(' · ');copy.append(meta);}
    item.append(copy);
    trainingList.append(item);
  });
}
