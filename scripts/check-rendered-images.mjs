async function testAll() {
  const res = await fetch('http://localhost:3002/');
  const html = await res.text();
  const re = /<img[^>]+src="([^">]+)"/g;
  let m;
  const imgs = [];
  while ((m = re.exec(html)) !== null) {
    imgs.push(m[1].replace(/&amp;/g, '&'));
  }
  console.log('Found', imgs.length, 'images on homepage. Testing HTTP response...');
  let failed = 0;
  for (const src of imgs) {
    const full = src.startsWith('http') ? src : 'http://localhost:3002' + src;
    const r = await fetch(full);
    if (r.status !== 200) {
      console.error('FAILED (' + r.status + '):', full);
      failed++;
    }
  }
  if (failed === 0) {
    console.log('SUCCESS: All', imgs.length, 'images loaded with HTTP 200 OK!');
  } else {
    console.error(failed, 'images failed.');
  }
}
testAll().catch(console.error);
