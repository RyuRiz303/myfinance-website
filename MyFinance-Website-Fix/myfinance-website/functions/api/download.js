export async function onRequestPost({ request, env }) {
  if (!env.DOWNLOAD_PASSWORD || !env.MYFINANCE_APK) {
    return Response.json({ message: 'Download belum diaktifkan oleh admin.' }, { status: 503 });
  }
  let body;
  try { body = await request.json(); } catch { return Response.json({ message: 'Permintaan tidak valid.' }, { status: 400 }); }
  const submitted = String(body.password || '');
  if (submitted.length > 128 || submitted !== env.DOWNLOAD_PASSWORD) {
    return Response.json({ message: 'Password salah. Periksa kembali password dari admin.' }, { status: 403 });
  }
  const object = await env.MYFINANCE_APK.get('MyFinance.apk');
  if (!object) return Response.json({ message: 'File APK belum diunggah oleh admin.' }, { status: 404 });
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set('Content-Type', 'application/vnd.android.package-archive');
  headers.set('Content-Disposition', 'attachment; filename="MyFinance.apk"');
  headers.set('Cache-Control', 'private, no-store');
  return new Response(object.body, { headers });
}
