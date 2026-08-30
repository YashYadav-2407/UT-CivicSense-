cd const http = require('http')

const payload = {
  description: 'Pothole on Main St, deep and dangerous',
  location: { lat: 40.7128, lng: -74.0060, address: 'Main St 1st' },
  reporter: { name: 'Test User', email: 'test@example.com' }
}

const data = JSON.stringify(payload)

const options = {
  hostname: '127.0.0.1',
  port: 3000,
  path: '/api/reports',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
}

const req = http.request(options, (res) => {
  let body = ''
  res.setEncoding('utf8')
  res.on('data', chunk => body += chunk)
  res.on('end', () => {
    console.log('STATUS', res.statusCode)
    console.log('BODY', body)
  })
})

req.on('error', (e) => { console.error('Request error', e) })
req.write(data)
req.end()
