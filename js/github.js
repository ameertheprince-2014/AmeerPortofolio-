import {builds} from './content.js';
const urls={"Atlasia": "https://atlasia-site.vercel.app", "LaunchKit": "https://launchkit-js.vercel.app", "lithosphere-DAIS": "https://lithosphere-dais.vercel.app/", "FLUXORA": "https://fluxora-site-ten.vercel.app", "CodeVerse-": "codeverse-x.vercel.app", "AstraForge": "https://astraforge-one.vercel.app", "OpCode": "https://opcode-ashen.vercel.app", "ROYAL": "https://royal-x-ten.vercel.app/", "Peel-Lab": "https://peellab-app.vercel.app/", "AgriPulse": "https://agripulse-1.vercel.app/"};
export const model={status:'saved',source:{profile:{name:'Ameer Marwan',location:'Saudi Arabia'},repos:[]}};
export function webURL(value){try{const u=new URL(value);return u.protocol==='https:'?u.href:''}catch{return ''}}
export function projects(){return builds.map(p=>({...p,url:urls[p.repo]&&new URL(urls[p.repo].startsWith('http')?(urls[p.repo].startsWith('http')?urls[p.repo]:'https://'+urls[p.repo]):'https://'+urls[p.repo]).hostname.endsWith('.vercel.app')?(urls[p.repo].startsWith('http')?urls[p.repo]:'https://'+urls[p.repo]):'',projectURL:'/work/'+p.id+'/',album:'/albums/'+p.id+'/',language:p.tools,repoUrl:''}))}
export async function sync(){}
