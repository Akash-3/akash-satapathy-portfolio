import React,{useEffect,useState} from 'react';
import {SystemVisual} from './Visual';

const cases=[
 {id:'software',name:'Inventory and Order Management API',service:'Software Development',stack:'FastAPI · PostgreSQL · SQLAlchemy · Alembic',image:'software-swagger.png',evidence:'software-results.png',
  problem:'Protect product and order operations while keeping stock accurate through concurrent requests.',
  solution:'A JWT-protected API separates administrator actions from buyer orders. PostgreSQL transactions lock stock before an order is committed.',
  architecture:'Client → authentication and role checks → FastAPI → SQLAlchemy → PostgreSQL',
  features:'Product CRUD and search, stock transactions, order creation, cancellation and ownership checks.',
  tests:'Two integration tests passed against PostgreSQL. A product remained available after an API restart.',
  limits:'Local synthetic demonstration. Rate limiting and production operations are outside the scope.'},
 {id:'analytics',name:'Retail Sales and Customer Analytics',service:'Data Analytics',stack:'Pandas · NumPy · SQLite · Seaborn',image:'analytics-quality.png',evidence:'analytics-monthly.png',
  problem:'Clean duplicate and incomplete retail records before comparing regions, products and customer behavior.',
  solution:'A reproducible notebook cleans 30,300 source rows, computes SQL monthly totals and builds customer segments.',
  architecture:'CSV → quality checks → clean records → SQL and analysis → charts and Excel',
  features:'Monthly trends, category profit, regional contribution, discount margins and illustrative RFM segments.',
  tests:'The executed notebook and independent decimal checks reconciled 29,880 orders and USD 15,273,778.79 revenue.',
  limits:'Synthetic single-product orders. Holiday uplift is deliberately generated and cannot establish real seasonality.'},
 {id:'power-bi',name:'Sales Intelligence',service:'Power BI',stack:'Power BI · DAX · Power Query',image:'bi-executive.png',evidence:'bi-drill.png',
  problem:'Explore revenue and profitability across products and regions with consistent measures.',
  solution:'An interactive report combines executive, product, regional and drill-through pages in a shared model.',
  architecture:'Synthetic CSV → Power Query → Sales and dimensions → DAX → report pages',
  features:'Dropdown slicers, navigation, reset controls, custom tooltips and product drill-through.',
  tests:'Native report refresh and representative filter, navigation and drill-through checks passed. Source totals were reconciled.',
  limits:'Personal demonstration with 2,400 synthetic records. Findings describe the sample only.'},
 {id:'engineering',name:'Multi-Source Retail Data Pipeline',service:'Data Engineering',stack:'Python · Pandas · PostgreSQL · SQL',image:'engineering-warehouse.png',evidence:'engineering-validation.png',
  problem:'Combine heterogeneous retail inputs while identifying invalid and duplicate records.',
  solution:'A configuration-driven batch pipeline stages CSV, Excel and local REST data, validates references and loads a dimensional warehouse.',
  architecture:'CSV + Excel + REST → raw staging → validation → dimensions and fact table → analytics view',
  features:'Incremental loads, idempotent transaction keys, rejection reporting and structured logs.',
  tests:'PostgreSQL tests covered initial load, rerun, incremental input, invalid records, source and database failures, and recovery.',
  limits:'Local batch demonstration. Existing transaction IDs and dimension values are not updated on conflict.'}
];
function CaseView({item}:{item:typeof cases[number]}){
 return <><section className="case-hero"><p className="eyebrow">{item.service.toUpperCase()} / PERSONAL DEMONSTRATION</p><h1>{item.name}</h1><p className="lead">{item.problem}</p><p>{item.stack}</p><a className="cta" href="#work">Back to case studies</a></section>
 <section><h2>Solution and architecture</h2><p className="lead">{item.solution}</p><figure className="architecture"><img src={'./architecture-'+item.id+'.svg'} alt={item.architecture}/><figcaption>{item.architecture}</figcaption></figure></section>
 <section><h2>Working evidence</h2><div className="showcase"><figure><img src={'./'+item.image} alt={item.name+' primary evidence'}/><figcaption>Primary demonstration output</figcaption></figure><figure><img src={'./'+item.evidence} alt={item.name+' supporting evidence'}/><figcaption>Supporting technical output</figcaption></figure></div></section>
 <section><h2>Implementation and validation</h2><div className="grid">{[['Functionality',item.features],['Testing',item.tests],['Limitations',item.limits]].map(([a,b])=><article key={a}><h3>{a}</h3><p>{b}</p></article>)}</div><a className="cta" href={'./cases/'+item.id+'.pdf'}>Read the case study PDF ↗</a> <a className="cta" href={'./sources/'+item.id+'.zip'} download>Download demonstration source</a></section></>
}
function DemoPlayer(){
 const [selected,setSelected]=useState(cases[0].id);
 const current=cases.find(c=>c.id===selected)!;
 return <section id="demonstrations"><p className="eyebrow">02 / WORKING EVIDENCE</p><h2>Featured demonstrations</h2>
 <p>Watch a short walkthrough of the local implementations using synthetic data.</p>
 <div className="demo-controls" role="group" aria-label="Select demonstration">{cases.map(c=><button key={c.id} className="cta" aria-pressed={selected===c.id} onClick={()=>setSelected(c.id)}>{c.service}</button>)}</div>
 <video key={current.id} controls preload="none" poster={'./'+current.image} className="demo-video" aria-label={current.name+' demonstration'} src={'./videos/'+current.id+'.mp4'}/>
 <p><a href={'#/case/'+current.id}>Explore {current.name} ↗</a></p></section>
}
export default function App(){
 const [light,setLight]=useState(false);
 const [hash,setHash]=useState(window.location.hash);
 const [open,setOpen]=useState(0);
 useEffect(()=>{const change=()=>{const hash=window.location.hash;setHash(hash);if(hash.startsWith('#/case/'))window.scrollTo(0,0);else if(hash)requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView()))};change();window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[]);
 const item=cases.find(c=>hash==='#/case/'+c.id);
 const home=item?'./':'';
 return <main className={light?'light':''}><header><a className="brand" href="./"><b>AS</b> Akash Satapathy</a><nav aria-label="Main navigation"><a href={home+'#services'}>Services</a><a href={home+'#demonstrations'}>Demos</a><a href={home+'#work'}>Work</a><a href={home+'#contact'}>Contact</a><button onClick={()=>setLight(!light)} aria-label="Toggle color theme">{light?'◐':'☼'}</button></nav></header>
 {item?<CaseView item={item}/>:<>
 <section className="hero"><div><p className="eyebrow">INDEPENDENT ENGINEERING PRACTICE</p><h1>Software and data,<br/><em>built to work.</em></h1><p className="lead">I’m Akash Satapathy. I build backend services, analytics workflows and data systems with a focus on clarity and maintainability.</p><a className="cta" href="#work">Explore selected work ↗</a></div><SystemVisual/></section>
 <section id="services"><p className="eyebrow">01 / CAPABILITIES</p><h2>Services</h2><div className="grid">{cases.map((c,i)=><article key={c.id}><small>0{i+1}</small><h3>{c.service}</h3><p>{c.stack}</p><a href={'#/case/'+c.id}>Explore demonstration ↗</a></article>)}</div></section>
 <section><p className="eyebrow">PORTFOLIO INTRODUCTION</p><h2>Meet the practice</h2><video controls preload="none" className="demo-video" aria-label="Narrated portfolio introduction" src="./videos/master.mp4"/></section>
 <DemoPlayer/>
 <section id="work"><p className="eyebrow">03 / PROJECT EVIDENCE</p><h2>Project case studies</h2><p>Independent technical demonstrations using synthetic data.</p><div className="case-grid">{cases.map(c=><article className="case-card" key={c.id}><a href={'#/case/'+c.id}><img src={'./'+c.image} alt={c.service+' evidence'}/><small>{c.service.toUpperCase()}</small><h3>{c.name}</h3><p>{c.problem}</p><strong>View case study ↗</strong></a></article>)}</div></section>
 <section><p className="eyebrow">04 / TECHNICAL SKILLS</p><h2>Tools and methods</h2><p className="lead">Python · FastAPI · SQLAlchemy · PostgreSQL · Pandas · SQL · Power BI · DAX · Power Query</p></section>
 <section><p className="eyebrow">05 / APPROACH</p><h2>Development workflow</h2><div className="grid">{['Discover','Design','Build','Verify'].map((v,i)=><article key={v}><small>STEP 0{i+1}</small><h3>{v}</h3><p>{['Clarify goals and constraints.','Map interfaces and data flows.','Implement in reviewable increments.','Test, document and hand over.'][i]}</p></article>)}</div></section>
 <section><p className="eyebrow">06 / QUESTIONS</p><h2>Frequently asked</h2>{[['What should I share first?','Share your goals, available data, expected outputs and timeline.'],['Can you work with an existing codebase?','I can review the repository and agree on a scoped implementation.'],['How do we track progress?','We can agree on milestones and review checkpoints before starting.']].map(([q,a],i)=><article key={q}><button className="question" onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i}>{q} <span>{open===i?'−':'+'}</span></button>{open===i&&<p>{a}</p>}</article>)}</section></>}
 <section id="contact"><p className="eyebrow">07 / GET IN TOUCH</p><h2>Discuss your next project</h2><p>Share your requirements through the freelancing platform.</p><a className="cta" href="https://www.fiverr.com/akash_6993" target="_blank" rel="noreferrer">Fiverr profile ↗</a></section><footer>AS / Akash Satapathy</footer></main>
}
