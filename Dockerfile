FROM node:19-slim as stage1
COPY package.json .
RUN npm install

FROM stage1 as stage2
RUN npm install --production
COPY . . 
CMD ["npm","start"]

