export type Dimension = 'access'|'protection'|'recovery'|'continuity'|'reversibility'|'mastery';
export type State = 'critical'|'fragile'|'correct'|'solid';
export type AnswerValue = string|string[];
export type Answers = Record<string, AnswerValue>;
export interface Option { id:string; label:string }
export interface Question { id:string; title:string; text:string; type:'single'|'multi'; options:Option[]; dimensions?:Dimension[]; critical_capable?:boolean; condition?:{field:string;in:string[]} }
export interface Action { id:string; title:string; impact:string; effort:string; cost:string; dimensions:Dimension[] }
export interface Alert { rule_id:string; title:string; severity:'critical'|'high' }
export interface RatedLevel { level:0|1|2|3; label:string }
export interface DiagnosticResult { resilience:RatedLevel; autonomy:RatedLevel; dimensions:Record<Dimension,State>; critical_alerts:Alert[]; strengths:string[]; weaknesses:string[]; priority_actions:Array<{action_id:string;title:string;priority:number;impact:string;effort:string;cost:string}>; secondary_actions:string[] }
export interface ClassificationAssistant { reformulate(text:string):Promise<string>; classify?(text:string):Promise<string> }
