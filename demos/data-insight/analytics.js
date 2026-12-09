export const sample = [
["2026-01","Centro","Hardware",12,120,75],["2026-01","Norte","Software",19,89,29],["2026-02","Sur","Servicios",8,220,110],["2026-02","Centro","Software",15,89,29],["2026-03","Norte","Hardware",23,120,75],["2026-03","Sur","Software",14,89,29],["2026-04","Centro","Servicios",16,220,110],["2026-04","Norte","Software",21,89,29],["2026-05","Sur","Hardware",18,120,75],["2026-05","Centro","Software",25,89,29],["2026-06","Norte","Servicios",11,220,110],["2026-06","Sur","Software",28,89,29],["2026-07","Centro","Hardware",24,120,75],["2026-07","Norte","Software",31,89,29],["2026-08","Sur","Servicios",17,220,110],["2026-08","Centro","Software",29,89,29],["2026-09","Norte","Hardware",30,120,75],["2026-09","Sur","Software",34,89,29],["2026-10","Centro","Servicios",22,220,110],["2026-10","Norte","Software",36,89,29],["2026-11","Sur","Hardware",26,120,75],["2026-11","Centro","Software",38,89,29],["2026-12","Norte","Servicios",24,220,110],["2026-12","Sur","Software",40,89,29]
].map(([month,region,category,units,price,cost])=>({month,region,category,units,price,cost}));
export function aggregate(rows,filters={}){
 const selected=rows.filter(r=>(!filters.region||r.region===filters.region)&&(!filters.category||r.category===filters.category));
 const totals={revenue:0,profit:0,units:0},months={},categories={};
 for(const r of selected){const revenue=r.units*r.price,profit=r.units*(r.price-r.cost);totals.revenue+=revenue;totals.profit+=profit;totals.units+=r.units;months[r.month]=(months[r.month]||0)+revenue;categories[r.category]=(categories[r.category]||0)+revenue}
 return {...totals,margin:totals.revenue?100*totals.profit/totals.revenue:0,months:Object.entries(months).sort(([a],[b])=>a.localeCompare(b)),categories:Object.entries(categories).sort((a,b)=>b[1]-a[1]),selected};
}
export function csv(rows){return "month,region,category,units,price,cost\n"+rows.map(r=>[r.month,r.region,r.category,r.units,r.price,r.cost].join(",")).join("\n")+"\n"}
