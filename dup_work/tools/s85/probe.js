const fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..','..','..'));
const {JSDOM}=require('jsdom');
const html=fs.readFileSync('canitakethis.html','utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://canitakethis.co'});const w=dom.window;
const CVAPE=require(path.resolve('country_vape.js')),CPLANT=require(path.resolve('country_plants.js')),FOODD=require(path.resolve('food_detail.js'));
setTimeout(()=>{
 const want=process.argv.slice(2);
 w.COUNTRIES.filter(c=>want.includes(c.name)).forEach(c=>{
  console.log('=====',c.name);
  ['alcohol','cash','tobacco','plants','vape'].forEach(cat=>{Object.assign(w.S,{mode:'country',cat,country:c.name,detail:null});let v=w.verdict();const cv=cat==='vape'?CVAPE.build(c):cat==='plants'?CPLANT.build(c):null;if(cv&&cv.card)v=Object.assign({},v,cv.card);console.log(cat,'|',v&&v.status,'|',v&&v.head,'|',JSON.stringify(v&&v.lines));});
  Object.assign(w.S,{mode:'country',cat:'animal',country:c.name,animal:'Dog',dogSize:null});const vd=w.animalVerdict();console.log('pets',vd.status,'|',vd.head,'|',JSON.stringify(vd.lines));
  const fc=FOODD.cards(c.name);console.log('food cards',fc?fc.length:null, fc&&fc[0]?JSON.stringify(fc[0]).slice(0,300):'');
  console.log('food detail',FOODD.DETAIL[c.name]?FOODD.DETAIL[c.name].answer:null);
 });process.exit(0)},400);
