import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8')
const page=read('modules/market-cost/index.html')
test('首頁直達模擬器，沒有行情請求或定時工作',()=>{
 assert.ok(read('content/home.js').includes('href="modules/market-cost/index.html"'))
 assert.ok(page.includes('href="../../index.html"'))
 assert.doesNotMatch(page,/fetch\(|XMLHttpRequest|http-equiv="refresh"/)
 assert.doesNotMatch(read('.github/workflows/update-market.yml'),/schedule:|export_snapshot/)
})
test('手動輸入與目標毛利試算',()=>{
 const script=page.split('<script>')[1].split('</script>')[0]
 const run=vm.runInNewContext(script.slice(0,script.indexOf('function field'))+'; (s,p)=>calculate({...defaults,...s},p)')
 const c=run({})
 assert.ok(Math.abs(c.cost/c.quote-.75)<1e-9)
 assert.ok(Math.abs(run({loss:0,labor:10},10).labor-6.05)<1e-9)
})
