# 圖片與聲音來源

這個資料夾沒有使用受版權保護的角色圖。

## 吉祥物

「小蜜」和「小芽」是 `game.js` 裡手繪的原創 SVG。家長可以用「⚙ 換角色圖」從自己的裝置選照片，照片只存在這台裝置的 localStorage，不會上傳。

## 圖片

單字和題目圖片重用 [vocab-u1-16/images/](../vocab-u1-16/images/) 裡為本站做的兒童單字圖。畫面上用 `object-fit: contain`，不會裁切。沒有圖的考卷字只顯示英文大字。

## 聲音

單字發音優先重用 [vocab-u1-16/audio/](../vocab-u1-16/audio/) 的 **en-US-JennyNeural** MP3。考卷新增單字與句子放在 `audio/`，同樣用 Microsoft Edge 神經語音 **en-US-JennyNeural** 預先產生。瀏覽器無法播放檔案時，改用 `speechSynthesis`（en-US）。
