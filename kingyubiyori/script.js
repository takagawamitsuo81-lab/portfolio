/* 金魚の基本データ。配列を使い、図鑑・詳細・相談の選択肢をまとめて管理します。 */
const fishData = [
  { id:'wakin',name:'和金',en:'WAKIN',short:'すらりと泳ぐ、身近な金魚。',tag:'はじめてにおすすめ',groups:['beginner'],color:'#df4931',shape:'long',description:'金魚の原点ともいえる、すらりとした体形。活発で丈夫な傾向がありますが、成長すると大きくなるので、広い水槽を用意しましょう。',size:'成魚の全長は約20〜30cm。個体や環境により異なります。',care:'泳ぐ力が強いため、丸い体形の金魚との混泳は慎重に。十分な遊泳スペースを確保します。'},
  { id:'ryukin',name:'琉金',en:'RYUKIN',short:'まあるい体に、優雅な尾びれ。',tag:'ひらひら、華やか',groups:['round','elegant'],color:'#dc4930',shape:'round',description:'背中の盛り上がりと丸い体、長く広がる尾びれが魅力。水槽を横から眺めると、その美しいシルエットがよく分かります。',size:'成魚の全長は約15〜20cm。',care:'強い水流を避け、餌の与えすぎに注意します。泳ぎ方や体格が近い金魚と合わせましょう。'},
  { id:'demekin',name:'出目金',en:'DEMEKIN',short:'くりっとした瞳がチャームポイント。',tag:'表情ゆたかな人気者',groups:['round','elegant'],color:'#394443',shape:'round',description:'左右に張り出した目が特徴です。黒だけでなく赤や更紗などの色もあり、ゆったり泳ぐ姿に親しみがわきます。',size:'成魚の全長は約15〜20cm。',care:'視力は強くありません。鋭い飾りや網で目を傷つけないようにし、餌を食べられているか確認します。'},
  { id:'ranchu',name:'らんちゅう',en:'RANCHU',short:'背びれのない、ころんとした姿。',tag:'上から眺めても、美しい',groups:['round'],color:'#dc5734',shape:'ranchu',description:'背びれがなく、丸みのある背中と頭の肉瘤が特徴。「金魚の王様」とも呼ばれ、上から眺める楽しみもあります。',size:'成魚の全長は約15〜20cm。',care:'泳ぎが得意ではないため水流は穏やかに。体形に合わせた水深と、食べすぎない給餌が大切です。'},
  { id:'oranda',name:'オランダ獅子頭',en:'ORANDA',short:'ふんわり頭と、立派な尾びれ。',tag:'存在感のある一匹',groups:['round','elegant'],color:'#e05235',shape:'oranda',description:'頭に発達する肉瘤と、背びれのあるふっくらした体形が特徴。成長とともに変化する姿も、飼育の楽しみのひとつです。',size:'成魚の全長は約20〜30cm。',care:'大きく成長するので水量に余裕を。肉瘤やひれを傷めないレイアウトにし、穏やかな水流で育てます。'},
  { id:'tanchou',name:'丹頂',en:'TANCHOU',short:'白い体に、ぽっと赤いベレー帽。',tag:'紅白のコントラスト',groups:['round','elegant'],color:'#e4dfcb',shape:'oranda',description:'白い体と赤い頭の対比が印象的な、オランダ獅子頭の仲間。シンプルな色合いの中に、凛とした美しさがあります。',size:'成魚の全長は約20〜30cm。',care:'広い水槽で水質を安定させます。頭の肉瘤や長いひれを傷めないよう、尖った装飾は避けましょう。'},
  { id:'pearl',name:'ピンポンパール',en:'PING PONG PEARLSCALE',short:'真珠のうろこをまとう、まんまるさん。',tag:'ころころ、愛らしい',groups:['round'],color:'#e99b62',shape:'pearl',description:'球に近い体と、真珠のように盛り上がる鱗が特徴。ゆっくり泳ぐ姿が愛らしい反面、丁寧な環境管理が必要です。',size:'成魚の全長は約10〜15cm。',care:'低水温や急な水温変化、強い水流に注意。鱗を傷つけないように扱い、必要に応じてヒーターを使います。'},
  { id:'comet',name:'コメット',en:'COMET',short:'流れ星のような、長い尾びれ。',tag:'はじめてにおすすめ',groups:['beginner','elegant'],color:'#e96541',shape:'long',description:'すらりとした体から、長い尾びれが伸びる品種。元気いっぱいに泳ぐので、大きめの水槽でのびのびと育てましょう。',size:'成魚の全長は約20〜30cm。',care:'高い遊泳力に合わせて広さを確保し、飛び出し防止のふたを。おっとりした品種との混泳には向きません。'},
  { id:'shubunkin',name:'朱文金',en:'SHUBUNKIN',short:'赤・白・墨色の、世界にひとつの柄。',tag:'はじめてにおすすめ',groups:['beginner','elegant'],color:'#d6d4bb',shape:'long',description:'赤・黒・白に淡い藍色が混じる、多彩な模様の金魚。模様は一匹ごとに異なり、お気に入りを探す楽しみがあります。',size:'成魚の全長は約20〜30cm。',care:'活発に泳ぎ、大きくなるため、十分な水量と広さが必要です。同程度の体格・遊泳力の金魚と合わせます。'},
  { id:'bubble',name:'水泡眼',en:'BUBBLE EYE',short:'ほっぺに、ふたつのふわふわ水泡。',tag:'個性あふれる、繊細な子',groups:['round'],color:'#e78543',shape:'ranchu',description:'目の下にある袋状の水泡が特徴的な金魚。独特の姿を楽しめますが、水泡を守るための専用の環境づくりが大切です。',size:'成魚の全長は約15〜20cm。',care:'吸水口をスポンジで保護し、尖ったものを置かない水槽に。ほかの金魚につつかれないよう、単独飼育も検討します。'},
  /* 11〜15番は実在しない「幻想の金魚」。fantasy:true で実在の品種と区別します。
     ヒーローやゲームは fishData[1] などの番号で参照するため、必ず配列の末尾に追加します。 */
  { id:'crystal',name:'水晶琉金',en:'CRYSTAL RYUKIN',short:'水晶のきらめきを宿す、氷色の琉金。',tag:'幻想の金魚・水晶',groups:['fantasy'],fantasy:true,color:'#a9dcf2',shape:'round',description:'氷のように透きとおった体に、水晶のカット面がきらめく空想の金魚。光の角度によって、体の中に小さな虹が生まれるといわれています。',size:'言い伝えでは、手のひらにのる氷のかけらほど。月日とともに、カット面が一枚ずつ増えていくそうです。',care:'霜の降りた冬の朝、凍りはじめた湖のほとりで、氷の割れ目からこぼれる光の中に現れるといわれています。'},
  { id:'prism',name:'虹彩コメット',en:'PRISM COMET',short:'泳ぐたびに七色が流れる、虹の彗星。',tag:'幻想の金魚・虹',groups:['fantasy'],fantasy:true,color:'#b9a8ff',shape:'long',description:'頭から尾の先へ、赤・橙・黄・緑・青・藍・紫と色が移り変わる空想の金魚。長い尾びれが通ったあとには、しばらく虹の帯が残るといわれています。',size:'言い伝えでは、雨上がりの虹の端から端まで泳ぎきるほど。見る人の心の広さで、長さが変わるとも語られます。',care:'夕立のあと、空に虹がかかった一瞬だけ、水たまりの中にすがたを映すといわれています。'},
  { id:'glass',name:'玻璃らんちゅう',en:'GLASS RANCHU',short:'輪郭だけが光る、透きとおったらんちゅう。',tag:'幻想の金魚・玻璃',groups:['fantasy'],fantasy:true,color:'#d8f1f5',shape:'ranchu',description:'ガラス細工のように体が透け、輪郭だけがほのかに光る空想の金魚。「玻璃（はり）」はガラスや水晶を表す古い言葉です。体の向こうの景色がそのまま見えるといわれています。',size:'言い伝えでは、ビー玉ほどの小ささ。光をたくさん集めた日ほど、輪郭がくっきり見えるそうです。',care:'風鈴の音が響く夏の縁側で、ガラスの器に映った光の中にまぎれているといわれています。'},
  { id:'aurora',name:'オーロラ獅子頭',en:'AURORA ORANDA',short:'宝石の粒を頭にいただく、極光の獅子頭。',tag:'幻想の金魚・オーロラ',groups:['fantasy'],fantasy:true,color:'#6fd6c8',shape:'oranda',description:'緑から紫へゆらめくオーロラの色をまとい、頭の肉瘤が宝石の粒のように輝く空想の金魚。夜空の光のカーテンから泳ぎ出てきたと語られています。',size:'言い伝えでは、夜空にゆれる光のカーテンのひだ一枚ぶん。宝石の粒は、星を見上げた夜の数だけ増えるそうです。',care:'星がよく見える北の夜、オーロラがゆれる晩に、静かな湖面へ光と一緒に降りてくるといわれています。'},
  { id:'moon',name:'月光パール',en:'MOONLIGHT PEARL',short:'月の光を集めた、乳白色の真珠。',tag:'幻想の金魚・月光',groups:['fantasy'],fantasy:true,color:'#f4eefc',shape:'pearl',description:'乳白色のまるい体に、真珠の鱗が淡い虹色に光る空想の金魚。満月の夜にだけ、鱗のひと粒ひと粒がやわらかく輝くといわれています。',size:'言い伝えでは、まんまるの月を水面に映したくらい。月が欠けると、少しだけ小さく見えるそうです。',care:'満月の夜、水面に映った月のまんなかで、真珠のような泡と一緒に浮かんでいるといわれています。'}
];

