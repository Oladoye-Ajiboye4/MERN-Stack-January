const express = require('express')
const app = express()
require('dotenv').config()
require('./connections')
const cors = require('cors')
const nodemailer = require('nodemailer')
const { uploadMedia } = require('./cloud')

const PORT = process.env.PORT || 5501

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.post('/upload', uploadMedia)


app.post('/info', (req, res) => {
  const { name, email, password } = req.body
  let details = { name, email, password }
  res.status(201).json({ massage: details })
})


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "oladoyeajiboye@gmail.com",
    pass: process.env.GOOGLE_APP_PASSWORD, // The 16-character App Password
  },
});

app.get('/sendMail', (req, res) => {
  (async () => {
    const info = await transporter.sendMail({
      from: '"My Love" <oladoyeajiboye@gmail.com>',
      to: "oladoyeajiboye@gmail.com",
      subject: "Hello ✔",
      html: `
          <!DOCTYPE html>
<html lang="en">
	<head>
		<meta charset="UTF-8" />
		<meta http-equiv="X-UA-Compatible" content="IE=edge" />
		<meta name="viewport" content="width=device-width, initial-scale=1.0" />
		<title>My Love</title>
	</head>
	<body style="margin:0;padding:0;background-color:#f4f5f7;font-family:Arial,Helvetica,sans-serif;color:#1e1e1e;">
		<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;background-color:#f4f5f7;">
			<tr>
				<td align="center" style="padding:32px 16px;">
					<table role="presentation" cellpadding="0" cellspacing="0" width="600" style="max-width:600px;width:100%;border-collapse:collapse;background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.08);">
						<tr>
							<td style="background:linear-gradient(135deg,#0a3d62,#3c6382);padding:28px 32px;">
								<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
									<tr>
										<td align="left" style="font-size:22px;font-weight:bold;color:#ffffff;letter-spacing:0.5px;">My Love</td>
										<td align="right" style="font-size:12px;color:#dfe6e9;">February 12, 2026</td>
									</tr>
								</table>
							</td>
						</tr>

						<tr>
							<td style="padding:32px 32px 12px 32px;">
								<h1 style="margin:0 0 12px 0;font-size:28px;line-height:1.3;color:#0a3d62;">A gentle note for your day</h1>
								<p style="margin:0;font-size:16px;line-height:1.7;color:#333333;">
									In the quiet spaces between moments, we discover that love is not a loud declaration but a steady flame.
									It softens the edges of time and reminds us that meaning is built by how we choose to care, again and again.
								</p>
							</td>
						</tr>

						<tr>
							<td style="padding:12px 32px 24px 32px;">
								<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
									<tr>
										<td width="50%" style="padding-right:8px;">
											<img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60" alt="Sunrise" width="100%" style="display:block;border-radius:12px;border:0;outline:none;text-decoration:none;" />
										</td>
										<td width="50%" style="padding-left:8px;">
											<img src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=60" alt="Mountains" width="100%" style="display:block;border-radius:12px;border:0;outline:none;text-decoration:none;" />
										</td>
									</tr>
								</table>
							</td>
						</tr>

						<tr>
							<td style="padding:0 32px 24px 32px;">
								<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;background-color:#f8f9fb;border-radius:12px;">
									<tr>
										<td style="padding:20px 22px;">
											<p style="margin:0;font-size:15px;line-height:1.7;color:#2d3436;">
												"We are not measured by the storms we avoid, but by the calm we choose to carry into every room."<br />
												<span style="font-size:13px;color:#636e72;">A thought from My Love</span>
											</p>
										</td>
									</tr>
								</table>
							</td>
						</tr>

						<tr>
							<td align="center" style="padding:8px 32px 32px 32px;">
								<a href="https://example.com" style="display:inline-block;background-color:#0a3d62;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:999px;font-size:14px;letter-spacing:0.3px;">Explore more</a>
							</td>
						</tr>

						<tr>
							<td style="background-color:#f4f5f7;padding:16px 32px;">
								<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
									<tr>
										<td style="font-size:12px;line-height:1.6;color:#6c757d;">
											You are receiving this message from My Love. If it arrived at the right time, keep it close.
										</td>
										<td align="right" style="font-size:12px;color:#6c757d;">
											© 2026 My Love
										</td>
									</tr>
								</table>
							</td>
						</tr>
					</table>
				</td>
			</tr>
		</table>
	</body>
</html>

      `,
    });
    console.log('Email sent successfully', info.messageId)
    res.status(201).json({ message: 'Email sent successfully' })
  })().catch((error) => {
    console.error('Error sending email', error)
    res.status(500).json({ message: 'Failed to send email' })
  })
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
}) 