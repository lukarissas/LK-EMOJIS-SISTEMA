export const seed=()=>({brand:'Emojis Management',color:'#ffad42',branches:['Sede demo 01','Sede demo 02'],products:[{id:'p1',name:'Granizado mango',price:12000,recipe:{base:150,vasos:1}},{id:'p2',name:'Granizado frutos rojos',price:16000,recipe:{base:200,vasos:1}}],stock:{'Sede demo 01':{base:10000,vasos:100},'Sede demo 02':{base:5000,vasos:50}},sales:[],orders:[],customers:[],production:[],transfers:[],suppliers:[],employees:[],expenses:[]});
export function sell(db,branch,cart,customer='',id=crypto.randomUUID()){
 if(db.sales.some(s=>s.id===id))return db;
 if(!db.stock[branch]||!cart.length)throw Error('Venta inválida');
 const next=structuredClone(db), used={};let total=0;
 for(const item of cart){const p=db.products.find(p=>p.id===item.id);if(!p||!Number.isInteger(item.qty)||item.qty<=0)throw Error('Producto o cantidad inválida');total+=p.price*item.qty;for(const [k,v] of Object.entries(p.recipe))used[k]=(used[k]||0)+v*item.qty;}
 for(const [k,v] of Object.entries(used)){if((next.stock[branch][k]||0)<v)throw Error('Inventario insuficiente: '+k);next.stock[branch][k]-=v;}
 next.sales.push({id,branch,cart,total,customer,date:new Date().toISOString()});const c=next.customers.find(c=>c.id===customer);if(c)c.points+=Math.floor(total/1000);return next;
}
export function transfer(db,from,to,item,qty){if(from===to||!db.stock[from]||!db.stock[to]||!Number.isFinite(qty)||qty<=0|| (db.stock[from][item]||0)<qty)throw Error('Transferencia inválida');const n=structuredClone(db);n.stock[from][item]-=qty;n.stock[to][item]=(n.stock[to][item]||0)+qty;n.transfers.push({from,to,item,qty});return n;}
