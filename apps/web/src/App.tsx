import { useEffect, useState } from 'react';
import { createClient } from '@aws-amplifygen3/backend-client-js';

export function App() {
  const [message, setMessage] = useState('Amplify に接続しています…');

  useEffect(() => {
    let active = true;
    async function loadHello() {
      const backendUrl = import.meta.env.AMPLIFY_BACKEND_URL;
      const publishableKey = import.meta.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY;
      if (!backendUrl || !publishableKey) {
        if (active) setMessage('接続設定がありません。Amplify Gen 3 の環境で起動してください。');
        return;
      }

      try {
        const backend = createClient(backendUrl, publishableKey);
        const { data, error } = await backend.rpc('hello');
        if (error) throw new Error('サンプル API から応答を取得できませんでした。');
        if (active) setMessage(typeof data === 'string' ? data : '応答が空です。');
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
      <p>React + Amplify Gen 3 + PostgreSQL の最小構成です。</p>
      <section aria-label="APIの応答">
        <strong>サンプル API の応答</strong>
        <p>{message}</p>
      </section>
    </main>
  );
}