/* 幻想の金魚の配色。body：体の多色グラデーション（半透明）、fin：ひれ、line：輪郭線、facets：カット面の濃さ。 */
const fantasyStyles = {
  crystal:{body:['#eaf8ff','#a9dcf2','#78bfe6','#d3efff'],fin:['#e2f5ff','#9fd6f0','#d9e6ff'],line:'#f2fbff',opacity:.5,facets:.36,dir:'diagonal'},
  prism:{body:['#ff8fa3','#ffc46b','#fff07a','#8ee59b','#7cc8ff','#8f86ff','#e59bff'],fin:['#ffb0c0','#fff07a','#8ee5c0','#9fb4ff','#e5a8ff'],line:'#ffffff',opacity:.55,facets:.2,dir:'horizontal'},
  glass:{body:['#ffffff','#e2f6f8','#c3e6ec','#f0fbff'],fin:['#ffffff','#d8f1f5','#eef8ff'],line:'#f4feff',opacity:.35,facets:.18,dir:'diagonal'},
  aurora:{body:['#7ff2c4','#4fd6d0','#6f8cf0','#a97ef0','#e08fd8'],fin:['#8ff5d0','#7fb8f5','#c49bff'],line:'#e9fbff',opacity:.55,facets:.22,dir:'diagonal'},
  moon:{body:['#fffdf6','#f3ecfc','#e6f2ff','#fdecf3'],fin:['#fffaf0','#ece6ff','#e3f4ff'],line:'#f6fbff',opacity:.6,facets:.2,dir:'diagonal'}
};

