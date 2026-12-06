/* 自訂題庫：讓使用者自己貼上題目。
   一行一題，欄位用逗號（, ，）、Tab 或 | 分隔：
     題目,正確答案,錯誤選項1,錯誤選項2,錯誤選項3[,難度1~3]
     單字,意思[,難度1~3]            ← 簡易寫法，錯誤選項自動從其他題目挑
   # 開頭的行當作註解。 */
const CUSTOM_MAX=500;
function parseCustom(text){
  const ok=[],errs=[];
  String(text).replace(/^﻿/,"").split(/\r?\n/).forEach((raw,i)=>{
    const line=raw.trim();
    if(!line||line[0]==="#"||line.startsWith("//"))return;
    const f=(line.includes("|")?line.split("|"):line.split(/[,，\t]/)).map(x=>x.trim());
    const bad=m=>errs.push(`第 ${i+1} 行：${m}`);
    if(f.some(x=>!x))return bad("有欄位是空的");
    if(f.some(x=>x.length>40))return bad("單一欄位太長（最多 40 字）");
    const isD=x=>/^[123]$/.test(x);
    if(f.length===2)ok.push([f[0],f[1],1]);
    else if(f.length===3){if(!isD(f[2]))return bad("三個欄位時，第三個要是難度 1、2 或 3");ok.push([f[0],f[1],+f[2]])}
    else if(f.length===5||f.length===6){
      let d=1;
      if(f.length===6){if(!isD(f[5]))return bad("最後一欄難度要是 1、2 或 3");d=+f[5]}
      if(new Set(f.slice(1,5)).size!==4)return bad("正確答案和三個錯誤選項不能有重複");
      ok.push([f[0],f[1],f[2],f[3],f[4],d]);
    }else bad(`欄位數量不對（${f.length} 個）。要寫「題目,答案」或「題目,答案,錯1,錯2,錯3」`);
  });
  return{ok,errs};
}
const customKey=it=>it[0]+"\u0001"+it[1];
function customDiff(it){return it.length===3?it[2]:it[5]}
function customToText(items){return items.map(it=>it.length===3?`${it[0]},${it[1]},${it[2]}`:it.join(",")).join("\n")}
// 填充題：題目裡有 ___（兩個以上底線）、＿ 或（　）空格，寫成「題目,答案」就會變成選擇式填空
const customBlank=t=>/_{2,}|＿|（\s*）|\(\s*\)/.test(t);
// 回傳一題；沒有可用題目時回傳 null。items 是這個科目的自訂題庫，extra(zhToEn) 提供不夠時補充用的錯誤選項。
function makeCustomQ(items,dd,only,extra){
  const list=only?items:items.filter(it=>customDiff(it)<=dd);
  if(!list.length)return null;
  const it=list[Math.floor(Math.random()*list.length)];
  if(it.length>3)return{text:it[0],ans:it[1],opts:_shuf([it[1],it[2],it[3],it[4]]),chi:true};
  // 簡易單字題
  let text,ans,pool;
  const pairs=items.filter(x=>x.length===3&&!customBlank(x[0]));
  if(customBlank(it[0])){
    const fills=items.filter(x=>x.length===3&&customBlank(x[0]));
    const cjk=x=>/[^\x00-\x7F]/.test(x),same=x=>cjk(x)===cjk(it[1]);   // 優先挑同種文字的答案當錯誤選項
    let wrong=_others([...new Set(fills.map(x=>x[1]).filter(same))],3,it[1]);
    if(wrong.length<3)wrong=wrong.concat(_others([...new Set(fills.map(x=>x[1]))].filter(x=>!wrong.includes(x)),3-wrong.length,it[1]));
    if(wrong.length<3)wrong=wrong.concat(_others([...new Set(pairs.map(x=>x[1]).concat(extra(false)))].filter(x=>!wrong.includes(x)),3-wrong.length,it[1]));
    if(wrong.length<3)return null;
    return{text:it[0],ans:it[1],opts:_shuf([it[1],...wrong]),chi:true};
  }
  if(/[A-Za-z]/.test(it[0])&&/[^\x00-\x7F]/.test(it[1])&&Math.random()<.3){
    text=`「${it[1]}」的英文是？`;ans=it[0];pool=pairs.map(x=>x[0]).concat(extra(true));
  }else if(/[A-Za-z]/.test(it[0])&&/[^\x00-\x7F]/.test(it[1])){
    text=`「${it[0]}」的中文是？`;ans=it[1];pool=pairs.map(x=>x[1]).concat(extra(false));
  }else{text=`「${it[0]}」的答案是？`;ans=it[1];pool=pairs.map(x=>x[1]).concat(extra(false))}
  const wrong=_others([...new Set(pool)],3,ans);
  if(wrong.length<3)return null;
  return{text,ans,opts:_shuf([ans,...wrong]),chi:true};
}

