import{getAuthConfig}from"@/lib/auth/core";
import{isIsoDate}from"@/lib/date";
export type ReportRow={id:string;business_date:string;direction:"inflow"|"outflow";classification:string;amount_idr:number;context_label:string|null;notes:string|null;categories:{name:string}|null};
export async function reportData(token:string,start:string,end:string){const c=getAuthConfig(),h={apikey:c.publishableKey,Authorization:`Bearer ${token}`};const q=await fetch(`${c.url}/rest/v1/transactions?select=id,business_date,direction,classification,amount_idr,context_label,notes,categories(name)&is_void=eq.false&business_date=gte.${start}&business_date=lte.${end}&order=business_date.asc,created_at.asc&limit=10000`,{headers:h,cache:"no-store"});if(!q.ok)throw new Error("REPORT_FETCH_FAILED");const rows=await q.json() as ReportRow[];let inflow=0,outflow=0;for(const x of rows){if(x.direction==="inflow")inflow+=Number(x.amount_idr);else outflow+=Number(x.amount_idr)}return{start,end,inflow,outflow,net:inflow-outflow,count:rows.length,rows}}
export function validPeriod(start:string,end:string){return isIsoDate(start)&&isIsoDate(end)&&start<=end}

