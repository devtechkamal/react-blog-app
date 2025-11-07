## Node Project Setup

```
npm init -y

npm install express prisma @prisma/client mysql2 zod multer

npm install typescript ts-node @types/node express @types/express

npm install --save-dev @types/multer

npm i uuid
npm i @types/uuid
npm i bcrypt cors
npm i -D @types/cors @types/bcrypt

npm i jsonwebtoken
npm i -D @types/jsonwebtoken

npx tsc --init

npx prisma init

npx prisma migrate dev --name init
prisma migrate dev --name modify_relationship
```