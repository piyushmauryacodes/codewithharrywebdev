import fs from "fs/promises"
import fsn from "fs"
import path from "path"


const basepath = "C:\\Users\\golde\\Documents\\piyush coding\\piyushmaurya\\java with code with harry\\video 93"

let files = await fs.readdir(basepath)

for (const item of files) {
    let ext = item.split(".")[item.split(".").length - 1]
    if (ext != "js" && ext != "json" && item.split(".").length > 1)
        if (fsn.existsSync(path.join(basepath, ext))) {
            //move the file to this directory if is not a js orjson file
            fs.rename(path.join(basepath, item), path.join(basepath, ext, item))
        }
        else {
            fs.mkdir(ext)
            fs.rename(path.join(basepath, item), path.join(basepath, ext, item))
        }
        console.log(ext)
    }
 