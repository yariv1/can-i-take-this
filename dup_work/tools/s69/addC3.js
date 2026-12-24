const fs=require('fs');let h=fs.readFileSync('canitakethis.html','utf8');
function appC(country,line){const key=/^[A-Za-z]+$/.test(country)?country:"'"+country+"'";const i=h.indexOf('\n'+key+':{c:[');if(i<0)throw 'nonote '+country;const j=h.indexOf('],o:',i);h=h.slice(0,j)+','+JSON.stringify(line)+h.slice(j);}
function appAuth(country,label,url,after){const key=/^[A-Za-z]+$/.test(country)?country:"'"+country+"'";const i=h.indexOf('\n'+key+":[{label:"+after);if(i<0)throw 'noauth '+country;const e=h.indexOf('}],',i);h=h.slice(0,e+1)+',{label:'+JSON.stringify(label)+',url:'+JSON.stringify(url)+'}'+h.slice(e+1);}
appC('Ethiopia','Ethiopia (Ethiopian Food and Drug Authority, port clearance guideline, version 001, 2025): for controlled substances (narcotics, psychotropics and precursors) you need a valid prescription issued within the last three months, an official request to the EFDA for clearance and release, and a copy of your passport or national ID. A prescription issued abroad must carry the prescriber\u2019s full name, signature, registration number if available, and the drug name, dose, quantity and duration, with the total quantity written in words and numbers.');
appAuth('Ethiopia','Ethiopian Food and Drug Authority \u2014 port clearance guideline for medicines (2025), section on medicines for personal use','https://www.efda.gov.et/wp-content/uploads/2025/09/Guideline-For-Medicine-and-Medicine-Raw-Material-Port-Clearance-version-001-2025.pdf','"Ethiopian Food');
appC('Malta','Malta (Superintendence of Public Health, guidelines for travellers): carry a prescription or certificate from a registered doctor that covers your stay, with the medicine in its original packaging and an amount matching the length of stay. For narcotic or psychotropic medicines a Schengen certificate is also advised when Malta or your departure country is in the Schengen area.');
appAuth('Malta','Malta Superintendence of Public Health \u2014 guidelines for travellers carrying medicines','https://superintendencepublichealth.gov.mt/en/pharmaceutical-unit/guidelines-for-travellers/','"INCB');
fs.writeFileSync('canitakethis.html',h);
const log=JSON.parse(fs.readFileSync('ladder_log.json','utf8'));const d='2026-12-24';
const T={brazil:'WebSearch (Portuguese): gov.br/anvisa import manual for individuals (LPCO) and Portaria 344 lists read as search results only, no baggage rule for controlled medicines; Receita Federal lists medicines as restricted goods',
ethiopia:'READ: efda.gov.et port clearance guideline 2025 (PDF, section 6 personal use), added to the page; tripbase.com, entrybrief.com conflicting, not used',
france:'WebSearch (French): ansm.sante.fr travelling with medicines and douane.gouv.fr: certificate is for leaving France, none needed for entering; card kept',
indonesia:'WebSearch (Indonesian): pom.go.id, peraturan.go.id BPOM 28/2023 (card source); ddtc.co.id news says 90 days for foreigners, unofficial and conflicting, not used',
jamaica:'WebSearch: jamaica-brussels.be, jhcottawa.ca embassy pages (permit from Ministry of Health with physician letter and prescription copy: already on the page); mfaft.gov.jm page 404 earlier',
jordan:'WebSearch: jordantimes.com JFDA article (3 months, approvals) and INCB filing (6 months): sources conflict, official INCB filing kept; tripbase.com not used',
lithuania:'WebSearch: muitine.lrv.lt Medicine during a trip (card source: 15/30 days, certificate); skrendu.lt, iamovers.org third-party',
luxembourg:'WebSearch (French): santesecu.public.lu Schengen/non-Schengen certificate forms; INCB filing (card source) kept; Schengen certificate max 30 days',
maldives:'WebSearch: qr.wto.org/en/qrs/3077 and Maldives Customs (prescription for controlled drugs: card source); tripbase.com, visaverge.com third-party, not used',
malta:'READ: superintendencepublichealth.gov.mt guidelines for travellers (browser pane), added to the page',
mauritius:'WebSearch: mra.mu FAQ (valid prescription), mra.mu drugs offences page; travel.state.gov (US government, unofficial): 1 month controlled, Government Pharmacist approval; card source MRA already covers',
peru:'WebSearch (Spanish): sunat.gob.pe baggage rules, digemid.minsa.gob.pe Consideraciones 2026, INCB filing (card source); DIGEMID exceptional authorization already on the page',
romania:'WebSearch (Romanian): anm.ro, legislatie.just.ro Law 339/2005: no traveller rule found; customs.ro written declaration (card source) read via Wayback',
russia:'WebSearch: qr.wto.org/en/qrs/3644, kdmid.ru memo, uralairlines.ru EAEU summary (documents for medicines): card source Federal Customs Service kept',
'south-korea':'WebSearch: um.dk Danish embassy (unofficial: MFDS online application before arrival), overseas.mofa.go.kr; card source MFDS requirement and INCB 90 days kept',
'sri-lanka':'WebSearch: nmra.gov.lk bringing personal medicines page and controlled substances page (card source); 4stogo.com, tripbase.com third-party conflicting, not used',
sweden:'WebSearch (Swedish): 1177.se travelling with medicines (Schengen certificate 30 days, 90 days outside Schengen schedules IV/V: regional health service); INCB filing (card source) kept',
'united-states':'WebSearch: fda.gov personal importation, dea.gov traveling with medication (403 to automated reading), govinfo.gov 2004 Federal Register rule; DEA/FDA card source kept',
vietnam:'WebSearch: vietnamembassy.org.au bring medication (7 days narcotic, 10 days psychotropic: same as the Customs card), vietnamtourism.com third-party not used'};
for(const c in T)for(const m of ['adderall','codeine','ritalin']){const k='medication/'+m+'/'+c;if(!log[k]){console.log('nolog',k);continue}const e=log[k];e.other=e.other||[];e.other.push('tried 2026-12-24 step 2/fresh check '+T[c])}
fs.writeFileSync('ladder_log.json',JSON.stringify(log,null,1));
