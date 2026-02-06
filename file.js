import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
// import { ifError } from "assert";

const  __filename = fileURLToPath(import.meta.url);
const  __dirname = path.dirname(__filename);

const server = http.createServer((req,res) => {
    const filePath = path.join(__dirname, "message.txt");

    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            res.writeHead(500, { "content-Type": "text/plain" });
            res.end("error reading file");
        } else {
            res.writeHead(200, { "content-type": "text/plain" });
            res.end(data);
        }

    });
});
server.listen(5000,()=> {
    console.log("Server is running on port 5000");
});
