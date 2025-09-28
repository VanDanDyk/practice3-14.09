const nodemailer = require('nodemailer')
require('dotenv').config()

const transporter = nodemailer.createTransport({
	host: 'smtp.gmail.com', // smtp.gmail.com
	port: 587, // 587 для gmail
	secure: false,
	auth: {
		user: 'lupapupa9031@gmail.com',
		pass: 'fwca riok ojpz huwd'
	}
})

// опциональная проверка
transporter.verify(function (error, success) {
	if (error) {
		console.log('Ошибка соединения с SMTP: ', error)
	} else {
		console.log('SMTP сервер готов принимать сообщения')
	}
})

// Универсальная функция отправки сообщений
const sendEmail = async mailOptions => {
	try {
		const result = await transporter.sendMail(mailOptions)
		console.log('Письмо отправлено: ', result.messageId)
		return result
	} catch (error) {
		console.log('Ошибка отправки: ', error)
		throw error
	}
}

module.exports = { sendEmail, transporter }

// RabbitMQ для очереди
