const fs = require('fs')
const express = require('express')
const { emailLimiter } = require('./rateLimiter')
const { sendEmail } = require('./mailer')
const app = express()
const port = 3000

app.use(express.json())

app.get('/', (req, res) => {
	res.send('server is running')
})

app.post('/send-email', emailLimiter, async (req, res) => {
	try {
		const { to, subject, text, html, attachments } = req.body

		let mailOptions = {
			to,
			subject,
			text,
			html,
			attachments
		}
		const data = fs.readFileSync('./src/bd.json', 'utf8')
    	let jsonData = JSON.parse(data)
    	jsonData.push({ email: mailOptions.to, verified: false })
        mailOptions.text = `${mailOptions.text} \n Ссылка для подтверждения email: http://localhost:3000/verify-email/${jsonData.length - 1}`

    	console.log(mailOptions)
		console.log(mailOptions)
		const result = await sendEmail(mailOptions)
		fs.writeFileSync('./src/bd.json', JSON.stringify(jsonData))
		res.json({ result, success: true, messageId: result.messageId })
	} catch (error) {
		res.status(500).json({ error: error.message })
	}
})

app.get('/verify-email/:id', emailLimiter, async (req, res) => {
	try {
		const id = parseInt(req.params.id)
		let jsonData = JSON.parse(fs.readFileSync('./src/bd.json', 'utf-8'))

		jsonData[id].verified = true
		fs.writeFileSync('./src/bd.json', JSON.stringify(jsonData))
		res.json({message: "Email успешно подтвержден"  })
	} catch (error) {
		res.status(500).json({ error: error.message })
	}
})


app.listen(port, () => {
	console.log(`server is running on port ${port}`)
})
