// zaiko-chan の画面の設定（本番）。★ どれも秘密ではない（ページは誰でも読める前提 ── 設計書 §3.2）。
// clientId: 本番の OAuth クライアント zaiko-chan-web（Cloud プロジェクト zaiko-chan。段 7 の手順書 verify-s7-prod-20261221.md の A-7）
// gasUrl:   本番の受け口のデプロイ（@1。説明「zaiko-chan 本番 s6a-1」）の /exec（同 C-10）。新しい版へは、このデプロイを編集して上げる（L-37 ── URL を変えない）
// pageUrl:  このページの置き場。ラベルの QR の中身の頭になり、読み取りもこの値と 1 字も違わないことを確かめる（段 5 の補遺 §2.1・§8）。
//           ★ 開いているページの URL からは組まない。変えると、前に刷ったラベルは読めなくなる
// devMarks: 開発用の印（?dev=1 のときだけ出る試験のボタン）を許すか。本番は false
// label:    画面の上に出す、どの環境かの印。本番は空（帯を出さない）
window.ZC_CONFIG = Object.freeze({
  clientId: '908507188489-f42vffbsgheib9vj93vccn6aahmqdffm.apps.googleusercontent.com',
  gasUrl: 'https://script.google.com/macros/s/AKfycbxkaNvqZLxNQBSFjYeun6gY5Xn873iOi7i2CjvI2QalKErZw9TZbAmFNCgSftZBR5HMxQ/exec',
  pageUrl: 'https://xsport0023.github.io/zaiko-chan/',
  devMarks: false,
  label: '',
});
