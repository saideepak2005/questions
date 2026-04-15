const fs = require('fs');

const writestream = fs.createWriteStream('C:\\Users\\91996\\Desktop\\FSD\\task5\\sample.txt');
writestream.write("hello Stream saideepak");
writestream.end();

const readstream = fs.createReadStream('C:\\Users\\91996\\Desktop\\FSD\\task5\\sample.txt' , 'utf-8');
readstream.on('data', (chunk)=>{
    console.log(chunk);
});

const readstream2 = fs.createReadStream('C:\\Users\\91996\\Desktop\\FSD\\task5\\sample.txt' , 'utf-8');
const writestream2 = fs.createWriteStream('C:\\Users\\91996\\Desktop\\FSD\\task5\\sample_copy.txt');
readstream2.pipe(writestream2);