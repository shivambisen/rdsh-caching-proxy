#!/usr/bin/env node

import 'dotenv'
import express from 'express'
import figlet from 'figlet';
import {program} from 'commander';

const app = express();
app.use(express.json())


console.log(figlet.textSync("Caching-Proxy"));

program
.description('a tool for server caching proxy')
.option('--port <port>')
.action((option)=>{
    console.log(option.port)
})

program.parse();


// const PORT  = process.argv[2] || 3000


// app.listen(PORT,()=>{
//     console.log(`server running on port ${PORT}`)}
// )