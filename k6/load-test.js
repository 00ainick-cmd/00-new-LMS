import http from 'k6/http'
import { check, sleep } from 'k6'
import { Rate, Trend } from 'k6/metrics'

// Custom metrics
const errorRate = new Rate('errors')
const searchDuration = new Trend('search_duration')

// Test configuration
export const options = {
  stages: [
    { duration: '30s', target: 20 },   // Ramp up to 20 users
    { duration: '1m', target: 20 },    // Stay at 20 users
    { duration: '30s', target: 50 },   // Ramp up to 50 users
    { duration: '1m', target: 50 },    // Stay at 50 users
    { duration: '30s', target: 0 },    // Ramp down to 0 users
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% of requests should be below 500ms
    errors: ['rate<0.1'],               // Error rate should be below 10%
    search_duration: ['p(95)<300'],     // Search should be fast
  },
}

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000'

export default function () {
  // Test home page
  const homeResponse = http.get(`${BASE_URL}/`)
  check(homeResponse, {
    'home page status is 200': (r) => r.status === 200,
    'home page loads quickly': (r) => r.timings.duration < 500,
  })
  errorRate.add(homeResponse.status !== 200)

  sleep(1)

  // Test search API
  const searchTerms = ['JavaScript', 'React', 'Node', 'TypeScript', 'CSS']
  const randomTerm = searchTerms[Math.floor(Math.random() * searchTerms.length)]

  const searchStart = Date.now()
  const searchResponse = http.get(`${BASE_URL}/api/search?q=${randomTerm}`)
  const searchEnd = Date.now()

  searchDuration.add(searchEnd - searchStart)

  check(searchResponse, {
    'search status is 200': (r) => r.status === 200,
    'search returns JSON': (r) => r.headers['Content-Type'].includes('application/json'),
    'search has results': (r) => {
      try {
        const body = JSON.parse(r.body)
        return Array.isArray(body.results)
      } catch {
        return false
      }
    },
  })
  errorRate.add(searchResponse.status !== 200)

  sleep(1)

  // Test help page
  const helpResponse = http.get(`${BASE_URL}/help`)
  check(helpResponse, {
    'help page status is 200': (r) => r.status === 200,
  })
  errorRate.add(helpResponse.status !== 200)

  sleep(1)

  // Test FAQ page
  const faqResponse = http.get(`${BASE_URL}/faq`)
  check(faqResponse, {
    'FAQ page status is 200': (r) => r.status === 200,
  })
  errorRate.add(faqResponse.status !== 200)

  sleep(1)

  // Test search page
  const searchPageResponse = http.get(`${BASE_URL}/search?q=test`)
  check(searchPageResponse, {
    'search page status is 200': (r) => r.status === 200,
  })
  errorRate.add(searchPageResponse.status !== 200)

  sleep(2)
}

export function handleSummary(data) {
  return {
    'k6/summary.json': JSON.stringify(data),
    stdout: textSummary(data, { indent: ' ', enableColors: true }),
  }
}

function textSummary(data, options = {}) {
  const { indent = '', enableColors = false } = options

  let output = '\n'
  output += `${indent}Load Test Summary\n`
  output += `${indent}${'='.repeat(50)}\n\n`

  // HTTP metrics
  if (data.metrics.http_req_duration) {
    const duration = data.metrics.http_req_duration
    output += `${indent}HTTP Request Duration:\n`
    output += `${indent}  avg: ${duration.values.avg.toFixed(2)}ms\n`
    output += `${indent}  min: ${duration.values.min.toFixed(2)}ms\n`
    output += `${indent}  max: ${duration.values.max.toFixed(2)}ms\n`
    output += `${indent}  p95: ${duration.values['p(95)'].toFixed(2)}ms\n\n`
  }

  // Search duration
  if (data.metrics.search_duration) {
    const search = data.metrics.search_duration
    output += `${indent}Search API Duration:\n`
    output += `${indent}  avg: ${search.values.avg.toFixed(2)}ms\n`
    output += `${indent}  p95: ${search.values['p(95)'].toFixed(2)}ms\n\n`
  }

  // Error rate
  if (data.metrics.errors) {
    const errors = data.metrics.errors
    output += `${indent}Error Rate: ${(errors.values.rate * 100).toFixed(2)}%\n\n`
  }

  // Request count
  if (data.metrics.http_reqs) {
    output += `${indent}Total Requests: ${data.metrics.http_reqs.values.count}\n`
  }

  return output
}
