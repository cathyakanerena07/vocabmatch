import { useEffect } from 'react';

// TypeScript用の型定義（エラー防止）
declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export const AdBanner = () => {
  useEffect(() => {
    try {
      // 広告を読み込む合図
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.error("AdSense error:", e);
    }
  }, []);

  return (
    // 画面の一番下に固定するスタイル
    <div className="fixed bottom-0 left-0 right-0 h-[60px] bg-white border-t border-gray-200 z-50 flex justify-center items-center">
      <ins className="adsbygoogle"
           style={{ display: 'inline-block', width: '320px', height: '50px' }}
           data-ad-client="ca-pub-7771672704356273"
           data-ad-slot="1409159205"
           data-ad-format="auto"
           data-full-width-responsive="false"></ins>
    </div>
  );
};