// 4点星のきらめき。中心(cx,cy)から上下左右に光が伸びる形をつくります。
function sparkle(cx, cy, r, delay) {
  return '<path class="fantasy-sparkle" style="animation-delay:'+delay+'s" d="M'+cx+' '+(cy-r)+'Q'+cx+' '+cy+' '+(cx+r)+' '+cy+'Q'+cx+' '+cy+' '+cx+' '+(cy+r)+'Q'+cx+' '+cy+' '+(cx-r)+' '+cy+'Q'+cx+' '+cy+' '+cx+' '+(cy-r)+'Z" fill="#ffffff"/>';
}
// 配列の色を、等間隔のstopタグに変換します。
function gradientStops(colors, opacity) {
  return colors.map(function(color, index) {
    return '<stop offset="'+(index/(colors.length-1)).toFixed(2)+'" stop-color="'+color+'" stop-opacity="'+opacity+'"/>';
  }).join('');
}

/* 幻想の金魚のイラスト。体・尾びれの形（body, tail）とidの仕組みは実在の金魚と共通です。 */
function fantasySVG(fish, id, body, tail, topView) {
  const style = fantasyStyles[fish.id];
  const long = fish.shape === 'long';
  const line = style.line;
  const vector = style.dir === 'horizontal' ? 'x1="0" y1="0" x2="1" y2="0"' : 'x1="0" y1="0" x2="1" y2="1"';
  // 色がゆっくり変わるように、逆順の配色を重ねて不透明度だけをCSSで変化させます。
  const reversed = style.body.slice().reverse();
  const defs = '<defs>'+
    '<linearGradient id="'+id+'-body" '+vector+'>'+gradientStops(style.body, style.opacity)+'</linearGradient>'+
    '<linearGradient id="'+id+'-shift" '+vector+'>'+gradientStops(reversed, style.opacity)+'</linearGradient>'+
    '<linearGradient id="'+id+'-fin" x1="0" y1="0" x2="1" y2="1">'+gradientStops(style.fin, fish.id === 'glass' ? .14 : .3)+'</linearGradient>'+
    '<radialGradient id="'+id+'-gem" cx=".35" cy=".35" r=".7"><stop stop-color="#ffffff" stop-opacity=".95"/><stop offset=".5" stop-color="#b6fff0" stop-opacity=".7"/><stop offset="1" stop-color="#8a6cf0" stop-opacity=".75"/></radialGradient>'+
    '<radialGradient id="'+id+'-pearl" cx=".35" cy=".35" r=".7"><stop stop-color="#ffffff"/><stop offset=".6" stop-color="#f6eefe"/><stop offset="1" stop-color="#cfe6ff"/></radialGradient>'+
    '<clipPath id="'+id+'-clip"><path d="'+body+'"/></clipPath></defs>';

  // ひれ（尾・背・腹）は薄い虹色。白い細線で透明でも形が分かるようにします。
  let fins = '<path d="'+tail+'" fill="url(#'+id+'-fin)" stroke="'+line+'" stroke-opacity=".85" stroke-width=".9"/>'+
    '<g fill="none" stroke="#ffffff" stroke-width=".6" opacity=".55"><path d="M140 105Q171 85 202 34M145 108Q185 84 201 57M145 109Q186 107 198 89M145 112Q181 137 202 176M146 111Q188 124 200 151M146 112Q182 119 197 129"/></g>';
  if (fish.shape !== 'ranchu') fins += '<path d="M77 68Q106 27 139 53L144 91Z" fill="url(#'+id+'-fin)" stroke="'+line+'" stroke-opacity=".8" stroke-width=".8"/>';
  fins += '<path d="M82 133Q111 177 136 155L130 127Z" fill="url(#'+id+'-fin)" stroke="'+line+'" stroke-opacity=".7" stroke-width=".7"/>';

  // 体の内側：水晶のカット面（白い半透明の多角形）とハイライト。
  const f = style.facets;
  let inner = '<polygon points="52,70 92,60 82,100" fill="#ffffff" opacity="'+f+'"/>'+
    '<polygon points="92,60 136,90 104,104" fill="#ffffff" opacity="'+(f*.6).toFixed(2)+'"/>'+
    '<polygon points="82,100 104,104 92,142 56,128" fill="#ffffff" opacity="'+(f*.45).toFixed(2)+'"/>';
  if (fish.id === 'crystal') {
    inner += '<polygon points="104,104 136,90 150,104 120,140" fill="#ffffff" opacity=".26"/>'+
      '<polygon points="40,96 52,70 82,100" fill="#dff4ff" opacity=".4"/>'+
      '<g fill="none" stroke="#ffffff" stroke-width=".8" opacity=".75"><path d="M52 70L92 60L136 90M82 100L92 60M82 100L104 104L136 90M104 104L92 142M82 100L56 128M104 104L120 140M40 96L82 100"/></g>';
  }
  if (fish.id === 'prism') {
    inner += '<g fill="none" stroke-width="1.6" opacity=".55"><path d="M52 92Q96 80 140 98" stroke="#fff6a8"/><path d="M50 104Q96 94 142 106" stroke="#b4f0ff"/><path d="M54 116Q96 110 136 113" stroke="#ffc6f0"/></g>';
  }
  if (fish.id === 'glass') {
    inner += '<path d="'+body+'" fill="none" stroke="#ffffff" stroke-width="6" opacity=".22"/>';
  }
  if (fish.id === 'moon') {
    for (let y = 72; y < 145; y += 13) for (let x = 57; x < 137; x += 14) inner += '<circle cx="'+(x+(y%2)*4)+'" cy="'+y+'" r="4.5" fill="url(#'+id+'-pearl)" stroke="#d9cdf5" stroke-width=".5" opacity=".85"/>';
    inner += '<circle cx="100" cy="88" r="20" fill="#fffbe8" opacity=".25"/>';
  }
  inner += '<ellipse cx="89" cy="84" rx="42" ry="13" fill="#ffffff" opacity=".22"/>';

  // 頭：オーロラは宝石の粒の肉瘤、玻璃らんちゅうは輪郭だけが光る肉瘤。
  let hood = '';
  const hoodDots = [[45,91,12],[42,104,12],[48,116,10],[56,82,11],[55,101,13],[61,118,10]];
  if (fish.id === 'aurora') {
    hood = '<g stroke="#ffffff" stroke-width=".8" stroke-opacity=".9">'+hoodDots.map(function(d){return '<circle cx="'+d[0]+'" cy="'+d[1]+'" r="'+d[2]+'" fill="url(#'+id+'-gem)"/>';}).join('')+'</g>'+
      '<g fill="#ffffff" opacity=".9">'+hoodDots.map(function(d){return '<circle cx="'+(d[0]-d[2]*.35).toFixed(1)+'" cy="'+(d[1]-d[2]*.35).toFixed(1)+'" r="'+(d[2]*.22).toFixed(1)+'"/>';}).join('')+'</g>';
  }
  if (fish.id === 'glass') {
    hood = '<g fill="#ffffff" fill-opacity=".1" stroke="'+line+'" stroke-width="1" stroke-opacity=".9">'+hoodDots.map(function(d){return '<circle cx="'+d[0]+'" cy="'+d[1]+'" r="'+d[2]+'"/>';}).join('')+'</g>';
  }

  // 光：白いハイライトの線と、4点星のきらめき。
  const highlight = long ? 'M56 88Q95 76 128 92' : 'M58 72Q90 58 122 76';
  const stars = sparkle(long ? 112 : 108, long ? 90 : 78, 7, 0) + sparkle(long ? 70 : 72, 118, 5, .8) + sparkle(178, long ? 70 : 58, 6, 1.6) + sparkle(160, 150, 4, 2.2) + (fish.id === 'crystal' || fish.id === 'prism' ? sparkle(96, 40, 5, 1.2) : '');

  return '<svg viewBox="0 0 240 210" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="fantasy-art">'+defs+
    '<g'+(topView?' transform="translate(10 5) rotate(-12 120 105)"':'')+'>'+fins+
    '<path class="fantasy-base" d="'+body+'" fill="url(#'+id+'-body)"/>'+
    '<path class="fantasy-shift" d="'+body+'" fill="url(#'+id+'-shift)"/>'+
    '<g clip-path="url(#'+id+'-clip)">'+inner+'</g>'+
    '<path d="'+body+'" fill="none" stroke="'+line+'" stroke-width="'+(fish.id === 'glass' ? 1.8 : 1.2)+'"/>'+hood+
    '<path d="M64 115Q68 145 38 149Q55 129 51 113" fill="url(#'+id+'-fin)" stroke="'+line+'" stroke-width=".7"/>'+
    '<path d="'+highlight+'" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".75"/>'+
    '<circle cx="43" cy="98" r="5" fill="#f4f8ff" stroke="'+line+'" stroke-width=".8"/><circle cx="42" cy="98" r="3.2" fill="#3b3f7a"/><circle cx="41" cy="97" r="1" fill="#ffffff"/>'+
    '<path d="M32 105Q37 107 33 110" fill="none" stroke="#ffffff" stroke-width="1.3"/>'+
    '<path d="M58 91Q70 108 57 121" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="1"/>'+
    stars+'</g></svg>';
}