/* ---- 分享代碼：把整個自訂題庫壓縮成一串文字（MH1:開頭），可以用 LINE 傳給別人貼上匯入 ---- */
const _b64=u8=>{let s="";for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode(...u8.subarray(i,i+8192));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
const _unb64=t=>{t=t.replace(/-/g,"+").replace(/_/g,"/");while(t.length%4)t+="=";const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
async function _stream(bytes,Ctor,fmt){return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new Ctor(fmt))).arrayBuffer())}
async function _pack(pre,obj){
  let bytes=new TextEncoder().encode(JSON.stringify(obj)),tag="0";
  if(typeof CompressionStream!=="undefined"){try{bytes=await _stream(bytes,CompressionStream,"deflate-raw");tag="1"}catch(e){}}
  return pre+tag+":"+_b64(bytes);
}
// 容錯：代碼被 LINE／備忘錄換行、前後多了文字、冒號變全形時，也能找回來
const _clean=t=>{const m=String(t).replace(/[：﹕]/g,":").match(/m[hs][01]:[A-Za-z0-9_\-\s]+/i);return m?(m[0].slice(0,3).toUpperCase()+m[0].slice(3)).replace(/\s+/g,""):String(t).trim()};   // 開頭 MS1:/MH1: 不分大小寫（iPad 會自動改成 ms1:）
async function _unpack(code,pre){
  code=_clean(code);
  if(!new RegExp("^"+pre+"[01]:[A-Za-z0-9_-]+$").test(code))throw new Error("這不是有效的代碼，請確認有完整複製");
  let bytes;try{bytes=_unb64(code.slice(4))}catch(e){throw new Error("代碼不完整或被截斷")}
  if(code[2]==="1"){
    if(typeof DecompressionStream==="undefined")throw new Error("這個瀏覽器不支援解壓縮，請換新版 Chrome 或 Safari");
    try{bytes=await _stream(bytes,DecompressionStream,"deflate-raw")}catch(e){throw new Error("代碼不完整或被截斷")}
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}
const packBank=c=>_pack("MH",c),packSave=d=>_pack("MS",d),unpackSave=code=>_unpack(code,"MS");
const isBankCode=t=>/^MH[01]:[A-Za-z0-9_-]+$/.test(_clean(t));
const isSaveCode=t=>/^MS[01]:[A-Za-z0-9_-]+$/.test(_clean(t));
function validItem(it){
  if(!Array.isArray(it)||!it.every((x,i)=>typeof x==="string"?x&&x.length<=40:i===it.length-1&&[1,2,3].includes(x)))return false;
  if(it.length===3)return typeof it[0]==="string"&&typeof it[1]==="string"&&[1,2,3].includes(it[2]);
  return it.length===6&&new Set(it.slice(1,5)).size===4&&[1,2,3].includes(it[5]);
}
async function unpackBank(code){
  const o=await _unpack(code,"MH"),out={};
  for(const m of["chi","eng","sci","soc"])if(Array.isArray(o[m]))out[m]=o[m].filter(validItem);
  return out;
}
