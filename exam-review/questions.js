(function (root) {
  function word(en, zh, file, example, extra) {
    var w = { en: en, zh: zh, file: file || "", example: example || ("This is a " + en + ".") };
    if (extra) {
      if (extra.alsoZh) w.alsoZh = extra.alsoZh;
      if (extra.alts) w.alts = extra.alts;
      if (extra.pic) w.pic = extra.pic;
      if (extra.hot) w.hot = true;
    }
    return w;
  }

  var WORDS = [
    word("reporter", "記者", "reporter", "She is a reporter.", { hot: true }),
    word("watermelon", "西瓜", "watermelon", "The watermelon is big.", { hot: true }),
    word("building", "建築物", "building", "That is a building.", { alsoZh: ["大樓", "建筑"], hot: true }),
    word("dentist", "牙醫", "dentist", "He is a dentist.", { hot: true }),
    word("sandwich", "三明治", "sandwich", "This is a sandwich.", { hot: true }),
    word("elephant", "大象", "elephant", "This is an elephant.", { hot: true }),
    word("umbrella", "雨傘", "umbrella", "The umbrella is blue.", { hot: true }),
    word("peach", "桃子", "peach", "The peaches are pink.", { hot: true }),
    word("frog", "青蛙", "frog", "The frog is green.", { hot: true }),
    word("balloon", "氣球", "balloon", "These are yellow balloons.", { hot: true }),
    word("flower", "花", "flower", "I have a flower.", { hot: true }),
    word("cookie", "餅乾", "cookie", "They have cookies.", { hot: true }),
    word("carrot", "紅蘿蔔", "carrot", "This rabbit doesn't have carrots.", { alsoZh: ["胡蘿蔔"], hot: true }),
    word("hippo", "河馬", "hippo", "That hippo is not hungry.", { hot: true }),
    word("dolphin", "海豚", "dolphin", "Dolphins can't sing.", { hot: true }),
    word("firefighter", "消防員", "firefighter", "I am not a firefighter.", { hot: true }),
    word("cello", "大提琴", "cello", "You have a cello.", { hot: true }),
    word("piano", "鋼琴", "piano", "I can play the piano.", { hot: true }),
    word("guitar", "吉他", "guitar", "Can your mom play the guitar?", { hot: true }),
    word("chair", "椅子", "", "This is a chair.", { pic: "", hot: true }),
    word("ride", "騎", "", "I can ride a kickboard.", { alsoZh: ["騎車", "乘坐"], hot: true }),
    word("shake", "握手", "", "The puppy can shake.", { alsoZh: ["搖", "搖手"], hot: true }),
    word("speaker", "喇叭", "", "This is a speaker.", { alsoZh: ["音響", "揚聲器"], hot: true }),
    word("teeth", "牙齒", "", "I brush my teeth.", { hot: true }),
    word("doctor", "醫生", "doctor", "The doctor is sleepy.", { hot: true }),
    word("kickboard", "滑板車", "", "I can ride a kickboard.", { alsoZh: ["滑板"], hot: true }),
    word("backpack", "背包", "backpack", "Jack is in the backpack.", { hot: true }),
    word("classroom", "教室", "", "This is my classroom.", { hot: true }),
    word("clock", "時鐘", "", "I see a clock.", { hot: true }),
    word("tadpole", "蝌蚪", "tadpole", "The tadpole is small.", { hot: true }),
    word("igloo", "冰屋", "igloo", "This is an igloo.", { hot: true }),
    word("eagle", "老鷹", "eagle", "The eagle has two wings.", { hot: true }),
    word("owl", "貓頭鷹", "owl", "The owl is black.", { hot: true }),
    word("octopus", "章魚", "octopus", "This is an octopus.", { hot: true }),
    word("prince", "王子", "prince", "He is a prince.", { hot: true }),
    word("daughter", "女兒", "daughter", "Her daughter is a dancer.", { hot: true }),
    word("son", "兒子", "son", "He doesn't have sons.", { hot: true }),
    word("sunglasses", "太陽眼鏡", "sunglasses", "They have pretty sunglasses.", { alsoZh: ["太陽眼鏡", "墨鏡"], hot: true }),
    word("jacket", "外套", "jacket", "I have a jacket.", { hot: true }),
    word("turtle", "烏龜", "turtle", "A turtle can swim.", { hot: true }),
    word("spider", "蜘蛛", "spider", "The spider is angry.", { hot: true }),
    word("puppy", "小狗", "puppy", "It is a puppy.", { hot: true }),
    word("zebra", "斑馬", "zebra", "It's a zebra.", { hot: true }),
    word("ice cream cone", "冰淇淋甜筒", "ice-cream-cone", "It is an ice cream cone.", { alsoZh: ["甜筒", "冰淇淋"], alts: ["ice-cream cone"], hot: true }),
    word("eraser", "橡皮擦", "eraser", "Do Tom and Jeff have erasers?", { hot: true }),
    word("crayon", "蠟筆", "crayon", "They don't have blue and red crayons.", { hot: true }),
    word("runner", "跑者", "runner", "Wendy and Mandy are runners.", { alsoZh: ["跑步的人"], hot: true }),
    word("dancer", "舞者", "dancer", "She is a dancer.", { hot: true }),
    word("farmer", "農夫", "farmer", "He is a farmer.", { hot: true }),
    word("artist", "藝術家", "artist", "She is an artist.", { alsoZh: ["畫家"], hot: true }),
    word("vet", "獸醫", "vet", "She is a vet.", { hot: true }),
    word("cook", "廚師", "cook", "Am I a cook?", { hot: true }),
    word("zookeeper", "動物園管理員", "", "He is a zookeeper.", { alsoZh: ["動物園管理員"], hot: true }),
    word("hospital", "醫院", "", "A doctor helps at a hospital.", { hot: true }),
    word("map", "地圖", "map", "I have a map.", { hot: true }),
    word("paint", "畫畫", "", "I like to paint.", { alsoZh: ["塗鴉", "繪畫"], hot: true }),
    word("hug", "擁抱", "", "The puppy can hug me.", { alsoZh: ["抱", "抱抱"], hot: true }),
    word("brush", "刷", "", "I brush my teeth.", { alsoZh: ["刷牙", "刷一刷"], pic: "../chiikawa-grammar/images/brush-3.webp", hot: true }),
    word("clean", "乾淨的", "clean", "You are clean.", { alsoZh: ["乾淨"], hot: true }),
    word("dirty", "髒的", "dirty", "The dogs have a dirty house.", { alsoZh: ["髒髒的", "髒"], hot: true }),
    word("heavy", "重的", "heavy", "The bag is heavy.", { alsoZh: ["很重", "重"], hot: true }),
    word("ugly", "醜的", "ugly", "The short snake is ugly.", { alsoZh: ["醜醜的", "醜"], hot: true }),
    word("sleepy", "愛睏的", "sleepy", "The doctor is sleepy.", { alsoZh: ["想睡覺", "想睡"], hot: true }),
    word("hungry", "餓的", "hungry", "That hippo is not hungry.", { alsoZh: ["肚子餓", "餓"], hot: true }),
    word("angry", "生氣的", "angry", "The spider is angry.", { alsoZh: ["生氣"], hot: true }),
    word("cold", "冷的", "cold", "I am cold.", { alsoZh: ["好冷", "冷"], hot: true }),
    word("hot", "熱的", "hot", "Are they hot?", { alsoZh: ["好熱", "熱"], hot: true }),
    word("fast", "快的", "fast", "The runner is fast.", { alsoZh: ["很快", "快"], hot: true }),
    word("short", "矮的", "short", "The short snake is ugly.", { alsoZh: ["短的", "矮矮的", "短短的"], hot: true }),
    word("tall", "高的", "tall", "They are tall.", { alsoZh: ["高高的", "高"], hot: true })
  ];

  function q(obj) { return obj; }

  function fill(id, unit, promptZh, promptEn, choices, answer, sentence, hint, extra) {
    var item = q({
      id: id, unit: unit, kind: "fill",
      promptZh: promptZh, promptEn: promptEn, choices: choices, answer: answer,
      sentence: sentence, meaning: promptZh, hint: hint, writeAs: "blank"
    });
    if (extra) Object.keys(extra).forEach(function (k) { item[k] = extra[k]; });
    return item;
  }

  function pick(id, unit, kind, promptZh, promptEn, choices, answer, sentence, hint, extra) {
    var item = q({
      id: id, unit: unit, kind: kind,
      promptZh: promptZh, promptEn: promptEn, choices: choices, answer: answer,
      sentence: sentence, meaning: promptZh, hint: hint, writeAs: kind === "yn" ? "yn" : "sentence"
    });
    if (extra) Object.keys(extra).forEach(function (k) { item[k] = extra[k]; });
    return item;
  }

  var BANK = [];

  WORDS.forEach(function (w, i) {
    BANK.push({
      id: "v-" + w.en.replace(/\s+/g, "-"),
      unit: "u1",
      kind: "vocab",
      word: w,
      promptZh: "先看英文，再說出中文。",
      promptEn: w.en,
      answer: w.zh,
      sentence: w.en,
      meaning: w.zh,
      hint: "先看英文、聽發音，想一想中文，再選答案。",
      example: w.example,
      writeAs: "zh",
      alsoZh: w.alsoZh || [],
      photo: w.file || "",
      pic: w.pic || "",
      hot: !!w.hot,
      challenge: false
    });
  });
  BANK.push({
    id: "v-star-cello", unit: "u1", kind: "vocab", challenge: true,
    word: WORDS.filter(function (w) { return w.en === "cello"; })[0],
    promptZh: "挑戰：這個樂器的中文是什麼？", promptEn: "cello",
    answer: "大提琴", sentence: "cello", meaning: "大提琴",
    hint: "cello 是大提琴，不是小提琴。", example: "You have a cello.",
    writeAs: "zh", photo: "cello", alsoZh: []
  });
  BANK.push({
    id: "v-star-zookeeper", unit: "u1", kind: "vocab", challenge: true,
    word: WORDS.filter(function (w) { return w.en === "zookeeper"; })[0],
    promptZh: "挑戰：這個職業的中文是什麼？", promptEn: "zookeeper",
    answer: "動物園管理員", sentence: "zookeeper", meaning: "動物園管理員",
    hint: "zoo 是動物園，keeper 是管理員。", example: "He is a zookeeper.",
    writeAs: "zh", photo: "", alsoZh: ["動物園管理員"]
  });

  [
    fill("a-owl", "u2", "這是一隻貓頭鷹。", "It is ___ owl.", ["a", "an", "the"], "an", "It is an owl.", "owl 是母音開頭，用 an。", { photo: "owl" }),
    fill("a-eagle", "u2", "這是一隻老鷹。", "It is ___ eagle.", ["a", "an", "two"], "an", "It is an eagle.", "eagle 是母音開頭，用 an。", { photo: "eagle" }),
    fill("a-peach", "u2", "這是一顆桃子。", "It is ___ peach.", ["an", "a", "peaches"], "a", "It is a peach.", "peach 是子音開頭，用 a。", { photo: "peach" }),
    fill("a-prince", "u2", "他是一位王子。", "He is ___ prince.", ["an", "a", "the"], "a", "He is a prince.", "prince 是子音開頭，用 a。", { photo: "prince" }),
    fill("a-igloo", "u2", "這是一座冰屋。", "It is ___ igloo.", ["a", "an", "igloos"], "an", "It is an igloo.", "igloo 是母音開頭，用 an。", { photo: "igloo" }),
    fill("a-son", "u2", "他是一個兒子。", "He is ___ son.", ["an", "a", "sons"], "a", "He is a son.", "son 是子音開頭，用 a。", { photo: "son" }),
    fill("a-farmer", "u2", "他是一位農夫。", "He is ___ farmer.", ["an", "a", "farmers"], "a", "He is a farmer.", "farmer 是子音開頭，用 a。", { photo: "farmer" }),
    fill("a-vet", "u2", "她是一位獸醫。", "She is ___ vet.", ["an", "a", "vets"], "a", "She is a vet.", "vet 是子音開頭，用 a。", { photo: "vet" }),
    fill("a-mouse", "u2", "這是一隻老鼠。", "It is ___ mouse.", ["an", "a", "mice"], "a", "It is a mouse.", "mouse 是子音開頭，用 a。", { photo: "mouse" }),
    fill("a-artist", "u2", "她是一位藝術家。", "She is ___ artist.", ["a", "an", "artists"], "an", "She is an artist.", "artist 是母音開頭，用 an。", { photo: "artist" }),
    fill("a-hippo", "u2", "這是一隻河馬。", "It is ___ hippo.", ["an", "a", "hippos"], "a", "It is a hippo.", "hippo 是子音開頭，用 a。", { photo: "hippo" }),
    fill("a-umbrella", "u2", "這是一把雨傘。", "It is ___ umbrella.", ["a", "an", "umbrellas"], "an", "It is an umbrella.", "umbrella 是母音開頭，用 an。", { photo: "umbrella" }),
    fill("a-octopus", "u2", "這是一隻章魚。", "It is ___ octopus.", ["a", "an", "octopuses"], "an", "It is an octopus.", "octopus 是母音開頭，用 an。", { photo: "octopus" }),
    fill("a-elephant", "u2", "這是一隻大象。", "It is ___ elephant.", ["a", "an", "elephants"], "an", "It is an elephant.", "elephant 是母音開頭，用 an。", { photo: "elephant" }),
    fill("a-cone", "u2", "這是一個冰淇淋甜筒。", "It is ___ ice cream cone.", ["a", "an", "the"], "an", "It is an ice cream cone.", "ice 是母音開頭，用 an。", { photo: "ice-cream-cone" }),
    fill("p-car", "u2", "一輛車，用哪個代名詞？", "A car → ___", ["it", "they", "he"], "it", "A car is it.", "一輛車、一樣東西，用 it。", { photo: "car" }),
    fill("p-guitar", "u2", "一把吉他，用哪個代名詞？", "A guitar → ___", ["she", "it", "they"], "it", "A guitar is it.", "東西用 it。", { photo: "guitar" }),
    fill("p-father", "u2", "我的爸爸，用哪個代名詞？", "My father → ___", ["she", "he", "it"], "he", "My father is he.", "爸爸是男生，用 he。"),
    fill("p-fire", "u2", "消防員們，用哪個代名詞？", "Firefighters → ___", ["it", "he", "they"], "they", "Firefighters are they.", "很多人用 they。", { photo: "firefighter" }),
    fill("p-frogs", "u2", "青蛙們，用哪個代名詞？", "Frogs → ___", ["it", "they", "he"], "they", "Frogs are they.", "複數動物用 they，不是 it！", { photo: "frog" }),
    fill("p-amy", "u2", "Amy 和我，用哪個代名詞？", "Amy and I → ___", ["they", "we", "you"], "we", "Amy and I are we.", "有「我」在裡面，用 we。"),
    fill("p-daughter", "u2", "她的女兒，用哪個代名詞？", "Her daughter → ___", ["he", "she", "it"], "she", "Her daughter is she.", "女兒是女生，用 she。", { photo: "daughter" }),
    fill("p-sean", "u2", "Sean 和 Sally，用哪個代名詞？", "Sean and Sally → ___", ["we", "they", "it"], "they", "Sean and Sally are they.", "兩個人、沒有「我」，用 they。"),
    fill("c-ufo", "u2", "挑戰：這是一台幽浮。", "It is ___ UFO.", ["an", "a", "the"], "a", "It is a UFO.", "UFO 的 U 發 /ju/ 音，用 a 不是 an！", { photo: "ufo", challenge: true }),
    fill("c-youtom", "u2", "挑戰：你和 Tom，用哪個代名詞？", "You and Tom → ___", ["we", "they", "you"], "you", "You and Tom are you.", "你和別人＝你們，還是用 you！", { challenge: true })
  ].forEach(function (item) { BANK.push(item); });

  [
    fill("b-clean", "u3", "你很乾淨。", "You ___ clean.", ["are", "have", "has"], "are", "You are clean.", "乾淨是狀態，用 are。", { photo: "clean" }),
    fill("b-cold", "u3", "我很冷。", "I ___ cold.", ["am", "have", "has"], "am", "I am cold.", "冷是感覺，用 am。", { photo: "cold" }),
    fill("b-sad", "u3", "他很難過。", "He ___ sad.", ["is", "has", "have"], "is", "He is sad.", "難過是狀態，用 is。", { photo: "sad" }),
    fill("b-jacket", "u3", "我有一件外套。", "I ___ a jacket.", ["am", "have", "is"], "have", "I have a jacket.", "擁有東西用 have。", { photo: "jacket" }),
    fill("b-spider", "u3", "那隻蜘蛛很生氣。", "The spider ___ angry.", ["is", "has", "have"], "is", "The spider is angry.", "生氣是狀態，用 is。", { photo: "spider" }),
    fill("b-eyes", "u3", "它有大大的棕色眼睛。", "It ___ big brown eyes.", ["is", "has", "are"], "has", "It has big brown eyes.", "身體特徵用 has。"),
    fill("b-amyj", "u3", "Amy 有三件外套。", "Amy ___ three jackets.", ["is", "have", "has"], "has", "Amy has three jackets.", "一個人擁有，用 has。", { photo: "jacket" }),
    fill("b-new", "u3", "它們不是新的。", "They ___ not new.", ["are", "have", "has"], "are", "They are not new.", "新不新是狀態，用 are not。", { photo: "new" }),
    fill("b-reporters", "u3", "他們是記者。", "They ___ reporters.", ["are", "have", "has"], "are", "They are reporters.", "職業身分用 are。", { photo: "reporter" }),
    fill("b-tall", "u3", "他們很高。", "They ___ tall.", ["are", "have", "has"], "are", "They are tall.", "高矮是狀態，用 are。", { photo: "tall" }),
    fill("b-puppy", "u3", "它是一隻小狗。", "It ___ a puppy.", ["is", "has", "have"], "is", "It is a puppy.", "「它是什麼」用 is。", { photo: "puppy" }),
    fill("b-nose", "u3", "它有一個白色的鼻子。", "It ___ a white nose.", ["is", "has", "are"], "has", "It has a white nose.", "身上有什麼用 has。", { photo: "nose" }),
    fill("b-runners", "u3", "Wendy 和 Mandy 是跑者。", "Wendy and Mandy ___ runners.", ["are", "have", "has"], "are", "Wendy and Mandy are runners.", "兩個人的身分用 are。", { photo: "runner" }),
    fill("b-sun", "u3", "他們有漂亮的太陽眼鏡。", "They ___ pretty sunglasses.", ["are", "have", "has"], "have", "They have pretty sunglasses.", "擁有東西用 have。", { photo: "sunglasses" }),
    fill("b-bones", "u3", "那些狗有骨頭。", "The dogs ___ bones.", ["has", "have", "is"], "have", "The dogs have bones.", "The dogs 是複數，要用 have / are 喔！", { photo: "bone" }),
    fill("b-dirty", "u3", "那些狗有一間髒房子。", "The dogs ___ a dirty house.", ["has", "have", "are"], "have", "The dogs have a dirty house.", "複數主詞用 have。", { photo: "dirty" }),
    fill("b-white", "u3", "那些狗不是白色的。", "The dogs ___ not white.", ["is", "are", "has"], "are", "The dogs are not white.", "複數用 are not。", { photo: "white" }),
    fill("b-dclean", "u3", "那些狗很乾淨。", "The dogs ___ clean.", ["is", "are", "has"], "are", "The dogs are clean.", "複數狀態用 are。", { photo: "clean" }),
    fill("b-toys", "u3", "那些狗有玩具。", "The dogs ___ toys.", ["has", "have", "is"], "have", "The dogs have toys.", "複數擁有用 have。", { photo: "toy" }),
    fill("b-legs", "u3", "那些狗有短短的腿。", "The dogs ___ short legs.", ["has", "have", "are"], "have", "The dogs have short legs.", "複數身體特徵用 have。", { photo: "leg" }),
    fill("b-bikeq", "u3", "她有腳踏車嗎？", "Does she ___ a bike?", ["has", "have", "is"], "have", "Does she have a bike?", "Does 後面要接原形 have。", { photo: "bike" }),
    fill("b-phone", "u3", "Able 有手機嗎？", "Does Able ___ a phone?", ["has", "have", "is"], "have", "Does Able have a phone?", "Does 後面用 have，不用 has。", { photo: "phone" }),
    fill("b-tail", "u3", "它沒有尾巴。", "It does not ___ a tail.", ["has", "have", "is"], "have", "It does not have a tail.", "does not 後面用原形 have。", { photo: "tail", also: ["It doesn't have a tail."] }),
    fill("b-crayons", "u3", "他們沒有藍色和紅色的蠟筆。", "They don't ___ blue and red crayons.", ["has", "have", "are"], "have", "They don't have blue and red crayons.", "don't 後面用原形 have。", { photo: "crayon", also: ["They do not have blue and red crayons."] }),
    fill("c-dogs", "u3", "挑戰：那些狗有短腿。", "The dogs ___ short legs.", ["has", "is", "have"], "have", "The dogs have short legs.", "The dogs 是複數，要用 have / are 喔！", { photo: "puppy", challenge: true }),
    fill("c-does", "u3", "挑戰：她有腳踏車嗎？空格填什麼？", "___ she have a bike?", ["Do", "Does", "Is"], "Does", "Does she have a bike?", "she 的問句用 Does，後面仍是 have。", { photo: "bike", challenge: true })
  ].forEach(function (item) { BANK.push(item); });

  [
    fill("o-my1", "u4", "我有一個玩具。我的玩具是新的。", "I have a toy. ___ toy is new.", ["My", "Mine", "The"], "My", "I have a toy. My toy is new. The new toy is mine.", "後面還有 toy，用 My，不要填 The！", { photo: "toy" }),
    fill("o-my2", "u4", "那個新玩具是我的。", "I have a toy. My toy is new. The new toy is ___.", ["my", "mine", "me"], "mine", "The new toy is mine.", "後面沒有名詞，用 mine。", { photo: "toy" }),
    fill("o-their1", "u4", "Ken 和 Will 有一隻蜘蛛。他們的蜘蛛很小。", "Ken and Will have a spider. ___ spider is small.", ["Their", "Theirs", "The"], "Their", "Ken and Will have a spider. Their spider is small.", "後面還有 spider，用 Their，不要填 The！", { photo: "spider" }),
    fill("o-their2", "u4", "那隻小蜘蛛是他們的。", "The small spider is ___.", ["their", "theirs", "them"], "theirs", "The small spider is theirs.", "後面沒有名詞，用 theirs。", { photo: "spider" }),
    fill("o-our1", "u4", "Bob 和我有一個氣球。我們的氣球是粉紅色的。", "Bob and I have a balloon. ___ balloon is pink.", ["Our", "Ours", "The"], "Our", "Bob and I have a balloon. Our balloon is pink.", "後面還有 balloon，用 Our，不要填 The！", { photo: "balloon" }),
    fill("o-our2", "u4", "那個粉紅氣球是我們的。", "The pink balloon is ___.", ["our", "ours", "us"], "ours", "The pink balloon is ours.", "後面沒有名詞，用 ours。", { photo: "balloon" }),
    fill("o-its", "u4", "老鷹有兩片翅膀。它的翅膀很漂亮。", "The eagle has two wings. ___ wings are pretty.", ["It's", "Its", "It"], "Its", "The eagle has two wings. Its wings are pretty.", "它的用 Its，不要加成 It's。", { photo: "eagle" }),
    fill("o-her1", "u4", "她有一個背包。她的背包很重。", "She has a backpack. ___ backpack is heavy.", ["Her", "Hers", "The"], "Her", "She has a backpack. Her backpack is heavy.", "後面還有 backpack，用 Her。", { photo: "backpack" }),
    fill("o-her2", "u4", "那個背包是她的。", "The backpack is ___.", ["her", "hers", "she"], "hers", "The backpack is hers.", "後面沒有名詞，用 hers。", { photo: "backpack" }),
    fill("o-his1", "u4", "他有一把吉他。他的吉他是新的。", "He has a guitar. ___ guitar is new.", ["His", "Him", "He"], "His", "He has a guitar. His guitar is new.", "他的用 His。his 後面有沒有名詞都一樣。", { photo: "guitar" }),
    fill("o-his2", "u4", "那把吉他是他的。", "The guitar is ___.", ["him", "his", "he"], "his", "The guitar is his.", "後面沒有名詞，his 還是 his。", { photo: "guitar" }),
    fill("o-your1", "u4", "你有一頂帽子。你的帽子是紅色的。", "You have a hat. ___ hat is red.", ["Your", "Yours", "You"], "Your", "You have a hat. Your hat is red.", "後面還有 hat，用 Your。", { photo: "hat" }),
    fill("o-your2", "u4", "那頂帽子是你的。", "The hat is ___.", ["your", "yours", "you"], "yours", "The hat is yours.", "後面沒有名詞，用 yours。", { photo: "hat" }),
    fill("c-the", "u4", "挑戰：三句連在一起，第一個空格不要填 The。", "I have a toy. ___ toy is new.", ["The", "Mine", "My"], "My", "I have a toy. My toy is new.", "考卷常錯：這裡要填 My，不是 The！", { photo: "toy", challenge: true }),
    fill("c-ours", "u4", "挑戰：後面沒有名詞。", "The pink balloon is ___.", ["our", "The", "ours"], "ours", "The pink balloon is ours.", "後面沒有名詞，用 ours。", { photo: "balloon", challenge: true })
  ].forEach(function (item) { BANK.push(item); });

  [
    pick("d-zebra", "u5", "dialog", "那是什麼？", "What is that?", ["It's a zebra.", "They are zebras.", "Yes, it is."], "It's a zebra.", "It's a zebra.", "問一個東西用 What is that? 回答 It's a zebra.", { photo: "zebra", also: ["It is a zebra."] }),
    pick("d-balloons", "u5", "dialog", "這些是什麼？", "What are these?", ["They are balloons.", "It's a balloon.", "Yes, they are."], "They are balloons.", "They are balloons.", "這些是很多個，回答 They are balloons.", { photo: "balloon" }),
    pick("d-cones", "u5", "dialog", "那些是什麼？", "What are those?", ["They are ice cream cones.", "It's an ice cream cone.", "Yes, it is."], "They are ice cream cones.", "They are ice cream cones.", "那些是很多個，回答 They are ice cream cones.", { photo: "ice-cream-cone" }),
    pick("d-students", "u5", "dialog", "他們是誰？", "Who are they?", ["They are my students.", "It's a student.", "Yes, they are."], "They are my students.", "They are my students.", "問人用 Who，很多個人回答 They are...", { photo: "student" }),
    pick("d-girl", "u5", "dialog", "那個女孩是誰？選正確問句。", "想問那個女孩是誰。", ["Who is that girl?", "What is that girl?", "Who are that girl?"], "Who is that girl?", "Who is that girl?", "問人用 Who，一個女孩用 is。", { photo: "girl" }),
    pick("d-he", "u5", "dialog", "他是誰？選正確問句。", "想問他是誰。", ["Who is he?", "What is he?", "Who are he?"], "Who is he?", "Who is he?", "問人用 Who is he?"),
    pick("d-cook", "u5", "dialog", "我是廚師嗎？", "Am I a cook?", ["No, you are not.", "No, I am not.", "Yes, I am."], "No, you are not.", "No, you are not.", "別人問 Am I... 要用 you 回答：No, you are not.", { photo: "cook", also: ["No, you aren't.", "No, you're not."] }),
    pick("d-sam", "u5", "dialog", "Sam 是跑者嗎？", "Is Sam a runner?", ["Yes, he is.", "Yes, he are.", "Yes, Sam is runner."], "Yes, he is.", "Yes, he is.", "肯定簡答不縮寫：Yes, he is.", { photo: "runner" }),
    pick("d-dancer", "u5", "dialog", "她是舞者嗎？", "Is she a dancer?", ["No, she isn't.", "No, she aren't.", "No, she is."], "No, she isn't.", "No, she isn't.", "否定簡答：No, she isn't.", { photo: "dancer", also: ["No, she is not."] }),
    pick("d-cone", "u5", "dialog", "它是冰淇淋甜筒嗎？", "Is it an ice cream cone?", ["No, it isn't.", "No, it aren't.", "No, they aren't."], "No, it isn't.", "No, it isn't.", "一個東西用 it，否定 No, it isn't.", { photo: "ice-cream-cone", also: ["No, it is not."] }),
    pick("d-runners", "u5", "dialog", "他們是跑者嗎？", "Are they runners?", ["No, they are not.", "No, they is not.", "No, it isn't."], "No, they are not.", "No, they are not.", "they 的否定簡答：No, they are not.", { photo: "runner", also: ["No, they aren't."] }),
    pick("d-hot", "u5", "dialog", "他們很熱嗎？", "Are they hot?", ["Yes, they are.", "Yes, they is.", "Yes, they are hot they."], "Yes, they are.", "Yes, they are.", "肯定簡答：Yes, they are.", { photo: "hot" }),
    pick("d-cookie", "u5", "dialog", "你有餅乾嗎？", "Do you have a cookie?", ["Yes, I do.", "Yes, I have.", "Yes, you do."], "Yes, I do.", "Yes, I do.", "Do 問句簡答用 Yes, I do.", { photo: "cookie" }),
    pick("d-bike", "u5", "dialog", "她有腳踏車嗎？", "Does she have a bike?", ["Yes, she does.", "Yes, she do.", "Yes, she has."], "Yes, she does.", "Yes, she does.", "Does 問句簡答用 Yes, she does.", { photo: "bike" }),
    pick("d-erasers", "u5", "dialog", "Tom 和 Jeff 有橡皮擦嗎？", "Do Tom and Jeff have erasers?", ["Yes, they do.", "Yes, they have erasers.", "Yes, they does."], "Yes, they do.", "Yes, they do.", "簡答用 Yes, they do. 不要把整句再寫一次。", { photo: "eraser" }),
    pick("c-ami", "u5", "dialog", "挑戰：我是廚師嗎？怎麼回答？", "Am I a cook?", ["No, you are not.", "No, I am not.", "No, you is not."], "No, you are not.", "No, you are not.", "考卷常錯！問 Am I，要用 you 回答。", { photo: "cook", challenge: true, also: ["No, you aren't."] }),
    pick("c-theydo", "u5", "dialog", "挑戰：簡答不要寫成整句。", "Do Tom and Jeff have erasers?", ["Yes, they do.", "Yes, Tom and Jeff have erasers.", "Yes, they have."], "Yes, they do.", "Yes, they do.", "考卷寫成整句了。簡答用 Yes, they do.", { photo: "eraser", challenge: true })
  ].forEach(function (item) { BANK.push(item); });

  function letters(id, scramble, answer, zh, hint, extra) {
    var item = {
      id: id, unit: "u6", kind: "letters",
      promptZh: zh, promptEn: scramble, scramble: scramble, tiles: scramble.split(""),
      answer: answer, sentence: answer, meaning: zh, hint: hint, writeAs: "word",
      choices: [answer]
    };
    if (extra) Object.keys(extra).forEach(function (k) { item[k] = extra[k]; });
    return item;
  }
  function tiles(id, zh, words, answer, hint, extra) {
    var item = {
      id: id, unit: "u6", kind: "tiles",
      promptZh: zh, promptEn: "把詞卡排成一句。", tiles: words,
      answer: answer, sentence: answer, meaning: zh, hint: hint, writeAs: "sentence",
      choices: [answer]
    };
    if (extra) Object.keys(extra).forEach(function (k) { item[k] = extra[k]; });
    return item;
  }

  [
    letters("l-chair", "irhac", "chair", "椅子", "字母排一排：chair。"),
    letters("l-ride", "dire", "ride", "騎", "字母排一排：ride。"),
    letters("l-shake", "kahes", "shake", "握手／搖", "字母排一排：shake。"),
    letters("l-speaker", "eespkar", "speaker", "喇叭／音響", "字母排一排：speaker。"),
    letters("l-doctor", "ctodor", "doctor", "醫生", "字母排一排：doctor。", { photo: "doctor" }),
    letters("l-teeth", "etteeh", "teeth", "牙齒", "字母排一排：teeth。"),
    letters("l-speak", "aepsk", "speak", "說", "字母排一排：speak。"),
    letters("l-mat", "amt", "mat", "墊子", "字母排一排：mat。"),
    tiles("s-apples", "那些不是蘋果。", ["not", "Those", "apples", "are"], "Those are not apples.", "Those are not..."),
    tiles("s-cup", "那不是一個杯子。", ["not", "That", "cup", "is", "a"], "That is not a cup.", "That is not a cup."),
    tiles("s-doctor", "那位醫生想睡覺。", ["sleepy", "doctor", "The", "is"], "The doctor is sleepy.", "The doctor is sleepy.", { photo: "doctor" }),
    tiles("s-balloons", "這些是黃色氣球。", ["balloons", "These", "yellow", "are"], "These are yellow balloons.", "These are yellow balloons.", { photo: "balloon" }),
    tiles("s-snake", "那條短短的蛇不好看。", ["ugly", "short", "The", "snake", "is"], "The short snake is ugly.", "形容詞放在名詞前面：short snake。", { photo: "snake" }),
    tiles("s-paint", "我喜歡畫畫。", ["paint", "I", "to", "like"], "I like to paint.", "I like to paint."),
    tiles("s-kick", "我會騎滑板車。", ["kickboard", "I", "ride", "can", "a"], "I can ride a kickboard.", "I can ride a kickboard."),
    tiles("s-bear", "這是我的泰迪熊。", ["bear", "This", "teddy", "is", "my"], "This is my teddy bear.", "This is my teddy bear."),
    tiles("s-jack", "Jack 在背包裡。", ["backpack", "Jack", "the", "is", "in"], "Jack is in the backpack.", "Jack is in the backpack.", { photo: "backpack" }),
    letters("c-speaker", "kaepsr", "speaker", "挑戰：排出喇叭", "挑戰題也是 speaker。", { challenge: true }),
    tiles("c-snake", "挑戰：形容詞要放在名詞前面。", ["is", "snake", "ugly", "The", "short"], "The short snake is ugly.", "常錯形容詞位置！要說 The short snake is ugly.", { photo: "snake", challenge: true })
  ].forEach(function (item) { BANK.push(item); });

  function readQ(id, passage, promptZh, promptEn, choices, answer, sentence, hint, extra) {
    var item = pick(id, "u7", extra && extra.yn ? "yn" : "read", promptZh, promptEn, choices, answer, sentence, hint, extra);
    item.passage = passage;
    item.writeAs = extra && extra.yn ? "yn" : "blank";
    return item;
  }

  var P1 = "This is my puppy. He can jump. He can sit. He can stand up. He can roll. He can shake. He can hug me.";
  var P2 = "I eat an apple. I brush my teeth. My teeth are white and clean.";
  var P3 = "I like music. I can sing. I like P.E. I can run. I like English. I can speak English.";
  var P4 = "This is my classroom. I see a board. I see a clock. I see desks and chairs.";
  var P5 = "I am a teacher. I help at school. A doctor helps at a hospital. A zookeeper helps at a zoo.";

  [
    readQ("r-jump", P1, "小狗會做什麼？", "The puppy can ___.", ["jump", "fly", "swim"], "jump", "The puppy can jump.", "短文說 He can jump.", { photo: "puppy" }),
    readQ("r-hug", P1, "小狗會抱我嗎？", "The puppy can hug me.", ["Yes", "No"], "Yes", "Yes, the puppy can hug me.", "短文最後一句：He can hug me.", { yn: true, photo: "puppy" }),
    readQ("r-teeth", P2, "我刷什麼？", "I brush ___.", ["my teeth", "an apple", "a cookie"], "my teeth", "I brush my teeth.", "短文說 I brush my teeth."),
    readQ("r-apple", P2, "我刷蘋果。這句對嗎？", "I brush an apple.", ["Yes", "No"], "No", "No, I brush my teeth.", "短文是刷牙，不是刷蘋果。No!", { yn: true }),
    readQ("r-sing", P3, "我喜歡音樂。我會什麼？", "I like music. I can ___.", ["sing", "run", "swim"], "sing", "I like music. I can sing.", "music 配 sing。", { photo: "sing" }),
    readQ("r-pe", P3, "我喜歡體育。我會說英文。這句對嗎？", "I like P.E. I can speak English.", ["Yes", "No"], "No", "No, I like P.E. I can run.", "P.E. 配 run，不是 speak English。", { yn: true, photo: "run" }),
    readQ("r-clock", P4, "我在教室看到什麼？", "I see a ___.", ["clock", "hospital", "zoo"], "clock", "I see a clock.", "短文有 a clock。"),
    readQ("r-board", P4, "教室裡有黑板。這句對嗎？", "I see a board.", ["Yes", "No"], "Yes", "Yes, I see a board.", "短文說 I see a board.", { yn: true }),
    readQ("r-teacher", P5, "我是老師。我在學校幫忙。這句對嗎？", "I am a teacher. I help at school.", ["Yes", "No"], "Yes", "Yes, I am a teacher. I help at school.", "短文第一句就是這樣。Yes!", { yn: true, photo: "teacher" }),
    readQ("r-doctor", P5, "醫生在動物園幫忙。這句對嗎？", "A doctor helps at a zoo.", ["Yes", "No"], "No", "No, a doctor helps at a hospital.", "醫生在醫院，動物園管理員在動物園。", { yn: true, photo: "doctor" }),
    readQ("c-roll", P1, "挑戰：小狗會滾嗎？", "The puppy can roll.", ["Yes", "No"], "Yes", "Yes, the puppy can roll.", "短文有 He can roll.", { yn: true, photo: "puppy", challenge: true }),
    readQ("c-zoo", P5, "挑戰：誰在動物園幫忙？", "A ___ helps at a zoo.", ["zookeeper", "doctor", "teacher"], "zookeeper", "A zookeeper helps at a zoo.", "動物園管理員在動物園。", { challenge: true })
  ].forEach(function (item) { BANK.push(item); });

  function trans(id, zh, en, hint, extra) {
    var words = en.replace(/[.?]/g, "").split(/\s+/);
    var item = {
      id: id, unit: "u8", kind: "trans",
      promptZh: zh, promptEn: "把中文寫成英文。", zh: zh, en: en,
      answer: en, sentence: en, meaning: zh, hint: hint, writeAs: "sentence",
      tiles: words, choices: [en]
    };
    if (extra) Object.keys(extra).forEach(function (k) { item[k] = extra[k]; });
    return item;
  }

  [
    trans("t-crayons", "他們沒有藍色和紅色的蠟筆。", "They don't have blue and red crayons.", "They 用 don't have。", { photo: "crayon", also: ["They do not have blue and red crayons."] }),
    trans("t-fire", "我不是消防員。", "I am not a firefighter.", "I 的否定是 I am not。", { photo: "firefighter", also: ["I'm not a firefighter."] }),
    trans("t-hippo", "那隻河馬不餓。", "That hippo is not hungry.", "That hippo 用 is not。", { photo: "hippo", also: ["That hippo isn't hungry."] }),
    trans("t-child", "那個小孩有一件 T 恤。", "The child has a T-shirt.", "一個小孩用 has。", { photo: "t-shirt", also: ["The child has a t-shirt.", "The child has a tshirt."] }),
    trans("t-dolphins", "海豚不會唱歌。", "Dolphins can't sing.", "不會用 can't，後面原形 sing。", { photo: "dolphin", also: ["Dolphins cannot sing."] }),
    trans("t-piano", "我會彈鋼琴。", "I can play the piano.", "彈樂器要加 the！", { photo: "piano" }),
    trans("t-guitar", "你媽媽會彈吉他嗎？", "Can your mom play the guitar?", "問會不會用 Can，樂器前面加 the。", { photo: "guitar", also: ["Can your mom play the guitar?"] }),
    trans("t-cello", "你有一把大提琴。", "You have a cello.", "You 用 have。", { photo: "cello" }),
    trans("t-rabbit", "這隻兔子沒有紅蘿蔔。", "This rabbit doesn't have carrots.", "This rabbit 用 doesn't have。", { photo: "rabbit", also: ["This rabbit does not have carrots."] }),
    trans("t-sons", "他沒有兒子。", "He doesn't have sons.", "He 用 doesn't have。", { photo: "son", also: ["He does not have sons."] }),
    trans("t-cookies", "他們有餅乾。", "They have cookies.", "They 用 have，cookie 加 s。", { photo: "cookie" }),
    trans("t-flower", "我有一朵花。", "I have a flower.", "I 用 have。", { photo: "flower" }),
    trans("t-balloons", "你有氣球嗎？", "Do you have balloons?", "you 的問句用 Do。", { photo: "balloon" }),
    trans("t-melons", "那些不是西瓜。", "Those aren't watermelons.", "那些用 Those aren't。", { photo: "watermelon", also: ["Those are not watermelons."] }),
    trans("t-building", "那是一棟建築物嗎？", "Is that a building?", "一個、遠處，用 Is that。", { photo: "building" }),
    trans("t-dentists", "他們是牙醫。", "They are dentists.", "they 用 are，dentist 加 s。", { photo: "dentist" }),
    trans("t-sandwich", "這不是一個三明治。", "This isn't a sandwich.", "This 的否定是 isn't。", { photo: "sandwich", also: ["This is not a sandwich."] }),
    trans("t-girl", "那個女孩是誰？", "Who is that girl?", "問人用 Who。", { photo: "girl" }),
    trans("t-cookies2", "這些不是餅乾。", "These aren't cookies.", "這些用 These aren't。", { photo: "cookie", also: ["These are not cookies."] }),
    trans("t-ele", "這不是一隻大象。", "This isn't an elephant.", "elephant 前面用 an。", { photo: "elephant", also: ["This is not an elephant."] }),
    trans("t-owl", "那隻貓頭鷹是黑色的。", "The owl is black.", "The owl is black.", { photo: "owl" }),
    trans("t-frog", "那隻青蛙是綠色的。", "The frog is green.", "The frog is green.", { photo: "frog" }),
    trans("c-piano", "挑戰：我會彈鋼琴。", "I can play the piano.", "彈樂器要加 the！", { photo: "piano", challenge: true }),
    trans("c-umb", "挑戰：那把雨傘是藍色的。", "The umbrella is blue.", "The umbrella is blue.", { photo: "umbrella", challenge: true }),
    trans("t-umb", "那把雨傘是藍色的。", "The umbrella is blue.", "The umbrella is blue.", { photo: "umbrella" }),
    trans("t-peach", "那些桃子是粉紅色的。", "The peaches are pink.", "很多顆桃子用 are。", { photo: "peach" })
  ].forEach(function (item) { BANK.push(item); });

  var UNITS = [
    { id: "u1", no: "1", title: "單字英翻中", sub: "中文先蓋住，先看英文再說", tone: "#ffe1ee", edge: "#e7a8c0",
      rule: "先看英文、聽發音，中文先藏起來。想好了再選中文，或翻牌核對。" },
    { id: "u2", no: "2", title: "a / an 和代名詞", sub: "UFO 用 a；複數動物用 they", tone: "#d9f2ff", edge: "#a9d4ef",
      rule: "母音用 an，子音用 a。UFO 的 U 發 /ju/，用 a。複數用 they。" },
    { id: "u3", no: "3", title: "Be 動詞 vs Have / Has", sub: "狀態用 be，擁有用 have", tone: "#e5f6e8", edge: "#9dcfab",
      rule: "狀態、職業用 am/is/are。擁有東西、身體特徵用 have/has。The dogs 是複數。" },
    { id: "u4", no: "4", title: "所有格", sub: "my/mine，不要填 The", tone: "#fff0b8", edge: "#e6cf78",
      rule: "後面有名詞用 my/your/their。後面沒有名詞用 mine/yours/theirs。三句連動不要填 The。" },
    { id: "u5", no: "5", title: "對話問答", sub: "What / Who / Is / Do / Does", tone: "#efe6ff", edge: "#c0b0e6",
      rule: "Am I 要用 you 回答。簡答用 Yes, they do. 不要寫成整句。" },
    { id: "u6", no: "6", title: "單字與句子重組", sub: "字母塊、詞卡排一排", tone: "#ffe8d6", edge: "#e0b48a",
      rule: "先排出單字，再排出句子。形容詞放在名詞前面。" },
    { id: "u7", no: "7", title: "短文閱讀", sub: "先聽短文，再選答案", tone: "#e7f6ff", edge: "#9ec4e0",
      rule: "先讀短文、聽朗讀，再回答選詞或 Yes / No。" },
    { id: "u8", no: "8", title: "中翻英特訓", sub: "考卷常錯句", tone: "#fde8f0", edge: "#e0a8c0",
      rule: "縮寫和完整式都算對。彈樂器要加 the。" }
  ];

  root.EXAM = { words: WORDS, bank: BANK, units: UNITS };
})(typeof window !== "undefined" ? window : globalThis);
