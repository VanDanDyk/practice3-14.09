const rateLimit = require('express-rate-limit')

const emailLimiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 минут
	max: 5,
	message: 'Слишком много попыток, попробуйте позже'
})

module.exports = { emailLimiter }
