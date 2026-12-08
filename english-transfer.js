// The transfer case uses a custom editorial renderer in both languages.
if(portfolioEnglish){
  const renderKoreanTransfer=renderTransferCaseSection;
  renderTransferCaseSection=function(host,key,page,lightbox){
    const el=projectNode;
    const para=text=>host.append(el('p','',text));
    const headline=text=>host.append(el('h3','case-headline',text));
    const columns=items=>{const grid=el('div','case-text-grid');items.forEach(([title,text])=>{const item=el('div');item.append(el('h4','',title),el('p','',text));grid.append(item);});host.append(grid);};
    const figures=projectFigures[1];
    if(key==='overview'){
      para('I planned an AI agent to summarize medical records for physicians treating patients transferred from other hospitals. I defined cancer-specific and physician-specific summary requirements, configured the agent, coordinated technical and operational pilots, and designed the clinical operations team’s QA process.');
      host.append(el('p','case-label','Scope'),projectList(['Physician-informed golden-note requirements','AI agent configuration','Technical and operational pilots','Clinical operations QA process'],'case-scope'));
    }else if(key==='highlights')renderProjectHighlights(host,page.highlights);
    else if(key==='problem'){
      headline('Medical record review took 60–90 minutes before an initial consultation.');
      para('Physicians preparing to see patients transferred from another hospital manually reviewed clinical notes, test results, and treatment histories across multiple documents. Information needs differed by cancer type and physician, so a single summary template could not cover every workflow.');
      columns([['Scattered records','Test results and treatment histories distributed across documents'],['Lengthy manual review','60–90 minutes of record review'],['Different information needs','Summary requirements varied by cancer type and physician']]);renderProjectFigure(host,figures[0],lightbox);
    }else if(key==='decisions'){
      headline('I translated physician needs into cancer-specific summary requirements.');
      [
        ['Golden-note requirements','I documented required fields and writing rules based on the information each physician needed. These golden notes became templates for five major cancer types.'],
        ['AI agent requirements and configuration','I configured Instruction, Model, and Tool components to structure unstructured records. Requirements covered separating test results and structuring medication histories for clinical review.'],
        ['Human-in-the-loop quality assurance','I designed a process for the clinical operations team to review AI-generated summaries before use, with medical information accuracy as a central requirement.']
      ].forEach(([title,text],i)=>{const group=el('div','project-work-area case-decision');group.append(projectSubheading(title,i,'h4'),el('p','',text));if(i===0)renderProjectFigure(group,figures[1],lightbox);host.append(group);});
    }else if(key==='implementation'){
      headline('Technical testing and operational pilots');const steps=el('ol','case-timeline');
      [['Technical pilot','Tested AI summary quality and summary requirements'],['Physician review','Collaborating physicians reviewed and approved summaries'],['Operational pilot','Designed processes and coordinated hospital teams'],['Workflow validation','Checked usability within actual clinical workflows']].forEach(([title,text],i)=>{const step=el('li');step.append(el('span','case-step-number','0'+(i+1)),el('span','case-node'),el('h4','',title),el('p','',text));steps.append(step);});host.append(steps);renderProjectFigure(host,{...figures[2],caption:''},lightbox);
    }else if(key==='outcomes')columns([['User Value','Physicians reported that key information was organized in one place.'],['Business Value','The field pilot provided a reference for discussions about potential hospital adoption.']]);
    else renderKoreanTransfer(host,key,page,lightbox);
  };
  const enhanceKoreanTransfer=enhanceTransferCase;
  enhanceTransferCase=function(root,header,lightbox){enhanceKoreanTransfer(root,header,lightbox);header.querySelector('.project-lead').textContent='Medical record review time reduced from 60–90 minutes to 5–10 minutes.';header.querySelector('.case-hero-art').setAttribute('aria-label','Enlarge the physician-facing prototype');};
}
