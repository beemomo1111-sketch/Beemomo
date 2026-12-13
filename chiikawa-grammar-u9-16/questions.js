(function (root) {
  function fill(photo, alt, en, zh, choices, answer, sentence, hint) {
    return { task: "fill", photo: photo, alt: alt, promptEn: en, promptZh: zh, choices: choices, answer: answer, sentence: sentence, meaning: zh, hint: hint };
  }
  function pick(task, photo, alt, en, zh, choices, answer, hint, extra) {
    var q = { task: task, photo: photo, alt: alt, promptEn: en, promptZh: zh, choices: choices, answer: answer, sentence: answer, meaning: zh, hint: hint };
    if (extra) {
      if (extra.tiles) q.tiles = extra.tiles;
      if (extra.wrong) q.wrong = extra.wrong;
      if (extra.source) q.source = extra.source;
    }
    return q;
  }
  function star(q) { q.challenge = true; return q; }
  function unit(id, title, sub, ruleEn, ruleZh, hear, questions) {
    return { id: id, title: title, sub: sub, ruleEn: ruleEn, ruleZh: ruleZh, hear: hear, questions: questions };
  }

  root.U916 = {
    units: [
      unit(9, "Be + 形容詞", "He is sad. They are red.",
        "I am happy. He is sad. They are red. They are not long.",
        "I 用 am，He / She / It 用 is，We / You / They 用 are。否定用 is not、are not。最後 2 題是挑戰題。",
        [{ say: "I am", zh: "我是" }, { say: "He is", zh: "他是" }, { say: "They are", zh: "他們是" }, { say: "is not", zh: "不是" }],
        [
          fill("sad-boy", "一個有點傷心的男孩", "He is ___.", "他很傷心。", ["happy", "sad", "old"], "sad", "He is sad.", "男孩沒有笑。He 後面用 is。"),
          fill("red-leaves", "紅色的葉子", "They are ___.", "它們是紅色的。", ["red", "blue", "green"], "red", "They are red.", "葉子很多片，用 They are。顏色是 red。"),
          pick("unscramble", "bike", "兩輛舊腳踏車", "排成一句。", "它們是舊的。", ["They are old.", "They are new.", "They are blue."], "They are old.", "兩輛腳踏車，用 They are。看起來是 old，不是 new。", { tiles: ["old", "are", "They"] }),
          pick("unscramble", "full-boy", "吃飽的男孩", "排成一句。", "他吃飽了。", ["He is full.", "It are full.", "He are hungry."], "He is full.", "一個男孩用 He is。吃飽是 full。", { tiles: ["full", "is", "He"] }),
          pick("unscramble", "witch", "畫了綠色臉的小孩", "排成一句。", "她不好看。", ["She is ugly.", "She are pretty.", "I is ugly."], "She is ugly.", "課本這個角色用 ugly。She 後面用 is。", { tiles: ["ugly", "is", "She"] }),
          pick("unscramble", "ginkgo", "黃色的銀杏葉", "排成一句。", "它們是黃色的。", ["They are yellow.", "You am yellow.", "They are blue."], "They are yellow.", "很多葉子用 They are。顏色是 yellow。", { tiles: ["yellow", "are", "They"] }),
          pick("unscramble", "giraffe", "一隻長頸鹿", "排成一句。", "它很高。", ["It is tall.", "I is tall.", "It are short."], "It is tall.", "一隻動物用 It is。很高是 tall。", { tiles: ["tall", "is", "It"] }),
          fill("dino", "一隻把肚子摸著的綠色恐龍", "It is ___.", "它肚子餓了。", ["hungry", "pretty", "short"], "hungry", "It is hungry.", "恐龍摸著肚子。It 後面用 is。"),
          fill("girl", "一個笑著的女孩", "She is ___.", "她很漂亮。", ["pretty", "ugly", "hungry"], "pretty", "She is pretty.", "一個女孩用 She is。"),
          pick("unscramble", "pencils", "兩枝短的黃色鉛筆", "排成一句。", "它們不長。", ["They are not long.", "They are not short.", "They am not long."], "They are not long.", "兩枝鉛筆用 They are not。鉛筆短短的，所以 not long。", { tiles: ["long", "not", "are", "They"] }),
          star(fill("winter", "穿著雪衣的小孩", "I am ___.", "我很冷。", ["cold", "hot", "full"], "cold", "I am cold.", "下雪的衣服。說自己用 I am。")),
          star(pick("unscramble", "car", "一輛乾淨的紅色玩具車", "排成一句。", "它不髒。", ["It is not dirty.", "It are not dirty.", "It is not clean."], "It is not dirty.", "一輛車用 It is not。車子是乾淨的，所以 not dirty。", { tiles: ["dirty", "not", "is", "It"] }))
        ]),

      unit(10, "a / an / the + 名詞", "I see a girl. The girl is pretty.",
        "I see a girl. The girl is pretty. I see an egg.",
        "第一次說到一樣東西，子音用 a，母音 a e i o u 用 an。再說一次用 the。最後 2 題是挑戰題。",
        [{ say: "a", zh: "子音前面" }, { say: "an", zh: "母音前面" }, { say: "the", zh: "再說一次" }],
        [
          fill("girl", "一個女孩", "I see ___ girl.", "我看到一個女孩。", ["a", "an", "the"], "a", "I see a girl.", "girl 是子音開頭，第一次用 a。"),
          fill("egg", "一顆白蛋", "I see an egg. ___ egg is white.", "我看到一顆蛋。那顆蛋是白色的。", ["The", "A", "An"], "The", "I see an egg. The egg is white.", "再說一次那顆蛋，用 The。"),
          fill("ant", "一隻螞蟻", "I see ___ ant.", "我看到一隻螞蟻。", ["a", "an", "the"], "an", "I see an ant.", "ant 是母音開頭，用 an。"),
          fill("book", "一本大書", "I see a book. ___ book is big.", "我看到一本書。那本書很大。", ["The", "A", "An"], "The", "I see a book. The book is big.", "再說一次那本書，用 The。"),
          fill("eagle", "一隻老鷹", "That is ___ eagle.", "那是一隻老鷹。", ["a", "an", "the"], "an", "That is an eagle.", "eagle 是母音開頭，用 an。"),
          pick("unscramble", "hamster", "一隻小倉鼠", "排成一句。", "我看到一隻倉鼠。那隻倉鼠很小。", ["I see a hamster. The hamster is small.", "I see an hamster. The hamster is small.", "I see a hamster. A hamster is small."], "I see a hamster. The hamster is small.", "hamster 是子音，第一次用 a。再說一次用 The。", { tiles: ["small", "is", "hamster", "The", "hamster", "a", "see", "I"] }),
          pick("fix", "dog-sleep", "一隻睡著的小狗", "改正錯句。", "我看到一隻狗。那隻狗在睡覺。", ["I see a dog. The dog is sleepy.", "I see an dog. A dog is sleepy.", "I see an dog. The dog is sleepy."], "I see a dog. The dog is sleepy.", "dog 是子音，用 a，不是 an。再說一次用 The。", { wrong: "I see an dog. A dog is sleepy." }),
          pick("fix", "octopus", "一隻粉紅色的章魚", "改正錯句。", "我看到一隻章魚。那隻章魚是粉紅色的。", ["I see an octopus. The octopus is pink.", "I see a octopus. An octopus is pink.", "I see a octopus. The octopus is pink."], "I see an octopus. The octopus is pink.", "octopus 是母音開頭，用 an。再說一次用 The。", { wrong: "I see a octopus. An octopus is pink." }),
          pick("fix", "teacher", "一位表情認真的老師", "改正錯句。", "我看到一位老師。那位老師在生氣。", ["I see a teacher. The teacher is angry.", "I see an teacher. A teacher is angry.", "I see an teacher. The teacher is angry."], "I see a teacher. The teacher is angry.", "teacher 是子音，用 a。再說一次用 The。", { wrong: "I see an teacher. A teacher is angry." }),
          pick("unscramble", "iguana", "一隻綠色的鬣蜥", "排成一句。", "我看到一隻鬣蜥。那隻鬣蜥是綠色的。", ["I see an iguana. The iguana is green.", "I see a iguana. The iguana is green.", "I see an iguana. A iguana is green."], "I see an iguana. The iguana is green.", "iguana 是母音開頭，用 an。再說一次用 The。", { tiles: ["green", "is", "iguana", "The", "iguana", "an", "see", "I"] }),
          star(pick("unscramble", "fish", "一隻大金魚", "排成一句。", "我看到一隻魚。那隻魚很大。", ["I see a fish. The fish is big.", "I see an fish. The fish is big.", "I see a fish. A fish is big."], "I see a fish. The fish is big.", "fish 是子音，第一次用 a。再說一次用 The。", { tiles: ["big", "is", "fish", "The", "fish", "a", "see", "I"] })),
          star(pick("unscramble", "orange", "一顆柳橙", "排成一句。", "我看到一顆柳橙。那顆柳橙很大。", ["I see an orange. The orange is big.", "I see a orange. The orange is big.", "I see an orange. A orange is big."], "I see an orange. The orange is big.", "orange 是母音開頭，用 an。再說一次用 The。", { tiles: ["big", "is", "orange", "The", "orange", "an", "see", "I"] }))
        ]),

      unit(11, "Have / Has", "I have a cat. She has a dog.",
        "I have a cat. She has a dog. They have pets.",
        "I / You / We / They 用 have。He / She / It 和一個人、一隻動物用 has。最後 2 題是挑戰題。",
        [{ say: "have", zh: "我、你、我們、他們" }, { say: "has", zh: "他、她、它" }],
        [
          fill("cat", "一隻貓", "I ___ a cat.", "我有一隻貓。", ["have", "has", "am"], "have", "I have a cat.", "I 後面用 have。"),
          fill("dog", "一隻狗", "She ___ a dog.", "她有一隻狗。", ["have", "has", "is"], "has", "She has a dog.", "She 後面用 has。"),
          fill("pets", "一隻狗和一隻貓", "They ___ pets.", "他們有寵物。", ["have", "has", "are"], "have", "They have pets.", "兩隻動物，They 後面用 have。"),
          fill("cat-bell", "戴著鈴鐺的貓", "The cat ___ a bell.", "那隻貓有一個鈴鐺。", ["have", "has", "is"], "has", "The cat has a bell.", "一隻貓用 has。"),
          fill("oranges", "好幾顆柳橙", "The boy ___ oranges.", "那個男孩有柳橙。", ["have", "has", "is"], "has", "The boy has oranges.", "一個男孩用 has。"),
          fill("fruits", "一碗水果", "Tom and Sam ___ fruits.", "Tom 和 Sam 有水果。", ["have", "has", "are"], "have", "Tom and Sam have fruits.", "兩個人用 have。"),
          fill("doll", "一個洋娃娃", "She ___ a doll.", "她有一個洋娃娃。", ["have", "has", "is"], "has", "She has a doll.", "She 後面用 has。"),
          fill("car", "一輛紅色玩具車", "He ___ a car.", "他有一輛車。", ["have", "has", "is"], "has", "He has a car.", "He 後面用 has。"),
          pick("unscramble", "peaches", "好幾顆桃子", "排成一句。", "我們有桃子。", ["We have peaches.", "We has peaches.", "We are peaches."], "We have peaches.", "We 後面用 have。", { tiles: ["peaches", "have", "We"] }),
          pick("unscramble", "dogs-hats", "兩隻戴帽子的狗", "排成一句。", "那些狗有帽子。", ["The dogs have hats.", "The dogs has hats.", "The dog have hats."], "The dogs have hats.", "兩隻狗用 have。", { tiles: ["hats", "have", "dogs", "The"] }),
          star(pick("unscramble", "kite", "拿著風箏的女孩", "排成一句。", "那個女孩有一個風箏。", ["The girl has a kite.", "The girl have a kite.", "The girl is a kite."], "The girl has a kite.", "一個女孩用 has。", { tiles: ["kite", "a", "has", "girl", "The"] })),
          star(pick("unscramble", "watch", "一隻手錶", "排成一句。", "你有一隻手錶。", ["You have a watch.", "You has a watch.", "You are a watch."], "You have a watch.", "You 後面用 have。", { tiles: ["watch", "a", "have", "You"] }))
        ]),

      unit(12, "Do / Does + Not + Have", "don't have · doesn't have",
        "You don't have a crayon. He doesn't have a dog.",
        "I / You / We / They 用 don't have。He / She / It 用 doesn't have。最後 2 題是挑戰題。",
        [{ say: "don't have", zh: "沒有（多數、我、你）" }, { say: "doesn't have", zh: "沒有（他、她、它）" }],
        [
          fill("boy", "一個在溜滑梯上的男孩", "You ___ a crayon.", "你沒有蠟筆。", ["don't have", "doesn't have", "has"], "don't have", "You don't have a crayon.", "You 後面用 don't have。"),
          fill("cook", "一位廚師", "He ___ a dog.", "他沒有狗。", ["don't have", "doesn't have", "has"], "doesn't have", "He doesn't have a dog.", "He 後面用 doesn't have。"),
          fill("bikes", "兩個戴安全帽騎腳踏車的小孩", "They ___ cookies.", "他們沒有餅乾。", ["don't have", "doesn't have", "have"], "don't have", "They don't have cookies.", "They 後面用 don't have。"),
          fill("girl", "一個沒有拿鉛筆的女孩", "She ___ a pencil.", "她沒有鉛筆。", ["don't have", "doesn't have", "has"], "doesn't have", "She doesn't have a pencil.", "She 後面用 doesn't have。"),
          fill("boy", "一個沒有橡皮擦的男孩", "I ___ an eraser.", "我沒有橡皮擦。", ["don't have", "doesn't have", "has"], "don't have", "I don't have an eraser.", "I 後面用 don't have。eraser 是母音開頭，用 an。"),
          pick("fix", "giraffe", "一隻沒有翅膀的長頸鹿", "改正錯句。", "它沒有翅膀。", ["It doesn't have wings.", "It don't have wings.", "It has wings."], "It doesn't have wings.", "It 後面用 doesn't have。", { wrong: "It have not wings." }),
          pick("fix", "girl", "一個沒有戴太陽眼鏡的女孩", "改正錯句。", "她沒有太陽眼鏡。", ["She doesn't have sunglasses.", "She don't have sunglasses.", "She has sunglasses."], "She doesn't have sunglasses.", "She 後面用 doesn't have。", { wrong: "She don't have sunglasses." }),
          pick("fix", "tadpoles", "水裡的蝌蚪", "改正錯句。", "牠們沒有腳。", ["They don't have legs.", "They doesn't have legs.", "They have legs."], "They don't have legs.", "They 後面用 don't have。蝌蚪還沒有腳。", { wrong: "They aren't have legs." }),
          pick("fix", "boy", "一個男孩", "改正錯句。", "他沒有橡皮擦。", ["He doesn't have an eraser.", "He don't have an eraser.", "He has an eraser."], "He doesn't have an eraser.", "He 後面用 doesn't have。", { wrong: "He not have an eraser." }),
          pick("unscramble", "zebra", "一隻沒有翅膀的斑馬", "排成一句。", "斑馬沒有翅膀。", ["A zebra doesn't have wings.", "A zebra don't have wings.", "A zebra has wings."], "A zebra doesn't have wings.", "一隻斑馬用 doesn't have。", { tiles: ["wings", "have", "doesn't", "zebra", "A"] }),
          star(pick("unscramble", "cat", "一隻沒有戴帽子的貓", "排成一句。", "那隻貓沒有帽子。", ["The cat doesn't have a hat.", "The cat don't have a hat.", "The cat has a hat."], "The cat doesn't have a hat.", "一隻貓用 doesn't have。照片裡沒有帽子。", { tiles: ["hat", "a", "have", "doesn't", "cat", "The"] })),
          star(pick("unscramble", "bikes", "兩個騎腳踏車的小孩", "排成一句。", "我們沒有風箏。", ["We do not have a kite.", "We does not have a kite.", "We do not has a kite."], "We do not have a kite.", "We 後面用 do not have。has 不能接在 do not 後面。", { tiles: ["kite", "a", "have", "not", "do", "We"] }))
        ]),

      unit(13, "Do / Does … Have …?", "Do you have cookies? Yes, they do.",
        "Do you have a pen? Does she have an umbrella? Yes, he does. No, he doesn't.",
        "I / you / we / they 問句用 Do。he / she / it 問句用 Does。答 Yes, they do. 或 No, he doesn't. 最後 2 題是挑戰題。",
        [{ say: "Do", zh: "我、你、我們、他們" }, { say: "Does", zh: "他、她、它" }, { say: "Yes, they do.", zh: "對，他們有" }, { say: "No, he doesn't.", zh: "不，他沒有" }],
        [
          fill("cookies", "餅乾", "___ you have cookies?", "你有餅乾嗎？", ["Do", "Does", "Are"], "Do", "Do you have cookies?", "you 的問句用 Do。"),
          fill("shoes", "一雙鞋子", "___ he have shoes?", "他有鞋子嗎？", ["Do", "Does", "Is"], "Does", "Does he have shoes?", "he 的問句用 Does。後面用 have。"),
          pick("qa", "kite", "拿著風箏的女孩", "Does she have a kite?", "她有風箏嗎？", ["Yes, she does.", "No, she doesn't.", "Yes, she do."], "Yes, she does.", "照片裡她有風箏。She 的肯定回答是 Yes, she does.", {}),
          fill("cats", "兩隻貓", "___ the cats have stripes?", "那些貓有條紋嗎？", ["Do", "Does", "Are"], "Do", "Do the cats have stripes?", "cats 是複數，問句用 Do。"),
          pick("qa", "farmer", "拿著紅蘿蔔的農夫", "Does the farmer have carrots?", "農夫有紅蘿蔔嗎？", ["Yes, he does.", "No, he doesn't.", "Yes, he do."], "Yes, he does.", "照片裡他有紅蘿蔔。he 的肯定回答是 Yes, he does.", {}),
          pick("qa", "bikes", "兩個騎腳踏車的小孩", "Do they have bikes?", "他們有腳踏車嗎？", ["Yes, they do.", "No, they don't.", "Yes, they does."], "Yes, they do.", "照片裡他們有腳踏車。they 的肯定回答是 Yes, they do.", {}),
          pick("qa", "deer", "一隻沒有穿靴子的鹿", "Does the deer have boots?", "那隻鹿有靴子嗎？", ["No, it doesn't.", "Yes, it does.", "No, it don't."], "No, it doesn't.", "照片是一隻鹿，沒有靴子。it 的否定回答是 No, it doesn't.", {}),
          pick("ask", "pen", "一枝筆", "改成問句。", "你有筆嗎？", ["Do you have a pen?", "Does you have a pen?", "Do you has a pen?"], "Do you have a pen?", "you 的問句用 Do。後面用 have。", { source: "You have a pen." }),
          pick("ask", "umbrella", "一把紅傘", "改成問句。", "她有傘嗎？", ["Does she have an umbrella?", "Do she have an umbrella?", "Does she has an umbrella?"], "Does she have an umbrella?", "she 的問句用 Does。後面用 have，不是 has。", { source: "She has an umbrella." }),
          pick("qa", "rabbit", "一隻兔子", "Does he have a rabbit?", "他有兔子嗎？", ["Yes, he does.", "No, he doesn't.", "Yes, he do."], "Yes, he does.", "照片裡有一隻兔子。he 的肯定回答是 Yes, he does.", {}),
          star(pick("qa", "dog", "一隻沒有戴帽子的狗", "Does the dog have a hat?", "那隻狗有帽子嗎？", ["No, it doesn't.", "Yes, it does.", "No, it don't."], "No, it doesn't.", "照片裡的狗沒有帽子。it 的否定回答是 No, it doesn't.", {})),
          star(pick("ask", "ball", "一顆球", "改成問句。", "他們有一顆球嗎？", ["Do they have a ball?", "Does they have a ball?", "Do they has a ball?"], "Do they have a ball?", "they 的問句用 Do。後面用 have。", { source: "They have a ball." }))
        ]),

      unit(14, "Possessives 所有格", "my / mine · their / theirs",
        "It is my ball. It is mine. It is their house. It is its backpack.",
        "後面還有名詞用 my, your, her, his, its, our, their。後面沒有名詞用 mine, yours, hers, his, ours, theirs。最後 2 題是挑戰題。",
        [{ say: "my", zh: "我的（後面有名詞）" }, { say: "mine", zh: "我的（後面沒有名詞）" }, { say: "its", zh: "它的" }, { say: "their", zh: "他們的" }],
        [
          fill("ball", "一顆球", "It is ___ ball.", "它是我的球。", ["my", "mine", "me"], "my", "It is my ball.", "後面還有 ball，用 my，不用 mine。"),
          fill("house", "一棟房子", "It is ___ house.", "它是他們的房子。", ["they", "their", "theirs"], "their", "It is their house.", "後面還有 house，用 their。"),
          fill("school", "一間學校", "It is ___ school.", "它是我們的學校。", ["our", "ours", "we"], "our", "It is our school.", "後面還有 school，用 our。"),
          fill("bird", "一隻鳥", "It is ___ bird.", "它是她的鳥。", ["she", "her", "hers"], "her", "It is her bird.", "後面還有 bird，用 her。"),
          fill("fish", "一隻魚", "It is ___ fish.", "它是他的魚。", ["he", "his", "he's"], "his", "It is his fish.", "後面還有 fish，用 his。"),
          fill("backpack", "一個粉紅色的背包", "It is ___ backpack.", "它是它的背包。", ["its", "it's", "it"], "its", "It is its backpack.", "它的東西用 its。it's 是 it is。"),
          fill("toys", "球、熊和玩具車", "You have toys. They are ___.", "你有玩具。它們是你的。", ["your", "yours", "you"], "yours", "You have toys. They are yours.", "後面沒有名詞，用 yours。"),
          fill("rabbit", "一隻兔子", "He has a rabbit. It is ___.", "他有一隻兔子。它是他的。", ["his", "he", "he's"], "his", "He has a rabbit. It is his.", "後面沒有名詞，用 his。"),
          pick("fix", "book", "一本書", "改正錯句。", "它是我的書。", ["It is my book.", "It is mine book.", "It is me book."], "It is my book.", "後面還有 book，用 my，不用 mine。", { wrong: "It is mine book." }),
          pick("fix", "hat", "一頂帽子", "改正錯句。", "它是它的帽子。", ["It is its hat.", "It is it's hat.", "It is it hat."], "It is its hat.", "它的帽子用 its。it's 是 it is。", { wrong: "It is it hat." }),
          star(pick("unscramble", "doll", "一個洋娃娃", "排成一句。", "這個洋娃娃是她的。", ["The doll is hers.", "The doll is her.", "The doll is she."], "The doll is hers.", "後面沒有名詞，用 hers。", { tiles: ["hers", "is", "doll", "The"] })),
          star(pick("unscramble", "pets", "一隻狗和一隻貓", "排成一句。", "牠們是我們的寵物。", ["They are our pets.", "They are ours pets.", "They are we pets."], "They are our pets.", "後面還有 pets，用 our，不用 ours。", { tiles: ["pets", "our", "are", "They"] }))
        ]),

      unit(15, "Can / Can't", "A turtle can swim. A chicken can't fly.",
        "A turtle can swim. A chicken can't fly. Penguins can't fly.",
        "會做用 can，不會用 can't。後面的動詞用原形，不加 s。最後 2 題是挑戰題。",
        [{ say: "can", zh: "會" }, { say: "can't", zh: "不會" }],
        [
          fill("chicken", "一隻小雞", "A chicken ___ fly.", "小雞不會飛。", ["can", "can't", "doesn't"], "can't", "A chicken can't fly.", "小雞不會飛，用 can't。"),
          fill("turtle", "一隻在水裡的海龜", "A turtle ___ swim.", "烏龜會游泳。", ["can", "can't", "don't"], "can", "A turtle can swim.", "這隻烏龜在游泳，用 can。"),
          fill("dog", "一隻狗", "The dog ___ read.", "那隻狗不會讀。", ["can", "can't", "don't"], "can't", "The dog can't read.", "狗不會讀書，用 can't。"),
          fill("cat", "一隻貓", "The cat ___ write.", "那隻貓不會寫。", ["can", "can't", "doesn't"], "can't", "The cat can't write.", "貓不會寫字，用 can't。"),
          fill("monkeys", "兩隻猴子", "Monkeys ___ fly.", "猴子不會飛。", ["can", "can't", "don't"], "can't", "Monkeys can't fly.", "猴子沒有翅膀，用 can't。"),
          fill("kangaroo", "一隻袋鼠和一隻小袋鼠", "Kangaroos ___ jump.", "袋鼠會跳。", ["can", "can't", "don't"], "can", "Kangaroos can jump.", "袋鼠會跳，用 can。"),
          fill("skate", "一個在溜直排輪的小孩", "John ___ skate.", "John 會溜冰。", ["can", "can't", "doesn't"], "can", "John can skate.", "他正在溜冰，用 can。"),
          fill("sing", "一個在唱歌的小孩", "Tom ___ sing.", "Tom 會唱歌。", ["can", "can't", "don't"], "can", "Tom can sing.", "他正在唱歌，用 can。"),
          pick("unscramble", "penguins", "好幾隻企鵝", "排成一句。", "企鵝不會飛。", ["Penguins can't fly.", "Penguins can fly.", "Penguins don't can fly."], "Penguins can't fly.", "企鵝不會飛。can't 後面直接加 fly。", { tiles: ["fly", "can't", "Penguins"] }),
          pick("unscramble", "dolphins", "兩隻海豚", "排成一句。", "海豚不會走路。", ["Dolphins can't walk.", "Dolphins can walk.", "Dolphins can't walks."], "Dolphins can't walk.", "海豚不會走路。can't 後面用原形 walk。", { tiles: ["walk", "can't", "Dolphins"] }),
          star(pick("unscramble", "bird", "一隻鳥", "排成一句。", "那隻鳥會飛。", ["The bird can fly.", "The bird can flies.", "The bird can't fly."], "The bird can fly.", "鳥會飛。can 後面用原形 fly，不加 s。", { tiles: ["fly", "can", "bird", "The"] })),
          star(pick("unscramble", "pool", "站在游泳池邊的男孩", "排成一句。", "我不會游泳。", ["I cannot swim.", "I cannot swims.", "I can swim."], "I cannot swim.", "他沒有在游泳。cannot 後面用原形 swim。", { tiles: ["swim", "cannot", "I"] }))
        ]),

      unit(16, "Can …?", "Can a frog jump? Yes, it can.",
        "Can she jump? Can a frog jump? Yes, it can. No, it can't.",
        "把句子改成 Can 開頭的問句。會就答 Yes, it can. 不會就答 No, it can't. 最後 2 題是挑戰題。",
        [{ say: "Can", zh: "會不會" }, { say: "Yes, it can.", zh: "對，它會" }, { say: "No, it can't.", zh: "不，它不會" }],
        [
          pick("ask", "jump", "一個正在跳的女孩", "改成問句。", "她會跳嗎？", ["Can she jump?", "Can she jumps?", "Does she jump?"], "Can she jump?", "問會不會，用 Can。後面用原形 jump。", { source: "She can jump." }),
          pick("ask", "run", "一個正在跑的男孩", "改成問句。", "他會跑嗎？", ["Can he run?", "Can he runs?", "Does he run?"], "Can he run?", "問會不會，用 Can。後面用原形 run。", { source: "He can run." }),
          pick("qa", "kangaroo", "兩隻袋鼠", "Can kangaroos fly?", "袋鼠會飛嗎？", ["No, they can't.", "Yes, they can.", "No, they don't."], "No, they can't.", "袋鼠不會飛。they 的否定回答是 No, they can't.", {}),
          pick("qa", "horse", "一匹正在跑的馬", "Can a horse run?", "馬會跑嗎？", ["Yes, it can.", "No, it can't.", "Yes, it does."], "Yes, it can.", "這匹馬正在跑。it 的肯定回答是 Yes, it can.", {}),
          pick("qa", "frog", "一隻綠色的青蛙", "Can a frog jump?", "青蛙會跳嗎？", ["Yes, it can.", "No, it can't.", "Yes, it does."], "Yes, it can.", "青蛙會跳。it 的肯定回答是 Yes, it can.", {}),
          pick("qa", "bird", "一隻鳥", "Can a bird fly?", "鳥會飛嗎？", ["Yes, it can.", "No, it can't.", "Yes, it does."], "Yes, it can.", "鳥會飛。it 的肯定回答是 Yes, it can.", {}),
          pick("qa", "snake", "一條蛇", "Can a snake jump?", "蛇會跳嗎？", ["No, it can't.", "Yes, it can.", "No, it doesn't."], "No, it can't.", "蛇不會跳。it 的否定回答是 No, it can't.", {}),
          pick("ask", "turtle", "一隻海龜", "改成問句。", "海龜會游泳嗎？", ["Can a turtle swim?", "Can a turtle swims?", "Do a turtle swim?"], "Can a turtle swim?", "問會不會，用 Can。後面用原形 swim。", { source: "A turtle can swim." }),
          pick("ask", "skate", "一個在溜冰的小孩", "改成問句。", "我會溜冰嗎？", ["Can I skate?", "Can I skates?", "Do I skate?"], "Can I skate?", "問會不會，用 Can。後面用原形 skate。", { source: "I can skate." }),
          pick("ask", "rabbits", "兩隻兔子", "改成問句。", "兔子會跳嗎？", ["Can rabbits hop?", "Can rabbits hops?", "Do rabbits hop?"], "Can rabbits hop?", "問會不會，用 Can。後面用原形 hop。", { source: "Rabbits can hop." }),
          star(pick("qa", "dog", "一隻狗", "Can a dog read?", "狗會讀嗎？", ["No, it can't.", "Yes, it can.", "No, it doesn't."], "No, it can't.", "狗不會讀書。it 的否定回答是 No, it can't.", {})),
          star(pick("ask", "cat", "一隻貓", "改成問句。", "那隻貓會走路嗎？", ["Can the cat walk?", "Can the cat walks?", "Does the cat walk?"], "Can the cat walk?", "問會不會，用 Can。後面用原形 walk。", { source: "The cat can walk." }))
        ]),

      unit("F", "期末總複習", "Unit 9–16",
        "I see a boy. The boy is sad. Can a turtle run?",
        "這 12 題把 Unit 9 到 16 混在一起。題型和期末考一樣：選字、選句子、改正錯句、回答。最後 2 題是挑戰題。",
        [{ say: "a", zh: "一個" }, { say: "the", zh: "那個" }, { say: "has", zh: "有" }, { say: "Can", zh: "會不會" }, { say: "mine", zh: "我的" }],
        [
          pick("unscramble", "sad-boy", "一個有點傷心的男孩", "選出正確的句子。", "我看到一個男孩。那個男孩很傷心。", ["I see a boy. The boy is sad.", "I see an boy. A boy is sad.", "I see a boy. A boy is sad."], "I see a boy. The boy is sad.", "boy 是子音，用 a。再說一次用 The。", { tiles: ["sad", "is", "boy", "The", "boy", "a", "see", "I"] }),
          pick("unscramble", "owl", "一隻白色的貓頭鷹", "選出正確的句子。", "我看到一隻貓頭鷹。那隻貓頭鷹是白色的。", ["I see an owl. The owl is white.", "I see a owl. A owl is white.", "I see an owl. A owl is white."], "I see an owl. The owl is white.", "owl 是母音開頭，用 an。再說一次用 The。", { tiles: ["white", "is", "owl", "The", "owl", "an", "see", "I"] }),
          fill("peaches", "好幾顆桃子", "She ___ peaches.", "她有桃子。", ["have", "has", "is"], "has", "She has peaches.", "She 後面用 has。"),
          fill("boy", "一個沒有傘的男孩", "He ___ an umbrella.", "他沒有傘。", ["doesn't have", "don't have", "have not"], "doesn't have", "He doesn't have an umbrella.", "He 後面用 doesn't have。"),
          fill("carrots", "紅蘿蔔", "___ they have carrots?", "他們有紅蘿蔔嗎？", ["Do", "Does", "Are"], "Do", "Do they have carrots?", "they 的問句用 Do。"),
          fill("school", "一間學校", "It is ___ school.", "它是我們的學校。", ["our", "ours", "we"], "our", "It is our school.", "後面還有 school，用 our。"),
          fill("phone", "一支手機", "I have a phone. The phone is ___.", "我有一支手機。那支手機是我的。", ["my", "mine", "me"], "mine", "I have a phone. The phone is mine.", "後面沒有名詞，用 mine。"),
          fill("chickens", "三隻雞", "Chickens can't ___.", "雞不會飛。", ["fly", "flies", "flying"], "fly", "Chickens can't fly.", "can't 後面用原形 fly，不加 s。"),
          fill("turtle", "一隻海龜", "___ a turtle run?", "海龜會跑嗎？", ["Can", "Are", "Is"], "Can", "Can a turtle run?", "問會不會，用 Can。"),
          pick("fix", "house", "一棟大房子", "改正錯句。", "我看到一棟房子。那棟房子很大。", ["I see a house. The house is big.", "I see an house. The house is big.", "I see a house. A house is big."], "I see a house. The house is big.", "house 是子音，用 a。再說一次用 The。", { wrong: "I see a house. A house is big." }),
          star(pick("unscramble", "cat", "一隻貓", "排成一句。", "那隻貓是她的。", ["The cat is hers.", "The cat is her.", "The cat is she."], "The cat is hers.", "後面沒有名詞，用 hers。", { tiles: ["hers", "is", "cat", "The"] })),
          star(pick("qa", "dolphins", "兩隻海豚", "Can dolphins walk?", "海豚會走路嗎？", ["No, they can't.", "Yes, they can.", "No, they don't."], "No, they can't.", "海豚不會走路。they 的否定回答是 No, they can't.", {}))
        ])
    ]
  };
})(typeof globalThis === "undefined" ? this : globalThis);
