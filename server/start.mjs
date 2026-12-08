import http from 'node:http';
import os from 'node:os';
import { readFile, stat, statfs, realpath } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { timingSafeEqual } from 'node:crypto';
const token = process.env.BLIVET_ADMIN_TOKEN;
if (!token || token.length < 32) throw new Error('Set BLIVET_ADMIN_TOKEN (at least 32 characters)');
const root = await realpath('dist');
const volume = process.env.BLIVET_DATA_PATH;
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'};
const authorized = req => {
  const a = Buffer.from(req.headers.authorization || '');
  const b = Buffer.from('Basic '+Buffer.from('admin:'+token).toString('base64'));
  return a.length === b.length && timingSafeEqual(a,b);
};
http.createServer(async (req,res)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  if (!authorized(req)) {res.writeHead(401,{'WWW-Authenticate':'Basic realm="BLIVET"'});return res.end('Authentication required');}
  if (req.method !== 'GET') {res.writeHead(405);return res.end();}
  try {
    const url = new URL(req.url,'http://localhost');
    if(url.pathname === '/api/system'){
      let storage = null;
      if(volume && process.platform==='linux'){
        try {
          const path = await realpath(volume);
          const mounts = (await readFile('/proc/self/mountinfo','utf8')).split('\n');
          if(mounts.some(line=>line.split(' ')[4]===path)){
            const s=await statfs(path);
            storage={total:s.blocks*s.bsize,available:s.bavail*s.bsize};
          }
        } catch {}
      }
      res.setHeader('Content-Type','application/json');
      return res.end(JSON.stringify({platform:os.platform(),cpu:os.cpus()[0]?.model,cores:os.cpus().length,load:os.platform()==='linux'?os.loadavg()[0]:null,ramTotal:os.totalmem(),ramFree:os.freemem(),uptime:os.uptime(),storage,temperature:null,at:new Date().toISOString()}));
    }
    let file=resolve(root,'.'+decodeURIComponent(url.pathname));
    if(file!==root&&!file.startsWith(root+sep))throw Error();
    if((await stat(file)).isDirectory())file=resolve(file,'index.html');
    file=await realpath(file);
    if(!file.startsWith(root+sep))throw Error();
    res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');
    res.end(await readFile(file));
  } catch {res.writeHead(404);res.end('Not found');}
}).listen(4321,'127.0.0.1',()=>console.log('BLIVET listening on loopback:4321'));
