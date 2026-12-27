import { getDb } from '../../../db';
import { responses } from '../../../db/schema';
import { eq, and, isNull, isNotNull } from 'drizzle-orm';
import { z } from 'zod';
const prices=[75,45,85,55,35,15,50];
const form=z.object({action:z.literal('submit'),id:z.string().uuid(),items:z.array(z.number().int().min(0).max(6)).max(7),nothing:z.boolean(),usual:z.enum(['','Cash','UPI','Both equally','Other','Unsure']),perceived:z.enum(['','Less','About the same','More','Unsure','I don’t use both'])});
export async function POST(req:Request){
  try {
    const body=await req.json() as {action?:unknown};
    const db=getDb();
    if(body.action==='start'){
      const id=crypto.randomUUID(),method=crypto.getRandomValues(new Uint8Array(1))[0]%2?'Cash':'UPI';
      await db.insert(responses).values({id,method});
      return Response.json({id,method});
    }
    const p=form.safeParse(body);
    if(!p.success)return Response.json({error:'Invalid response. Check your selection.'},{status:400});
    const {id,items,nothing,usual,perceived}=p.data;
    const total=items.reduce((a,i)=>a+prices[i],0);
    if(total>200||new Set(items).size!==items.length||nothing!==(items.length===0))
      return Response.json({error:'Please choose a valid basket within ₹200.'},{status:400});
    const rows=await db.update(responses).set({total,usual:usual||null,perceived:perceived||null}).where(and(eq(responses.id,id),isNull(responses.total))).returning({id:responses.id});
    if(!rows.length)return Response.json({error:'This session is expired or already submitted. Start a new activity.'},{status:409});
    return Response.json({ok:true});
  }catch(e){console.error('Study request failed',e);return Response.json({error:'Research service is temporarily unavailable. Please try again.'},{status:503});}
}
export async function GET(){
  try{
    const rows=await getDb().select({method:responses.method,total:responses.total,usual:responses.usual,perceived:responses.perceived}).from(responses).where(isNotNull(responses.total));
    const groups=['Cash','UPI'].map(method=>{
      const data=rows.filter(r=>r.method===method).map(r=>r.total!);
      const mean=data.length?data.reduce((s,n)=>s+n,0)/data.length:null;
      return {method,n:data.length,mean,sd:mean!==null&&data.length>1?Math.sqrt(data.reduce((s,n)=>s+(n-mean)**2,0)/(data.length-1)):null};
    });
    const tally=(part:'usual'|'perceived')=>{const out:Record<string,number>={};rows.forEach(r=>{const v=r[part];if(v)out[v]=(out[v]||0)+1});return out};
    return Response.json({count:rows.length,groups,difference:groups.every(g=>g.mean!==null)?groups[1].mean!-groups[0].mean!:null,usual:tally('usual'),perceived:tally('perceived')},{headers:{'Cache-Control':'no-store'}});
  }catch(e){console.error('Dashboard request failed',e);return Response.json({error:'Research data could not be loaded. Try refreshing.'},{status:503});}
}
