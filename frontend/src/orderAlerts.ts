// src/orderAlerts.ts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 梱包画面の確認のアラート（チェック項目として出す）を、注文ごとに決まった順で組み立てる
// 並び順は変更仕様書 v1.1 2-5(3)：
//   1 沖縄県宛 → 2 チラシ → 3 セット定義の梱包時アラート（訳あり品を含む）→ 4 タッチペン
//   → 5 ポケモン電池交換 → 6 換装パック → 7 Switch2 の外箱付き
// 同じ文は注文に1回だけ（本体 4-5(2)）。
//
// 画面（App.tsx）から切り出したのは、作り物の注文で並び順と換装パックの文言を確かめるため。
// 判定は商品に保存された値（機種・同梱物・商品名・属性1・商品コード）からその場で行い、
// 商品に新しい項目は足していない（足すと、公開前に読み込んで iPad に残っている注文で値が無く、
// 黙ってアラートが出ないおそれがあるため）。
// ただし、公開前に読み込んだ注文の「中身」は古いまま（変更仕様書 5章 #40）。たとえば Wii 同時購入
// キャンペーンのおまけソフトの商品とその文は、その注文が残っているあいだは出る（公開はその日の梱包の後）。
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import type { Order, Product } from "./parsers";
import { isConsoleBodyName, POKEMON_BATTERY_GROUP } from "./platformDetector";
import { detectShop, FLYER_ALERT_TEXT } from "./shopColors";
import { findSetDefinition } from "./setDefinitions";

export const OKINAWA_ALERT_TEXT =
  "✈️ 沖縄県宛：リチウム電池を含む商品（ゲーム機本体・バッテリー等）なら、航空輸送シールを貼りましたか？";
export const POKEMON_BATTERY_ALERT_TEXT = "ポケモンソフトは電池交換を行いましたか？";
export const SWITCH2_BOX_ALERT_TEXT = "外箱はマリオカート版の場合がありますが中身は通常版です";
const TOUCH_PEN_BODY_TEXT = "本体にタッチペンは付属していますか？";
const TOUCH_PEN_GAMEPAD_TEXT = "ゲームパッドにタッチペンは付属していますか？";

/**
 * 換装パック（変更仕様書 v1.1 2-5(1)）。商品コードは完全一致（大文字小文字は区別しない）。
 * machine は「同じ機種の本体」を探すときの機種。初期型か・Pro かは見ない（2-5(2)）。
 * withBody：同じ注文に同じ機種の本体があるとき／alone：無いとき（単体で送るので換装しない）
 */
type KansouPack = { machine: "PS3" | "PS4"; withBody: string; alone: string };
const ALONE_SUFFIX = "（本体が無い注文のため換装しません）";
export const KANSOU_PACKS: Record<string, KansouPack> = {
  ps3500g213001: {
    machine: "PS3",
    withBody: "PS3 の HDD を 500GB に換装しましたか？",
    alone: `PS3 の HDD 500GB を単体で同梱しましたか？${ALONE_SUFFIX}`,
  },
  ps3500g021302: {
    machine: "PS3",
    withBody: "PS3（初期型）の HDD を 500GB に換装しましたか？",
    alone: `PS3（初期型）の HDD 500GB を単体で同梱しましたか？${ALONE_SUFFIX}`,
  },
  ps31t21301: {
    machine: "PS3",
    withBody: "PS3 の HDD を 1TB に換装しましたか？",
    alone: `PS3 の HDD 1TB を単体で同梱しましたか？${ALONE_SUFFIX}`,
  },
  ps4ssd1tb: {
    machine: "PS4",
    withBody: "PS4 の SSD を 1TB に換装しましたか？",
    alone: `PS4 の SSD 1TB を単体で同梱しましたか？${ALONE_SUFFIX}`,
  },
  ps4ssd500gb: {
    machine: "PS4",
    withBody: "PS4 の SSD を 500GB に換装しましたか？",
    alone: `PS4 の SSD 500GB を単体で同梱しましたか？${ALONE_SUFFIX}`,
  },
  ps41tbuppack20220528: {
    machine: "PS4",
    withBody: "PS4 の HDD を 1TB に換装しましたか？",
    alone: `PS4 の HDD 1TB を単体で同梱しましたか？${ALONE_SUFFIX}`,
  },
};

/** 換装パックなら、その定義を返す */
export function findKansouPack(code: string): KansouPack | undefined {
  // 自分で持つキーだけを見る（"constructor" などのコードを換装パックと取り違えないため）。
  // Object.hasOwn は古い iPad の Safari（15.4 より前）に無いので使わない
  const key = code.trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(KANSOU_PACKS, key) ? KANSOU_PACKS[key] : undefined;
}

/**
 * 商品が本体を含むか。チラシ・タッチペンと同じ見方（セット商品は同梱物の名前、単品は商品名・品目）。
 * parsers.ts の buildProduct の namesToCheck と同じ取り方にしている。
 */
