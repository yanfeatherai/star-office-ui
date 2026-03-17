export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
  return res.json({
    content: '',
    date: new Date().toISOString().slice(0, 10),
    has_memo: false
  });
}
