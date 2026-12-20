import fs from 'node:fs'
const read=name=>fs.readFileSync(name,'utf8').replaceAll('\r','')
const html=read('index.html')
new Function(html.split('<script>')[1].split('</script>')[0])
fs.writeFileSync('top9-cloud.mjs','const HTML='+JSON.stringify(html)+'\n'+read('top9.mjs').replaceAll('export ','')+'\n'+read('cloud.txt'))
