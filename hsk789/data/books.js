/* Danh mục sách. Thêm bài: thêm 1 dòng vào lessons + file data/<sách>/<bài>.js
   audio: true = bài đã có file giọng 晓晓 trong audio/<sách>/<bài>/ (không có → dùng giọng máy) */
READER.books = [
  {
    id: "thoidai2",
    title: "时代——高级汉语报刊阅读教程（下册）",
    short: "时代 · 报刊阅读（下）",
    lessons: [
      { id: "bai01", no: 1,  unit: "人际篇",     title: "代际沟通",       file: "data/thoidai2/bai01.js", audio: true },
      { id: "bai02", no: 2,  unit: "人际篇",     title: "社会交往", file: "data/thoidai2/bai02.js" },
      { id: "bai03", no: 3,  unit: "人际篇",     title: "跨文化交际", file: "data/thoidai2/bai03.js" },
      { id: "ur1",   no: 0,  unit: "人际篇",     title: "单元复习一", file: "data/thoidai2/ur1.js" },
      { id: "bai04", no: 4,  unit: "体育娱乐篇", title: "电影", file: "data/thoidai2/bai04.js" },
      { id: "bai05", no: 5,  unit: "体育娱乐篇", title: "体育", file: "data/thoidai2/bai05.js" },
      { id: "bai06", no: 6,  unit: "体育娱乐篇", title: "电视娱乐节目", file: "data/thoidai2/bai06.js" },
      { id: "ur2",   no: 0,  unit: "体育娱乐篇", title: "单元复习二", file: "data/thoidai2/ur2.js" },
      { id: "bai07", no: 7,  unit: "教育篇",     title: "家庭教育", file: "data/thoidai2/bai07.js" },
      { id: "bai08", no: 8,  unit: "教育篇",     title: "学校教育", file: "data/thoidai2/bai08.js" },
      { id: "bai09", no: 9,  unit: "教育篇",     title: "教育国际化", file: "data/thoidai2/bai09.js" },
      { id: "ur3",   no: 0,  unit: "教育篇",     title: "单元复习三", file: "data/thoidai2/ur3.js" },
      { id: "bai10", no: 10, unit: "非传统安全篇", title: "食品安全", file: "data/thoidai2/bai10.js" },
      { id: "bai11", no: 11, unit: "非传统安全篇", title: "信息安全", file: "data/thoidai2/bai11.js" },
      { id: "bai12", no: 12, unit: "非传统安全篇", title: "其他非传统安全因素", file: "data/thoidai2/bai12.js" },
      { id: "ur4",   no: 0,  unit: "非传统安全篇", title: "单元复习四", file: "data/thoidai2/ur4.js" }
    ]
  },
  {
    id: "hsk6a", title: "HSK标准教程 6（上）· Giáo trình", short: "HSK6 上 · Giáo trình",
    lessons: [
      { id: "gk01", no: 1, unit: "生活点滴", title: "孩子给我们的启示", file: "data/hsk6a/gk01.js" },
      { id: "gk02", no: 2, unit: "生活点滴", title: "父母之爱", file: "data/hsk6a/gk02.js" },
      { id: "gk03", no: 3, unit: "生活点滴", title: "一盒月饼", file: "data/hsk6a/gk03.js" },
      { id: "gk04", no: 4, unit: "生活点滴", title: "完美的胜利", file: "data/hsk6a/gk04.js" },
      { id: "gk05", no: 5, unit: "不甘平庸", title: "学一门外语需要理由吗？", file: "data/hsk6a/gk05.js" },
      { id: "gk06", no: 6, unit: "不甘平庸", title: "当好职场插班生", file: "data/hsk6a/gk06.js" },
      { id: "gk07", no: 7, unit: "不甘平庸", title: "我的人生我做主", file: "data/hsk6a/gk07.js" },
      { id: "gk08", no: 8, unit: "不甘平庸", title: "遇见原来的我", file: "data/hsk6a/gk08.js" },
      { id: "gk09", no: 9, unit: "多彩社会", title: "不用手机的日子", file: "data/hsk6a/gk09.js" },
      { id: "gk10", no: 10, unit: "多彩社会", title: "全球化视野中的中国饮食", file: "data/hsk6a/gk10.js" },
      { id: "gk11", no: 11, unit: "多彩社会", title: "我不在时，猫在干什么？", file: "data/hsk6a/gk11.js" },
      { id: "gk12", no: 12, unit: "多彩社会", title: "我们都爱白噪音", file: "data/hsk6a/gk12.js" },
      { id: "gk13", no: 13, unit: "走遍天下", title: "从旅游指南看世事变迁", file: "data/hsk6a/gk13.js" },
      { id: "gk14", no: 14, unit: "走遍天下", title: "背着电饭锅拍北极", file: "data/hsk6a/gk14.js" },
      { id: "gk15", no: 15, unit: "走遍天下", title: "山脉上的雕刻", file: "data/hsk6a/gk15.js" },
      { id: "gk16", no: 16, unit: "走遍天下", title: "徐健和他的野生动物摄影师们", file: "data/hsk6a/gk16.js" },
      { id: "gk17", no: 17, unit: "美丽家园", title: "小动物眼中的慢世界", file: "data/hsk6a/gk17.js" },
      { id: "gk18", no: 18, unit: "美丽家园", title: "神奇的丝瓜", file: "data/hsk6a/gk18.js" },
      { id: "gk19", no: 19, unit: "美丽家园", title: "无阳光的深海世界", file: "data/hsk6a/gk19.js" },
      { id: "gk20", no: 20, unit: "美丽家园", title: "金鸡窝", file: "data/hsk6a/gk20.js" }
    ]
  },
  {
    id: "hsk6a-bt", title: "HSK标准教程 6（上）练习册 · Sách bài tập", short: "HSK6 上 · Bài tập",
    lessons: [
      { id: "bt01", no: 1, unit: "生活点滴", title: "孩子给我们的启示", file: "data/hsk6a/bt01.js" },
      { id: "bt02", no: 2, unit: "生活点滴", title: "父母之爱", file: "data/hsk6a/bt02.js" },
      { id: "bt03", no: 3, unit: "生活点滴", title: "一盒月饼", file: "data/hsk6a/bt03.js" },
      { id: "bt04", no: 4, unit: "生活点滴", title: "完美的胜利", file: "data/hsk6a/bt04.js" },
      { id: "bt05", no: 5, unit: "不甘平庸", title: "学一门外语需要理由吗？", file: "data/hsk6a/bt05.js" },
      { id: "bt06", no: 6, unit: "不甘平庸", title: "当好职场插班生", file: "data/hsk6a/bt06.js" },
      { id: "bt07", no: 7, unit: "不甘平庸", title: "我的人生我做主", file: "data/hsk6a/bt07.js" },
      { id: "bt08", no: 8, unit: "不甘平庸", title: "遇见原来的我", file: "data/hsk6a/bt08.js" },
      { id: "bt09", no: 9, unit: "多彩社会", title: "不用手机的日子", file: "data/hsk6a/bt09.js" },
      { id: "bt10", no: 10, unit: "多彩社会", title: "全球化视野中的中国饮食", file: "data/hsk6a/bt10.js" },
      { id: "bt11", no: 11, unit: "多彩社会", title: "我不在时，猫在干什么？", file: "data/hsk6a/bt11.js" },
      { id: "bt12", no: 12, unit: "多彩社会", title: "我们都爱白噪音", file: "data/hsk6a/bt12.js" },
      { id: "bt13", no: 13, unit: "走遍天下", title: "从旅游指南看世事变迁", file: "data/hsk6a/bt13.js" },
      { id: "bt14", no: 14, unit: "走遍天下", title: "背着电饭锅拍北极", file: "data/hsk6a/bt14.js" },
      { id: "bt15", no: 15, unit: "走遍天下", title: "山脉上的雕刻", file: "data/hsk6a/bt15.js" },
      { id: "bt16", no: 16, unit: "走遍天下", title: "徐健和他的野生动物摄影师们", file: "data/hsk6a/bt16.js" },
      { id: "bt17", no: 17, unit: "美丽家园", title: "小动物眼中的慢世界", file: "data/hsk6a/bt17.js" },
      { id: "bt18", no: 18, unit: "美丽家园", title: "神奇的丝瓜", file: "data/hsk6a/bt18.js" },
      { id: "bt19", no: 19, unit: "美丽家园", title: "无阳光的深海世界", file: "data/hsk6a/bt19.js" },
      { id: "bt20", no: 20, unit: "美丽家园", title: "金鸡窝", file: "data/hsk6a/bt20.js" }
    ]
  },
  { id: "xiezuo1", title: "留学生中高级汉语写作教程（上册）", short: "写作教程（上）", lessons: [] },
  { id: "xiezuo2", title: "留学生中高级汉语写作教程（下册）", short: "写作教程（下）", lessons: [] }
];
