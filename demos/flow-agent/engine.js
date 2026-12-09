export const categories=["access","purchase","support","information","unknown"];
export const samples=[
{subject:"Acceso a CRM",body:"Necesito acceso al CRM para el equipo comercial."},
{subject:"Compra de material",body:"Solicito comprar un monitor por 320 EUR."},
{subject:"Incidencia técnica",body:"La VPN no funciona desde esta mañana."},
{subject:"Consulta interna",body:"¿Dónde puedo consultar el horario de soporte?"}
];
const rules={access:/acceso|permiso|alta de usuario|access|permission/i,purchase:/compr[ao]|pedido|factura|purchase|invoice|reembolso/i,support:/vpn|incidencia|error|avería|outage|printer|impresora|network/i,information:/horario|consulta|información|schedule|information/i};
export function classify(subject,body){
 const text=subject+" "+body;
 const matches=Object.entries(rules).filter(([k,re])=>re.test(text)).map(([k])=>k);
 return matches.length===1?matches[0]:"unknown";
}
export function normalize(subject,body){subject=String(subject??"").trim();body=String(body??"").trim();if(subject.length<3||subject.length>120||body.length<5||body.length>2000)throw Error("invalid_input");return {subject,body}}
export function policy(category){return category==="support"?{approval:false,route:"IT",action:"draft_ticket"}:category==="information"?{approval:false,route:"Helpdesk",action:"draft_reply"}:category==="access"?{approval:true,route:"IT Security",action:"draft_access_request"}:category==="purchase"?{approval:true,route:"Procurement",action:"draft_purchase_request"}:{approval:true,route:"Manual review",action:"draft_review"}}
function event(type,detail,at){return {type,detail,at}}
export function createRequest(input,{id,at=new Date().toISOString(),suggestion=null}={}){
 const data=normalize(input.subject,input.body);
 const inferred=classify(data.subject,data.body);
 // A model suggestion cannot downgrade the deterministic approval gate.
 const valid=categories.includes(suggestion);
 const category=valid?suggestion:inferred;
 const p=policy(category), guard=policy(inferred);
 const requiresApproval=p.approval||guard.approval||category!==inferred;
 const plan={...p,approval:requiresApproval};
 let record={id:id??"FA-"+crypto.randomUUID(),...data,category,source:valid?"llm":"rules",plan,status:requiresApproval?"pending":"ready",events:[event("received","request_received",at),event("classified",category,at),event("routed",plan.route,at),event(requiresApproval?"approval_required":"ready",plan.action,at)]};
 return requiresApproval?record:execute(record,at)
}
export function execute(record,at=new Date().toISOString()){
 if(record.status!=="ready")throw Error("invalid_transition");
 return {...record,status:"completed",output:{type:record.plan.action,route:record.plan.route,subject:record.subject,simulated:true},events:[...record.events,event("executed","local_draft_created",at)]}
}
export function decide(record,decision,at=new Date().toISOString()){
 if(record.status!=="pending"||!["approve","reject"].includes(decision))throw Error("invalid_transition");
 const next={...record,status:decision==="approve"?"ready":"rejected",events:[...record.events,event(decision==="approve"?"approved":"rejected","human_decision",at)]};
 return decision==="approve"?execute(next,at):next
}
