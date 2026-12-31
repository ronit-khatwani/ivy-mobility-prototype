const spec = {"slug": "ivy-mobility", "company": "Ivy Mobility", "brand": "Route Ledger", "kind": "field", "dark": "#123F36", "accent": "#C9EFC7", "source": "https://marketplace.microsoft.com/en-us/product/ivymobiletechnologiespteltd1707402442190.aws_ivy_sfa", "purpose": "Field-sales visit execution and offline order capture.", "hero": "Good morning, field team", "value": "3", "caption": "Planned retailer visits", "section": "Today's route", "done": "Order queued", "action": "Queue order", "unit": "units", "items": [{"title": "Maple Market", "meta": "09:30 · Outlet audit", "amount": 16.0, "detail": "Check shelf availability, capture an order quantity, and queue safely for later synchronization.", "display": "16 units"}, {"title": "Sunrise Grocers", "meta": "11:00 · Replenishment", "amount": 24.0, "detail": "Review stock and confirm reorder quantities. Sample inventory only.", "display": "24 units"}, {"title": "Cedar Retail", "meta": "14:30 · Merchandising", "amount": 12.0, "detail": "Log the visit, note shelf placement and queue the replenishment.", "display": "12 units"}]};
function initial(){return {items:spec.items.map((i,id)=>({...i,id,done:false,note:'',quantity:0})),history:[]}}
function reduce(state,action){
 if(action.type==='reset')return initial();
 if(!['complete','undo'].includes(action.type)||!state.items.some(i=>i.id===action.id))return state;
 const quantity=Math.min(20,Math.max(1,Math.floor(Number(action.quantity)||1)));
 const items=state.items.map(i=>i.id===action.id?(action.type==='undo'?{...i,done:false,quantity:0,note:''}:{...i,done:true,quantity:spec.kind==='commerce'?quantity:1,note:String(action.note||'').slice(0,280)}):i);
 return {items,history:[...state.history,{id:action.id,type:action.type}]};
}
function summary(state){
 const done=state.items.filter(i=>i.done);return {done:done.length,pending:state.items.length-done.length,quantity:done.reduce((n,i)=>n+i.quantity,0),total:Math.round(done.reduce((n,i)=>n+i.amount*i.quantity,0)*100)/100}
}
function filterItems(state,query='',filter='All'){
 const q=String(query).trim().toLowerCase();return state.items.filter(i=>(filter==='All'||(filter==='Done'?i.done:!i.done))&&[i.title,i.meta,i.detail,i.note].some(s=>s.toLowerCase().includes(q)));
}
module.exports={spec,initial,reduce,summary,filterItems};
