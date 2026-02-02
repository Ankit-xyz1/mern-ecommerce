require('dotenv').config()
const jwt = require('jsonwebtoken')

exports.generateToken = (payload, passwordReset = false) => {
    const SECRET_KEY = process.env.SECRET_KEY
    const PASSWORD_RESET_TOKEN_EXPIRATION = "15m"
    const LOGIN_TOKEN_EXPIRATION = "7d"

    return jwt.sign(
        payload,
        SECRET_KEY,
        {
            expiresIn: passwordReset
                ? PASSWORD_RESET_TOKEN_EXPIRATION
                : LOGIN_TOKEN_EXPIRATION
        }
    )
}