#!/usr/bin/env node

import 'dotenv'
import express, { json } from 'express'
import { IncomingMessage } from 'http';
import figlet from 'figlet';
import {program} from 'commander';
import {createProxyMiddleware} from 'http-proxy-middleware'
import {client} from './config/redis.js'

const app = express();
app.use(express.json())

console.log(figlet.textSync("Caching-Proxy"));

program
.description('a tool for server caching proxy')
.option('--port <port>')
.option('--origin <url>')
.option('--clear-cache')
.action(async (option)=>{
    if (option.clearCache) {
        await client.flushAll(); // clear Redis
        console.log('Cache cleared!');
        process.exit(0);
      }
    console.log(option.port)
    const PORT  = parseInt(option.port,10);
    const BASE_url = option.origin;
    if (!BASE_url) {
      console.error("Error: --origin <url> is required.");
      process.exit(1);
    }
    app.use('/',async(req,res,next)=>{
      try{
        const cached = await client.get(req.originalUrl);
        if(cached){
          console.log(`✅ Cache HIT for: ${req.originalUrl}`);
          res.setHeader('X-Cache', 'HIT');
        }else{
          console.log(`❌ Cache MISS for: ${req.originalUrl}`);
          next();
        }
        
      }catch(err){
        console.log(err);
        next()
      }

        
    })
    
    app.use('/', (req, res, next) => {
      let bodyData = '';
      req.on('data', (chunk) => {
        bodyData += chunk.toString();
      });
      req.on('end', () => {
        // @ts-ignore
        req.bodyData = bodyData; // Attach parsed body to the request
        next();
      });
    });

    app.use('/',createProxyMiddleware({
        target:BASE_url,
        changeOrigin:true,
        on:{
          proxyReq: (proxyReq, req, res) => {
            proxyReq.removeHeader('accept-encoding');
          },
          proxyRes: (proxyRes, req,res) => {
            res.setHeader('X-Cache', 'MISS');
            const key = req.url || '';
            let responseBody = '';
            proxyRes.on('data', (chunk: Buffer) => {
              responseBody += chunk.toString('utf-8');
            });
            proxyRes.on('end', async() => {
  
                if (key) {
                  await client.set(key, responseBody,{EX:3600});
                }
              
              // @ts-ignore
              console.log(req.bodyData); // Use the custom property
            });
          },
        }
    }))
    app.listen(PORT,()=>{
        console.log(`server started at port ${PORT}`)
    })

})

program.parse();