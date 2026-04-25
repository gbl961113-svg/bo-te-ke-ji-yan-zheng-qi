export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ status: "Method Not Allowed" });
  }

  try {
    return res.status(200).json({
      status: "OK",
      time: Date.now()
    });
  } catch (e) {
    return res.status(400).json({ status: "ERROR" });
  }
}
