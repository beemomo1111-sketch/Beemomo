(function (root) {
  function g(id, range, promptZh, promptEn, choices, answer, sentence, hint, extra) {
    var q = {
      id: id,
      kind: "grammar",
      range: range,
      promptZh: promptZh,
      promptEn: promptEn,
      choices: choices,
      answer: answer,
      sentence: sentence,
      meaning: promptZh,
      hint: hint,
      writeAs: extra && extra.writeAs ? extra.writeAs : (String(promptEn).indexOf("___") >= 0 ? "blank" : "sentence")
    };
    if (extra) {
      if (extra.photo) q.photo = extra.photo;
      if (extra.alt) q.alt = extra.alt;
      if (extra.also) q.also = extra.also;
      if (extra.wrong) q.wrong = extra.wrong;
      if (extra.challenge) q.challenge = true;
    }
    return q;
  }

  function t(id, range, zh, en, choices, hint, extra) {
    var q = {
      id: id,
      kind: "trans",
      range: range,
      promptZh: zh,
      promptEn: "把中文寫成英文。",
      zh: zh,
      en: en,
      choices: choices,
      answer: en,
      sentence: en,
      meaning: zh,
      hint: hint,
      writeAs: "sentence"
    };
    if (extra) {
      if (extra.photo) q.photo = extra.photo;
      if (extra.also) q.also = extra.also;
      if (extra.challenge) q.challenge = true;
    }
    return q;
  }

  function v(id, range, wordId, vtype, extra) {
    var q = { id: id, kind: "vocab", range: range, wordId: wordId, vtype: vtype || "pic-word" };
    if (extra && extra.challenge) q.challenge = true;
    return q;
  }

  var BANK = [
    g("g-u14-1", "u14", "這是一顆蘋果。", "It is ___ apple.", ["a", "an", "apples"], "an", "It is an apple.", "apple 是母音開頭，用 an。", { photo: "apple", alt: "一顆蘋果" }),
    g("g-u14-2", "u14", "這是一張書桌。", "It is ___ desk.", ["an", "desks", "a"], "a", "It is a desk.", "desk 是子音開頭，用 a。", { photo: "desk", alt: "一張書桌" }),
    g("g-u14-3", "u14", "我看到三隻貓。", "I see three ___.", ["cat", "cates", "cats"], "cats", "I see three cats.", "兩個以上，cat 加 s：cats。", { photo: "cat", alt: "貓" }),
    g("g-u14-4", "u14", "它們是盒子。哪一句對？", "Which sentence is right?", ["They are box.", "They are boxs.", "They are boxes."], "They are boxes.", "They are boxes.", "box 結尾是 x，複數加 es：boxes。", { photo: "box", alt: "盒子" }),
    g("g-u14-5", "u14", "他是老師。", "He ___ a teacher.", ["am", "are", "is"], "is", "He is a teacher.", "he 後面用 is。", { photo: "teacher", alt: "一位老師" }),
    g("g-u14-6", "u14", "我是歌手。選縮寫。", "Which short form is right?", ["I is a singer.", "I are a singer.", "I'm a singer."], "I'm a singer.", "I'm a singer.", "I am 可以縮成 I'm。", { photo: "singer", alt: "一位歌手", also: ["I am a singer."] }),
    g("g-u14-7", "u14", "他們是學生。哪一句對？", "Which sentence is right?", ["They is students.", "They am students.", "They are students."], "They are students.", "They are students.", "they 後面用 are。", { photo: "student", alt: "學生" }),
    g("g-u14-8", "u14", "我們是醫生。選縮寫。", "Which short form is right?", ["We is doctors.", "We am doctors.", "We're doctors."], "We're doctors.", "We're doctors.", "We are 縮成 We're。", { photo: "doctor", alt: "醫生", also: ["We are doctors."] }),

    g("g-u58-1", "u58", "她不是廚師。", "She ___ a cook.", ["not is", "are not", "is not"], "is not", "She is not a cook.", "順序是 is not，不是 not is。", { photo: "cook", alt: "一位廚師", also: ["She isn't a cook."] }),
    g("g-u58-2", "u58", "我不是藝術家。哪一句對？", "Which sentence is right?", ["I amn't an artist.", "I aren't an artist.", "I'm not an artist."], "I'm not an artist.", "I'm not an artist.", "I 的否定縮寫是 I'm not，沒有 amn't。", { photo: "artist", alt: "一位畫家", also: ["I am not an artist."] }),
    g("g-u58-3", "u58", "她是女王嗎？", "___ she a queen?", ["Are", "Am", "Is"], "Is", "Is she a queen?", "she 的問句用 Is 開頭。", { photo: "queen", alt: "一位女王" }),
    g("g-u58-4", "u58", "他是王子嗎？選簡答。", "Is he a prince?", ["Yes, he's.", "Yes, he are.", "Yes, he is."], "Yes, he is.", "Yes, he is.", "肯定簡答不縮寫：Yes, he is.", { photo: "prince", alt: "一位王子" }),
    g("g-u58-5", "u58", "這是一隻倉鼠。（近）", "___ is a hamster.", ["That", "Those", "This"], "This", "This is a hamster.", "一個、在近處，用 This。", { photo: "hamster", alt: "一隻倉鼠" }),
    g("g-u58-6", "u58", "那些是星星。（遠）哪一句對？", "Which sentence is right?", ["These are stars.", "Those is stars.", "Those are stars."], "Those are stars.", "Those are stars.", "在遠處的很多個用 Those are。", { photo: "star", alt: "星星" }),
    g("g-u58-7", "u58", "她是誰？選回答。", "Who is she?", ["She are a girl.", "She am a girl.", "She's a girl."], "She's a girl.", "She's a girl.", "問人用 Who，she 的縮寫回答是 She's。", { photo: "girl", alt: "一個女孩", also: ["She is a girl."] }),
    g("g-u58-8", "u58", "它是什麼？選回答。", "What is it?", ["It are a hat.", "It's an hat.", "It's a hat."], "It's a hat.", "It's a hat.", "東西用 What，it 的縮寫是 It's。", { photo: "hat", alt: "一頂帽子", also: ["It is a hat."] }),

    g("g-u912-1", "u912", "他很傷心。", "He is ___.", ["happy", "sad", "old"], "sad", "He is sad.", "He 後面用 is。傷心是 sad。", { photo: "sad", alt: "難過" }),
    g("g-u912-2", "u912", "它們是紅色的。哪一句對？", "Which sentence is right?", ["They is red.", "They am red.", "They are red."], "They are red.", "They are red.", "很多個用 They are。", { photo: "red", alt: "紅色" }),
    g("g-u912-3", "u912", "我看到一顆蛋。", "I see ___ egg.", ["a", "an", "the"], "an", "I see an egg.", "egg 是母音開頭，第一次用 an。", { photo: "egg", alt: "一顆蛋" }),
    g("g-u912-4", "u912", "我看到一本書。那本書很大。", "I see a book. ___ book is big.", ["The", "A", "An"], "The", "I see a book. The book is big.", "再說一次那本書，用 The。", { photo: "book", alt: "一本書" }),
    g("g-u912-5", "u912", "她有一隻狗。", "She ___ a dog.", ["have", "has", "is"], "has", "She has a dog.", "She 後面用 has。", { photo: "puppy", alt: "小狗" }),
    g("g-u912-6", "u912", "我們有桃子。哪一句對？", "Which sentence is right?", ["We has peaches.", "We are peaches.", "We have peaches."], "We have peaches.", "We have peaches.", "We 後面用 have。", { photo: "peach", alt: "桃子" }),
    g("g-u912-7", "u912", "你沒有蠟筆。", "You ___ a crayon.", ["don't have", "doesn't have", "has"], "don't have", "You don't have a crayon.", "You 後面用 don't have。", { photo: "crayon", alt: "蠟筆", also: ["You do not have a crayon."] }),
    g("g-u912-8", "u912", "改正錯句：她沒有鉛筆。", "She don't have a pencil.", ["She doesn't have a pencil.", "She don't have a pencil.", "She has a pencil."], "She doesn't have a pencil.", "She doesn't have a pencil.", "She 後面用 doesn't have。", { photo: "pencil", alt: "鉛筆", wrong: "She don't have a pencil.", also: ["She does not have a pencil."] }),

    g("g-u1316-1", "u1316", "你有餅乾嗎？", "___ you have cookies?", ["Do", "Does", "Are"], "Do", "Do you have cookies?", "you 的問句用 Do。", { photo: "cookie", alt: "餅乾" }),
    g("g-u1316-2", "u1316", "她有風箏嗎？選回答。", "Does she have a kite?", ["Yes, she does.", "No, she doesn't.", "Yes, she do."], "Yes, she does.", "Yes, she does.", "She 的肯定回答是 Yes, she does.", { photo: "kite", alt: "風箏" }),
    g("g-u1316-3", "u1316", "它是我的球。", "It is ___ ball.", ["my", "mine", "me"], "my", "It is my ball.", "後面還有 ball，用 my，不用 mine。", { photo: "ball", alt: "球" }),
    g("g-u1316-4", "u1316", "我有一支手機。那支手機是我的。", "I have a phone. The phone is ___.", ["my", "mine", "me"], "mine", "I have a phone. The phone is mine.", "後面沒有名詞，用 mine。", { photo: "phone", alt: "手機" }),
    g("g-u1316-5", "u1316", "烏龜會游泳。", "A turtle ___ swim.", ["can", "can't", "don't"], "can", "A turtle can swim.", "會做用 can，後面用原形 swim。", { photo: "turtle", alt: "烏龜" }),
    g("g-u1316-6", "u1316", "企鵝不會飛。哪一句對？", "Which sentence is right?", ["Penguins can fly.", "Penguins can't fly.", "Penguins don't can fly."], "Penguins can't fly.", "Penguins can't fly.", "不會用 can't，後面用原形 fly。", { photo: "penguin", alt: "企鵝", also: ["Penguins cannot fly."] }),
    g("g-u1316-7", "u1316", "她會跳嗎？", "改成問句。", ["Can she jump?", "Can she jumps?", "Does she jump?"], "Can she jump?", "Can she jump?", "問會不會，用 Can。後面用原形 jump。", { photo: "jump", alt: "跳" }),
    g("g-u1316-8", "u1316", "青蛙會跳嗎？選回答。", "Can a frog jump?", ["Yes, it can.", "No, it can't.", "Yes, it does."], "Yes, it can.", "Yes, it can.", "青蛙會跳。肯定回答是 Yes, it can.", { photo: "frog", alt: "青蛙" }),

    t("t-u14-1", "u14", "這是一隻貓。", "It is a cat.", ["It is a cat.", "It is an cat.", "It are a cat."], "cat 是子音開頭，用 a。", { photo: "cat" }),
    t("t-u14-2", "u14", "這是一把雨傘。", "It is an umbrella.", ["It is an umbrella.", "It is a umbrella.", "It is an umbrellas."], "umbrella 是母音開頭，用 an。", { photo: "umbrella" }),
    t("t-u14-3", "u14", "我看到兩顆蘋果。", "I see two apples.", ["I see two apples.", "I see two apple.", "I see two applees."], "兩個以上，apple 加 s。", { photo: "apple" }),
    t("t-u14-4", "u14", "他是醫生。", "He is a doctor.", ["He is a doctor.", "He am a doctor.", "He are a doctor."], "he 後面用 is。", { photo: "doctor", also: ["He's a doctor."] }),
    t("t-u14-5", "u14", "我是學生。", "I am a student.", ["I am a student.", "I is a student.", "I are a student."], "I 後面用 am。", { photo: "student", also: ["I'm a student."] }),
    t("t-u14-6", "u14", "它們是書。", "They are books.", ["They are books.", "They is books.", "They are book."], "很多個用 They are，book 加 s。", { photo: "book", also: ["They're books."] }),
    t("t-u14-7", "u14", "你是老師。", "You are a teacher.", ["You are a teacher.", "You is a teacher.", "You am a teacher."], "you 後面用 are。", { photo: "teacher", also: ["You're a teacher."] }),
    t("t-u14-8", "u14", "我們是歌手。", "We are singers.", ["We are singers.", "We is singers.", "We am singer."], "we 後面用 are。", { photo: "singer", also: ["We're singers."] }),

    t("t-u58-1", "u58", "她不是老師。", "She is not a teacher.", ["She is not a teacher.", "She not is a teacher.", "She are not a teacher."], "否定是 is not。", { photo: "teacher", also: ["She isn't a teacher."] }),
    t("t-u58-2", "u58", "我不是醫生。", "I'm not a doctor.", ["I'm not a doctor.", "I isn't a doctor.", "I aren't a doctor."], "I 的否定縮寫是 I'm not。", { photo: "doctor", also: ["I am not a doctor."] }),
    t("t-u58-3", "u58", "它是蘋果嗎？", "Is it an apple?", ["Is it an apple?", "Are it an apple?", "Is it a apple?"], "it 的問句用 Is，apple 前面用 an。", { photo: "apple" }),
    t("t-u58-4", "u58", "是的，它是。", "Yes, it is.", ["Yes, it is.", "Yes, it's.", "Yes, it are."], "肯定簡答不縮寫：Yes, it is。"),
    t("t-u58-5", "u58", "這是一頂帽子。", "This is a hat.", ["This is a hat.", "This are a hat.", "That is a hats."], "一個、在近處，用 This is。", { photo: "hat" }),
    t("t-u58-6", "u58", "那是一隻風箏。", "That is a kite.", ["That is a kite.", "That are a kite.", "This is a kites."], "一個、在遠處，用 That is。", { photo: "kite" }),
    t("t-u58-7", "u58", "他是誰？", "Who is he?", ["Who is he?", "What is he?", "Who are he?"], "問人用 Who。", { photo: "king" }),
    t("t-u58-8", "u58", "它是一本書。", "It's a book.", ["It's a book.", "It's an book.", "It are a book."], "東西用 It，縮寫是 It's。", { photo: "book", also: ["It is a book."] }),

    t("t-u912-1", "u912", "他很開心。", "He is happy.", ["He is happy.", "He are happy.", "He am happy."], "He 後面用 is。", { photo: "happy" }),
    t("t-u912-2", "u912", "我很冷。", "I am cold.", ["I am cold.", "I is cold.", "I are cold."], "說自己用 I am。", { photo: "cold", also: ["I'm cold."] }),
    t("t-u912-3", "u912", "我看到一隻螞蟻。", "I see an ant.", ["I see an ant.", "I see a ant.", "I see an ants."], "ant 是母音開頭，用 an。", { photo: "ant" }),
    t("t-u912-4", "u912", "我看到一隻狗。那隻狗想睡覺。", "I see a dog. The dog is sleepy.", ["I see a dog. The dog is sleepy.", "I see an dog. The dog is sleepy.", "I see a dog. A dog is sleepy."], "dog 用 a，再說一次用 The。", { photo: "puppy" }),
    t("t-u912-5", "u912", "我有一隻貓。", "I have a cat.", ["I have a cat.", "I has a cat.", "I am a cat."], "I 後面用 have。", { photo: "cat" }),
    t("t-u912-6", "u912", "他有一輛車。", "He has a car.", ["He has a car.", "He have a car.", "He is a car."], "He 後面用 has。", { photo: "car" }),
    t("t-u912-7", "u912", "他們沒有餅乾。", "They don't have cookies.", ["They don't have cookies.", "They doesn't have cookies.", "They have cookies."], "They 後面用 don't have。", { photo: "cookie", also: ["They do not have cookies."] }),
    t("t-u912-8", "u912", "她沒有鉛筆。", "She doesn't have a pencil.", ["She doesn't have a pencil.", "She don't have a pencil.", "She has a pencil."], "She 後面用 doesn't have。", { photo: "pencil", also: ["She does not have a pencil."] }),

    t("t-u1316-1", "u1316", "你有餅乾嗎？", "Do you have cookies?", ["Do you have cookies?", "Does you have cookies?", "Do you has cookies?"], "you 的問句用 Do。", { photo: "cookie" }),
    t("t-u1316-2", "u1316", "她有傘嗎？", "Does she have an umbrella?", ["Does she have an umbrella?", "Do she have an umbrella?", "Does she has an umbrella?"], "she 的問句用 Does，後面用 have。", { photo: "umbrella" }),
    t("t-u1316-3", "u1316", "它是我們的學校。", "It is our school.", ["It is our school.", "It is ours school.", "It is we school."], "後面還有 school，用 our。", { photo: "school" }),
    t("t-u1316-4", "u1316", "這個洋娃娃是她的。", "The doll is hers.", ["The doll is hers.", "The doll is her.", "The doll is she."], "後面沒有名詞，用 hers。", { photo: "doll" }),
    t("t-u1316-5", "u1316", "那隻鳥會飛。", "The bird can fly.", ["The bird can fly.", "The bird can flies.", "The bird can't fly."], "can 後面用原形 fly。", { photo: "bird" }),
    t("t-u1316-6", "u1316", "海豚不會走路。", "Dolphins can't walk.", ["Dolphins can't walk.", "Dolphins can walk.", "Dolphins can't walks."], "can't 後面用原形 walk。", { photo: "dolphin", also: ["Dolphins cannot walk."] }),
    t("t-u1316-7", "u1316", "她會跳嗎？", "Can she jump?", ["Can she jump?", "Can she jumps?", "Does she jump?"], "問會不會用 Can。", { photo: "jump" }),
    t("t-u1316-8", "u1316", "不，它不會。", "No, it can't.", ["No, it can't.", "No, it can.", "No, it doesn't."], "否定回答是 No, it can't。", { also: ["No, it cannot."] }),

    v("v-u14-1", "u14", "u1-cat", "pic-word"),
    v("v-u14-2", "u14", "u1-umbrella", "audio-word"),
    v("v-u14-3", "u14", "u2-apple", "zh-en"),
    v("v-u14-4", "u14", "u3-teacher", "pic-word"),
    v("v-u14-5", "u14", "u3-elephant", "audio-word"),
    v("v-u14-6", "u14", "u4-pencil", "zh-en"),
    v("v-u14-7", "u14", "u2-watch", "pic-word"),
    v("v-u14-8", "u14", "u4-rabbit", "audio-word"),

    v("v-u58-1", "u58", "u5-tiger", "pic-word"),
    v("v-u58-2", "u58", "u5-flower", "audio-word"),
    v("v-u58-3", "u58", "u6-monkey", "zh-en"),
    v("v-u58-4", "u58", "u6-school", "pic-word"),
    v("v-u58-5", "u58", "u7-bird", "audio-word"),
    v("v-u58-6", "u58", "u7-kite", "zh-en"),
    v("v-u58-7", "u58", "u8-frog", "pic-word"),
    v("v-u58-8", "u58", "u8-house", "audio-word"),

    v("v-u912-1", "u912", "u9-happy", "pic-word"),
    v("v-u912-2", "u912", "u9-hungry", "audio-word"),
    v("v-u912-3", "u912", "u10-owl", "zh-en"),
    v("v-u912-4", "u912", "u10-snake", "pic-word"),
    v("v-u912-5", "u912", "u11-cookie", "audio-word"),
    v("v-u912-6", "u912", "u11-sandwich", "zh-en"),
    v("v-u912-7", "u912", "u12-zebra", "pic-word"),
    v("v-u912-8", "u912", "u12-bread", "audio-word"),

    v("v-u1316-1", "u1316", "u13-phone", "pic-word"),
    v("v-u1316-2", "u1316", "u13-carrot", "audio-word"),
    v("v-u1316-3", "u1316", "u14-guitar", "zh-en"),
    v("v-u1316-4", "u1316", "u14-backpack", "pic-word"),
    v("v-u1316-5", "u1316", "u15-swim", "audio-word"),
    v("v-u1316-6", "u1316", "u15-penguin", "zh-en"),
    v("v-u1316-7", "u1316", "u16-turtle", "pic-word"),
    v("v-u1316-8", "u1316", "u16-piano", "audio-word"),

    g("c-u14-1", "u14", "這是一顆柳橙。", "It is ___ orange.", ["a", "oranges", "an"], "an", "It is an orange.", "orange 是母音開頭，用 an。", { photo: "orange", alt: "一顆柳橙", challenge: true }),
    t("c-u14-2", "u14", "它們是手錶。", "They are watches.", ["They are watches.", "They are watchs.", "They is watches."], "watch 結尾是 ch，複數加 es。", { photo: "watch", challenge: true }),

    g("c-u58-1", "u58", "他們是兔子嗎？選簡答。", "Are they rabbits?", ["Yes, it is.", "Yes, they is.", "Yes, they are."], "Yes, they are.", "Yes, they are.", "they 的肯定簡答是 Yes, they are.", { photo: "rabbit", alt: "兔子", challenge: true }),
    t("c-u58-2", "u58", "那些不是飛碟。", "Those aren't UFOs.", ["Those aren't UFOs.", "Those isn't UFOs.", "Those aren't UFO."], "those 指很多，否定用 aren't。", { photo: "ufo", challenge: true, also: ["Those are not UFOs."] }),

    g("c-u912-1", "u912", "那隻貓有一個鈴鐺。", "The cat ___ a bell.", ["have", "has", "is"], "has", "The cat has a bell.", "一隻貓用 has。", { photo: "bell", alt: "鈴鐺", challenge: true }),
    t("c-u912-2", "u912", "我沒有橡皮擦。", "I don't have an eraser.", ["I don't have an eraser.", "I doesn't have an eraser.", "I don't have a eraser."], "I 用 don't have。eraser 是母音開頭，用 an。", { photo: "eraser", challenge: true, also: ["I do not have an eraser."] }),

    g("c-u1316-1", "u1316", "後面沒有名詞：它是他的。", "He has a rabbit. It is ___.", ["his", "he", "he's"], "his", "He has a rabbit. It is his.", "後面沒有名詞，用 his。", { photo: "rabbit", alt: "兔子", challenge: true }),
    t("c-u1316-2", "u1316", "兔子會跳嗎？", "Can rabbits hop?", ["Can rabbits hop?", "Can rabbits hops?", "Do rabbits hop?"], "問會不會用 Can，後面用原形 hop。", { photo: "rabbit", challenge: true })
  ];

  var RANGES = [
    { id: "u14", no: "1–4", title: "U1–4 綜合", sub: "a/an、複數、be 動詞", units: [1, 2, 3, 4], tone: "#ffe1ee", edge: "#e7a8c0" },
    { id: "u58", no: "5–8", title: "U5–8 綜合", sub: "否定、問句、this/that、who/what", units: [5, 6, 7, 8], tone: "#d9f2ff", edge: "#a9d4ef" },
    { id: "u912", no: "9–12", title: "U9–12 綜合", sub: "形容詞、a/an/the、have/has", units: [9, 10, 11, 12], tone: "#e5f6e8", edge: "#9dcfab" },
    { id: "u1316", no: "13–16", title: "U13–16 綜合", sub: "Do/Does、所有格、can", units: [13, 14, 15, 16], tone: "#fff0b8", edge: "#e6cf78" },
    { id: "all", no: "🏆", title: "🏆 全範圍綜合大挑戰", sub: "U1–16 隨機混合", units: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], tone: "#efe6ff", edge: "#c0b0e6" }
  ];

  root.MIXED = { bank: BANK, ranges: RANGES };
})(typeof window !== "undefined" ? window : globalThis);
