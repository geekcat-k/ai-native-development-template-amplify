import { copyFile, mkdir, stat, unlink } from 'node:fs/promises';

try {
  await stat('amplify_outputs.json');
  await mkdir('apps/web/public', { recursive: true });
  await copyFile('amplify_outputs.json', 'apps/web/public/amplify_outputs.json');
  console.log('Amplify の接続設定を開発サーバーへコピーしました。');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  await unlink('apps/web/public/amplify_outputs.json').catch((unlinkError) => {
    if (unlinkError.code !== 'ENOENT') throw unlinkError;
  });
  console.log('amplify_outputs.json がありません。先に pnpm sandbox を実行してください。');
}
