export function bracketScore(value, config) {
  if(value === '' || value === null || value === undefined) return {score:0,warning:'Percentage missing'};
  const n=Number(value);
  if(!Number.isFinite(n)||n<0||n>100) return {score:0,warning:'Percentage must be between 0 and 100'};
  for(const [minimum,points] of config.thresholds) if(n>=minimum) return {score:points};
  return {score:0,warning:'Below specified scoring bracket; manual review required'};
}
export function calculate(data,rule){
 const rows=[],warnings=[];
 const add=(label,score,max,warning)=>{rows.push({label,score,max});if(warning)warnings.push(`${label}: ${warning}`)};
 for(const [key,label] of [['class10','Class 10'],['class12','Class 12'],['graduation','Graduation'],['postgraduation','Postgraduation']]){
  const r=bracketScore(data[key],rule.academic[key]);add(label,r.score,rule.academic[key].max,r.warning);
 }
 const r=rule.research;
 add('PhD',data.phd? r.phd:0,r.phd,data.phd?'Check PhD recognition and qualifying conditions':null);
 add('MPhil/MTech',data.mtech?r.mphilMtech:0,r.mphilMtech,data.mtech?'Verify degree recognition and concerned subject':null);
 if(data.phd&&data.mtech)warnings.push('Combined PhD and MPhil/MTech marks require official interpretation.');
 for(const [field,label,config] of [['journal','Journal papers',r.journal],['conference','Conference papers',r.conference],['book','Book chapters/articles',r.book]]){
  const count=Number(data[field]);const valid=Number.isInteger(count)&&count>=0&&count<=10000;
  add(label,valid?Math.min(config.max,count*config.per):0,config.max,!valid?'Enter a non-negative whole number':count>0?'Only qualifying publications are eligible; verify documentation':null);
 }
 const months=Number(data.months);const validMonths=Number.isInteger(months)&&months>=0&&months<=1200;
 let experience=validMonths&&months>=r.teaching.minMonths?Math.min(r.teaching.max,Number((months/r.teaching.fullMonths*r.teaching.max).toFixed(4))):0;
 add('Teaching experience',experience,r.teaching.max,!validMonths?'Enter valid whole months':months>0?'Provisional duration calculation; check eligible institution, exact duration and OM interpretation':null);
 for(const [field,label] of [['ncc','NCC C certificate'],['gold','University/youth festival gold medal'],['sports','National-level sports representation']])add(label,data[field]?1:0,1,data[field]?'Check achievement eligibility and supporting documents':null);
 const subtotal=rows.reduce((s,x)=>s+x.score,0);
 const interviewEntered=data.interview!==''&&data.interview!==null&&data.interview!==undefined;
 const interview=interviewEntered?Number(data.interview):null;
 const validInterview=!interviewEntered||(Number.isFinite(interview)&&interview>=0&&interview<=rule.interviewMax);
 if(!validInterview)warnings.push('Interview must be between 0 and 3 marks');
 return {rows,subtotal,interview:validInterview?interview:null,total:subtotal+(validInterview&&interview!==null?interview:0),warnings:[...new Set(warnings)],provisional:true};
}
