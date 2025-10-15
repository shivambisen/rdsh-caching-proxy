Caching Proxy Server 🚀
A simple but powerful caching proxy server built with Node.js, Express, and Redis. This tool sits between your client and an origin server, caching responses to speed up subsequent requests and reduce load on the origin.

It intelligently caches both the response body and its headers, and adds a handy X-Cache header to let you know if you're getting a fresh (MISS) or cached (HIT) response.

## rdsh project link

- https://roadmap.sh/projects/caching-server

## Features ✨
Redis-Powered Caching: Leverages the speed of an in-memory Redis database for caching.

Header Caching: Caches not just the response body, but the original headers as well.

Cache Status Header: Automatically adds an X-Cache header (HIT or MISS) to every response.

CLI Interface: Easily configurable with command-line arguments for port, origin URL, and cache management.

Cache Invalidation: Includes a simple command to clear the entire cache.

Lightweight: Built with a minimal set of powerful dependencies like Express and http-proxy-middleware.

## Prerequisites
Before you begin, ensure you have the following installed:

Node.js (v18.x or later recommended)

npm or yarn

A running Redis server instance.

## Installation
Clone the repository:

Bash

git clone <your-repository-url>
cd <repository-directory>
Install dependencies:

Bash

npm install
## Usage
You can run the proxy server from the command line, specifying the port it should run on and the origin server it should proxy to.

### Starting the Server
The main command follows this structure: node index.js --port <proxy-port> --origin <target-url>

Example: To run the proxy on port 3000 and have it forward requests to an API running at http://localhost:8000, use the following command:

Bash

node index.js --port 3000 --origin http://localhost:8000
You will see a confirmation that the server has started:

🚀 Caching proxy server started at http://localhost:3000
🎯 Proxying requests to: http://localhost:8000
### Clearing the Cache
To delete all keys from the Redis cache, use the --clear-cache flag.

Bash

node index.js --clear-cache
### Testing the Cache
You can use a tool like curl to test the caching behavior. The -I flag is used to show only the response headers.

1. First Request (Cache MISS): The first time you make a request, the data is fetched from the origin server.

Bash

curl -I http://localhost:3000/products/1
Response Headers:

HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 177
ETag: W/"b1-S26LV6b2W9UFdp2s0a92Zf4J/bM"
Date: Thu, 16 Oct 2025 00:00:00 GMT
Connection: keep-alive
X-Cache: MISS  <-- Note the MISS
2. Second Request (Cache HIT): The second request for the same URL will be served directly from the Redis cache.

Bash

curl -I http://localhost:3000/products/1
Response Headers:

HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 177
ETag: W/"b1-S26LV6b2W9UFdp2s0a92Zf4J/bM"
Date: Thu, 16 Oct 2025 00:00:00 GMT
Connection: keep-alive
X-Cache: HIT   <-- Now it's a HIT!