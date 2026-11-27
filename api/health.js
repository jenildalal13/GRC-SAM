// Zero-dependency Vercel Serverless Health Endpoint
export default function handler(req, res) {
  res.status(200).json({
    status: 'online',
    backend: 'Vercel Serverless API',
    host: 'vercel-cloud',
    region: process.env.VERCEL_REGION || 'global',
    dbExists: false
  });
}
