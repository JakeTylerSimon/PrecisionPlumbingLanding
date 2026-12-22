import { app } from './app.js';

const port = Number(process.env.PORT || 5000);
const server = app.listen(port, '0.0.0.0', err => {
  if (err) throw err;
  console.log(`Precision Plumbing & Tile listening on 0.0.0.0:${server.address().port}`);
});
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.once(signal, () => server.close());
}
