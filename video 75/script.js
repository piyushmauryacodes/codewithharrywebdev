console.log("script is running...")
const callback=(arg)=>{
    console.log(arg)
}

function loadscript(src, callback){
    let sc=document.createElement('script')
    sc.src=src;
    sc.onload=()=>callback("harry")
    document.head.append(sc)

}
loadscript('https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js',callback)
