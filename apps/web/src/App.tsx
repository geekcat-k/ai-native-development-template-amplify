import { useEffect, useState } from 'react';
import { Amplify } from 'aws-amplify';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../../../amplify/data/resource';

export function App() {
  const [message, setMessage] = useState('Amplify に接続しています…');

  useEffect(() => {
    let active = true;
    async function loadHello() {
      try {
        const response = await fetch('/amplify_outputs.json');
        if (!response.ok) throw new Error('Amplify の接続設定がありません。README のセットアップ手順を確認してください。');
        Amplify.configure(await response.json());
        const client = generateClient<Schema>();
        const result = await client.queries.hello();
        if (result.errors?.length) throw new Error('Amplify API から応答を取得できませんでした。');
        if (active) setMessage(result.data ?? '応答が空です。');
      } catch (error) {
        if (active) setMessage(error instanceof Error ? error.message : '予期しないエラーが発生しました。');
      }
    }
    void loadHello();
    return () => { active = false; };
  }, []);

  return (
    <main>
      <span className="eyebrow">AI Web App Starter</span>
      <h1>Hello World</h1>
      <p>React + Amplify Data + Function の最小構成です。</p>
      <section aria-label="APIの応答">
        <strong>サンプル API の応答</strong>
        <p>{message}</p>
      </section>
    </main>
  );
}
