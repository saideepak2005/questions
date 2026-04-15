const fs = require('fs');
// fs.writeFileSync('data.json', '{"name":"Sai"}');
// fs.writeFileSync('index.html', '<h1>Hello</h1>');
fs.writeFileSync('C:\\Users\\91996\\Desktop\\FSD\\task5\\sample.txt','hello world');
fs.appendFileSync('C:\\Users\\91996\\Desktop\\FSD\\task5\\sample.txt',' welcome to nodejs');
fs.unlinkSync('C:\\Users\\91996\\Desktop\\FSD\\task5\\sample.txt');
fs.mkdirSync('C:\\Users\\91996\\Desktop\\FSD\\task5\\newfolder');
fs.rmdirSync('C:\\Users\\91996\\Desktop\\FSD\\task5\\newfolder');
