<<<<<<< HEAD
import * as dotenv from "dotenv";
import pathth from "node:path";
dotenv.config({ path: pathth.join("./src/config/.env.dev") });
import bootstab from "./app.controller.js";
 bootstab()
=======
import path from 'node:path'
import * as dotenv from 'dotenv'
dotenv.config({path:path.join("./src/config/.env.pood")})
import bootstrap from './app.controller.js'
import express from 'express'
// import { sendEmail } from './src/utils/email/send.email.js'
const app = express()
const port = process.env.PORT || 8000


bootstrap(app,express)

// await sendEmail({to:"osama01.business@gmail.com",html:'<h1>Welcome Email node.js</h1>'})
app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))
>>>>>>> ca7f91de6b36c1dddbdd53c6367332f3bcd41985