/* SVGは自作のイラスト。尾びれ・体形・模様を変えて、各品種の違いを表現します。 */
let illustrationId = 0;
function fishSVG(fish, topView = false) {
  const id = 'fish-art-' + illustrationId++;
  const color = fish.color;
  const long = fish.shape === 'long';
  const tail = long ? 'M142 94 Q183 40 216 43 Q199 79 179 106 Q202 133 216 164 Q171 159 142 119Z' : 'M132 91 C157 62 163 27 208 23 C194 70 218 79 180 106 C220 126 193 154 211 186 C166 184 157 143 132 125Z';
  const body = long ? 'M35 105 C53 73 112 72 153 104 C119 137 57 139 35 105Z' : 'M37 104 C40 49 110 45 148 103 C136 159 49 166 37 104Z';
  // 幻想の金魚だけ、専用の透明な描き方に切り替えます（実在の10品種は下の処理のまま）。
  if (fish.fantasy) return fantasySVG(fish, id, body, tail, topView);
  let spots = '';
  if (['ryukin','ranchu','oranda','comet','wakin'].includes(fish.id)) spots = '<path d="M78 57 Q115 71 104 109 Q92 139 59 144 L23 143 L22 57Z" fill="#fff6df" opacity=".92"/><path d="M51 64 Q86 73 82 100 Q55 120 35 107Z" fill="'+color+'"/>';
  if (fish.id === 'shubunkin') spots = '<path d="M40 72Q99 54 91 110Q65 134 32 114Z" fill="#e26a3c"/><path d="M104 81Q141 83 143 106Q114 133 110 108Z" fill="#555a50"/><path d="M77 95Q95 80 102 101L91 117Z" fill="#727e77"/><circle cx="63" cy="120" r="6" fill="#3f4945"/><circle cx="115" cy="92" r="4" fill="#354b47"/><circle cx="94" cy="119" r="3" fill="#354b47"/>';
  let detail = '';
  if (fish.id === 'pearl') { for(let y=72;y<145;y+=13) for(let x=57;x<137;x+=14) detail += '<circle cx="'+(x+(y%2)*4)+'" cy="'+y+'" r="4.5" fill="#fff3d7" stroke="#d7af78" stroke-width=".5"/>'; }
  else { for(let x=65;x<135;x+=12) for(let y=76;y<143;y+=13) detail += '<path d="M'+x+' '+y+'q10 6 0 12" fill="none" stroke="'+(fish.id==='demekin'?'#b2b69d':'#fff2cb')+'" stroke-width=".65" opacity=".36"/>'; }
  const hood = ['ranchu','oranda','tanchou'].includes(fish.id) ? '<g fill="'+(fish.id==='tanchou'?'#da4630':color)+'" stroke="#b93c24" stroke-width=".6"><circle cx="45" cy="91" r="12"/><circle cx="42" cy="104" r="12"/><circle cx="48" cy="116" r="10"/><circle cx="56" cy="82" r="11"/><circle cx="55" cy="101" r="13"/><circle cx="61" cy="118" r="10"/></g>' : '';
  const bubble = fish.id === 'bubble' ? '<ellipse cx="47" cy="128" rx="23" ry="20" fill="#efbc6c" opacity=".73" stroke="#dc9d52"/><ellipse cx="43" cy="126" rx="10" ry="8" fill="#ffe7b0" opacity=".5"/>' : '';
  return '<svg viewBox="0 0 240 210" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="'+id+'-body" x1="0" y1="0" x2=".2" y2="1"><stop stop-color="'+color+'"/><stop offset=".5" stop-color="'+color+'"/><stop offset="1" stop-color="'+(fish.id==='demekin'?'#182b29':'#c85b30')+'"/></linearGradient><linearGradient id="'+id+'-fin"><stop stop-color="'+color+'" stop-opacity=".75"/><stop offset="1" stop-color="'+(fish.id==='demekin'?'#718071':'#f1b283')+'" stop-opacity=".22"/></linearGradient><clipPath id="'+id+'-clip"><path d="'+body+'"/></clipPath></defs><g'+(topView?' transform="translate(10 5) rotate(-12 120 105)"':'')+'><path d="'+tail+'" fill="url(#'+id+'-fin)" stroke="'+color+'" stroke-opacity=".4" stroke-width=".7"/><g fill="none" stroke="'+color+'" stroke-width=".7" opacity=".4"><path d="M140 105Q171 85 202 34M145 108Q185 84 201 57M145 109Q186 107 198 89M145 112Q181 137 202 176M146 111Q188 124 200 151M146 112Q182 119 197 129"/></g>'+(fish.shape!=='ranchu'?'<path d="M77 68Q106 27 139 53L144 91Z" fill="url(#'+id+'-fin)" stroke="'+color+'" stroke-opacity=".4"/>':'')+'<path d="M82 133Q111 177 136 155L130 127Z" fill="url(#'+id+'-fin)"/><path d="'+body+'" fill="url(#'+id+'-body)"/><g clip-path="url(#'+id+'-clip)">'+spots+detail+'<ellipse cx="89" cy="86" rx="45" ry="16" fill="#fff9db" opacity=".13"/></g>'+hood+'<path d="M64 115Q68 145 38 149Q55 129 51 113" fill="url(#'+id+'-fin)" stroke="'+color+'" stroke-width=".6"/>'+bubble+(fish.id==='demekin'?'<circle cx="42" cy="86" r="13" fill="#34413b" stroke="#758375" stroke-width="1.2"/><circle cx="40" cy="85" r="6" fill="#0f2421"/><circle cx="38" cy="83" r="2" fill="#d7d6bb"/>':'<circle cx="43" cy="98" r="5" fill="#e9cc8c"/><circle cx="42" cy="98" r="3.2" fill="#263b30"/><circle cx="41" cy="97" r="1" fill="white"/>')+'<path d="M32 105Q37 107 33 110" fill="none" stroke="'+(fish.id==='demekin'?'#919987':'#b85732')+'" stroke-width="1.3"/><path d="M58 91Q70 108 57 121" fill="none" stroke="'+(fish.id==='demekin'?'#9caa92':'#b95c35')+'" stroke-opacity=".5" stroke-width="1"/></g></svg>';
}

