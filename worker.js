importScripts('py/pyodide.js')
const runtime=loadPyodide({indexURL:new URL('py/',location.href).href})
runtime.then(()=>postMessage('ready')).catch(e=>postMessage({error:String(e)}))
onmessage=async({data})=>{
 try{
 const py=await runtime
 const g=py.toPy({payload:JSON.stringify(data)})
 postMessage(JSON.parse(py.runPython(data.engine,{globals:g})))
 g.destroy()
 }catch(e){postMessage({error:String(e).slice(-600)})}
}
