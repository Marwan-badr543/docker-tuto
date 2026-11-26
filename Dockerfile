FROM node:24 as base


FROM base as development
WORKDIR /app

# is the same if you make /app because you're actually inside it .
COPY package.json .
RUN npm install 

# means copy all files in current dir to /app
COPY . . 

# ENV PORT=4000
# EXPOSE $PORT

EXPOSE 4000   

# CMD ["npm","start"]
# CMD ["npm", "run", "start-dev"]


FROM base as production
WORKDIR /app

# is the same if you make /app because you're actually inside it .
COPY package.json .
RUN npm install --only=production

# means copy all files in current dir to /app
COPY . . 

# ENV PORT=4000
# EXPOSE $PORT

EXPOSE 4000

# CMD ["npm","start"]
# CMD ["npm", "start"]