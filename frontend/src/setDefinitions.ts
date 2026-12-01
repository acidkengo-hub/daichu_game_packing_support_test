// src/setDefinitions.ts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// セット商品定義（コードだけが正。v1.1 2-6）
// 正規化テーブル v2 に基づく部品名で記述
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// --- 型定義 ---

import type { Platform } from "./platformDetector";

/**
 * セット定義に書く機種。ピッキングの欄・並べ替え「ハード別」・タッチペンの確認・
 * おまけソフトの本数・換装パックの「同じ機種」に使う（変更仕様書 v1.1 2-7）。
 * 「その他」「ポケモン（電池交換）」は付けない（2-7。ポケモンは parsers.ts で先に決める）。
 */
export type SetPlatform = Exclude<Platform, "その他" | "ポケモン（電池交換）">;

export type SetComponent = {
  name: string;   // 正規化名（集約キー）
  qty: number;    // 1セットあたりの個数
};

export type SetDefinition = {
  id: string;                  // 安定した識別子。商品画像の名前（imageMapping.ts）と、parsers.ts の定義ごとの分岐（switcheldocset・2025122601 など）に使うので変えない
  label: string;
  platform: SetPlatform;       // 機種。当たった商品の機種は品目・商品コードではなくこれで決める（v1.1 2-7）
  codes: string[];            // 完全一致する商品コード（複数モールの別コードを格納）
  prefixes: string[];          // 前方一致する商品コードプレフィックス
  components: SetComponent[];
  packingAlerts?: string[];
  pickingExcludes?: string[];
};

// --- おまけソフト互換性ルール ---
export const OMAKE_SOFT_COMPAT: Record<string, string[]> = {
  PS1:  ["PS1ソフト"],
  PS2:  ["PS1ソフト", "PS2ソフト"],
  PS3:  ["PS1ソフト", "PS2ソフト", "PS3ソフト"],
  PS4:  ["PS4ソフト"],
  PSP:  ["PSPソフト"],
  DS:   ["DSソフト"],
  "3DS": ["DSソフト", "3DSソフト"],
  N64:  ["N64ソフト"],
  SFC:  ["SFCソフト"],
  "GB/GBA": ["GBAソフト"],
};

// --- デフォルトセット定義（178件。v1.1 で154件から24件足した） ---

