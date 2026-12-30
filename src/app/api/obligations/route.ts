import{NextRequest,NextResponse}from"next/server";import{ACCESS_COOKIE,getAuthConfig,isSameOrigin}from"@/lib/auth/core";
function auth(r:NextRequest){const t=r.cookies.get(ACCESS_COOKIE)?.value;if(!t)return null;const c=getAuthConfig();return{c,h:{apikey:c.publishableKey,Authorization:`Bearer ${t}`,"Content-Type":"application/json"}}}
function allowed(r:NextRequest){return isSameOrigin(r.url,r.headers.get("origin"),r.headers.get("x-forwarded-host"))}
async function body(r:NextRequest){const b=await r.json().catch(()=>({})),kind=String(b.kind??""),title=String(b.title??"").trim().slice(0,120),counterparty=String(b.counterparty??"").trim().slice(0,120),amount=Number(b.principal_amount_idr),due=String(b.due_date??""),notes=String(b.notes??"").trim().slice(0,1000);if(!["debt","receivable"].includes(kind)||title.length<2||!Number.isSafeInteger(amount)||amount<=0||(due&&!/^\d{4}-\d{2}-\d{2}$/.test(due)))return null;return{kind,title,counterparty:counterparty||null,principal_amount_idr:amount,outstanding_amount_idr:amount,due_date:due||null,notes:notes||null,status:"open"}}
export async function GET(r:NextRequest){const a=auth(r);if(!a)return NextResponse.json({error:"UNAUTHORIZED"},{status:401});const q=await fetch(`${a.c.url}/rest/v1/obligations?select=id,kind,title,counterparty,principal_amount_idr,outstanding_amount_idr,due_date,status,notes,created_at&kind=in.(debt,receivable)&order=created_at.desc`,{headers:a.h,cache:"no-store"});return NextResponse.json(q.ok?await q.json():{error:"DATA_REQUEST_FAILED"},{status:q.ok?200:502})}
export async function POST(r:NextRequest){if(!allowed(r))return NextResponse.json({error:"INVALID_ORIGIN"},{status:403});const a=auth(r),b=await body(r);if(!a)return NextResponse.json({error:"UNAUTHORIZED"},{status:401});if(!b)return NextResponse.json({error:"INVALID_INPUT"},{status:400});const q=await fetch(`${a.c.url}/rest/v1/obligations`,{method:"POST",headers:{...a.h,Prefer:"return=representation"},body:JSON.stringify(b)}),d=await q.json().catch(()=>null);return NextResponse.json(d,{status:q.ok?201:q.status})}
export async function PATCH(r:NextRequest){
  if(!allowed(r))return NextResponse.json({error:"INVALID_ORIGIN"},{status:403});
  const a=auth(r),id=r.nextUrl.searchParams.get("id");if(!a)return NextResponse.json({error:"UNAUTHORIZED"},{status:401});
  const b=await body(r);if(!id||!b)return NextResponse.json({error:"INVALID_INPUT"},{status:400});
  const filter=`id=eq.${encodeURIComponent(id)}&kind=in.(debt,receivable)&status=eq.open`;
  const current=await fetch(`${a.c.url}/rest/v1/obligations?select=kind,principal_amount_idr,outstanding_amount_idr&${filter}`,{headers:a.h,cache:"no-store"});
  const rows=await current.json().catch(()=>null);
  if(!current.ok)return NextResponse.json(rows,{status:current.status});
  if(!Array.isArray(rows)||!rows.length)return NextResponse.json({error:"ROW_NOT_CHANGED"},{status:404});
  const row=rows[0],untouched=row.principal_amount_idr===row.outstanding_amount_idr;
  if(!untouched&&(b.principal_amount_idr!==row.principal_amount_idr||b.kind!==row.kind))return NextResponse.json({error:"OBLIGATION_LOCKED_AFTER_PAYMENT"},{status:409});
  const payload=untouched?b:{title:b.title,counterparty:b.counterparty,due_date:b.due_date,notes:b.notes};
  const q=await fetch(`${a.c.url}/rest/v1/obligations?${filter}&principal_amount_idr=eq.${row.principal_amount_idr}&outstanding_amount_idr=eq.${row.outstanding_amount_idr}&kind=eq.${row.kind}`,{method:"PATCH",headers:{...a.h,Prefer:"return=representation"},body:JSON.stringify(payload),cache:"no-store"});
  const d=await q.json().catch(()=>null);if(!q.ok)return NextResponse.json(d,{status:q.status});
  return NextResponse.json(Array.isArray(d)&&d.length?d:{error:"ROW_NOT_CHANGED"},{status:Array.isArray(d)&&d.length?200:404});
}
export async function DELETE(r:NextRequest){if(!allowed(r))return NextResponse.json({error:"INVALID_ORIGIN"},{status:403});const a=auth(r),id=r.nextUrl.searchParams.get("id");if(!a)return NextResponse.json({error:"UNAUTHORIZED"},{status:401});if(!id)return NextResponse.json({error:"ID_REQUIRED"},{status:400});const q=await fetch(`${a.c.url}/rest/v1/obligations?id=eq.${encodeURIComponent(id)}&kind=in.(debt,receivable)&status=eq.open`,{method:"PATCH",headers:{...a.h,Prefer:"return=representation"},body:JSON.stringify({status:"cancelled"}),cache:"no-store"}),d=await q.json().catch(()=>null);if(!q.ok)return NextResponse.json(d,{status:q.status});return NextResponse.json(Array.isArray(d)&&d.length?d:{error:"ROW_NOT_CHANGED"},{status:Array.isArray(d)&&d.length?200:404})}
