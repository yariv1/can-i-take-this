const fs=require('fs');const j=JSON.parse(fs.readFileSync('med_unique.json','utf8'));
j.sudafed.colombia="Colombia\u2019s Ministry of Health Resolution 3962 of 2009 bans the manufacture, import and sale of medicines containing pseudoephedrine, alone or combined, in any strength, and Invima says no approved product contains it. Sudafed should stay at home. Article 59\u2019s 30-day allowance for medicines on the 1961 and 1971 convention lists does not name pseudoephedrine. Ask Invima if you need it for a medical reason.";
j.codeine.indonesia="Codeine is not named in the BPOM leaflet, but it is a narcotic under the 1961 UN convention, and under Regulation 28 of 2023 narcotics are not permitted in passenger belongings. Psychotropic medicines need a prescription, up to 60 days of treatment. Customs decides on full release, partial release or detention. Do not pack codeine; ask your doctor for an alternative.";
const pre={panama:"Panama\u2019s Ministry of Health said on 22 July 2023 that cannabis-derived products are not authorised for sale, and only licensed companies may import them, so CBD oil is treated as not allowed. ",
bahrain:"The UK government says CBD oil is illegal in Bahrain, so leave it at home. ",
egypt:"The US government says travellers have been arrested and convicted for entering Egypt with CBD products, even with a prescription, so leave it at home. ",
indonesia:"The UK government says CBD oils and other cannabis products are illegal in Indonesia in any form, so leave them at home. ",
nepal:"The UK government says CBD products are illegal in Nepal and police may charge you with drug possession, so leave them at home. ",
qatar:"The US government says CBD products are illegal in Qatar, so leave them at home. ",
russia:"The UK government says CBD is illegal in Russia, including oils bought legally elsewhere, so leave it at home. ",
sweden:"The US government says CBD products are illegal to bring into Sweden, so leave them at home. ",
"united-arab-emirates":"The UK government says products containing CBD are illegal in the UAE and will be confiscated, so leave them at home. ",
"south-korea":"South Korea\u2019s drug safety ministry classes CBD as a narcotic (news report of June 2025), so it needs a legal exception such as an approved medicine. "};
for(const c in pre){if(!j['cbd-oil'][c].startsWith(pre[c].slice(0,20)))j['cbd-oil'][c]=pre[c]+j['cbd-oil'][c];}
fs.writeFileSync('med_unique.json',JSON.stringify(j,null,1));console.log('ok');