// 最初の画面に、大小の金魚を配置します。
document.getElementById('hero-fish').innerHTML = '<div class="hero-fish first">'+fishSVG(fishData[1],true)+'</div><div class="hero-fish second">'+fishSVG(fishData[3],true)+'</div><div class="hero-fish third">'+fishSVG(fishData[8],true)+'</div>';

const fishGrid = document.getElementById('fish-grid');
function renderFish(filter) {
  const items = fishData.filter(function(fish) { return filter === 'all' || fish.groups.includes(filter); });
  fishGrid.innerHTML = items.map(function(fish) {
    // 幻想の金魚は fantasy クラスで背景を変え、読み上げでも空想であることを伝えます。
    const label = fish.fantasy ? fish.name+'・空想の金魚の紹介を見る' : fish.name+'の特徴と育て方を見る';
    return '<article class="fish-card'+(fish.fantasy?' fantasy':'')+'"><button class="fish-card-button" data-fish="'+fish.id+'" aria-label="'+label+'"><div class="fish-picture"><span class="fish-number">'+String(fishData.indexOf(fish)+1).padStart(2,'0')+'</span>'+fishSVG(fish)+'</div><span class="fish-tag">'+fish.tag+'</span><h3>'+fish.name+'<span>↗</span></h3><p>'+fish.short+'</p><p class="fish-en">'+fish.en+'</p></button></article>';
  }).join('');
  document.getElementById('fish-count').innerHTML = '全 <strong>'+items.length+'</strong> 種類';
}
renderFish('all');
// 押されたボタンだけを選択中にして、図鑑を描き直します。
function selectFilter(button) {
  document.querySelectorAll('.filter').forEach(function(other) {other.classList.remove('active');other.setAttribute('aria-pressed','false');});
  button.classList.add('active');button.setAttribute('aria-pressed','true');renderFish(button.dataset.filter);
}
document.querySelectorAll('.filter').forEach(function(button) {
  button.addEventListener('click',function() {selectFilter(button);});
});
// 幻想の金魚の詳細から「すべての金魚」表示に戻し、図鑑の先頭へ移動します。
function showAllFish() {
  const allButton=document.querySelector('.filter[data-filter="all"]');
  if(allButton)selectFilter(allButton);
  document.getElementById('collection').scrollIntoView({behavior:reducedMotion?'instant':'smooth'});
  if(allButton)allButton.focus({preventScroll:true});
}