function productHasConsoleBody(p: Product): boolean {
  const names =
    p.setComponents.length > 0 ? p.setComponents.map((c) => c.name) : [p.shortName, p.name];
  return names.some(isConsoleBodyName);
}

/**
 * 沖縄県宛か。住所の先頭が「沖縄」、または郵便番号の数字の先頭が「90」（沖縄県は 900〜908 番台だけ）。
 * 住所の書き方が揺れても拾えるよう郵便番号でも見る（2026-11-03 現場の要望）。
 * アラートと、梱包画面で住所を赤く太字にするのとで同じ判定を使う。
 */
export function isOkinawaOrder(order: Pick<Order, "recipientAddr" | "recipientPostal">): boolean {
  return (
    order.recipientAddr.trim().startsWith("沖縄") ||
    order.recipientPostal.replace(/[^0-9]/g, "").startsWith("90")
  );
}

/**
 * 注文の確認のアラートを、決まった順で返す（同じ文は1回だけ）。
 * @param carrier      選んでいる配送方法（チラシの判定に使う）
 * @param flyerEnabled 設定画面のチラシ確認アラートの ON/OFF
 */
export function buildOrderAlerts(
  order: Order,
  carrier: "takkyubin" | "nekopos",
  flyerEnabled: boolean
): string[] {
  const out: string[] = [];
  const add = (text: string) => {
    if (!out.includes(text)) out.push(text);
  };
  const products = order.products;

  // 1. 沖縄県宛
  if (isOkinawaOrder(order)) add(OKINAWA_ALERT_TEXT);

  // 2. チラシ（楽天・Yahoo!、設定が ON）
  //   宅急便 → 常に／ネコポス → 本体を含む商品か DAICHU オリジナルの PSP バッテリーがあるときだけ
  const shop = detectShop(order.shopName);
  const flyerNeeded = carrier === "takkyubin" || products.some((p) => p.isFlyerTarget);
  if (shop.needsFlyer && flyerEnabled && flyerNeeded) add(FLYER_ALERT_TEXT);

  // 3. セット定義の梱包時アラート（訳あり品を含む）
  //   4・5・7 の文と同じ文は、ここでは出さずに取っておき、それぞれの順番で出す。
  //   DS・3DS の定義の多くが梱包時アラートにタッチペンの文を持つため、そのままだと 4 が 3 の中に並ぶ。
  //   公開前に読み込んだ注文は、ポケモン・Switch2 の文も梱包時アラートに持っている
  const LATER = [TOUCH_PEN_BODY_TEXT, TOUCH_PEN_GAMEPAD_TEXT, POKEMON_BATTERY_ALERT_TEXT, SWITCH2_BOX_ALERT_TEXT];
  const deferred = new Set<string>();
  for (const p of products) {
    for (const a of p.packingAlerts) {
      if (LATER.includes(a)) deferred.add(a);
      else add(a);
    }
  }

  // 4. タッチペン（DS・3DS の本体、WiiU のゲームパッド）。取っておいた文もここで出す
  for (const p of products) {
    if (p.needsTouchPen) add(p.platform === "WiiU" ? TOUCH_PEN_GAMEPAD_TEXT : TOUCH_PEN_BODY_TEXT);
  }
  if (deferred.has(TOUCH_PEN_BODY_TEXT)) add(TOUCH_PEN_BODY_TEXT);
  if (deferred.has(TOUCH_PEN_GAMEPAD_TEXT)) add(TOUCH_PEN_GAMEPAD_TEXT);

  // 5. ポケモン電池交換
  if (products.some((p) => p.platform === POKEMON_BATTERY_GROUP) || deferred.has(POKEMON_BATTERY_ALERT_TEXT)) {
    add(POKEMON_BATTERY_ALERT_TEXT);
  }

  // 6. 換装パック。注文にあれば、どちらかの文を必ず出す（2-5(2)）
  //   「本体と同じ注文」＝換装パック以外の商品で、同じ機種（定義の機種。品目の文字では見ない）の本体を含むもの。
  //   換装パック自身は数えない（商品名に「※必ずPS3本体…」と本体の字が入るため）
  for (const p of products) {
    const pack = findKansouPack(p.code);
    if (!pack) continue;
    const hasBody = products.some(
      (q) => !findKansouPack(q.code) && q.platform === pack.machine && productHasConsoleBody(q)
    );
    add(hasBody ? pack.withBody : pack.alone);
  }

  // 7. Switch 2 の外箱付き
  //   中身を外箱付きに切り替える parsers.ts と同じく、当たったセット定義の ID で見る
  //   （定義にほかのモールのコードを足しても、中身とアラートがずれないように）
  if (
    products.some((p) => findSetDefinition(p.code)?.id === "2025122601" && p.attr1.includes("外箱付")) ||
    deferred.has(SWITCH2_BOX_ALERT_TEXT)
  ) {
    add(SWITCH2_BOX_ALERT_TEXT);
  }

  return out;
}
