import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat, mkdir, writeFile } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { spawn } from "node:child_process";

const root=resolve("out"), output=resolve("qa-results");
await mkdir(output,{recursive:true});
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript",".css":"text/css",".json":"application/json",".svg":"image/svg+xml",".woff2":"font/woff2",".png":"image/png",".jpg":"image/jpeg",".webp":"image/webp",".ico":"image/x-icon",".txt":"text/plain"};
const server=createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,"http://localhost");
  let file=resolve(root,"."+decodeURIComponent(url.pathname));
  if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403).end();return}
  if((await stat(file)).isDirectory())file=resolve(file,"index.html");
  const body=await readFile(file);
  res.writeHead(200,{"content-type":mime[extname(file)]??"application/octet-stream"}).end(body);
 }catch{res.writeHead(404).end("Not found")}
});
await new Promise((ok,fail)=>{server.once("error",fail);server.listen(4173,"127.0.0.1",ok)});
const url="http://127.0.0.1:4173";
const slugs=["inktoear","edutarget","bo-football-intelligence","ai-audio-series","service-call-intelligence","spare-parts-recommendation","service-failure-early-warning","customer-service-copilot","technical-service-rag","decisioncore-ai","transcraft","hr-copilot"];
const routes=["/","/projects/",...slugs.map(s=>"/projects/"+s+"/")];
const results={routes:[],lighthouse:[],errors:[]};
let browser;
function check(test,message){if(!test)results.errors.push(message)}
try{
 browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}: {})});
 for(const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:740}]){
  const context=await browser.newContext({viewport});
  const page=await context.newPage();
  page.on("pageerror",e=>results.errors.push("Browser error: "+e.message));
  for(const route of routes){
   try{
    const resp=await page.goto(url+route,{waitUntil:"networkidle"});
    assert.equal(resp?.status(),200);
    for(const lang of ["en","tr"]){
     await page.getByRole("button",{name:lang.toUpperCase(),exact:true}).click();
     await page.waitForFunction(l=>document.documentElement.lang===l,lang);
     check(await page.locator("h1").count()===1,route+" "+lang+": expected one H1");
     check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+" "+lang+" "+viewport.width+": overflow");
     if(route.startsWith("/projects/")&&route!=="/projects/"){
      await page.getByRole("heading",{name:lang==="en"?"Evidence & evaluation":"Kanıt ve değerlendirme",exact:true}).waitFor();
      await page.getByRole("heading",{name:lang==="en"?"Limitations & status":"Sınırlılıklar ve durum",exact:true}).waitFor();
     }
     if(route==="/"||route==="/projects/inktoear/"){
      const storeLink=page.getByRole("link",{name:lang==="en"?"Download on the App Store":"App Store’dan indir",exact:true});
      check(await storeLink.count()===1,route+" "+lang+": expected one App Store CTA");
      if(await storeLink.count()===1)check(await storeLink.getAttribute("href")===(lang==="tr"?"https://apps.apple.com/tr/app/inktoear-translate-pdf-epub/id6840424441":"https://apps.apple.com/us/app/inktoear-translate-pdf-epub/id6840424441"),route+" "+lang+": incorrect App Store URL");
     }
     const links=await page.locator("a[href]").evaluateAll(nodes=>nodes.map(a=>a.getAttribute("href")));
     for(const href of new Set(links)){
      if(!href||!href.startsWith("/")||href.startsWith("//"))continue;
      const path=href.split("#")[0];
      if(!path)continue;
      const linkResp=await context.request.get(url+path);
      check(linkResp.ok(),route+" broken internal link "+href);
     }
     const axe=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
     const critical=axe.violations.filter(v=>v.impact==="critical"||v.impact==="serious");
     results.routes.push({route,viewport,lang,axe:axe.violations.map(v=>({id:v.id,impact:v.impact})),passed:critical.length===0});
     check(!critical.length,route+" "+lang+" axe: "+critical.map(v=>v.id).join(", "));
    }
    if(viewport.width===1440||viewport.width===390)await page.screenshot({path:resolve(output,(route==="/"?"home":route.replaceAll("/","-"))+"-"+viewport.width+".png"),fullPage:true});
   }catch(e){results.errors.push(route+" "+viewport.width+": "+e.message)}
  }
  await page.goto(url+"/");await page.getByRole("button",{name:"TR",exact:true}).click();await page.reload();await page.waitForFunction(()=>document.documentElement.lang==="tr");
  await page.keyboard.press("Tab");check(await page.locator(".skip-link").evaluate(e=>e===document.activeElement),"Skip link not first tab target");
  await context.close();
 }
 const worldContext=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"no-preference"});const worldPage=await worldContext.newPage();
 await worldPage.goto(url+"/",{waitUntil:"networkidle"});
 const sceneSteps=worldPage.locator(".world-step");check(await sceneSteps.count()===4,"World: four stages expected");
 if(await sceneSteps.count()===4){
  const positions=[];
  for(const i of [0,1,2,3,1,0]){
   await sceneSteps.nth(i).evaluate(e=>e.scrollIntoView({block:"center",behavior:"instant"}));
   await worldPage.waitForFunction(n=>document.querySelector(".world-journey")?.getAttribute("data-world-active")===String(n),i);
   const vb=await worldPage.locator(".world-panorama").getAttribute("viewBox");positions.push({stage:i,viewBox:vb});
   check(!!vb&&Math.abs(Number(vb.split(" ")[0])+Number(vb.split(" ")[2])/2-[360,1020,1680,2340][i])<12,"World camera position mismatch "+i);
  }
  results.world={positions};
 }
 await worldContext.close();
 const staticContext=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"reduce"});const staticPage=await staticContext.newPage();await staticPage.goto(url+"/");
 check(!(await staticPage.locator(".world-stage").isVisible()),"Reduced motion: sticky scene should be hidden");
 check(await staticPage.locator(".world-mobile-art:visible").count()===4,"Reduced motion: four static scenes expected");await staticContext.close();
 const chromePath=process.env.CHROME_PATH||chromium.executablePath();
 await browser.close();browser=null;
 for(const route of ["/","/projects/","/projects/inktoear/"]){
  const name=route==="/"?"home":route.replaceAll("/","-");
  const report=resolve(output,"lighthouse-"+name+".json");
  const code=await new Promise((ok,fail)=>{
   const proc=spawn(process.execPath,[resolve("node_modules/lighthouse/cli/index.js"),url+route,"--quiet","--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage","--only-categories=performance,accessibility,seo","--output=json","--output-path="+report],{stdio:"inherit",env:{...process.env,CHROME_PATH:chromePath}});proc.once("error",fail);proc.once("exit",ok);
  });
  if(code!==0){results.errors.push("Lighthouse failed: "+route);continue}
  const r=JSON.parse(await readFile(report,"utf8"));
  const scores=Object.fromEntries(["performance","accessibility","seo"].map(k=>[k,Math.round((r.categories[k]?.score??0)*100)]));
  results.lighthouse.push({route,scores});
  check(scores.performance>=95&&scores.accessibility>=95&&scores.seo===100,"Lighthouse target not met: "+route+" "+JSON.stringify(scores));
 }
}catch(e){results.errors.push(e.stack??String(e))}
finally{
 if(browser)await browser.close();
 await new Promise(ok=>server.close(ok));
 await writeFile(resolve(output,"summary.json"),JSON.stringify(results,null,2));
 console.log(JSON.stringify({checks:results.routes.length,lighthouse:results.lighthouse,errors:results.errors},null,2));
}
if(results.errors.length)process.exitCode=1;