// 詳細画面はdialogを使用。Escキーでも閉じられ、閉じると元のボタンに戻ります。
const fishDialog = document.getElementById('fish-dialog');
function openDialog(dialog) { dialog.showModal();document.body.classList.add('modal-open'); }
document.querySelectorAll('dialog').forEach(function(dialog) {
  dialog.querySelector('.dialog-close').addEventListener('click',function(){dialog.close();});
  dialog.addEventListener('close',function(){document.body.classList.remove('modal-open');});
  dialog.addEventListener('click',function(event){if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom) dialog.close();}});
});
fishGrid.addEventListener('click',function(event) {
  const button=event.target.closest('[data-fish]');if(!button)return;
  const fish=fishData.find(function(item){return item.id===button.dataset.fish;});
  const content=document.getElementById('dialog-content');
  if(fish.fantasy){
    // 幻想の金魚：見出しを物語用に変え、相談ボタンの代わりに実在の金魚へ戻るボタンを置きます。
    content.innerHTML='<div class="dialog-fish fantasy">'+fishSVG(fish)+'</div><p class="eyebrow">'+fish.en+' · FANTASY</p><h2 id="dialog-title">'+fish.name+'</h2><p class="fantasy-badge">空想の金魚（実在・販売はしていません）</p><p>'+fish.description+'</p><dl><dt>言い伝え</dt><dd>'+fish.size+'</dd><dt>出会えるかもしれない場所</dt><dd>'+fish.care+'</dd></dl><button class="button primary" id="show-real-fish">空想の金魚です。実在の金魚を見る <span>→</span></button>';
    document.getElementById('show-real-fish').addEventListener('click',function(){fishDialog.close();showAllFish();});
  }else{
    content.innerHTML='<div class="dialog-fish">'+fishSVG(fish)+'</div><p class="eyebrow">'+fish.en+'</p><h2 id="dialog-title">'+fish.name+'</h2><p>'+fish.description+'</p><dl><dt>成長後のサイズの目安</dt><dd>'+fish.size+'</dd><dt>育てるときのポイント</dt><dd>'+fish.care+'</dd></dl><button class="button primary" id="choose-fish">この種類のお迎えを相談する <span>→</span></button><p class="small" style="margin-top:12px">価格・在庫は実際の個体によって異なります。</p>';
    const chooseButton=document.getElementById('choose-fish');
    // ボタンが見つからない場合でもエラーにならないよう、存在を確認してから登録します。
    if(chooseButton){chooseButton.addEventListener('click',function(){document.getElementById('interest').value=fish.name;fishDialog.close();document.getElementById('purchase').scrollIntoView({behavior:reducedMotion?'instant':'smooth'});document.getElementById('interest').focus({preventScroll:true});});}
  }
  openDialog(fishDialog);
});

