// 三个游戏共用的表情包。图片是单独的文件（stk-名字.png 等），浏览器会缓存，不用每次重新下载。
// 想加新表情包：把图片放进仓库，再在下面加一行 { id, zh, en, src }
window.STICKERS = [
  {"id":"think","zh":"思考","en":"Thinking","src":"stk-think.png"},
  {"id":"king","zh":"嘿嘿","en":"Heh heh","src":"stk-king.png"},
  {"id":"up","zh":"赞","en":"Thumbs up","src":"stk-up.png"},
  {"id":"down","zh":"踩","en":"Thumbs down","src":"stk-down.png"},
  {"id":"cat","zh":"哈哈哈","en":"LOL","src":"stk-cat.png"},
  {"id":"smirk","zh":"坏笑","en":"Sly grin","src":"stk-smirk.png"},
  {"id":"panda_girl","zh":"乖巧","en":"Innocent","src":"stk-panda_girl.png"},
  {"id":"eyes","zh":"惊呆了","en":"Jaw drop","src":"stk-eyes.png"},
  {"id":"point","zh":"就是你","en":"You!","src":"stk-point.png"}
];
