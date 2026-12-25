// Menulis public/countries.json dari Cloudflare Web Analytics, dijalankan di GitHub Actions sebelum build.
// Token hanya ada di secret GitHub; yang sampai ke situs cuma kode negara dan angkanya.
import fs from 'node:fs'

const ACCOUNT = '76e7709c626dc9dc04b12135dd37485c'
const token = process.env.CF_API_TOKEN

// Negara yang sudah pernah tercatat dipertahankan, karena Cloudflare hanya menyimpan data beberapa bulan.
const countries = await fetch('https://ichanz.web.id/countries.json')
  .then((r) => (r.ok ? r.json() : {}))
  .catch(() => ({}))

if (token) {
  const day = (d) => d.toISOString().slice(0, 10)
  const query = `query ($account: String!, $from: Date!, $to: Date!) {
    viewer { accounts(filter: { accountTag: $account }) {
      rows: rumPageloadEventsAdaptiveGroups(limit: 250, filter: { date_geq: $from, date_leq: $to, requestHost: "ichanz.web.id" }) {
        sum { visits }
        dimensions { countryName }
      }
    } }
  }`
  try {
    const res = await fetch('https://api.cloudflare.com/client/v4/graphql', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { account: ACCOUNT, from: day(new Date(Date.now() - 7 * 864e5)), to: day(new Date()) } }),
    }).then((r) => r.json())
    if (res.errors?.length) throw new Error(res.errors[0].message)
    for (const row of res.data.viewer.accounts[0].rows) {
      const cc = row.dimensions.countryName
      if (/^[A-Z]{2}$/.test(cc) && cc !== 'XX') countries[cc] = Math.max(countries[cc] ?? 0, row.sum.visits, 1)
    }
    console.log(`countries: ${Object.keys(countries).length}`)
  } catch (e) {
    console.log(`::warning::Data negara gagal diambil: ${e.message}`)
  }
} else {
  console.log('CF_API_TOKEN belum diisi, data negara dilewati.')
}

fs.writeFileSync('public/countries.json', JSON.stringify(countries))
