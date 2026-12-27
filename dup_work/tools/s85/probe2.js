const fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..','..','..'));
const {JSDOM}=require('jsdom');
const html=fs.readFileSync('canitakethis.html','utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://canitakethis.co'});const w=dom.window;
const CVAPE=require(path.resolve('country_vape.js')),CPLANT=require(path.resolve('country_plants.js')),FOODD=require(path.resolve('food_detail.js'));
setTimeout(()=>{
 const st={},heads={};let det=0,n=0;
 w.COUNTRIES.forEach(c=>{n++;
  ['alcohol','cash','tobacco','plants','vape'].forEach(cat=>{Object.assign(w.S,{mode:'country',cat,country:c.name,detail:null});let v=w.verdict();const cv=cat==='vape'?CVAPE.build(c):cat==='plants'?CPLANT.build(c):null;if(cv&&cv.card)v=Object.assign({},v,cv.card);
   const k=cat+':'+(v&&v.status);st[k]=(st[k]||0)+1;(heads[k]=heads[k]||new Set()).add((v.head||'').replace(/[0-9€$£.,]+/g,'#').slice(0,60));});
  if(FOODD.DETAIL[c.name])det++;
 });
 console.log(n,'countries; food detail',det);console.log(st);
 Object.keys(heads).forEach(k=>console.log(k,[...heads[k]].slice(0,6)));
 process.exit(0)},400);
