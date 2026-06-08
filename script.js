const $ = (id) => document.getElementById(id);

function pick(arr){ return arr[Math.floor(Math.random()*arr.length)] }

function generate(){
  const theme = $('theme').value || 'YAJU&Uミーム';
  const type = $('type').value;
  const mood = $('mood').value;
  const length = $('length').value;

  $('titles').textContent = [
    `【${type}】${theme}がついに動き出す`,
    `YAJU&U、ネットの海を越える。`,
    `伝説のミームが令和に復活した結果…`,
    `これはネタか、革命か。YAJU&U公式PV風`,
    `海外ニキも困惑した日本発ミームムーブメント`
  ].join('\n');

  $('script').textContent = `0:00　暗転。低い重低音。\nナレーション「ネットの奥底で、ひとつの声が目覚めた。」\n\n0:03　黒板に114514風の数字演出。\nテロップ「${theme}」\n\n0:07　オリジナルキャラが登場。\nキャラA「来たな、この時代が。」\nキャラB「YAJU&U、始動。」\n\n0:12　テンポアップ。コメント欄風演出が流れる。\nナレーション「これは単なるネタではない。コミュニティが作る新しい遊び場だ。」\n\n0:20　ロゴ表示。\n全員「YAJU&U！！」\n\n0:25　CTA。\nテロップ「チャンネル登録 / 続編を待て」\n長さ：${length}\n雰囲気：${mood}`;

  $('lyrics').textContent = `YAJU…\nYAJU&U…\n闇の中で響く声\nネットの海を越えてく\n消えないミーム\n終わらない夢\n\nYAJU&U！！\nYAJU&U！！\n伝説が今 動き出す\n\n重低音ドロップ：\nYeah, Yeah, YAJU&U\nバズの波に乗っていく\nコメント欄が燃えている\nこの熱狂は止まらない`;

  $('prompts').textContent = `画像生成プロンプト：\n日本のネットミーム風のオリジナルキャラクター、黒板、ネオンライト、映画予告風、ダークブルー背景、コミカル、YouTubeサムネイル、文字なし、高品質\n\n動画生成プロンプト：\nA cinematic parody trailer featuring original meme characters, dark classroom background, glowing chalkboard numbers, dramatic camera zoom, EDM trap energy, fast cuts, comedy timing, no copyrighted footage, no real person likeness.\n\nサムネ文言：\n「伝説、再起動」\n「YAJU&U始動」\n「ネットがざわついた」`;

  $('desc').textContent = `概要欄：\nYAJU&U公式パロディ企画。\nネットミーム文化をベースにしたオリジナルアニメ・音楽・ショート動画シリーズです。\n既存映像は使用せず、オリジナル素材で制作しています。\n\nハッシュタグ：\n#YAJUandU #ミーム #パロディ #ショート動画 #AI動画 #ネットミーム #オリジナルアニメ`;

  $('plan').textContent = `投稿プラン：\n月：15秒ショート 3本\n水：ミームソング切り抜き 2本\n金：30秒パロディアニメ 1本\n日：解説・裏設定動画 1本\n\n伸ばし方：\n・同じ掛け声を毎回使う\n・冒頭1秒で強いテロップ\n・コメント欄で次回ネタ募集\n・動画末尾にYAJU&Uロゴを固定\n・既存映像の転載は避ける`;
}

$('generate').addEventListener('click', generate);
$('copyAll').addEventListener('click', async () => {
  const text = ['titles','script','lyrics','prompts','desc','plan'].map(id => $(''+id).textContent).join('\n\n---\n\n');
  await navigator.clipboard.writeText(text);
  $('copyAll').textContent = 'コピーしました';
  setTimeout(() => $('copyAll').textContent = '全部コピー', 1400);
});

generate();
