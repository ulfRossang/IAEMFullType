`IAEM/IAEMFullType/` uses Vite 8 and TypeScript ~6 — check their docs before assuming API compatibility.

## Commands

### IAEM-backend — H2 in-memory (`IAEM/IAEM-backend/`)
```bash
cd ~/Documents/workspace/IAEM/IAEM-backend
mvn liberty:dev          # start dev server with hot reload (port 9080)
mvn liberty:stop         # stop server
mvn package              # build WAR
mvn liberty:create       # (re)install Liberty 24 under target/ without starting
