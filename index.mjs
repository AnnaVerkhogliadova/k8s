import express from 'express'
import os from 'os'

const app = express()
const PORT = 3000

app.get("/", (req, res) => {
    const catArt = `
<pre>
 /\\_/\\  
( o.o ) 
 > ^ <  VERSION 2: Hello from ${os.hostname()}
</pre>
`
    console.log(catArt)
    res.send(catArt)
})

app.listen(PORT, () => {
    console.log(`Web server is listening at port ${PORT}`)
})

