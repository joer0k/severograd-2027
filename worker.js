importScripts('py/pyodide.js')
const runtime=loadPyodide({indexURL:new URL('py/',location.href).href})
runtime.then(()=>postMessage('ready')).catch(e=>postMessage({error:String(e)}))
onmessage=async({data})=>{
 let result
 try{
 const py=await runtime
 function simulate(level){
 const g=py.toPy({payload:JSON.stringify({level,code:data.code})})
 try{return JSON.parse(py.runPython(data.engine,{globals:g}))}
 finally{g.destroy()}
 }
 result=simulate(data.level)
 result.checks=[]
 if(!result.msg){
 for(const patch of data.extra||[]){
 postMessage({base:result})
 result.checks.push(!simulate({...data.level,...patch,alt:null}).msg)
 }}
 postMessage(result)
 }catch(e){postMessage(result?{...result,incomplete:true}:{error:String(e).slice(-600)})}
}