// スマートフォンのメニューを開閉します。
const menuButton=document.querySelector('.menu-toggle');
const navigation=document.getElementById('navigation');
function closeMenu(){navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}
menuButton.addEventListener('click',function(){const opened=navigation.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(opened));});
navigation.querySelectorAll('a').forEach(function(link){link.addEventListener('click',closeMenu);});
document.addEventListener('keydown',function(event){if(event.key==='Escape'){closeMenu();}});

/* 金魚すくい：画面内の座標を更新して泳がせます。
   buttonのclickはマウス・タッチ・キーボードで共通利用でき、二重加点を防げます。 */
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pond=document.getElementById('pond');
const swimmingFish=document.getElementById('swimming-fish');
const gameOverlay=document.getElementById('game-overlay');
const startButton=document.getElementById('game-start');
const resetButton=document.getElementById('game-reset');
const feedback=document.getElementById('game-feedback');
let swimmers=[],running=false,score=0,catches=0,endTime=0,previousTime=0,animation=0,clock=0,round=0;
function updateScore(){document.getElementById('catch-count').textContent=catches;document.getElementById('game-score').textContent=score;}
function createSwimmer(index){
  const gold=index===0;
  const model=gold?{id:'gold',color:'#c99b36',shape:'long'}:fishData[[0,1,2,3,7,0,1][index%7]];
  const button=document.createElement('button');button.type='button';button.className='swimming-fish';button.innerHTML=fishSVG(model);
  button.setAttribute('aria-label',gold?'金色の金魚をすくう・3点':model.name+'をすくう・1点');
  const swimmer={button:button,x:Math.random()*Math.max(0,pond.clientWidth-82),y:Math.random()*Math.max(0,pond.clientHeight-70),vx:(Math.random()>.5?1:-1)*(gold?65:25+Math.random()*25),vy:(Math.random()-.5)*35,gold:gold,caught:false};
  button.addEventListener('click',function(){catchFish(swimmer);});swimmingFish.appendChild(button);placeSwimmer(swimmer);return swimmer;
}
function placeSwimmer(swimmer){swimmer.button.style.transform='translate('+swimmer.x+'px,'+swimmer.y+'px) scaleX('+(swimmer.vx>0?-1:1)+')';}
function makeRipple(x,y,points){
  const ripple=document.createElement('span');ripple.className='ripple';ripple.style.left=x+'px';ripple.style.top=y+'px';pond.appendChild(ripple);setTimeout(function(){ripple.remove();},650);
  if(points){const label=document.createElement('span');label.className='catch-label';label.style.left=x+'px';label.style.top=y+'px';label.textContent='+'+points;pond.appendChild(label);setTimeout(function(){label.remove();},850);}
}
function catchFish(swimmer){
  if(!running||swimmer.caught)return;if(performance.now()>=endTime){finishGame();return;}
  swimmer.caught=true;catches++;const points=swimmer.gold?3:1;score+=points;updateScore();makeRipple(swimmer.x+35,swimmer.y+25,points);
  feedback.textContent=swimmer.gold?'金色の金魚！ 3点獲得。':'すくえた！ その調子。';
  const hadFocus=document.activeElement===swimmer.button;swimmer.button.remove();
  if(hadFocus){const next=swimmers.find(function(item){return !item.caught;});if(next)next.button.focus({preventScroll:true});}
  // すくった金魚を、新しい位置からもう一度泳がせます。
  const caughtRound=round;
  setTimeout(function(){if(!running||caughtRound!==round)return;swimmer.x=Math.random()*Math.max(0,pond.clientWidth-82);swimmer.y=Math.random()*Math.max(0,pond.clientHeight-70);swimmer.caught=false;swimmingFish.appendChild(swimmer.button);placeSwimmer(swimmer);},600);
}
function swim(time){
  if(!running)return;
  const delta=Math.min((time-previousTime)/1000,.05);previousTime=time;
  swimmers.forEach(function(swimmer){
    if(swimmer.caught)return;
    const maxX=Math.max(0,pond.clientWidth-82),maxY=Math.max(0,pond.clientHeight-70);
    if(!reducedMotion){swimmer.x+=swimmer.vx*delta;swimmer.y+=swimmer.vy*delta;}
    if(swimmer.x<0||swimmer.x>maxX){swimmer.vx*=-1;swimmer.x=Math.max(0,Math.min(maxX,swimmer.x));}
    if(swimmer.y<0||swimmer.y>maxY){swimmer.vy*=-1;swimmer.y=Math.max(0,Math.min(maxY,swimmer.y));}
    placeSwimmer(swimmer);
  });
  if(time>=endTime){finishGame();return;}animation=requestAnimationFrame(swim);
}
function startGame(){
  round++;cancelAnimationFrame(animation);clearInterval(clock);swimmingFish.innerHTML='';swimmers=[];catches=0;score=0;updateScore();
  document.getElementById('time-left').textContent='30';document.getElementById('game-result').hidden=true;gameOverlay.hidden=true;resetButton.disabled=false;running=true;
  endTime=performance.now()+30000;previousTime=performance.now();for(let i=0;i<8;i++)swimmers.push(createSwimmer(i));
  feedback.textContent='泳ぐ金魚をタッチ・クリック！ 金色は3点。';
  clock=setInterval(function(){const seconds=Math.max(0,Math.ceil((endTime-performance.now())/1000));document.getElementById('time-left').textContent=seconds;if(seconds===0)finishGame();},100);
  animation=requestAnimationFrame(swim);swimmers[0].button.focus({preventScroll:true});
}
function finishGame(){
  if(!running)return;running=false;clearInterval(clock);cancelAnimationFrame(animation);document.getElementById('time-left').textContent='0';
  swimmers.forEach(function(swimmer){swimmer.button.disabled=true;});
  document.getElementById('game-title').textContent=catches>=20?'金魚すくい名人！':catches>=10?'おみごと！':'おつかれさま！';
  document.getElementById('game-message').textContent=catches+'匹すくって、'+score+'点！\n次は本物の金魚の魅力も、のぞいてみませんか。';
  startButton.innerHTML='もう一度あそぶ <span>↻</span>';gameOverlay.hidden=false;resetButton.disabled=true;document.getElementById('game-result').hidden=false;feedback.textContent='終了！ '+catches+'匹・'+score+'点でした。';startButton.focus({preventScroll:true});
}
startButton.addEventListener('click',startGame);resetButton.addEventListener('click',startGame);
pond.addEventListener('click',function(event){if(!running||event.target.closest('button'))return;const rect=pond.getBoundingClientRect();makeRipple(event.clientX-rect.left,event.clientY-rect.top);feedback.textContent='おしい！ 金魚をねらってみよう。';});
// タブを離れていても、実際に経過した時間で終了します。
document.addEventListener('visibilitychange',function(){if(!document.hidden&&running&&performance.now()>=endTime)finishGame();});

