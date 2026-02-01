const  http=require("http")

 const server=http.createServer((req,res)=>{
    if(req.method==="GET" && req.url==="/health"){
        res.writeHead(200,{"Content-type":"application/json"});
        res.end(JSON.stringify({status:"up"}));
    }
    else{
        res.writeHead(404,{"Content-type":"text/plain"});
        res.end("Route  not  found ");
    }
    
 });
 server.listen(3000,()=>{
    console.log("server  running  on port 3000");
 })