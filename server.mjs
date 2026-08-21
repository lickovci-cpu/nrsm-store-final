import http from 'http';
import fs from 'fs';
import path from 'path';
const root=process.cwd();
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.json':'application/json'};
http.createServer((req,res)=>{
  let u=decodeURIComponent(req.url.split('?')[0]); if(u==='/') u='/index.html';
  const p=path.normalize(path.join(root,u));
  if(!p.startsWith(root)){res.writeHead(403);return res.end('Forbidden');}
  fs.stat(p,(e,s)=>{
    if(e||!s.isFile()){res.writeHead(404);return res.end('Not found');}
    res.writeHead(200,{'Content-Type':types[path.extname(p).toLowerCase()]||'application/octet-stream'});
    fs.createReadStream(p).pipe(res);
  });
}).listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('NŘŠM running'));
