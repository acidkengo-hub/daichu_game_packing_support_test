// src/SettingsScreen.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 設定画面（表示・チラシ・作業記録・セット定義の一覧）
// セット定義は見るだけ。追加・編集・削除・リセットは v1.1 で無くした（変更仕様書 2-6。定義はコードだけが正）
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { useState, useMemo, useCallback, useRef } from "react";
import { type SetDefinition, getSetDefinitions } from "./setDefinitions";
import { renderWithModelHighlight } from "./modelHighlight";
import { isFlyerAlertEnabled, setFlyerAlertEnabled } from "./shopColors";
import {
  type FontSizeLevel,
  FONT_SIZE_LABELS,
  FONT_SIZE_PX,
  getFontSize,
  saveFontSize,
  applyFontSize,
} from "./uiSettings";

// ============================================================
// Props
// ============================================================

type Props = {
  onClose: () => void;
};

// ============================================================
// コンポーネント
// ============================================================

import WorkLogSettings from "./WorkLogSettings";

export default function SettingsScreen({ onClose }: Props) {
  const [definitions] = useState<SetDefinition[]>(getSetDefinitions);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewingDef, setViewingDef] = useState<SetDefinition | null>(null);
  // 一覧の下の方から中身を開くと、前のスクロール位置のまま表示されて見出しと「‹ 一覧へ」が
  // 画面の外に出るため、開くときは先頭へ、戻るときは一覧の元の位置へ戻す
  const listScrollY = useRef(0);
  const openDef = useCallback((def: SetDefinition) => {
    listScrollY.current = window.scrollY;
    setViewingDef(def);
    window.scrollTo(0, 0);
  }, []);
  const closeDef = useCallback(() => {
    setViewingDef(null);
    // 一覧が描き直されてから戻す
    requestAnimationFrame(() => window.scrollTo(0, listScrollY.current));
  }, []);
  const [flyerAlert, setFlyerAlert] = useState<boolean>(isFlyerAlertEnabled);
  const [fontSize, setFontSize] = useState<FontSizeLevel>(getFontSize);

  // --- 文字サイズの変更（選んだ瞬間に画面へ反映する） ---
  const handleChangeFontSize = useCallback((level: FontSizeLevel) => {
    setFontSize(level);
    saveFontSize(level);
    applyFontSize(level);
  }, []);

  // --- チラシ確認アラートのON/OFF ---
  const handleToggleFlyerAlert = useCallback(() => {
    setFlyerAlert((prev) => {
      const next = !prev;
      setFlyerAlertEnabled(next);
      return next;
    });
  }, []);

  // --- 検索フィルタ ---
  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return definitions;
    const q = searchQuery.toLowerCase();
    return definitions.filter(
      (d) =>
        d.id.toLowerCase().includes(q) ||
        d.codes.some((c) => c.toLowerCase().includes(q)) ||
        d.label.toLowerCase().includes(q) ||
        d.components.some((c) => c.name.toLowerCase().includes(q))
    );
  }, [definitions, searchQuery]);

  // ============================================================
  // セット定義の中身（見るだけ）
  // ============================================================

  if (viewingDef) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-100 p-4">
        <div className="max-w-[780px] mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold min-w-0 break-words">{renderWithModelHighlight(viewingDef.label)}</h2>
            <button
              onClick={closeDef}
              className="ml-3 shrink-0 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg min-h-[48px]"
            >
              ‹ 一覧へ
            </button>
          </div>

          <dl className="space-y-4 mb-6">
            <div>
              <dt className="text-sm text-gray-400">機種</dt>
              <dd className="text-lg font-bold">{viewingDef.platform}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-400">ID</dt>
              <dd className="text-base break-all">{viewingDef.id}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-400">商品コード（完全一致）</dt>
              <dd className="text-base break-all">
                {viewingDef.codes.length > 0 ? viewingDef.codes.join("、") : "なし"}
              </dd>
            </div>
            {viewingDef.prefixes.length > 0 && (
              <div>
                <dt className="text-sm text-gray-400">商品コード（前方一致）</dt>
                <dd className="text-base break-all">{viewingDef.prefixes.join("、")}</dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-gray-400 mb-1">同梱物</dt>
              <dd>
                <ul className="space-y-1">
                  {viewingDef.components.map((c, i) => (
                    <li key={i} className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-base">
                      {c.name} <span className="text-gray-400">×{c.qty}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            {(viewingDef.packingAlerts?.length ?? 0) > 0 && (
              <div>
                <dt className="text-sm text-gray-400 mb-1">梱包時アラート</dt>
                <dd className="space-y-1">
                  {viewingDef.packingAlerts!.map((a, i) => (
                    <p key={i} className="text-base">⚠️ {a}</p>
                  ))}
                </dd>
              </div>
            )}
          </dl>
          <p className="text-xs text-gray-500">
            セット定義はツールのプログラムで決めています。中身の追加・変更は辻川さんに伝えてください。
          </p>
        </div>
      </div>
    );
  }

  // ============================================================
  // 一覧画面
  // ============================================================

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-4">
      <div className="max-w-[780px] mx-auto">
        {/* ヘッダ */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">⚙ セット商品定義</h2>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg min-h-[48px]"
          >
            閉じる
          </button>
        </div>

        {/* 表示設定 */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-4">
          <p className="text-sm text-gray-400 mb-1">表示設定</p>
          <p className="text-base font-bold mb-1">🔠 文字の大きさ</p>
          <p className="text-xs text-gray-500 mb-3">
            画面全体の文字が大きくなります（ボタンの押しやすさは変わりません）
          </p>
          <div className="flex gap-2">
            {(["small", "medium", "large"] as const).map((level) => (
              <button
                key={level}
                onClick={() => handleChangeFontSize(level)}
                className={`flex-1 rounded-lg border-2 py-3 min-h-[56px] transition-colors ${
                  fontSize === level
                    ? "bg-emerald-700 border-emerald-500 text-white"
                    : "bg-gray-800 border-gray-700 text-gray-300 hover:border-gray-600"
                }`}
              >
                {/* 選択肢そのものを、その大きさで表示して違いが分かるようにする */}
                <span
                  className="font-bold"
                  style={{ fontSize: `${FONT_SIZE_PX[level]}px` }}
                >
                  {FONT_SIZE_LABELS[level]}
                </span>
                <span className="block text-xs text-gray-400 mt-0.5">
                  {FONT_SIZE_PX[level]}px
                  {level === "small" && "（標準）"}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 梱包オプション */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-4">
          <p className="text-sm text-gray-400 mb-3">梱包オプション</p>
          <button
            onClick={handleToggleFlyerAlert}
            className="w-full flex items-center justify-between gap-3 min-h-[56px] text-left"
          >
            <div className="flex-1 min-w-0">
              <p className="text-base font-bold">📄 チラシ確認アラート</p>
              <p className="text-xs text-gray-500 mt-0.5">
                楽天市場・Yahoo!ショッピングの注文にチラシ同梱の確認を表示
              </p>
            </div>
            <span
              className={`shrink-0 px-4 py-2 rounded-lg text-sm font-bold ${
                flyerAlert
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-700 text-gray-400"
              }`}
            >
              {flyerAlert ? "ON" : "OFF"}
            </span>
          </button>
        </div>

        {/* 作業記録（担当者・送信先）。既存項目の下に置き、位置をずらさない */}
        <WorkLogSettings />

        <p className="text-sm text-gray-400 mb-4">
          セット定義: {definitions.length}件（見るだけ） ／ 同梱物の名前がピッキングでまとめる単位になります
        </p>

        {/* 検索 */}
        <div className="mb-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="品番・名前・部品名で検索..."
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-base"
          />
        </div>

        {/* 一覧 */}
        <div className="space-y-2 mb-8">
          {filtered.length === 0 && (
            <p className="text-center text-gray-500 py-8">
              {searchQuery ? "該当するセット定義がありません" : "セット定義がありません"}
            </p>
          )}
          {filtered.map((def) => (
            <button
              key={def.id}
              onClick={() => openDef(def)}
              className="w-full text-left bg-gray-900 hover:bg-gray-800 border border-gray-800 
                         rounded-xl p-4 transition-colors min-h-[64px]"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-base truncate">{renderWithModelHighlight(def.label)}</p>
                  <p className="text-sm text-gray-400 truncate">
                    <span className="text-gray-300">{def.platform}</span>
                    <span className="mx-2">·</span>
                    <span className="text-gray-500">{def.id}</span>
                    <span className="mx-2">·</span>
                    <span>{def.codes.length}コード</span>
                    <span className="mx-2">·</span>
                    <span>{def.components.length}部品</span>
                  </p>
                </div>
                <span className="text-gray-600 ml-2 text-xl">›</span>
              </div>
              {/* 部品プレビュー */}
              {def.components.length > 0 && (
                <p className="text-xs text-gray-500 mt-2 truncate">
                  {def.components
                    .map((c) => `${c.name}×${c.qty}`)
                    .join(", ")}
                </p>
              )}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}