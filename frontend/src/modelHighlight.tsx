// src/modelHighlight.tsx
// 型番の黄色の強調。App.tsx から切り出した（設定画面でも使うため。v1.1）

import type React from "react";

// ============================================================
// 型番ハイライト
// PS2/PS3/PS4/PS5の型番をテキストから検出し、強調表示するJSXを返す。
// 使う所：ピッキングの部品名、梱包画面の商品名の見出し・チェック項目・確認のアラート（v1.1 2-4）、
// 設定画面のセット定義の表示名（v1.1 2-1-3 B6。表示名が出るのは設定画面だけ）。
// RPGモードの画面には使わない（2-4）
// ============================================================

// split + regex のマッチ判定を正確に行うバージョン
export function renderWithModelHighlight(text: string, dim = false): React.ReactNode {
  const result: React.ReactNode[] = [];
  let lastIndex = 0;
  const regex = /(SCPH-\d{4,5}[A-Z]?|CECH[A-Z]\d{2,3}|CECH-\d{4,5}[A-Z]?|CUH-\d{4,5}[A-Z]?|CFI-\d{4,5}[A-Z]?\d{0,2}|CFH-\d{4,5}[A-Z]?\d{0,2})/gi;
  let match;

  while ((match = regex.exec(text)) !== null) {
    // マッチ前のテキスト
    if (match.index > lastIndex) {
      result.push(text.slice(lastIndex, match.index));
    }
    // ハイライトされた型番
    result.push(
      // dim：チェック済みの項目では薄くする（済んだ型番が、まだの型番と同じように目を引かないように）
      <span key={match.index} className={`bg-yellow-400 text-gray-900 font-bold px-1 mx-0.5 rounded text-sm${dim ? " opacity-40" : ""}`}>
        {match[0]}
      </span>
    );
    lastIndex = regex.lastIndex;
  }

  // 残りのテキスト
  if (lastIndex < text.length) {
    result.push(text.slice(lastIndex));
  }

  return result.length > 0 ? result : text;
}