/* 相談メモ：フォームの値をtextContentで表示し、外部への送信は行いません。 */
const interest=document.getElementById('interest');
// 相談できるのは実在の10品種だけです。幻想の金魚（fantasy:true）は選択肢に入れません。
fishData.filter(function(fish){return !fish.fantasy;}).forEach(function(fish){const option=document.createElement('option');option.value=fish.name;option.textContent=fish.name;interest.appendChild(option);});
let memo='';
document.getElementById('consultation-form').addEventListener('submit',function(event){
  event.preventDefault();const question=document.getElementById('question');if(!question.value.trim()){question.setCustomValidity('相談したいことを入力してください。');question.reportValidity();return;}question.setCustomValidity('');
  memo='【金魚のお迎え 相談メモ】\n気になる金魚：'+interest.value+'\n飼育経験：'+document.getElementById('experience').value+'\n\n相談したいこと：\n'+question.value.trim();
  const content=document.getElementById('memo-content');content.textContent=memo;content.className='memo-text';document.getElementById('copy-status').textContent='';openDialog(document.getElementById('memo-dialog'));
});
document.getElementById('question').addEventListener('input',function(){this.setCustomValidity('');});
// file://で直接開いた環境でも使えるよう、コピーに従来方式の予備処理を用意します。
async function copyText(text){
  if(navigator.clipboard&&window.isSecureContext){try{await navigator.clipboard.writeText(text);return true;}catch(error){/* 使えない場合は下の方法で試します。 */}}
  const field=document.createElement('textarea');field.value=text;field.style.position='fixed';field.style.opacity='0';const parent=document.querySelector('dialog[open]')||document.body;parent.appendChild(field);field.select();let copied=false;try{copied=document.execCommand('copy');}catch(error){copied=false;}field.remove();return copied;
}
document.getElementById('copy-memo').addEventListener('click',async function(){const copied=await copyText(memo);document.getElementById('copy-status').textContent=copied?'相談メモをコピーしました。':'コピーできませんでした。上のメモを選択してコピーしてください。';});
document.getElementById('share-result').addEventListener('click',async function(){const copied=await copyText('金魚日和の金魚すくいで、'+catches+'匹・'+score+'点！ #金魚日和 #金魚すくい');feedback.textContent=copied?'遊んだ結果をコピーしました！':'コピーできませんでした。結果は '+catches+'匹・'+score+'点です。';});

// 300pxより下にスクロールしたら金魚ボタンを表示し、押すとページの一番上へ戻します。
const backToTop=document.getElementById('back-to-top');
function updateBackToTop(){backToTop.hidden=window.scrollY<=300;}
window.addEventListener('scroll',updateBackToTop,{passive:true});
window.addEventListener('pageshow',updateBackToTop);
updateBackToTop();
backToTop.addEventListener('click',function(){
  // ボタンが隠れた後もキーボード操作を続けられるよう、先頭のロゴにフォーカスを戻します。
  document.querySelector('.header .brand').focus({preventScroll:true});
  window.scrollTo({top:0,behavior:reducedMotion?'instant':'smooth'});
});
