import type { Answers,Alert } from '../types/diagnostic';
const is=(a:Answers,q:string,...v:string[])=>v.includes(String(a[q]??''));
const any=(a:Answers,q:string,...v:string[])=>{const x=a[q];return Array.isArray(x)&&x.some(y=>v.includes(y))};
export interface FiredRule {alert:Alert;actions:string[]}
export function evaluateRules(a:Answers):FiredRule[]{const out:FiredRule[]=[];const add=(id:string,title:string,severity:'critical'|'high',actions:string[])=>out.push({alert:{rule_id:id,title,severity},actions});
if(is(a,'Q1','q1_3','q1_4')||is(a,'Q4','q4_3'))add('R1','La récupération de votre identité numérique est fragile',is(a,'Q1','q1_3')||is(a,'Q4','q4_3')?'critical':'high',['ACT_ACCOUNT_RECOVERY']);
if(is(a,'Q3','q3_3','q3_4')&&is(a,'Q6','q6_3','q6_4')&&is(a,'Q15','q15_3','q15_4','q15_5'))add('R2','Votre téléphone est un point de défaillance unique','critical',['ACT_2FA_BACKUP','ACT_PASSWORD_RECOVERY']);
if(is(a,'Q9','q9_4')||is(a,'Q11','q11_3'))add('R3','Des données irremplaçables n’ont pas de copie indépendante','critical',['ACT_INDEPENDENT_COPY']);
const backup=is(a,'Q9','q9_1','q9_2','q9_3')||is(a,'Q12','q12_1','q12_2','q12_3');if(backup&&is(a,'Q14','q14_3'))add('R4','Votre sauvegarde existe mais sa restauration n’est pas vérifiée','high',['ACT_TEST_RESTORE']);
if(is(a,'Q12','q12_1','q12_2')&&is(a,'Q13','q13_3','q13_4'))add('R5','Vos copies pourraient être touchées par le même incident','high',['ACT_SEPARATED_COPY']);
const cloud=any(a,'Q8','q8_3')||any(a,'Q10','q10_3');const noCopy=is(a,'Q9','q9_4','q9_5')||is(a,'Q11','q11_3','q11_4');if(cloud&&is(a,'Q19','q19_3','q19_4')&&noCopy)add('R6','La synchronisation cloud est votre seule protection','high',['ACT_INDEPENDENT_COPY','ACT_VERIFY_CLOUD_RECOVERY']);
if(is(a,'Q23','q23_3')&&(is(a,'Q20','q20_3','q20_4')||is(a,'Q22','q22_3','q22_4'))&&noCopy)add('R8','La concentration chez un fournisseur est difficilement réversible','high',['ACT_EXPORT_TEST','ACT_ALTERNATIVE_IDENTIFY']);
if(is(a,'Q26','q26_3','q26_4')&&is(a,'Q27','q27_3','q27_4','q27_5'))add('R10','Une indisponibilité menace la continuité professionnelle',is(a,'Q26','q26_4')&&is(a,'Q27','q27_4')?'critical':'high',['ACT_PRO_EXPORT','ACT_PRO_CONTINUITY_PLAN']);return out}
