const fs=require('fs');
const L=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));
const D='2026-12-24';
const nat={
 austria:'read 2026-12-24 (live): bmf.gv.at duty-free amounts and allowances, non-EU entry: 200 cigarettes or 100 cigarillos or 50 cigars or 250 g, traveller 17 or older; card matches',
 czechia:'read 2026-12-24 (archived copy of celnisprava.gov.cz traveller page; live site not reachable from here): Czech excise-law wording on the tobacco exemption, under-17s excluded; card matches',
 denmark:'read 2026-12-24 (live): info.skat.dk F.A.29 Rejsegods: 200 cigarettes or 100 cigarillos or 50 cigars or 250 g, age 17; card matches',
 finland:'read 2026-12-24 (archived 2026 copy of tulli.fi traveller imports; live returns 403 to this network): 200 cigarettes or 50 cigars or 100 cigarillos or 250 g from outside the EU, own use only, aged 18 or over; card age line corrected from 17 to 18',
 france:'read 2026-12-24 (live): douane.gouv.fr exemptions in quantities and values: 200 cigarettes, 100 cigarillos, 50 cigars, 250 g, under-17s excluded; card matches',
 germany:'read 2026-12-24 (live): zoll.de travellers allowances: 200 cigarettes or 100 cigarillos or 50 cigars or 250 g, importer 17 or older; card matches',
 hungary:'read 2026-12-24 (live): nav.gov.hu utastajekoztato dohanyaruk: air 200 cigarettes, road or rail 40; card matches',
 italy:'read 2026-12-24 (live PDF): ADM Carta doganale del viaggiatore July 2025, non-EU purchases: 200 cigarettes, 100 cigarillos, 50 cigars, 250 g; card matches',
 luxembourg:'read 2026-12-24 (live): douanes.public.lu franchises hors CE: 200 cigarettes or 100 cigarillos or 50 cigars or 250 g; card matches',
 netherlands:'read 2026-12-24 (live): douane.nl cigarettes or tobacco page: 200 cigarettes or 50 cigars or 250 g or 100 cigarillos, 17 and older; card matches',
 slovenia:'read 2026-12-24 (live): fu.gov.si import of alcoholic beverages and tobacco products: 200 cigarettes, 100 cigarillos, 50 cigars, 250 g; card matches',
 spain:'read 2026-12-24 (live): sede.agenciatributaria.gob.es franquicias: 200 cigarettes or 100 cigarillos or 50 cigars or 250 g; card matches',
 sweden:'read 2026-12-24 (archived 2026 copy of tullverket.se; live returns 403 to this network): 200 cigarettes, 100 cigarillos, 50 cigars, 250 g, must be 18 or over; card age line corrected from 17 to 18',
 romania:'read 2026-12-24 (archived copy of customs.ro traveller page dated 2026-06-17; live returns 403): 200 cigarettes by air, 40 by other transport, 100 cigarillos, 50 cigars, 250 g, under-17s excluded. This differs from the EU Your Europe page, which lists Romania at the lower limit for all travellers; the card keeps the lower figure (40) and the page text states both'
};
for(const [c,txt] of Object.entries(nat)){
  const e=L['country/'+c+'/tobacco'];
  e.official=e.official.filter(x=>!/national customs page was not opened/.test(x)||true).map(x=>x.replace('; national customs page was not opened',''));
  e.official.push(txt); e.date=D;
}
fs.writeFileSync('ladder_log.json',JSON.stringify(L,null,1));
const U=JSON.parse(fs.readFileSync('country_unique.json','utf8'));
const r=U.tobacco.romania;
r.p[1]='The Romanian Customs Authority traveller page for arrivals from non-EU countries (archived copy of 17 June 2026) lists 200 cigarettes for travellers arriving by air and 40 cigarettes by other means, plus 100 cigarillos, 50 cigars or 250 g of smoking tobacco, and gives nothing to travellers under 17. That differs from the EU\'s Your Europe page (checked 24 December 2026), which lists Romania among the countries applying the lower limit of 40 cigarettes to all travellers. The card shows the lower figure, so plan on 40 and confirm with Romanian customs before you fly. A TAROM page also mentions 200 cigarettes, but as a declaration threshold, not the duty-free allowance.'+(r.p[1].indexOf('Press reports')>=0?' '+r.p[1].slice(r.p[1].indexOf('Press reports')):'');
fs.writeFileSync('country_unique.json',JSON.stringify(U));
