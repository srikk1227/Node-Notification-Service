'use strict'

const yml = require('config-yml')

module.exports = {
  fromAddr: yml.from_addr,
  maintainers: ['metroidman12@gmail.com', 'charlesjavelona@gmail.com'],
  slack: {
    webhook_url: process.env.SLACK_WEBHOOK_URL || '',
    payload: {
      "channel":"#mailer", 
      "text": "This is a line of text in a channel.\nAnd this is another line of text."
    }
  },
  application: yml.application
}