const DEFAULT_SETS: SetDefinition[] = [
  // ============================================================
  // PS1
  // ============================================================
  { id: "pssyoki1090", label: "PS1 すぐ遊べるセット", platform: "PS1", codes: ["pssyoki1090"], prefixes: [], components: [
    { name: "PS1本体", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "PS1コントローラー", qty: 1 }, { name: "AVケーブル(PS系)", qty: 1 },
    { name: "PS1メモリーカード(互換)", qty: 1 },
  ]},
  { id: "mcpsmcps2set", label: "PS用&PS2用メモリーカードセット", platform: "PS2", codes: ["mcpsmcps2set", "mc1mc2set"], prefixes: [], components: [
    { name: "PS1メモリーカード(互換)", qty: 1 }, { name: "PS2メモリーカード(互換)", qty: 1 },
  ]},
  // 純正2枚組。属性1（純正2枚組セット／データ完全削除済純正2枚組セット）で中身は変わらない（v1.1 2-1-8）
  { id: "mcpsmcps2set-new", label: "PS用&PS2用 純正メモリーカードセット", platform: "PS2", codes: ["mcpsmcps2set-new"], prefixes: [], components: [
    { name: "PS1メモリーカード(純正)", qty: 1 }, { name: "PS2メモリーカード(純正)", qty: 1 },
  ]},

  // ============================================================
  // PS2 厚型 (SCPH-10000〜50000)
  // ============================================================
  // PS210000-30000-00003 は商品名に「ソフトプレゼントキャンペーン」とあるが、ソフトは同梱しない（v1.1 2-1-2）
  { id: "ps210-390001", label: "PS2厚型 すぐ遊べるセット", platform: "PS2", codes: ["ps210-390001", "PS210000-30000-00001", "PS210000-30000-00001-2", "ps2atsugatacolornml", "PS210000-30000-00003"], prefixes: [], components: [
    { name: "PS2本体(厚型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 }, { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "ps210-390001_2", label: "PS2厚型 すぐ遊べるセット(2)", platform: "PS2", codes: ["ps210-390001_2"], prefixes: [], components: [
    { name: "PS2本体(厚型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 }, { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "ps2109-3992502", label: "PS2厚型 コントローラー2個付", platform: "PS2", codes: ["ps2109-3992502", "PS210000-30000-00002"], prefixes: [], components: [
    { name: "PS2本体(厚型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK2", qty: 2 }, { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "ps2103992003g", label: "PS2厚型 すぐ遊べるセット(g)", platform: "PS2", codes: ["ps2103992003g", "ps250000gokan"], prefixes: [], components: [
    { name: "PS2本体(厚型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 }, { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "ps2103992503g2", label: "PS2厚型 コントローラー2個付(g2)", platform: "PS2", codes: ["ps2103992503g2", "PS210000-30000-j-2suguasoberu"], prefixes: [], components: [
    { name: "PS2本体(厚型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK2", qty: 2 }, { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "ps21000039000hdmi", label: "PS2厚型 HDMI変換セット", platform: "PS2", codes: ["ps21000039000hdmi"], prefixes: [], components: [
    { name: "PS2本体(厚型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
    { name: "HDMIコンバーター(PS2用)", qty: 1 }, { name: "USBケーブル(コンバーター電源用)", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "ps2mc2sset", label: "PS2厚型 メモリーカード2種付", platform: "PS2", codes: ["ps2mc2sset", "ps210000-39000mc2set", "PS210000-39000mcset-2"], prefixes: [], components: [
    { name: "PS2本体(厚型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 }, { name: "AVケーブル(PS系)", qty: 1 },
    { name: "PS2メモリーカード(互換)", qty: 1 }, { name: "PS1メモリーカード(互換)", qty: 1 },
  ]},
  { id: "ps21000039000mcset-3", label: "PS2厚型 純正メモリーカード付", platform: "PS2", codes: ["ps21000039000mcset-3"], prefixes: [], components: [
    { name: "PS2本体(厚型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 }, { name: "AVケーブル(PS系)", qty: 1 },
    { name: "PS2メモリーカード(純正)", qty: 1 },
  ]},
  { id: "ps21000039000mcset", label: "PS2厚型 メモリーカード付カラー選択", platform: "PS2", codes: ["ps21000039000mcset", "PS210000-39000mcset", "ps2atsugatacolorset"], prefixes: [], components: [
    { name: "PS2本体(厚型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 }, { name: "AVケーブル(PS系)", qty: 1 },
    { name: "PS2メモリーカード(純正)", qty: 1 },
  ]},
  // 50000番台は 10000〜39000番台と棚が分かれているため、本体を別の部品名にして
  // ピッキングで別の行に数える（2026-10-09 現場の要望）。付属品は通常の厚型と同じ。
  // 2026-12-01「ミッドナイトブラック」の名前をやめ「PS2本体(厚型/50000)」にした（v1.1 2-1-3）。
  // mercari008 も同じ部品名。
  { id: "ps250101701", label: "PS2厚型 SCPH-50000 すぐ遊べるセット", platform: "PS2", codes: ["ps250101701", "PS250000MB0000001"], prefixes: [], components: [
    { name: "PS2本体(厚型/50000)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 }, { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "ps2honntaijunseimem", label: "PS2厚型 純正メモカ付すぐ遊べる", platform: "PS2", codes: ["ps2honntaijunseimem"], prefixes: [], components: [
    { name: "PS2本体(厚型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 }, { name: "AVケーブル(PS系)", qty: 1 },
    { name: "PS2メモリーカード(純正)", qty: 1 },
  ]},
  { id: "2679-002774", label: "PS2厚型 SCPH-50000 すぐ遊べるセット", platform: "PS2", codes: ["2679-002774"], prefixes: [], components: [
    { name: "PS2本体(厚型/50000)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 }, { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "ps220260219001", label: "PS2厚型 コントローラー2個+メモカ2種", platform: "PS2", codes: ["ps220260219001"], prefixes: [], components: [
    { name: "PS2本体(厚型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK2", qty: 2 }, { name: "AVケーブル(PS系)", qty: 1 },
    { name: "PS2メモリーカード(純正)", qty: 1 }, { name: "PS1メモリーカード(互換)", qty: 1 },
  ]},
  { id: "amazon20240822", label: "DUALSHOCK2 2個セット", platform: "PS2", codes: ["amazon20240822"], prefixes: [], components: [
    { name: "DUALSHOCK2", qty: 2 },
  ]},

  // メルカリ専売: PS2厚型 すぐ遊べるセット（メモリーカード2種付）
  { id: "amazon9060", label: "PS2厚型 すぐ遊べる(メモカ2種/メルカリ専売)", platform: "PS2", codes: ["amazon9060"], prefixes: [], components: [
    { name: "PS2本体(厚型)", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 },
    { name: "PS1メモリーカード(互換)", qty: 1 },
    { name: "PS2メモリーカード(互換)", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 },
    { name: "メガネケーブル", qty: 1 },
  ]},

  // ============================================================
  // PS2 薄型 (SCPH-70000〜90000)
  // ※全セットにACアダプタ(PS2薄型)+メガネケーブル必須（.md未記載分も補完済み）
  // ============================================================
  { id: "ps270-7701", label: "PS2薄型 すぐ遊べるセット", platform: "PS2", codes: ["ps270-7701", "PS27000-0-77000-00001", "ps27000-0-77000-00003"], prefixes: [], components: [
    { name: "PS2本体(薄型/70000)", qty: 1 }, { name: "ACアダプタ(PS2薄型)", qty: 1 },
    { name: "メガネケーブル", qty: 1 }, { name: "DUALSHOCK2", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "ps270-77202", label: "PS2薄型 コントローラー2個付", platform: "PS2", codes: ["ps270-77202", "PS27000-0-77000-00002"], prefixes: [], components: [
    { name: "PS2本体(薄型/70000)", qty: 1 }, { name: "ACアダプタ(PS2薄型)", qty: 1 },
    { name: "メガネケーブル", qty: 1 }, { name: "DUALSHOCK2", qty: 2 },
    { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "ps270-7733", label: "PS2薄型 純正コントローラー付", platform: "PS2", codes: ["ps270-7733"], prefixes: [], components: [
    { name: "PS2本体(薄型/70000)", qty: 1 }, { name: "ACアダプタ(PS2薄型)", qty: 1 },
    { name: "メガネケーブル", qty: 1 }, { name: "DUALSHOCK2", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "ps270-773g2", label: "PS2薄型 コントローラー2個(g2)", platform: "PS2", codes: ["ps270-773g2", "ps2-70000j-2suguasoberu"], prefixes: [], components: [
    { name: "PS2本体(薄型/70000)", qty: 1 }, { name: "ACアダプタ(PS2薄型)", qty: 1 },
    { name: "メガネケーブル", qty: 1 }, { name: "DUALSHOCK2", qty: 2 },
    { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "ps27077hdmi", label: "PS2薄型 HDMI変換セット", platform: "PS2", codes: ["ps27077hdmi"], prefixes: [], components: [
    { name: "PS2本体(薄型/70000)", qty: 1 }, { name: "ACアダプタ(PS2薄型)", qty: 1 },
    { name: "メガネケーブル", qty: 1 }, { name: "DUALSHOCK2", qty: 1 },
    { name: "HDMIケーブル", qty: 1 }, { name: "HDMIコンバーター(PS2用)", qty: 1 },
    { name: "USBケーブル(コンバーター電源用)", qty: 1 }, { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "ps277000pk", label: "PS2薄型 ピンク", platform: "PS2", codes: ["ps277000pk"], prefixes: [], components: [
    { name: "PS2本体(薄型/70000)", qty: 1 }, { name: "ACアダプタ(PS2薄型)", qty: 1 },
    { name: "メガネケーブル", qty: 1 }, { name: "DUALSHOCK2", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  // --- メルカリ専売: PS2薄型70000番台 メモリーカード2種付 ---
  // ★カラーが商品コードで固定されているため、本体の正規化名に色を含めている。
  //   （選べるカラーの商品は属性1から自動で色が付くが、これらは属性が空になる）
  { id: "ps2ususugugokan", label: "PS2薄型70000 すぐ遊べる(白/メルカリ専売)", platform: "PS2", codes: ["ps2ususugugokan"], prefixes: [], components: [
    { name: "PS2本体(薄型/70000・ホワイト)", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 },
    { name: "PS1メモリーカード(互換)", qty: 1 },
    { name: "PS2メモリーカード(互換)", qty: 1 },
    { name: "ACアダプタ(PS2薄型)", qty: 1 },
    { name: "メガネケーブル", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "amazon9129", label: "PS2薄型70000 すぐ遊べる(黒/メルカリ専売)", platform: "PS2", codes: ["amazon9129"], prefixes: [], components: [
    { name: "PS2本体(薄型/70000・ブラック)", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 },
    { name: "PS1メモリーカード(互換)", qty: 1 },
    { name: "PS2メモリーカード(互換)", qty: 1 },
    { name: "ACアダプタ(PS2薄型)", qty: 1 },
    { name: "メガネケーブル", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 },
  ]},

  // メルカリ専売: PS2薄型70000番台 シルバー（メモリーカードなし）
  // 白・黒と同じく色が商品コードで固定なので、本体の部品名に色を入れる
  { id: "merukari1001", label: "PS2薄型70000 すぐ遊べる(シルバー/メルカリ専売)", platform: "PS2", codes: ["merukari1001"], prefixes: [], components: [
    { name: "PS2本体(薄型/70000・シルバー)", qty: 1 },
    { name: "DUALSHOCK2", qty: 1 },
    { name: "ACアダプタ(PS2薄型)", qty: 1 },
    { name: "メガネケーブル", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 },
  ]},

  // --- PS2薄型 90000番台 ---
  // ★90000番台はACアダプタ不要（メガネケーブルを本体に直挿しできる）。
  //   70000番台は専用ACアダプタが必要なため、本体の正規化名も型番別に分けている。
  { id: "ps290000sredset", label: "PS2薄型 90000 シナバーレッド", platform: "PS2", codes: ["ps290000sredset"], prefixes: [], components: [
    { name: "PS2本体(薄型/90000)", qty: 1 },
    { name: "メガネケーブル", qty: 1 }, { name: "DUALSHOCK2", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 },
    { name: "PS1メモリーカード(純正)", qty: 1 }, { name: "PS2メモリーカード(純正)", qty: 1 },
  ]},
  { id: "ps290sug021401", label: "PS2薄型 90000 すぐ遊べる", platform: "PS2", codes: ["ps290sug021401", "ps290000suguasoberugokan"], prefixes: [], components: [
    { name: "PS2本体(薄型/90000)", qty: 1 },
    { name: "メガネケーブル", qty: 1 }, { name: "DUALSHOCK2", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  // --- v1.1（2026-12-01）で足した PS2 のセット。中身は辻川さんが商品ページから写した（2-1-2） ---
  { id: "merukari2", label: "PS2薄型70000 すぐ遊べる(シルバー/メモカ2種/メルカリ専売)", platform: "PS2", codes: ["merukari2"], prefixes: [], components: [
    { name: "PS2本体(薄型/70000・シルバー)", qty: 1 }, { name: "DUALSHOCK2", qty: 1 },
    { name: "PS1メモリーカード(互換)", qty: 1 }, { name: "PS2メモリーカード(互換)", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "ACアダプタ(PS2薄型)", qty: 1 },
  ]},
  { id: "merukarips2howaitoju", label: "PS2薄型70000 すぐ遊べる(白/メモカなし/メルカリ専売)", platform: "PS2", codes: ["merukarips2howaitoju"], prefixes: [], components: [
    { name: "PS2本体(薄型/70000・ホワイト)", qty: 1 }, { name: "DUALSHOCK2", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "ACアダプタ(PS2薄型)", qty: 1 },
  ]},
  // コンバーターの電源用 USB ケーブルは、商品ページに無いが実際に付けている（S5）
  { id: "mercari008", label: "PS2厚型 SCPH-50000 HDMI変換セット", platform: "PS2", codes: ["mercari008"], prefixes: [], components: [
    { name: "PS2本体(厚型/50000)", qty: 1 }, { name: "DUALSHOCK2", qty: 1 },
    { name: "HDMIケーブル", qty: 1 }, { name: "HDMIコンバーター(PS2用)", qty: 1 },
    { name: "USBケーブル(コンバーター電源用)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 },
  ]},
  { id: "mercari007", label: "PS2薄型 SCPH-90000 HDMI変換セット", platform: "PS2", codes: ["mercari007"], prefixes: [], components: [
    { name: "PS2本体(薄型/90000)", qty: 1 }, { name: "DUALSHOCK2", qty: 1 },
    { name: "HDMIケーブル", qty: 1 }, { name: "HDMIコンバーター(PS2用)", qty: 1 },
    { name: "USBケーブル(コンバーター電源用)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "AVケーブル(PS系)", qty: 1 },
  ]},

  // ============================================================
  // PS3 初期型 (CECHA/CECHB/CECHH/CECHL)
  // ============================================================
  { id: "2679-002901", label: "PS3初期型 20GB CECHB00", platform: "PS3", codes: ["2679-002901"], prefixes: [], components: [
    { name: "PS3本体(CECHB00/20GB)", qty: 1 }, { name: "三芯ケーブル", qty: 1 },
    { name: "DUALSHOCK3", qty: 1 }, { name: "USBケーブル(miniB/太)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},
  { id: "ps360gcecha002", label: "PS3初期型 60GB CECHA00", platform: "PS3", codes: ["ps360gcecha002"], prefixes: [], components: [
    { name: "PS3本体(CECHA00/60GB)", qty: 1 }, { name: "三芯ケーブル", qty: 1 },
    { name: "DUALSHOCK3", qty: 1 }, { name: "USBケーブル(miniB/太)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},
  { id: "ps3syoki3color001", label: "PS3初期型 40GB+ CECHH/L", platform: "PS3", codes: ["ps3syoki3color001", "ps3-syoki-40gver"], prefixes: [], components: [
    { name: "PS3本体(CECHH00,CECHL00/40GB+)", qty: 1 }, { name: "三芯ケーブル", qty: 1 },
    { name: "DUALSHOCK3", qty: 1 }, { name: "USBケーブル(miniB/太)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},
  { id: "ps3ffset0001", label: "PS3 FF7限定モデル(CECHA00)", platform: "PS3", codes: ["ps3ffset0001"], prefixes: [], components: [
    { name: "PS3本体(CECHA00/60GB)", qty: 1 }, { name: "三芯ケーブル", qty: 1 },
    { name: "DUALSHOCK3", qty: 1 }, { name: "USBケーブル(miniB/太)", qty: 1 },
    { name: "AVケーブル(PS3初期型)", qty: 1 },
  ]},

  // ============================================================
  // PS3 中期型 (CECH-2000〜3000)
  // ※USBケーブル(miniB/太)は.md未記載だが実際は同梱（補完済み）
  // ============================================================
  { id: "ps3203012001", label: "PS3中期型 120GB", platform: "PS3", codes: ["ps3203012001", "PS32000-3000-00001"], prefixes: [], components: [
    { name: "PS3本体(中期型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK3", qty: 1 }, { name: "USBケーブル(miniB/太)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},
  { id: "ps3203016101", label: "PS3中期型 160GB", platform: "PS3", codes: ["ps3203016101", "PS32000-3000-00002"], prefixes: [], components: [
    { name: "PS3本体(中期型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK3", qty: 1 }, { name: "USBケーブル(miniB/太)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},

  // ============================================================
  // PS3 後期型 (CECH-4000)
  // ※USBケーブル(miniB/太)は.md未記載だが実際は同梱（補完済み）
  // ============================================================
  // ps34300500g（4300C 500GB チャコールブラック）も中身は同じ。容量の違いは本体内部なので部品名は共通
  { id: "ps3403set213001", label: "PS3後期型 250GB/500GB", platform: "PS3", codes: ["ps3403set213001", "ps3-4000j1suguasoberu", "ps34300500g"], prefixes: [], components: [
    { name: "PS3本体(後期型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK3", qty: 1 }, { name: "USBケーブル(miniB/太)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},

  // PS3 後期型 本体のみ（電源・HDMI付。コントローラーなし）
  { id: "ps340hont21301", label: "PS3後期型 本体のみ(電源・HDMI付)", platform: "PS3", codes: ["ps340hont21301"], prefixes: [], components: [
    { name: "PS3本体(後期型)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},

  // PS3 HDD換装パック（単品扱い）
  { id: "ps3500g213001", label: "PS3 HDD500GB換装パック", platform: "PS3", codes: ["ps3500g213001"], prefixes: [], components: []},

  // PS3 DUALSHOCK3 2個セット
  { id: "dualshock3200001", label: "DUALSHOCK3 2個セット", platform: "PS3", codes: ["dualshock3200001", "dualshock3-2setblack"], prefixes: [], components: [
    { name: "DUALSHOCK3", qty: 2 }, { name: "USBケーブル(miniB/太)", qty: 2 },
  ]},

  // DUALSHOCK3 単品（USBケーブル1本付）
  // ※ 商品コードが "duals3" で始まるため2個セットと誤って紐付けていた（2026-08-19 修正）
  { id: "duals3202101", label: "DUALSHOCK3 単品(USBケーブル付)", platform: "PS3", codes: ["duals3202101"], prefixes: [], components: [
    { name: "DUALSHOCK3", qty: 1 }, { name: "USBケーブル(miniB/太)", qty: 1 },
  ]},

  // PS3/PS4用ケーブルセット
  { id: "ps4cableset001", label: "PS用ケーブルセット(メガネ+HDMI)", platform: "PS4", codes: ["ps4cableset001"], prefixes: [], components: [
    { name: "メガネケーブル", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
  ]},

  // ============================================================
  // PS4 1000番台 (CUH-1000〜1200)
  // 梱包ルール: 型番末尾Aを優先使用
  // ============================================================
  { id: "ps4jyunsei10001200", label: "PS4(1000番台) 純正コントローラー付", platform: "PS4", codes: ["ps4jyunsei10001200", "ps4-1000-1200-jyunsei"], prefixes: [], components: [
    { name: "PS4本体(1000番台)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK4", qty: 1 }, { name: "USBケーブル(microB/細)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ], packingAlerts: ["型番Aの本体を優先して使用してください（例: CUH-1000A）"]},
  { id: "2679-004195", label: "PS4(1000番台) 互換コントローラー付", platform: "PS4", codes: ["2679-004195"], prefixes: [], components: [
    { name: "PS4本体(1000番台)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "互換コントローラー(PS4有線)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
  ], packingAlerts: ["型番Aの本体を優先して使用してください（例: CUH-1000A）"]},

  // ============================================================
  // PS4 2000番台 (CUH-2000〜2200)
  // 梱包ルール: 型番末尾Aを優先使用
  // ============================================================
  { id: "ps4jyunsei200020200", label: "PS4(2000番台) 純正コントローラー付", platform: "PS4", codes: ["ps4jyunsei200020200", "ps4-2000-2200-jyunsei"], prefixes: [], components: [
    { name: "PS4本体(2000番台)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK4", qty: 1 }, { name: "USBケーブル(microB/細)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ], packingAlerts: ["型番Aの本体を優先して使用してください（例: CUH-2200A）"]},
  { id: "ps4gokan200020200", label: "PS4(2000番台) 互換コントローラー付", platform: "PS4", codes: ["ps4gokan200020200", "ps4-2000-2200gokan"], prefixes: [], components: [
    { name: "PS4本体(2000番台)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "互換コントローラー(PS4有線)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
  ], packingAlerts: ["型番Aの本体を優先して使用してください（例: CUH-2200A）"]},

  // ============================================================
  // PS4 Pro / 7000番台 (CUH-7000〜7200)
  // ============================================================
  // PS4 Pro は本体の型番により電源ケーブルがメガネ型と二芯型に分かれる。
  // どちらが必要かは棚で本体を手に取った時点で判明するため、
  // 部品名は "メガネケーブル"（他PS系セットと合算される集約キー）のまま据え置き、
  // 梱包時のアラートで確認を促す方式にした。
  { id: "ps4projyunsei", label: "PS4 Pro 純正コントローラー付", platform: "PS4", codes: ["ps4projyunsei"], prefixes: [], components: [
    { name: "PS4 Pro本体", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK4", qty: 1 }, { name: "USBケーブル(microB/細)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ], packingAlerts: ["本体の型番を確認し、メガネケーブルか二芯ケーブルか正しい方を入れましたか？"]},
  // 属性1でカラー（jb ジェットブラック / gw グレイシャーホワイト）、
  // 属性2でコントローラーの数（con1 / con2）を選ぶ。
  // ここはコントローラー1個の既定値。con2 のときの切り替えは parsers.ts の buildProduct で行う。
  // カラーはピッキングの集約で部品名に付く（isColorRelevant）ので、ここでは分けない。
  { id: "ps4projyunsei002", label: "PS4 Pro 純正コントローラー付(カラー・個数選択)", platform: "PS4", codes: ["ps4projyunsei002"], prefixes: [], components: [
    { name: "PS4 Pro本体", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK4", qty: 1 }, { name: "USBケーブル(microB/細)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ], packingAlerts: ["本体の型番を確認し、メガネケーブルか二芯ケーブルか正しい方を入れましたか？"]},
  { id: "ps4projyunsei-kyu", label: "PS4 Pro 純正コントローラー付(旧)", platform: "PS4", codes: ["ps4projyunsei-kyu", "ps4projyunseikyu"], prefixes: [], components: [
    { name: "PS4 Pro本体", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "DUALSHOCK4", qty: 1 }, { name: "USBケーブル(microB/細)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ], packingAlerts: ["本体の型番を確認し、メガネケーブルか二芯ケーブルか正しい方を入れましたか？"]},
  { id: "2679-003352", label: "PS4 Pro 互換コントローラー(白)", platform: "PS4", codes: ["2679-003352"], prefixes: [], components: [
    { name: "PS4 Pro本体", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "互換コントローラー(PS4有線)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
  ], packingAlerts: ["本体の型番を確認し、メガネケーブルか二芯ケーブルか正しい方を入れましたか？"]},
  { id: "2679-004185", label: "PS4 Pro 7200 箱付", platform: "PS4", codes: ["2679-004185"], prefixes: [], components: [
    { name: "PS4 Pro本体", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "互換コントローラー(PS4有線)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
  ], packingAlerts: ["本体の型番を確認し、メガネケーブルか二芯ケーブルか正しい方を入れましたか？"]},
  { id: "2679-004394", label: "PS4 Pro ブラック", platform: "PS4", codes: ["2679-004394"], prefixes: [], components: [
    { name: "PS4 Pro本体", qty: 1 }, { name: "メガネケーブル", qty: 1 },
    { name: "互換コントローラー(PS4有線)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
  ], packingAlerts: ["本体の型番を確認し、メガネケーブルか二芯ケーブルか正しい方を入れましたか？"]},
  // DUALSHOCK4 2個セット
  { id: "DUALSHOCK4doublepack", label: "DUALSHOCK4 2個セット", platform: "PS4", codes: ["DUALSHOCK4doublepack"], prefixes: [], components: [
    { name: "DUALSHOCK4", qty: 2 }, { name: "USBケーブル(microB/細)", qty: 2 },
  ]},

  // DUALSHOCK4 単品（USBケーブル1本付・選べる5色）
  { id: "dualshock45colornew", label: "DUALSHOCK4 単品(USBケーブル付)", platform: "PS4", codes: ["dualshock45colornew"], prefixes: [], components: [
    { name: "DUALSHOCK4", qty: 1 }, { name: "USBケーブル(microB/細)", qty: 1 },
  ]},

  // DualSense 単品（PS5用・Type-Cケーブル付）
  { id: "dualsenseusbset", label: "DualSense 単品(USBケーブル付)", platform: "PS5", codes: ["dualsenseusbset"], prefixes: [], components: [
    { name: "DUALSENSE", qty: 1 }, { name: "USBケーブル(TypeC-A)", qty: 1 },
  ]},

  // ============================================================
  // PS5（v1.1 2-1-4）
  // 本体は型番ごとに別の部品名にする（取り違えないように。型番は黄色で強調される）。
  // 型番は辻川さんが実物で確かめた（記入表 D1）
  // ============================================================
  { id: "amazon2024042601", label: "PS5 CFI-1000A すぐ遊べるセット", platform: "PS5", codes: ["amazon2024042601"], prefixes: [], components: [
    { name: "PS5本体(CFI-1000A)", qty: 1 }, { name: "DUALSENSE", qty: 1 },
    { name: "USBケーブル(TypeC-A)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
    { name: "メガネケーブル", qty: 1 },
  ]},
  { id: "amazon2024042602", label: "PS5 CFI-1100A すぐ遊べるセット", platform: "PS5", codes: ["amazon2024042602"], prefixes: [], components: [
    { name: "PS5本体(CFI-1100A)", qty: 1 }, { name: "DUALSENSE", qty: 1 },
    { name: "USBケーブル(TypeC-A)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
    { name: "メガネケーブル", qty: 1 },
  ]},
  { id: "amazon2024042603", label: "PS5 CFI-1200A すぐ遊べるセット", platform: "PS5", codes: ["amazon2024042603"], prefixes: [], components: [
    { name: "PS5本体(CFI-1200A)", qty: 1 }, { name: "DUALSENSE", qty: 1 },
    { name: "USBケーブル(TypeC-A)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
    { name: "メガネケーブル", qty: 1 },
  ]},
  { id: "amazon2025021101", label: "PS5 CFI-2000B すぐ遊べるセット", platform: "PS5", codes: ["amazon2025021101"], prefixes: [], components: [
    { name: "PS5本体(CFI-2000B)", qty: 1 }, { name: "DUALSENSE", qty: 1 },
    { name: "USBケーブル(TypeC-A)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
    { name: "メガネケーブル", qty: 1 },
  ]},
  { id: "2026070101", label: "PS5 CFI-2200B すぐ遊べるセット", platform: "PS5", codes: ["2026070101"], prefixes: [], components: [
    { name: "PS5本体(CFI-2200B)", qty: 1 }, { name: "DUALSENSE", qty: 1 },
    { name: "USBケーブル(TypeC-A)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
    { name: "メガネケーブル", qty: 1 },
  ]},

  // ============================================================
  // PSP
  // ============================================================
  { id: "psp2000hontai", label: "PSP-2000 すぐ遊べるセット", platform: "PSP", codes: ["psp2000hontai", "psp-2000-hontai"], prefixes: [], components: [
    { name: "PSP本体", qty: 1 }, { name: "PSPバッテリー", qty: 1 },
    { name: "USBケーブル(PSP充電用)", qty: 1 }, { name: "おまけソフト(PSP)", qty: 1 },
  ]},
  { id: "psp3000-hontai", label: "PSP-3000 すぐ遊べるセット", platform: "PSP", codes: ["psp3000-hontai", "pap-3000-hontai"], prefixes: [], components: [
    { name: "PSP本体", qty: 1 }, { name: "PSPバッテリー", qty: 1 },
    { name: "USBケーブル(PSP充電用)", qty: 1 }, { name: "おまけソフト(PSP)", qty: 1 },
  ]},
  { id: "pspbatorig2", label: "PSPバッテリー2個セット", platform: "PSP", codes: ["pspbatorig2", "pspbattoriginal-02"], prefixes: [], components: [
    { name: "PSPバッテリー", qty: 2 },
  ]},
  { id: "pspbatorig3", label: "PSPバッテリー3個セット", platform: "PSP", codes: ["pspbatorig3", "pspbattoriginal-03"], prefixes: [], components: [
    { name: "PSPバッテリー", qty: 3 },
  ]},
  // PSP-3000 の完品（v1.1 2-1-7）。おまけソフトは入らない（属性1が「ランダム」でも0本のまま）
  { id: "mercari006", label: "PSP-3000 完品(ブラック)", platform: "PSP", codes: ["mercari006"], prefixes: [], components: [
    { name: "PSP外箱", qty: 1 }, { name: "PSP内箱", qty: 1 }, { name: "PSP説明書", qty: 1 },
    { name: "PSP本体(ブラック)", qty: 1 }, { name: "PSPバッテリー", qty: 1 },
    { name: "ACアダプタ(PSP)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
  ]},
  { id: "mercaripspred", label: "PSP-3000 完品(レッド)", platform: "PSP", codes: ["mercaripspred"], prefixes: [], components: [
    { name: "PSP外箱", qty: 1 }, { name: "PSP内箱", qty: 1 }, { name: "PSP説明書", qty: 1 },
    { name: "PSP本体(レッド)", qty: 1 }, { name: "PSPバッテリー", qty: 1 },
    { name: "ACアダプタ(PSP)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
  ]},
  { id: "amazon9061", label: "PSP-3000 完品(ブルー)", platform: "PSP", codes: ["amazon9061"], prefixes: [], components: [
    { name: "PSP外箱", qty: 1 }, { name: "PSP内箱", qty: 1 }, { name: "PSP説明書", qty: 1 },
    { name: "PSP本体(ブルー)", qty: 1 }, { name: "PSPバッテリー", qty: 1 },
    { name: "ACアダプタ(PSP)", qty: 1 }, { name: "メガネケーブル", qty: 1 },
  ]},

  // ============================================================
  // PS Vita / Vita TV
  // ============================================================
  { id: "amazon20250502psvita", label: "PSVita すぐ遊べるセット", platform: "PSVita", codes: ["amazon20250502psvita", "psvita14color0001"], prefixes: [], components: [
    { name: "PSVita本体", qty: 1 }, { name: "USBケーブル(PSVita充電用)", qty: 1 },
  ]},
  { id: "vitatvwhiteset", label: "Vita TV すぐ遊べるセット", platform: "PSVita", codes: ["vitatvwhiteset"], prefixes: [], components: [
    { name: "VitaTV本体", qty: 1 }, { name: "ACアダプタ(VitaTV)", qty: 1 },
    { name: "DUALSHOCK3", qty: 1 }, { name: "USBケーブル(miniB/太)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 }, { name: "Vitaメモリーカード 8GB", qty: 1 },
  ]},

  // ============================================================
  // DS / DS Lite / DSi / DSi LL
  // タッチペンはピッキング除外 → 梱包時アラート
  // ============================================================
  { id: "dslite8color", label: "DS Lite すぐ遊べるセット", platform: "DS", codes: ["dslite8color"], prefixes: [], components: [
    { name: "DS Lite本体", qty: 1 }, { name: "GBAカバー(DS Lite)", qty: 1 },
    { name: "電源ケーブル(DS Lite)", qty: 1 }, { name: "おまけソフト(DS)", qty: 1 },
  ], packingAlerts: ["本体にタッチペンは付属していますか？"], pickingExcludes: ["タッチペン"]},
  { id: "dssyokigataset001", label: "DS初期型 すぐ遊べるセット", platform: "DS", codes: ["dssyokigataset001"], prefixes: [], components: [
    { name: "DS本体(初期型)", qty: 1 }, { name: "USBケーブル(DS初期型充電用)", qty: 1 },
  ], packingAlerts: ["本体にタッチペンは付属していますか？"], pickingExcludes: ["タッチペン"]},
  { id: "dsisuguset001", label: "DSi すぐ遊べるセット", platform: "DS", codes: ["dsisuguset001"], prefixes: [], components: [
    { name: "DSi本体", qty: 1 }, { name: "3DS充電USBケーブル", qty: 1 },
  ], packingAlerts: ["本体にタッチペンは付属していますか？"], pickingExcludes: ["タッチペン"]},
  { id: "dsillsuguset001", label: "DSi LL すぐ遊べるセット", platform: "DS", codes: ["dsillsuguset001"], prefixes: [], components: [
    { name: "DSi LL本体", qty: 1 }, { name: "3DS充電USBケーブル", qty: 1 },
  ], packingAlerts: ["本体にタッチペンは付属していますか？"], pickingExcludes: ["タッチペン"]},
  // DSi・DSi LL の完品（v1.1 2-1-6）。タッチペンの確認は、機種 DS ＋ 本体を含むことで出る（2-7）
  { id: "mercari001", label: "DSi 完品(ブラック)", platform: "DS", codes: ["mercari001"], prefixes: [], components: [
    { name: "DSi外箱", qty: 1 }, { name: "DSi内箱", qty: 1 }, { name: "DSi取扱説明書", qty: 1 },
    { name: "DSiスタートガイド", qty: 1 }, { name: "DSiサポートブック", qty: 1 },
    { name: "DSi本体(ブラック)", qty: 1 }, { name: "ACアダプタ(3DS純正)", qty: 1 },
  ]},
  { id: "mercari002", label: "DSi 完品(ライムグリーン)", platform: "DS", codes: ["mercari002"], prefixes: [], components: [
    { name: "DSi外箱", qty: 1 }, { name: "DSi内箱", qty: 1 }, { name: "DSi取扱説明書", qty: 1 },
    { name: "DSiスタートガイド", qty: 1 }, { name: "DSiサポートブック", qty: 1 },
    { name: "DSi本体(ライムグリーン)", qty: 1 }, { name: "ACアダプタ(3DS純正)", qty: 1 },
  ]},
  { id: "mercari003", label: "DSi 完品(ホワイト)", platform: "DS", codes: ["mercari003"], prefixes: [], components: [
    { name: "DSi外箱", qty: 1 }, { name: "DSi内箱", qty: 1 }, { name: "DSi取扱説明書", qty: 1 },
    { name: "DSiスタートガイド", qty: 1 }, { name: "DSiサポートブック", qty: 1 },
    { name: "DSi本体(ホワイト)", qty: 1 }, { name: "ACアダプタ(3DS純正)", qty: 1 },
  ]},
  // DSi LL の完品にサポートブックは無い
  { id: "mercari004", label: "DSi LL 完品(グリーン)", platform: "DS", codes: ["mercari004"], prefixes: [], components: [
    { name: "DSi LL外箱", qty: 1 }, { name: "DSi LL内箱", qty: 1 }, { name: "DSi LL取扱説明書", qty: 1 },
    { name: "DSi LLスタートガイド", qty: 1 },
    { name: "DSi LL本体(グリーン)", qty: 1 }, { name: "ACアダプタ(3DS純正)", qty: 1 },
  ]},
  { id: "mercari005", label: "DSi LL 完品(ホワイト)", platform: "DS", codes: ["mercari005"], prefixes: [], components: [
    { name: "DSi LL外箱", qty: 1 }, { name: "DSi LL内箱", qty: 1 }, { name: "DSi LL取扱説明書", qty: 1 },
    { name: "DSi LLスタートガイド", qty: 1 },
    { name: "DSi LL本体(ホワイト)", qty: 1 }, { name: "ACアダプタ(3DS純正)", qty: 1 },
  ]},

  // ============================================================
  // Switch 2
  // 属性1（外箱付き / 本体のみ / 外箱なし）で同梱物が変わる。
  // 実際の切り替えは parsers.ts の buildProduct で行う。
  // ここでは既定として「外箱なし すぐ遊べるセット」の内容を持たせる。
  // ============================================================
  { id: "2025122601", label: "Switch 2 すぐ遊べるセット", platform: "Switch2", codes: ["2025122601"], prefixes: [], components: [
    { name: "Switch2本体", qty: 1 }, { name: "Switch2 Joy-Con(L+R)", qty: 1 },
    { name: "Switch2ドック", qty: 1 }, { name: "USBケーブル(Switch2)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},

  // ============================================================
  // 3DS / New 3DS / 3DS LL / New 3DS LL / 2DS LL
  // タッチペンはピッキング除外 → 梱包時アラート
  // ============================================================
  { id: "3dscolor6011801", label: "3DS すぐ遊べるセット", platform: "3DS", codes: [], prefixes: ["3dscolor6011801"], components: [
    { name: "3DS本体", qty: 1 }, { name: "3DS充電USBケーブル", qty: 1 },
    { name: "おまけソフト(3DS)", qty: 1 },
  ], packingAlerts: ["本体にタッチペンは付属していますか？"], pickingExcludes: ["タッチペン"]},
  { id: "3dscolor8jyun", label: "3DS 純正ACアダプタ+充電台付", platform: "3DS", codes: ["3dscolor8jyun", "3ds-jyunseiset-001"], prefixes: [], components: [
    { name: "3DS本体", qty: 1 }, { name: "ACアダプタ(3DS純正)", qty: 1 },
    { name: "充電台(3DS純正)", qty: 1 },
  ], packingAlerts: ["本体にタッチペンは付属していますか？"], pickingExcludes: ["タッチペン"]},
  { id: "3dscolor8sdusbsoft", label: "3DS SDカード付すぐ遊べる", platform: "3DS", codes: ["3dscolor8sdusbsoft", "3ds8color-sd-unb-soft"], prefixes: [], components: [
    { name: "3DS本体", qty: 1 }, { name: "SDカード(2GB)", qty: 1 },
    { name: "3DS充電USBケーブル", qty: 1 }, { name: "おまけソフト(3DS)", qty: 1 },
  ], packingAlerts: ["本体にタッチペンは付属していますか？"], pickingExcludes: ["タッチペン"]},
  { id: "new3dscolor21401", label: "New 3DS すぐ遊べるセット", platform: "3DS", codes: ["new3dscolor21401"], prefixes: [], components: [
    { name: "New3DS本体", qty: 1 }, { name: "3DS充電USBケーブル", qty: 1 },
    { name: "おまけソフト(3DS)", qty: 1 },
  ], packingAlerts: ["本体にタッチペンは付属していますか？"], pickingExcludes: ["タッチペン"]},
  { id: "new3dslcol621402", label: "New 3DS LL すぐ遊べるセット", platform: "3DS", codes: ["new3dslcol621402"], prefixes: [], components: [
    { name: "New3DSLL本体", qty: 1 }, { name: "3DS充電USBケーブル", qty: 1 },
    { name: "おまけソフト(3DS)", qty: 1 },
  ], packingAlerts: ["本体にタッチペンは付属していますか？"], pickingExcludes: ["タッチペン"]},
  { id: "3dsllsuguasoberu01", label: "3DS LL すぐ遊べるセット", platform: "3DS", codes: ["3dsllsuguasoberu01"], prefixes: [], components: [
    { name: "3DSLL本体", qty: 1 }, { name: "3DS充電USBケーブル", qty: 1 },
    { name: "おまけソフト(3DS)", qty: 1 },
  ], packingAlerts: ["本体にタッチペンは付属していますか？"], pickingExcludes: ["タッチペン"]},
  { id: "3dsllsuguset", label: "3DS LL すぐ遊べるセット(2)", platform: "3DS", codes: ["3dsllsuguset"], prefixes: [], components: [
    { name: "3DSLL本体", qty: 1 }, { name: "3DS充電USBケーブル", qty: 1 },
    { name: "おまけソフト(3DS)", qty: 1 },
  ], packingAlerts: ["本体にタッチペンは付属していますか？"], pickingExcludes: ["タッチペン"]},
  { id: "2dsllsuguasoberu01", label: "2DS LL すぐ遊べるセット", platform: "3DS", codes: ["2dsllsuguasoberu01"], prefixes: [], components: [
    { name: "2DSLL本体", qty: 1 }, { name: "3DS充電USBケーブル", qty: 1 },
  ]},
  { id: "monhun4set", label: "モンハン4本セット(3DSソフト)", platform: "3DS", codes: ["monhun4set"], prefixes: [], components: [
    { name: "モンスターハンター3トライG", qty: 1 }, { name: "モンスターハンター4", qty: 1 },
    { name: "モンスターハンター4G", qty: 1 }, { name: "モンスターハンタークロス", qty: 1 },
  ]},
  // 訳あり品（v1.1 2-1-5）。本体は通常品と同じ棚なので同じ部品名（ピッキングで合算してよい。記入表 C1）
  { id: "new3dsllwakeari", label: "New 3DS LL 訳あり品(USB付)", platform: "3DS", codes: ["new3dsllwakeari"], prefixes: [], components: [
    { name: "New3DSLL本体", qty: 1 }, { name: "3DS充電USBケーブル", qty: 1 },
  ], packingAlerts: ["訳あり品（キズ・汚れが目立つ）です。通常品と取り違えていませんか？"]},
  { id: "3dscolor8wakeari", label: "3DS 訳あり品(USB付)", platform: "3DS", codes: ["3dscolor8wakeari"], prefixes: [], components: [
    { name: "3DS本体", qty: 1 }, { name: "3DS充電USBケーブル", qty: 1 },
  ], packingAlerts: ["訳あり品（キズ・汚れが目立つ）です。通常品と取り違えていませんか？"]},

  // ============================================================
  // N64 / SFC / SFCミニ / FCミニ / GC / GBA
  // ============================================================
  { id: "64asoberuset01", label: "N64 すぐ遊べるセット", platform: "N64", codes: ["64asoberuset01", "n64setconr-2022021100001"], prefixes: [], components: [
    { name: "N64本体", qty: 1 }, { name: "N64コントローラー", qty: 1 },
    { name: "AVケーブル(N64/SFC)", qty: 1 }, { name: "ACアダプタ(N64)", qty: 1 },
    { name: "おまけソフト(N64)", qty: 1 },
  ]},
  { id: "sfcsuguasoberu", label: "SFC すぐ遊べるセット", platform: "SFC", codes: ["sfcsuguasoberu"], prefixes: [], components: [
    { name: "SFC本体", qty: 1 }, { name: "SFCコントローラー", qty: 1 },
    { name: "AVケーブル(N64/SFC)", qty: 1 }, { name: "ACアダプタ(SFC)", qty: 1 },
    { name: "おまけソフト(SFC)", qty: 1 },
  ]},
  { id: "sfcminisuguasoberu", label: "SFCミニ すぐ遊べるセット", platform: "SFC", codes: ["sfcminisuguasoberu"], prefixes: [], components: [
    { name: "SFCミニ本体", qty: 1 }, { name: "SFCコントローラー", qty: 1 },
    { name: "USBケーブル(SFCミニ電源用)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
  ]},
  { id: "sfccont2", label: "SFCコントローラー2個セット", platform: "SFC", codes: ["sfccont2"], prefixes: [], components: [
    { name: "SFCコントローラー", qty: 2 },
  ]},
  { id: "amazon2024121002", label: "FCミニ すぐ遊べるセット", platform: "FC", codes: ["amazon2024121002"], prefixes: [], components: [
    { name: "FCミニ本体", qty: 1 }, { name: "USBケーブル(FCミニ電源用)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},
  { id: "gamecubeset", label: "ゲームキューブ すぐ遊べるセット", platform: "GC", codes: ["gamecubeset"], prefixes: [], components: [
    { name: "GC本体", qty: 1 }, { name: "ACアダプタ(GC)", qty: 1 },
    { name: "GCコントローラー", qty: 1 }, { name: "AVケーブル(GC)", qty: 1 },
  ]},
  { id: "gbadvsp5color", label: "GBA SP すぐ遊べるセット", platform: "GB/GBA", codes: ["gbadvsp5color"], prefixes: [], components: [
    { name: "GBA SP本体", qty: 1 }, { name: "ACアダプタ(GBA SP)", qty: 1 },
    { name: "おまけソフト(GBA)", qty: 1 },
  ]},
  // おまけソフトは GBA SP と同じ部品名にして、ピッキングで合算する
  { id: "gameboymicrosuguset", label: "GBミクロ すぐ遊べるセット", platform: "GB/GBA", codes: ["gameboymicrosuguset"], prefixes: [], components: [
    { name: "GBミクロ本体", qty: 1 }, { name: "USBケーブル(GBミクロ充電用)", qty: 1 },
    { name: "おまけソフト(GBA)", qty: 1 },
  ]},
  { id: "gbapokesr2set", label: "GBA ポケモン ルビー&サファイア", platform: "GB/GBA", codes: ["gbapokesr2set"], prefixes: [], components: [
    { name: "GBAポケモン ルビー", qty: 1 }, { name: "GBAポケモン サファイア", qty: 1 },
  ]},
  { id: "gbpokemon4set", label: "GB ポケモン 初代4本セット", platform: "GB/GBA", codes: ["gbpokemon4set"], prefixes: [], components: [
    { name: "GBポケモン 赤", qty: 1 }, { name: "GBポケモン 緑", qty: 1 },
    { name: "GBポケモン 青", qty: 1 }, { name: "GBポケモン ピカチュウ", qty: 1 },
  ]},
  { id: "discsystemset01", label: "ディスクシステム すぐ遊べるセット", platform: "FC", codes: ["discsystemset01"], prefixes: [], components: [
    { name: "ディスクシステム本体", qty: 1 }, { name: "電源アダプター(ディスクシステム)", qty: 1 },
  ]},

  // ============================================================
  // セガサターン / ドリームキャスト
  // ============================================================
  { id: "sssiguset2color", label: "セガサターン すぐ遊べるセット", platform: "SS", codes: ["sssiguset2color"], prefixes: [], components: [
    { name: "SS本体", qty: 1 }, { name: "SSコントローラー", qty: 1 },
    { name: "AVケーブル(SS)", qty: 1 }, { name: "電源ケーブル(SS)", qty: 1 },
  ]},
  { id: "dreamcastsuguset", label: "ドリームキャスト すぐ遊べるセット", platform: "DC", codes: ["dreamcastsuguset"], prefixes: [], components: [
    { name: "DC本体", qty: 1 }, { name: "DCコントローラー", qty: 1 },
    { name: "AVケーブル(DC)", qty: 1 }, { name: "電源ケーブル(DC)", qty: 1 },
  ]},

  // ============================================================
  // Wii 本体セット
  // ============================================================
  { id: "wiinomalset0001", label: "Wii すぐ遊べるセット(1人)", platform: "Wii", codes: ["wiinomalset0001", "wii-sguasoberuset"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 1 }, { name: "Wiiヌンチャク", qty: 1 },
  ]},
  { id: "1", label: "Wii すぐ遊べるセット(蓋なし1人)", platform: "Wii", codes: ["1"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 1 }, { name: "Wiiヌンチャク", qty: 1 },
  ]},
  { id: "wiinomal2pset0001", label: "Wii 2人ですぐ遊べるセット", platform: "Wii", codes: ["wiinomal2pset0001"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 2 }, { name: "Wiiヌンチャク", qty: 2 },
  ]},
  { id: "wii201huta", label: "Wii 2人すぐ遊べる(蓋なし)", platform: "Wii", codes: ["wii201huta"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 2 }, { name: "Wiiヌンチャク", qty: 2 },
  ]},
  { id: "wiiplusset0001", label: "Wii リモコンプラスセット", platform: "Wii", codes: ["wiiplusset0001"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコンプラス", qty: 1 }, { name: "Wiiヌンチャク", qty: 1 },
  ]},
  // Wii HDMI変換アダプタ 単品（HDMIケーブル付）
  // 正規化名は wiihdmiset001 と共通にして、ピッキングで合算されるようにする
  { id: "wiihdmihenkanki", label: "Wii HDMI変換アダプタ(HDMIケーブル付)", platform: "Wii", codes: ["wiihdmihenkanki"], prefixes: [], components: [
    { name: "HDMI変換器(Wii用)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
  ]},

  { id: "wiihdmiset001", label: "Wii HDMI変換すぐ遊べる", platform: "Wii", codes: ["wiihdmiset001"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 1 }, { name: "Wiiヌンチャク", qty: 1 },
    { name: "HDMI変換器(Wii用)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
  ]},
  { id: "wiinomalbattset0001", label: "Wii 電池付すぐ遊べるセット", platform: "Wii", codes: ["wiinomalbattset0001"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 1 }, { name: "Wiiヌンチャク", qty: 1 },
  ]},
  // 箱・説明書つきの完品セット。電池本数は属性1名から動的に追加される
  // （parsers.ts の WII_BATTERY_CODES を参照）
  { id: "wiikanpinset0001", label: "Wii 完品セット(箱・説明書付)", platform: "Wii", codes: ["wiikanpinset0001"], prefixes: [], components: [
    { name: "Wii外箱", qty: 1 }, { name: "Wii内箱", qty: 1 },
    // 説明書は3種（v1.1 2-1-10）。merukari1000 と同じ部品名にしてピッキングで合算する
    { name: "Wiiかんたんガイド", qty: 1 },
    { name: "Wii取扱説明書(準備編)", qty: 1 },
    { name: "Wii取扱説明書(機能編)", qty: 1 },
    { name: "Wii本体", qty: 1 },
    { name: "Wii本体スタンド", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 1 }, { name: "Wiiリモコンジャケット", qty: 1 },
    { name: "Wiiヌンチャク", qty: 1 },
  ]},
  { id: "wiihuzokuhinset001", label: "Wii 付属品3点セット", platform: "Wii", codes: ["wiihuzokuhinset001"], prefixes: [], components: [
    { name: "ACアダプタ(Wii)", qty: 1 }, { name: "AVケーブル(Wii)", qty: 1 },
    { name: "Wiiセンサーバー", qty: 1 },
  ]},

  // ============================================================
  // Wii 4人セット（桃鉄・マリオ系）
  // ============================================================
  { id: "wii4pmariopartyset", label: "Wii 4人マリオパーティ8セット", platform: "Wii", codes: ["wii4pmariopartyset", "wii-4set-party8"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 4 }, { name: "Wiiヌンチャク", qty: 4 },
    { name: "Wiiソフト「マリオパーティ8」", qty: 1 },
  ]},
  { id: "wii4pmomotetsuset", label: "Wii 4人 桃鉄2010セット", platform: "Wii", codes: ["wii4pmomotetsuset", "wii4pset-momotetsu10"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 4 }, { name: "Wiiヌンチャク", qty: 4 },
    { name: "Wiiソフト「桃太郎電鉄2010」", qty: 1 }, { name: "おまけソフト(Wii)", qty: 2 },
  ]},
  { id: "wii4pmomotetsuset2", label: "Wii 4人 桃鉄16セット", platform: "Wii", codes: ["wii4pmomotetsuset2", "wii4pset-momotetsu16"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 4 }, { name: "Wiiヌンチャク", qty: 4 },
    { name: "Wiiソフト「桃太郎電鉄16」", qty: 1 }, { name: "おまけソフト(Wii)", qty: 2 },
  ]},
  // 桃鉄16 リモコン数バリエーション (1/2/3本)
  { id: "wii4pmomotetsuset21", label: "Wii 桃鉄16(リモコン1本)", platform: "Wii", codes: ["wii4pmomotetsuset21", "wiiset-momotetsu16"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 1 }, { name: "Wiiヌンチャク", qty: 1 },
    { name: "Wiiソフト「桃太郎電鉄16」", qty: 1 }, { name: "おまけソフト(Wii)", qty: 2 },
  ]},
  { id: "wii4pmomotetsuset22", label: "Wii 桃鉄16(リモコン2本)", platform: "Wii", codes: ["wii4pmomotetsuset22", "wii2set-momotetsu16"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 2 }, { name: "Wiiヌンチャク", qty: 2 },
    { name: "Wiiソフト「桃太郎電鉄16」", qty: 1 }, { name: "おまけソフト(Wii)", qty: 2 },
  ]},
  { id: "wii4pmomotetsuset23", label: "Wii 桃鉄16(リモコン3本)", platform: "Wii", codes: ["wii4pmomotetsuset23", "wii3p-momotetsu16"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 3 }, { name: "Wiiヌンチャク", qty: 3 },
    { name: "Wiiソフト「桃太郎電鉄16」", qty: 1 }, { name: "おまけソフト(Wii)", qty: 2 },
  ]},
  // 桃鉄2010 リモコン数バリエーション (1/2/3本)
  { id: "wii4pmomotetsuset1", label: "Wii 桃鉄2010(リモコン1本)", platform: "Wii", codes: ["wii4pmomotetsuset1", "wiiset-momotetsu10"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 1 }, { name: "Wiiヌンチャク", qty: 1 },
    { name: "Wiiソフト「桃太郎電鉄2010」", qty: 1 }, { name: "おまけソフト(Wii)", qty: 2 },
  ]},
  { id: "wii4pmmt2isn", label: "Wii 桃鉄2010(リモコン2本)", platform: "Wii", codes: ["wii4pmmt2isn", "wii2set-momotetsu10"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 2 }, { name: "Wiiヌンチャク", qty: 2 },
    { name: "Wiiソフト「桃太郎電鉄2010」", qty: 1 }, { name: "おまけソフト(Wii)", qty: 2 },
  ]},
  { id: "wii4pmomotetsuset3", label: "Wii 桃鉄2010(リモコン3本)", platform: "Wii", codes: ["wii4pmomotetsuset3", "wii3pset-momotetsu10"], prefixes: [], components: [
    { name: "Wii本体", qty: 1 }, { name: "ACアダプタ(Wii)", qty: 1 },
    { name: "AVケーブル(Wii)", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
    { name: "Wiiリモコン", qty: 3 }, { name: "Wiiヌンチャク", qty: 3 },
    { name: "Wiiソフト「桃太郎電鉄2010」", qty: 1 }, { name: "おまけソフト(Wii)", qty: 2 },
  ]},

  // ============================================================
  // Wii ソフト+周辺機器セット
  // ============================================================
  // マリオカート+ハンドルセット
  { id: "wiihandmcset1", label: "マリオカートWii+ハンドル1個", platform: "Wii", codes: ["wiihandmcset1", "handle1-mcset"], prefixes: [], components: [
    { name: "Wiiソフト「マリオカートWii」", qty: 1 }, { name: "Wiiハンドル", qty: 1 },
  ]},
  { id: "wiihandmcset", label: "マリオカートWii+ハンドル2個", platform: "Wii", codes: ["wiihandmcset", "wiihandle-2-mcse"], prefixes: [], components: [
    { name: "Wiiソフト「マリオカートWii」", qty: 1 }, { name: "Wiiハンドル", qty: 2 },
  ]},
  { id: "wiihandmcset3", label: "マリオカートWii+ハンドル3個", platform: "Wii", codes: ["wiihandmcset3", "handle3-bcset"], prefixes: [], components: [
    { name: "Wiiソフト「マリオカートWii」", qty: 1 }, { name: "Wiiハンドル", qty: 3 },
  ]},
  { id: "wiihandmcset4", label: "マリオカートWii+ハンドル4個", platform: "Wii", codes: ["wiihandmcset4", "handle4-mcset"], prefixes: [], components: [
    { name: "Wiiソフト「マリオカートWii」", qty: 1 }, { name: "Wiiハンドル", qty: 4 },
  ]},
  { id: "wiihandle02", label: "Wiiハンドル2個セット", platform: "Wii", codes: ["wiihandle02", "wiihandle-2"], prefixes: [], components: [
    { name: "Wiiハンドル", qty: 2 },
  ]},
  // マリオパーティ+リモコンセット
  { id: "wii-marioparty-001", label: "マリオパーティ8+リモコン1本", platform: "Wii", codes: ["wii-marioparty-001", "remo-mp8set"], prefixes: [], components: [
    { name: "Wiiソフト「マリオパーティ8」", qty: 1 }, { name: "Wiiリモコン", qty: 1 },
  ]},
  { id: "wiimarioparty002", label: "マリオパーティ8+リモコン2本", platform: "Wii", codes: ["wiimarioparty002", "remo2-mp8set"], prefixes: [], components: [
    { name: "Wiiソフト「マリオパーティ8」", qty: 1 }, { name: "Wiiリモコン", qty: 2 },
  ]},
  { id: "wiimarioparty003", label: "マリオパーティ8+リモコン3本", platform: "Wii", codes: ["wiimarioparty003", "remo3-mp8set"], prefixes: [], components: [
    { name: "Wiiソフト「マリオパーティ8」", qty: 1 }, { name: "Wiiリモコン", qty: 3 },
  ]},
  { id: "wii-marioparty9-001", label: "マリオパーティ9+リモコン1本", platform: "Wii", codes: ["wii-marioparty9-001", "remo-mp9set"], prefixes: [], components: [
    { name: "Wiiソフト「マリオパーティ9」", qty: 1 }, { name: "Wiiリモコン", qty: 1 },
  ]},
  { id: "wiimarioparty9002", label: "マリオパーティ9+リモコン2本", platform: "Wii", codes: ["wiimarioparty9002", "remo2-mp9set"], prefixes: [], components: [
    { name: "Wiiソフト「マリオパーティ9」", qty: 1 }, { name: "Wiiリモコン", qty: 2 },
  ]},
  { id: "wii-marioparty9-003", label: "マリオパーティ9+リモコン3本", platform: "Wii", codes: ["wii-marioparty9-003", "remo3-mp9set"], prefixes: [], components: [
    { name: "Wiiソフト「マリオパーティ9」", qty: 1 }, { name: "Wiiリモコン", qty: 3 },
  ]},
  // スマブラ+クラコンセット
  { id: "wiiclaconsbr", label: "スマブラ+クラコンPro1個", platform: "Wii", codes: ["wiiclaconsbr"], prefixes: [], components: [
    { name: "Wiiソフト「大乱闘スマッシュブラザーズ」", qty: 1 }, { name: "WiiクラシックコントローラーPro", qty: 1 },
  ]},
  { id: "wiiclacon2sb", label: "スマブラ+クラコンPro2個", platform: "Wii", codes: ["wiiclacon2sb"], prefixes: [], components: [
    { name: "Wiiソフト「大乱闘スマッシュブラザーズ」", qty: 1 }, { name: "WiiクラシックコントローラーPro", qty: 2 },
  ]},
  // Wiiスポーツ系
  { id: "wiisportsrimonunset", label: "Wiiスポーツ+リモコン+ヌンチャク", platform: "Wii", codes: ["wiisportsrimonunset"], prefixes: [], components: [
    { name: "Wiiソフト「Wiiスポーツ」", qty: 1 }, { name: "Wiiリモコン", qty: 1 },
    { name: "Wiiヌンチャク", qty: 1 },
  ]},
  { id: "wiisprimnun01", label: "Wiiスポーツリゾート+リモコンプラス", platform: "Wii", codes: ["wiisprimnun01"], prefixes: [], components: [
    { name: "Wiiソフト「Wiiスポーツリゾート」", qty: 1 }, { name: "Wiiリモコンプラス", qty: 1 },
  ]},
  { id: "wiiremnunset", label: "Wiiリモコン+ヌンチャクセット", platform: "Wii", codes: ["wiiremnunset", "wiiremo-nun-wbset"], prefixes: [], components: [
    { name: "Wiiリモコン", qty: 1 }, { name: "Wiiヌンチャク", qty: 1 },
  ]},
  { id: "wiirimoc3001", label: "Wiiリモコン3本セット", platform: "Wii", codes: ["wiirimoc3001", "wiiremocon-w3"], prefixes: [], components: [
    { name: "Wiiリモコン", qty: 3 },
  ]},
  { id: "wiirimokonsennsa", label: "Wiiリモコン+センサーバーセット", platform: "Wii", codes: ["wiirimokonsennsa"], prefixes: [], components: [
    { name: "Wiiリモコン", qty: 1 }, { name: "Wiiセンサーバー", qty: 1 },
  ]},
  { id: "hajimewii01", label: "はじめてのWii+リモコン", platform: "Wii", codes: ["hajimewii01"], prefixes: [], components: [
    { name: "Wiiソフト「はじめてのWii」", qty: 1 }, { name: "Wiiリモコン", qty: 1 },
  ]},
  { id: "wii-balanceboadset01", label: "Wiiバランスボード+Fit", platform: "Wii", codes: ["wii-balanceboadset01"], prefixes: [], components: [
    { name: "Wiiバランスボード", qty: 1 }, { name: "Wiiソフト「WiiFit/Plus」", qty: 1 },
    { name: "単三電池", qty: 4 },
  ]},

  // ============================================================
  // Wii 太鼓の達人セット
  // ============================================================
  { id: "wiitatakon2setwii", label: "太鼓の達人Wii+タタコン2台", platform: "Wii", codes: ["wiitatakon2setwii", "tatakon-wii"], prefixes: [], components: [
    { name: "Wiiソフト「太鼓の達人Wii」", qty: 1 },
    { name: "タタコン本体", qty: 2 }, { name: "バチ", qty: 4 }, { name: "タタコン台座", qty: 2 },
  ]},
  { id: "wiitt22daime", label: "太鼓の達人2代目+タタコン2台", platform: "Wii", codes: ["wiitt22daime"], prefixes: [], components: [
    { name: "Wiiソフト「太鼓の達人Wiiドドーンと2代目」", qty: 1 },
    { name: "タタコン本体", qty: 2 }, { name: "バチ", qty: 4 }, { name: "タタコン台座", qty: 2 },
  ]},
  { id: "wiitt2kettei", label: "太鼓の達人決定版+タタコン2台", platform: "Wii", codes: ["wiitt2kettei", "tatakon-ketteiban"], prefixes: [], components: [
    { name: "Wiiソフト「太鼓の達人Wii決定版」", qty: 1 },
    { name: "タタコン本体", qty: 2 }, { name: "バチ", qty: 4 }, { name: "タタコン台座", qty: 2 },
  ]},
  { id: "wiitt2gouka", label: "太鼓の達人超豪華版+タタコン2台", platform: "Wii", codes: ["wiitt2gouka", "tatakon-goukaban"], prefixes: [], components: [
    { name: "Wiiソフト「太鼓の達人Wii超豪華版」", qty: 1 },
    { name: "タタコン本体", qty: 2 }, { name: "バチ", qty: 4 }, { name: "タタコン台座", qty: 2 },
  ]},
  { id: "wiittkn2settkmr", label: "太鼓の達人特盛り+タタコン2台", platform: "Wii", codes: ["wiittkn2settkmr"], prefixes: [], components: [
    { name: "WiiUソフト「太鼓の達人特盛り」", qty: 1 },
    { name: "タタコン本体", qty: 2 }, { name: "バチ", qty: 4 }, { name: "タタコン台座", qty: 2 },
  ]},
  { id: "wiitt2tokumo", label: "太鼓特盛り+タタコン2台+リモコン2本", platform: "Wii", codes: ["wiitt2tokumo", "tatakon-remo-tokumori"], prefixes: [], components: [
    { name: "WiiUソフト「太鼓の達人特盛り」", qty: 1 },
    { name: "タタコン本体", qty: 2 }, { name: "バチ", qty: 4 }, { name: "タタコン台座", qty: 2 },
    { name: "Wiiリモコン", qty: 2 },
  ]},
  // タタコン単品（ソフトなし）。部品名は太鼓の達人セットと同じにして、ピッキングで合算する
  { id: "tatakon-tanpin", label: "タタコン 単品(バチ2本・台座付)", platform: "Wii", codes: ["tatakon-tanpin"], prefixes: [], components: [
    { name: "タタコン本体", qty: 1 }, { name: "バチ", qty: 2 }, { name: "タタコン台座", qty: 1 },
  ]},

  // ============================================================
  // WiiU
  // ============================================================
  { id: "wiiupresuguset", label: "WiiUプレミアム すぐ遊べるセット", platform: "WiiU", codes: ["wiiupresuguset"], prefixes: [], components: [
    { name: "WiiU本体(プレミアム)", qty: 1 }, { name: "WiiUゲームパッド", qty: 1 },
    { name: "ACアダプタ(WiiU本体)", qty: 1 }, { name: "ACアダプタ(WiiUゲームパッド)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},
  { id: "wiiu8gbsuguset", label: "WiiUベーシック すぐ遊べるセット", platform: "WiiU", codes: ["wiiu8gbsuguset"], prefixes: [], components: [
    { name: "WiiU本体(ベーシック)", qty: 1 }, { name: "WiiUゲームパッド", qty: 1 },
    { name: "ACアダプタ(WiiU本体)", qty: 1 }, { name: "ACアダプタ(WiiUゲームパッド)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},

  // WiiUゲームパッド 単品（タッチペン確認の対象）
  { id: "wiiu-padonly", label: "WiiUゲームパッド 単品", platform: "WiiU", codes: ["wiiu-padonly"], prefixes: [], components: [
    { name: "WiiUゲームパッド", qty: 1 },
  ]},
  { id: "wiiusyuhenset001", label: "WiiU付属ケーブル3点セット", platform: "WiiU", codes: ["wiiusyuhenset001", "wiiucable3set"], prefixes: [], components: [
    { name: "ACアダプタ(WiiU本体)", qty: 1 }, { name: "ACアダプタ(WiiUゲームパッド)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},
  { id: "wiiustandset001", label: "WiiUゲームパッド スタンド2点セット", platform: "WiiU", codes: ["wiiustandset001", "wiiusatndset"], prefixes: [], components: [
    { name: "WiiUプレイスタンド", qty: 1 }, { name: "WiiU充電スタンド", qty: 1 },
  ]},
  // WiiUソフトセット
  { id: "wiiuhandlemc8", label: "マリオカート8+Wiiハンドル2個", platform: "WiiU", codes: ["wiiuhandlemc8"], prefixes: [], components: [
    { name: "WiiUソフト「マリオカート8」", qty: 1 }, { name: "Wiiハンドル", qty: 2 },
  ]},
  { id: "wiiumarioparty10001", label: "マリオパーティ10+リモコン1+センサー", platform: "WiiU", codes: ["wiiumarioparty10001", "wiiu-marioparty10-001"], prefixes: [], components: [
    { name: "WiiUソフト「マリオパーティ10」", qty: 1 }, { name: "Wiiリモコン", qty: 1 },
    { name: "Wiiセンサーバー", qty: 1 },
  ]},
  { id: "wiiumarioparty10002", label: "マリオパーティ10+リモコン2+センサー", platform: "WiiU", codes: ["wiiumarioparty10002", "wii-marioparty10-002"], prefixes: [], components: [
    { name: "WiiUソフト「マリオパーティ10」", qty: 1 }, { name: "Wiiリモコン", qty: 2 },
    { name: "Wiiセンサーバー", qty: 1 },
  ]},
  { id: "wiiumarioparty10003", label: "マリオパーティ10+リモコン3+センサー", platform: "WiiU", codes: ["wiiumarioparty10003", "wii-marioparty10-003"], prefixes: [], components: [
    { name: "WiiUソフト「マリオパーティ10」", qty: 1 }, { name: "Wiiリモコン", qty: 3 },
    { name: "Wiiセンサーバー", qty: 1 },
  ]},
  { id: "wiiumarioparty10004", label: "マリオパーティ10+リモコン4+センサー", platform: "WiiU", codes: ["wiiumarioparty10004", "wiiu-marioparty10-004"], prefixes: [], components: [
    { name: "WiiUソフト「マリオパーティ10」", qty: 1 }, { name: "Wiiリモコン", qty: 4 },
    { name: "Wiiセンサーバー", qty: 1 },
  ]},
  { id: "wiiusmabroporoconset", label: "スマブラWiiU+PROコン1個", platform: "WiiU", codes: ["wiiusmabroporoconset"], prefixes: [], components: [
    { name: "WiiUソフト「大乱闘スマッシュブラザーズ」", qty: 1 },
    { name: "WiiU PROコントローラー", qty: 1 }, { name: "USBケーブル(WiiU PROコン充電用)", qty: 1 },
  ]},
  { id: "wiiusabpcon2", label: "スマブラWiiU+PROコン2個", platform: "WiiU", codes: ["wiiusabpcon2"], prefixes: [], components: [
    { name: "WiiUソフト「大乱闘スマッシュブラザーズ」", qty: 1 },
    { name: "WiiU PROコントローラー", qty: 2 }, { name: "USBケーブル(WiiU PROコン充電用)", qty: 1 },
  ]},
  { id: "2023081305", label: "WiiUレンズクリーナーセット", platform: "WiiU", codes: ["2023081305"], prefixes: [], components: [
    { name: "WiiUクリーニングディスク", qty: 1 }, { name: "クリーニング液", qty: 1 },
  ]},

  // ============================================================
  // Switch
  // ============================================================
  { id: "switch-sugu-set", label: "Switch すぐ遊べるセット", platform: "Switch", codes: ["switch-sugu-set", "switch-sugu-set02"], prefixes: [], components: [
    { name: "Switch本体", qty: 1 }, { name: "Joy-Con(L+R)", qty: 1 },
    { name: "Switchドック", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
    { name: "ACアダプタ(Switch)", qty: 1 },
  ]},
  { id: "switch-sugu-setkyu", label: "Switch すぐ遊べるセット(旧)", platform: "Switch", codes: ["switch-sugu-setkyu"], prefixes: [], components: [
    { name: "Switch本体", qty: 1 }, { name: "Joy-Con(L+R)", qty: 1 },
    { name: "Switchドック", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
    { name: "ACアダプタ(Switch)", qty: 1 },
  ]},
  { id: "switchel-sugu-set", label: "Switch有機EL すぐ遊べるセット", platform: "Switch", codes: ["switchel-sugu-set"], prefixes: [], components: [
    // 有機EL のドックは通常のドックと別の製品なので、別の部品名にする（v1.1 2-1-9）。
    // 有機EL の本体を含む定義を今後足すときも、ドックは「Switchドック(有機EL)」にする
    { name: "Switch本体(有機EL)", qty: 1 }, { name: "Joy-Con(L+R)", qty: 1 },
    { name: "Switchドック(有機EL)", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
    { name: "ACアダプタ(Switch)", qty: 1 },
  ]},
  { id: "switch-4con-sugu-set", label: "Switch Joy-Con4本セット", platform: "Switch", codes: ["switch-4con-sugu-set"], prefixes: [], components: [
    { name: "Switch本体", qty: 1 }, { name: "Joy-Con(L+R)", qty: 2 },
    { name: "Switchドック", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
    { name: "ACアダプタ(Switch)", qty: 1 },
  ]},
  { id: "switch-sd-sugu-s", label: "Switch SDカード付セット", platform: "Switch", codes: ["switch-sd-sugu-s"], prefixes: [], components: [
    { name: "Switch本体", qty: 1 }, { name: "Joy-Con(L+R)", qty: 1 },
    { name: "Switchドック", qty: 1 }, { name: "HDMIケーブル", qty: 1 },
    { name: "ACアダプタ(Switch)", qty: 1 }, { name: "SDカード(64GB)", qty: 1 },
  ]},
  { id: "switchnomal0002sd64", label: "Switch本体+SDカード", platform: "Switch", codes: ["switchnomal0002sd64"], prefixes: [], components: [
    { name: "Switch本体", qty: 1 }, { name: "SDカード(64GB)", qty: 1 },
  ]},
  // Switch Lite（v1.1 2-1-1）。Joy-Con もドックも付かない別の本体なので「Switch本体」と分ける。
  // switchlite5color と switchliteshinki は同じ中身（S1・S2）
  { id: "switchlite5color", label: "Switch Lite すぐ遊べるセット(USBケーブル付)", platform: "Switch", codes: ["switchlite5color"], prefixes: [], components: [
    { name: "Switch Lite本体", qty: 1 }, { name: "USBケーブル(TypeC-A)", qty: 1 },
  ]},
  { id: "switchlitejyunsei", label: "Switch Lite 純正ACアダプタ付", platform: "Switch", codes: ["switchlitejyunsei"], prefixes: [], components: [
    { name: "Switch Lite本体", qty: 1 }, { name: "ACアダプタ(Switch)", qty: 1 },
  ]},
  { id: "switchliteshinki", label: "Switch Lite 充電ケーブル付", platform: "Switch", codes: ["switchliteshinki"], prefixes: [], components: [
    { name: "Switch Lite本体", qty: 1 }, { name: "USBケーブル(TypeC-A)", qty: 1 },
  ]},
  { id: "switchjoyconstrap", label: "Joy-Conストラップ2本セット", platform: "Switch", codes: ["switchjoyconstrap", "switch-joyconstrap"], prefixes: [], components: [
    { name: "Joy-Conストラップ", qty: 2 },
  ]},
  { id: "2679-009814", label: "Switchドック+ACアダプタ+HDMI", platform: "Switch", codes: ["2679-009814"], prefixes: [], components: [
    { name: "Switchドック", qty: 1 }, { name: "ACアダプタ(Switch)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},
  // 有機EL 専用のドックセット。2679-009814 から分けた（v1.1 2-1-9）。
  // 属性1コードがちょうど eldoconly なら「ドックのみ」に減らす（parsers.ts）。それ以外はこの3点
  { id: "switcheldocset", label: "Switch有機EL ドックセット", platform: "Switch", codes: ["switcheldocset"], prefixes: [], components: [
    { name: "Switchドック(有機EL)", qty: 1 }, { name: "ACアダプタ(Switch)", qty: 1 },
    { name: "HDMIケーブル", qty: 1 },
  ]},

  // ============================================================
  // その他（Wii付属品単品セット）
  // ============================================================
  // 商品名どおり、かんたんガイドと取扱説明書2冊も入る（2026-11-10 現場の報告で追加。
  // 以前はカバー・スタンド・プレートの3点しかなく、説明書の入れ忘れが2回あった）
  { id: "merukari1000", label: "Wii付属品セット(カバー・スタンド・説明書)", platform: "Wii", codes: ["merukari1000"], prefixes: [], components: [
    { name: "Wiiリモコンカバー", qty: 1 }, { name: "Wiiリモコンスタンド", qty: 1 },
    { name: "スタンド用プレート(丸)", qty: 1 },
    { name: "Wiiかんたんガイド", qty: 1 },
    { name: "Wii取扱説明書(準備編)", qty: 1 },
    { name: "Wii取扱説明書(機能編)", qty: 1 },
  ]},
];

export default DEFAULT_SETS;

// --- 保存先 ---
// v1.1（2026-12-01）から、セット定義はコードだけを正にする（変更仕様書 2-6）。
// 以前は設定画面で編集した定義を iPad の localStorage に保存し、1件でもあればコードの定義を
// 使わなかった。そのため、コードで足した定義が設定画面を触った iPad に届かなかった。
// 今は保存した定義を読まず、ツールを開くたびに消す（1回目で消え、以後は消すものが無い）。

/** 以前、編集したセット定義を保存していた localStorage のキー（今は消すだけ） */
const LEGACY_STORAGE_KEY = "game-packing-sets";

/**
 * セット定義を返す。いつもコードの定義（DEFAULT_SETS）の写し。
 */
export function getSetDefinitions(): SetDefinition[] {
  return [...DEFAULT_SETS];
}

/**
 * iPad に保存されていた古いセット定義を消す。ツールを開いたときに main.tsx から呼ぶ。
 * 画面には何も出さない（変更仕様書 2-6）。消せなくても、定義はコードから読むので梱包は止まらない。
 */
export function purgeStoredSetDefinitions(): void {
  try {
    if (localStorage.getItem(LEGACY_STORAGE_KEY) !== null) {
      localStorage.removeItem(LEGACY_STORAGE_KEY);
      console.info("[setDefinitions] iPad に保存されていた古いセット定義を消しました（v1.1 からコードの定義だけを使う）");
    }
  } catch (err) {
    console.error(
      "[setDefinitions] 保存されていた古いセット定義を消せませんでした。定義はコードから読むので梱包は続けられます\n" +
      "　→ Safari の設定でこのサイトのデータ（localStorage）が使えるかを確認してください",
      err
    );
  }
}

/**
 * 商品コードからセット定義を検索。
 * codes（完全一致）→ prefixes（前方一致）の順で照合。
 * 大文字小文字を区別しない。
 */
export function findSetDefinition(
  productCode: string
): SetDefinition | undefined {
  const defs = getSetDefinitions();
  const codeLower = productCode.toLowerCase();

  // Phase 1: codes 配列内の完全一致
  const exactMatch = defs.find((d) =>
    d.codes.some((c) => c.toLowerCase() === codeLower)
  );
  if (exactMatch) return exactMatch;

  // Phase 2: prefixes 配列内の前方一致（最長プレフィックス優先）
  let bestMatch: SetDefinition | undefined;
  let bestLen = 0;
  for (const d of defs) {
    for (const prefix of d.prefixes) {
      if (codeLower.startsWith(prefix.toLowerCase()) && prefix.length > bestLen) {
        bestMatch = d;
        bestLen = prefix.length;
      }
    }
  }

  return bestMatch;
}