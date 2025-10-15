#!/usr/bin/env node

import 'dotenv'
import express from 'express'
import figlet from 'figlet';
import {program} from 'commander';
import {createProxyMiddleware} from 'http-proxy-middleware'

const app = express();
app.use(express.json())

console.log(figlet.textSync("Caching-Proxy"));

program
.description('a tool for server caching proxy')
.option('--port <port>')
.option('--origin <url>')
.action((option)=>{
    console.log(option.port)
    const PORT  = parseInt(option.port,10);
    const BASE_url = option.origin;
    app.use('/',createProxyMiddleware({
        target:BASE_url,
        changeOrigin:true

    }))
    app.listen(PORT,()=>{
        console.log(`server started at port ${PORT}`)
    })

})

program.parse();