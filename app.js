'use strict';
const ART = {avatars:{
  kid:'./art/ui-avatar-kid.jpg',
  dad:'./art/ui-avatar-dad.jpg',
  mom:'./art/ui-avatar-mom.jpg'
}};
const taskArtwork = [
  ['✏️','铅笔','./art/word-pencil.jpg'],
  ['📚','书本','./art/ui-nav-reading.jpg'],
  ['📝','写作','./art/word-pencil.jpg'],
  ['📒','练习本','./art/ui-notebook.jpg'],
  ['🥛','奶瓶','./art/word-milk.jpg'],
  ['🍚','餐碗','./art/ui-nav-meals.jpg'],
  ['🎒','书包','./art/word-backpack.jpg'],
  ['🌙','月亮','./art/word-moon.jpg'],
  ['⭐','星星','./art/ui-star.jpg'],
  ['🎨','画画','./art/ui-palette.jpg'],
  ['🏃','运动','./art/ui-shoe.jpg'],
  ['🔬','科学','./art/ui-microscope.jpg'],
  ['🧩','拼图','./art/ui-puzzle.jpg'],
  ['😴','休息','./art/ui-bed.jpg'],
  ['🏸','羽毛球','./art/ui-shuttle.jpg'],
  ['🚗','小汽车','./art/ui-car.jpg'],
  ['💬','聊天','./art/ui-chat.jpg'],
  ['🔢','数学','./art/ui-blocks.jpg'],
  ['📖','故事书','./art/ui-nav-reading.jpg'],
  ['🎲','桌游','./art/ui-dice.jpg'],
  ['🪁','风筝','./art/ui-kite.jpg'],
  ['🐸','青蛙','./art/ui-frog.jpg'],
  ['🎁','礼物','./art/ui-gift.jpg']
];
const artworkBySymbol = new Map(taskArtwork.map(([symbol,,url])=>[symbol,url]));
const tasks = [
  ['snack','🥛','放学后加餐','牛肉干、腰果、牛奶',0,0],
  ['study-1','✏️','第一轮作业','专注 20 分钟 · 休息 5 分钟',20,5],
  ['dinner','🍚','19:00 准时吃饭','晚餐 30 分钟',30,0],
  ['study-2','📝','第二轮作业','专注 20 分钟 · 休息 5 分钟',20,5],
  ['bag','🎒','三件套','餐具盒、水杯、清理桌面',0,0],
  ['sign','📒','20:30 幻彩星集签名','记得请家长签名',0,0],
  ['read','📚','睡前阅读','读自己喜欢的书，15 分钟',15,0],
  ['bed','🌙','21:00 洗澡、刷牙、睡觉','准备好就可以休息啦',0,0]
].map(([id, icon, name, note, minutes, rest]) => ({id,icon,name,note,minutes,rest,points:1}));
const rewards = [
  {id:'book',name:'挑一本睡前故事',cost:5,icon:'📖'},
  {id:'game',name:'选一个家庭桌游',cost:10,icon:'🎲'},
  {id:'outing',name:'选一个周末家庭活动',cost:20,icon:'🪁'}
];
const planNames = {school:'周一至周四',friday:'周五',saturday:'周六',sunday:'周日'};
const buildPlan = rows => rows.map(([id,icon,name,note='',minutes=0,rest=0]) =>
  ({id,icon,name,note,minutes,rest,points:1}));
const weekendPlans = {
  friday:buildPlan([
    ['fri-dinner','🍚','吃饭','30 分钟',30],
    ['fri-science','🔬','科学班'],
    ['fri-bed','🌙','21:00 洗漱睡觉']
  ]),
  saturday:buildPlan([
    ['sat-work1','✏️','第一轮作业','专注 20 分钟 · 休息 5 分钟',20,5],
    ['sat-think','🧩','思维班'],
    ['sat-nap','😴','午休','1 小时',60],
    ['sat-work2','📝','第二轮作业','专注 20 分钟 · 休息 5 分钟',20,5],
    ['sat-play','🏸','羽毛球'],
    ['sat-read','📚','睡前阅读'],
    ['sat-bed','🌙','21:00 洗漱睡觉']
  ]),
  sunday:buildPlan([
    ['sun-work','✏️','作业','专注 20 分钟 · 休息 5 分钟',20,5],
    ['sun-out','🚗','出门游玩'],
    ['sun-nap','😴','午休','1 小时',60],
    ['sun-think','🧩','日积月累（思维）'],
    ['sun-science','🔬','日积月累（科学）'],
    ['sun-english','💬','跟爸爸学英语'],
    ['sun-bag','🎒','三件套','餐具盒、水杯、清理桌面'],
    ['sun-sign','📒','20:30 星集签名','记得请家长签名'],
    ['sun-bed','🌙','21:00 洗漱睡觉']
  ])
};
const familyReward = {id:'family-scratch',name:'呱呱乐',cost:30,icon:'🐸',currency:'family'};
// 每题：[句子(□为空格), 答案(多个符号用空格分隔), 干扰项, 讲解, 难度等级]
const questions = [
  // 基础 · 中文标点
  ['你准备好了吗□','？',['。','！','，'],'句子在发问，末尾用问号。',1],
  ['哇，这棵树真高啊□','！',['。','？','，'],'语气强烈，表达惊叹，用感叹号。',1],
  ['我把书轻轻放回书架□','。',['？','！','、'],'平静地说完一件事，末尾用句号。',1],
  ['书包里有铅笔□橡皮和尺子。','、',['，','；','：'],'短小的并列词语之间用顿号。',1],
  ['早上起床后□我先把被子叠好。','，',['、','：','。'],'一句话里短暂停顿，用逗号。',1],
  ['老师说□“请把书翻到第十二页。”','：',['，','；','、'],'提示后面是说话内容，用冒号。',1],
  ['我最喜欢读□草房子□。','《 》',['“ ”','（ ）','［ ］'],'书名要用书名号。',1],
  ['小猫（刚满一岁□在窗边打盹。','）',['》','”','。'],'左括号和右括号要成对使用。',1],
  ['妈妈拿出三样东西□钥匙、雨伞和纸巾。','：',['、','。','？'],'后面要列出是哪三样东西，前面用冒号。',1],
  ['“救命啊□”小动物们赶紧跑过来。','！',['。','？','、'],'这句话在急切呼喊，用感叹号。',1],
  ['小猴子在树上跳来跳去□样子真可爱。','，',['。','；','、'],'句子中间的短停顿用逗号。',1],
  ['今天是星期一□不是星期二。','，',['。','、','：'],'前后意思转折，中间用逗号。',1],
  ['请你帮我拿一下书包□','。',['？','！','，'],'这是请求的陈述句，用句号更合适。',1],
  ['花园里有玫瑰□月季和牡丹。','、',['，','；','：'],'并列的词语之间用顿号。',1],
  ['奶奶问□“你吃饭了吗？”','：',['，','；','。'],'引出说话内容前用冒号。',1],
  ['“再见□”同学们挥着手说。','！',['。','？','，'],'告别时语气强烈，用感叹号。',1],
  // 进阶 · 中文标点
  ['“我知道了，”小鹿说□“我们明天再来。”','，',['：','。','；'],'说话人在两段话的中间，“说”后面通常用逗号。',2],
  ['池塘里的青蛙“呱□”地叫了一声，声音拖得很长。','——',['……','，','。'],'破折号可以表示声音拖长。',2],
  ['篮子里有苹果、香蕉、梨□还有好几种没写出来。','……',['——','？','！'],'还有内容没有一一列出，可以用省略号。',2],
  ['有的同学在画画□有的同学在看书。两部分你想分开得更清楚。','；',['、','：','？'],'分号可以把并列的两部分分隔开，停顿比逗号长。',2],
  ['小狐狸悄悄问：“小兔在家吗□”','？',['。','！','，'],'引号里的话是一个问题，问号放在后引号前。',2],
  ['小熊说：□我可以帮你。□','“ ”',['《 》','（ ）','［ ］'],'原样写出说的话，用引号，且成对出现。',2],
  ['他愣了一下□说□“我马上就来。”','， ：',['： ，','； ，','， ，'],'“说”前面用逗号停顿，后面引出原话用冒号。',3],
  ['我最爱的两本书是□西游记□和□水浒传□。','《 》 《 》',['“ ” “ ”','（ ） （ ）','〈 〉 〈 〉'],'两本书名各自用一对书名号。',3],
  ['她轻声唱着□“星星点灯□照亮我的家门……”','， ……',['： ，','， ，','； ——'],'引出歌词用逗号，歌词省略部分用省略号。',3],
  ['这场比赛□我们赢定了□','—— ！',['…… 。','： ？','， 。'],'破折号表示语气停顿转折，末尾用感叹号表达信心。',3],
  // 基础 · 英文标点
  ['I like apples□ bananas and pears□',', .',[', ,','; .','、 .'],'英文列举项之间也用英文逗号，句末用英文句号。',1],
  ['Where do you live□','?',['.','!',','],'英文问句末尾用问号。',1],
  ['What a nice day□','!',['.','?',','],'英文感叹句末尾用感叹号。',1],
  ['My name is Lily□','.',['?','!',','],'英文陈述句末尾用句号。',1],
  // 进阶 · 英文标点
  ['It□s a sunny day.',"'",['"','’','`'],'英文缩写 It is = It\'s，撇号代替省略的字母。',2],
  ['This is Tom□book.','\'s',["s'",'s”','s`'],'有生命名词的所有格，用撇号加 s。',2],
  ['He said□"I will come tomorrow."',',',[';',':','.'],'英文中“他说”后面用逗号引出原话。',2],
  ['"I am fine□" she said□"Thank you."',', ,',['. .','; ;',', .'],'直接引语被“某人说”分开时，两处都用逗号。',3],
  ['I have three things□a pen□a book and a bag.',': ,',['; ;',', ,',': ;'],'引出列举用冒号，列举项之间用逗号。',3],
  ['We waited for hours□nobody came.',',',['.',';','?'],'英文中用逗号连接前后有转折关系的分句。',2],
  ['She asked□"Where is my cat□"',': ?',[', .','; ?',': .'],'引出问题用冒号，引号内的问句末尾用问号。',3],
  ['Wow□That is amazing□',', !',['. ?','; .',', ?'],'英文句首感叹词后用逗号，感叹句末尾用感叹号。',2]
];

// 看图题沿用已有词的得星编号。新词从原题库编号之后开始。
const englishQuestions = [
  ['□','apple',['peach','pear','banana'],'apple 的意思是「苹果」。',1,'./art/word-apple.jpg',0,'苹果','圆圆的红色水果，顶上有一片绿叶'],
  ['□','cat',['dog','rabbit','fox'],'cat 的意思是「小猫」。',1,'./art/word-cat.jpg',1,'小猫','尖耳朵、长胡须、橘白相间的小动物'],
  ['□','book',['bag','box','desk'],'book 的意思是「书」。',1,'./art/word-book.jpg',2,'书','蓝色硬封面，里面有很多张纸'],
  ['□','water',['milk','juice','tea'],'water 的意思是「水」。',1,'./art/word-water.jpg',3,'水','透明杯里的清澈液体'],
  ['□','sun',['moon','star','cloud'],'sun 的意思是「太阳」。',1,'./art/word-sun.jpg',7,'太阳','天空中一颗金黄色的圆球，向四周发光'],
  ['□','dog',['cat','duck','pig'],'dog 的意思是「小狗」。',1,'./art/word-dog.jpg',10,'小狗','垂着耳朵、吐着舌头的棕色小动物'],
  ['□','milk',['water','juice','tea'],'milk 的意思是「牛奶」。',1,'./art/word-milk.jpg',11,'牛奶','玻璃瓶里的白色饮品'],
  ['□','school',['home','shop','park'],'school 的意思是「学校」。',1,'./art/word-school.jpg',5,'学校','孩子们上课的地方，图中是带钟的黄色建筑'],
  ['□','run',['walk','jump','swim'],'run 的意思是「跑步」。',2,'./art/word-run.jpg',21,'跑步','一个孩子摆动双臂，迈大步向前冲'],
  ['□','jump',['run','walk','sit'],'jump 的意思是「跳跃」。',2,'./art/word-jump.jpg',32,'跳跃','一个孩子举起双臂，双脚离开地面'],
  ['□','read',['write','draw','sing'],'read 的意思是「阅读」。',2,'./art/word-read.jpg',33,'阅读','一个孩子坐在长椅上，专心看摊开的书'],
  ['□','swim',['run','jump','dance'],'swim 的意思是「游泳」。',2,'./art/word-swim.jpg',34,'游泳','一个孩子在水里划动手臂向前'],
  ['□','umbrella',['sail','kite','hat'],'umbrella 的意思是「雨伞」。',3,'./art/word-umbrella.jpg',35,'雨伞','一块撑开遮雨的红布，下方有弯钩手柄'],
  ['□','lighthouse',['cottage','bridge','windmill'],'lighthouse 的意思是「灯塔」。',3,'./art/word-lighthouse.jpg',36,'灯塔','海边的红白高塔，顶上亮着给船指路的灯'],
  ['□','shell',['stone','leaf','feather'],'shell 的意思是「贝壳」。',3,'./art/word-shell.jpg',37,'贝壳','海边捡到的扇形小物件，上面有一条条纹路'],
  ['□','seagull',['duck','penguin','crab'],'seagull 的意思是「海鸥」。',3,'./art/word-seagull.jpg',38,'海鸥','在海边飞翔的白鸟，翅尖黑色，嘴是黄色'],
  ["□","banana",["pear","apple","carrot"],"banana 的意思是「香蕉」。",1,"./art/word-banana.jpg",39,"香蕉","一根弯弯的黄色水果"],
  ["□","pencil",["pen","crayon","ruler"],"pencil 的意思是「铅笔」。",1,"./art/word-pencil.jpg",40,"铅笔","一支细长的书写工具，一端细尖，一端带橡皮"],
  ["□","backpack",["hat","shirt","box"],"backpack 的意思是「双肩书包」。",1,"./art/word-backpack.jpg",41,"双肩书包","一个红色袋子，有两条背带"],
  ["□","hat",["shoe","scarf","glove"],"hat 的意思是「帽子」。",1,"./art/word-hat.jpg",42,"帽子","戴在头上遮阳的棕色物件"],
  ["□","leaf",["flower","grass","branch"],"leaf 的意思是「叶子」。",1,"./art/word-leaf.jpg",43,"叶子","绿色的扁平植物部分，上面有细纹"],
  ["□","flower",["leaf","tree","seed"],"flower 的意思是「花」。",1,"./art/word-flower.jpg",44,"花","黄色花瓣围着花心，下面有绿色细茎"],
  ["□","fish",["bird","crab","frog"],"fish 的意思是「鱼」。",1,"./art/word-fish.jpg",45,"鱼","红色水中动物，长有鳍和尾巴"],
  ["□","bird",["fish","butterfly","rabbit"],"bird 的意思是「鸟」。",1,"./art/word-bird.jpg",46,"鸟","有翅膀、羽毛和尖嘴的蓝色小动物"],
  ["□","ball",["box","kite","drum"],"ball 的意思是「球」。",1,"./art/word-ball.jpg",47,"球","带有黑白图案、能踢能滚的圆形玩具"],
  ["□","carrot",["pear","banana","tomato"],"carrot 的意思是「胡萝卜」。",1,"./art/word-carrot.jpg",48,"胡萝卜","橙色长根，顶上长着绿色叶子"],
  ["□","tomato",["carrot","pear","banana"],"tomato 的意思是「番茄」。",1,"./art/word-tomato.jpg",49,"番茄","皮是红色的圆形蔬果，顶部有绿色小蒂"],
  ["□","pear",["tomato","apple","carrot"],"pear 的意思是「梨」。",1,"./art/word-pear.jpg",50,"梨","底部圆、顶部窄的水果，表皮偏黄绿"],
  ["□","butterfly",["bird","bee","fish"],"butterfly 的意思是「蝴蝶」。",1,"./art/word-butterfly.jpg",51,"蝴蝶","一只两侧翅膀色彩鲜艳的小昆虫"],
  ["□","crab",["turtle","fish","frog"],"crab 的意思是「螃蟹」。",1,"./art/word-crab.jpg",52,"螃蟹","一只红色海边动物，前面有两把大钳子"],
  ["□","train",["bus","boat","truck"],"train 的意思是「火车」。",1,"./art/word-train.jpg",53,"火车","有轮子和烟囱的红色车头，沿铁轨行驶"],
  ["□","boat",["train","bus","plane"],"boat 的意思是「小船」。",1,"./art/word-boat.jpg",54,"小船","一艘橙色的小木制水上交通工具"],
  ["□","walk",["jump","swim","sleep"],"walk 的意思是「走路」。",2,"./art/word-walk.jpg",55,"走路","孩子一步一步地向前移动"],
  ["□","dance",["walk","read","swim"],"dance 的意思是「跳舞」。",2,"./art/word-dance.jpg",56,"跳舞","孩子跟着音乐摆动身体，双手举高"],
  ["□","sleep",["eat","read","jump"],"sleep 的意思是「睡觉」。",2,"./art/word-sleep.jpg",57,"睡觉","孩子躺在床上，闭着眼睛"],
  ["□","eat",["drink","run","draw"],"eat 的意思是「吃东西」。",2,"./art/word-eat.jpg",58,"吃东西","孩子用勺子把碗里的食物送向嘴边"],
  ["□","drink",["eat","sleep","write"],"drink 的意思是「喝」。",2,"./art/word-drink.jpg",59,"喝","孩子把杯子举到嘴边"],
  ["□","write",["read","drink","clap"],"write 的意思是「写字」。",2,"./art/word-write.jpg",60,"写字","孩子拿铅笔在有横线的本子上写字"],
  ["□","draw",["sing","kick","drink"],"draw 的意思是「画画」。",2,"./art/word-draw.jpg",61,"画画","孩子用蜡笔在纸上画出一个红色花朵"],
  ["□","sing",["draw","sleep","cycle"],"sing 的意思是「唱歌」。",2,"./art/word-sing.jpg",62,"唱歌","孩子对着麦克风，张嘴发出带旋律的声音"],
  ["□","kick",["catch","draw","climb"],"kick 的意思是「踢」。",2,"./art/word-kick.jpg",63,"踢","孩子抬脚用力碰足球"],
  ["□","catch",["kick","brush","wave"],"catch 的意思是「接住」。",2,"./art/word-catch.jpg",64,"接住","孩子伸出双手接球"],
  ["□","cycle",["walk","climb","swim"],"cycle 的意思是「骑自行车」。",2,"./art/word-cycle.jpg",65,"骑自行车","孩子坐在两个轮子的车上踩踏板"],
  ["□","climb",["sleep","dance","cycle"],"climb 的意思是「攀爬」。",2,"./art/word-climb.jpg",66,"攀爬","孩子手脚并用，沿梯子往上移动"],
  ["□","wave",["clap","kick","drink"],"wave 的意思是「挥手」。",2,"./art/word-wave.jpg",67,"挥手","孩子举起一只手向另一边示意再见"],
  ["□","clap",["wave","catch","eat"],"clap 的意思是「拍手」。",2,"./art/word-clap.jpg",68,"拍手","孩子把两只手掌合在一起，发出声音"],
  ["□","brush",["write","catch","sing"],"brush 的意思是「刷」。",2,"./art/word-brush.jpg",69,"刷","孩子拿牙刷清洁牙齿"],
  ["□","play",["cycle","read","draw"],"play 可以表示「演奏」；play the piano 就是「弹钢琴」。",2,"./art/word-play.jpg",70,"演奏","孩子坐在琴凳上，用双手按黑白琴键"],
  ["□","rain",["snow","cloud","rainbow"],"rain 的意思是「雨」。",3,"./art/word-rain.jpg",71,"雨","许多水滴从天空落下来"],
  ["□","cloud",["rain","moon","river"],"cloud 的意思是「云」。",3,"./art/word-cloud.jpg",72,"云","蓝色天空里漂浮的一团白色物体"],
  ["□","moon",["cloud","sun","rain"],"moon 的意思是「月亮」。",3,"./art/word-moon.jpg",73,"月亮","夜空里弯弯的明亮天体"],
  ["□","rainbow",["cloud","bridge","moon"],"rainbow 的意思是「彩虹」。",3,"./art/word-rainbow.jpg",74,"彩虹","天空中弯成拱形的七彩色带"],
  ["□","bridge",["path","tower","tunnel"],"bridge 的意思是「桥」。",3,"./art/word-bridge.jpg",75,"桥","跨在水流上方，可以走到另一边"],
  ["□","mountain",["beach","river","cloud"],"mountain 的意思是「山」。",3,"./art/word-mountain.jpg",76,"山","高高的地形，顶端盖着白雪"],
  ["□","river",["pool","beach","mountain"],"river 的意思是「河流」。",3,"./art/word-river.jpg",77,"河流","在两岸之间蜿蜒流动的水"],
  ["□","beach",["mountain","forest","river"],"beach 的意思是「沙滩」。",3,"./art/word-beach.jpg",78,"沙滩","海边一片铺着细沙的地方"],
  ["□","headphones",["helmet","lantern","compass"],"headphones 的意思是「耳机」。",3,"./art/word-headphones.jpg",79,"耳机","两只耳罩由一条弧形带连在一起"],
  ["□","telescope",["lantern","compass","camera"],"telescope 的意思是「望远镜」。",3,"./art/word-telescope.jpg",80,"望远镜","立在三脚架上的长筒，用来看远处"],
  ["□","lantern",["headphones","helmet","telescope"],"lantern 的意思是「灯笼」。",3,"./art/word-lantern.jpg",81,"灯笼","圆圆的纸罩，里面能点亮"],
  ["□","sailboat",["train","bridge","wheelbarrow"],"sailboat 的意思是「帆船」。",3,"./art/word-sailboat.jpg",82,"帆船","一艘靠大帆被风推动的小船"],
  ["□","helmet",["hat","headphones","scarf"],"helmet 的意思是「头盔」。",3,"./art/word-helmet.jpg",83,"头盔","骑车时用来保护头部的硬壳"],
  ["□","wheelbarrow",["sailboat","train","bicycle"],"wheelbarrow 的意思是「独轮手推车」。",3,"./art/word-wheelbarrow.jpg",84,"独轮手推车","有一个轮子、两个把手和装东西的木斗"],
  ["□","turtle",["crab","dolphin","fish"],"turtle 的意思是「乌龟」。",3,"./art/word-turtle.jpg",85,"乌龟","一只背着硬壳的绿色动物"],
  ["□","dolphin",["turtle","shark","seagull"],"dolphin 的意思是「海豚」。",3,"./art/word-dolphin.jpg",86,"海豚","从海里跃出、有背鳍和长嘴的灰色哺乳动物"]
];
const mealNames={breakfast:'早餐',lunch:'午餐',dinner:'晚餐'};
const mealSteps={ready:'准备好，坐下吃饭',focus:'专心吃一会儿',talk:'和家长聊聊这顿饭'};
const mealFeelings={hungry:'还想吃一点',okay:'刚刚好',full:'已经饱了'};
const key = 'star-study-desk:v1';
const passwordKey = 'star-study-desk:parent-password';
let unlockedUntil=0, lockTimer, changingPassword=false, authBusy=false, offlineReady=false;
const newAccounts = () => ({dad:{days:{},opening:0},mom:{days:{},opening:0}});
const initial = () => ({version:5,tasks,rewards:[...rewards,familyReward],days:{},requests:[],
  plans:weekendPlans,familyDays:{},familyOpening:0,accounts:newAccounts(),mastered:{},waterDays:{},readDays:{}});
function upgrade(data) {
  if (data.version===5) return data;
  const migrateCost = list => list.map(item=>item.id==='family-scratch'?{...item,cost:30}:item);
  const migrateAccounts = source => ({dad:{days:{...(source.familyDays||{})},opening:source.familyOpening||0},
    mom:{days:{...(source.accounts?.mom?.days||{})},opening:source.accounts?.mom?.opening||0}});
  const migrateOwner = list => list.map(item=>item.currency==='family'&&!item.owner?{...item,owner:'dad'}:item);
  let d;
  if (data.version===4) d=data;
  else if (data.version===3) d={...data,version:4,accounts:migrateAccounts(data),requests:migrateOwner(data.requests)};
  else if (data.version===2) d={...data,version:4,rewards:migrateCost(data.rewards),waterDays:data.waterDays||{},
    accounts:migrateAccounts(data),requests:migrateOwner(data.requests)};
  else d={...initial(),...data,version:4,rewards:data.rewards.some(item=>item.id===familyReward.id)?migrateCost(data.rewards):[...migrateCost(data.rewards),familyReward],waterDays:data.waterDays||{},
    accounts:migrateAccounts(data),requests:migrateOwner(data.requests)};
  // v4 -> v5：整理上学用品改三件套、删除奥数题一套、新增读书记录
  const rename = t => t.name==='整理上学用品'?{...t,name:'三件套',note:'餐具盒、水杯、清理桌面'}:t;
  const keep = t => t.name!=='奥数题一套';
  const plans={};
  for (const [k,list] of Object.entries(d.plans||weekendPlans)) plans[k]=list.map(rename).filter(keep);
  return {...d,version:5,tasks:(d.tasks||tasks).map(rename).filter(keep),plans,readDays:d.readDays||{}};
}
let state = initial(), readError = false;
try {
  const saved = localStorage.getItem(key);
  if (saved) {
    const data=JSON.parse(saved);
    if (!validBackup(data)) throw new Error();
    state=upgrade(data);
  }
} catch { readError = true; }
let page = 'today', editTask = null, editReward = null, activeDay = dateKey(), toastId, editorPlan;
const main = document.querySelector('#main');
const timerDialog = document.querySelector('#timer');
const dateFormatter = new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'});
const taskIconOptions=taskArtwork.slice(0,18);
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function paintedImage(url,cls) {
  return '<img class="'+cls+'" src="'+url+'" alt="" draggable="false">';
}
function paintedIcon(symbol) {
  const url=artworkBySymbol.get(symbol);
  return url?paintedImage(url,'painted-icon'):escape(symbol);
}
const uid = () => crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)+Math.random().toString(36).slice(2);
function dateKey() {
  const parts = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  return ['year','month','day'].map(type => parts.find(part=>part.type===type).value).join('-');
}
function announce(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  clearTimeout(toastId);
  toastId = setTimeout(() => { toast.textContent = ''; }, 3500);
}
// ===== 打卡庆祝特效 =====
let fxHost;
function celebrate(origin) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  fxHost ||= document.createElement('div');
  fxHost.className = 'fx-host';
  fxHost.setAttribute('aria-hidden','true');
  if (!fxHost.isConnected) document.body.appendChild(fxHost);
  const rect = origin?.getBoundingClientRect?.();
  const x = rect ? rect.left + rect.width/2 : innerWidth/2;
  const y = rect ? rect.top + rect.height/2 : innerHeight/2;
  const ring = document.createElement('span');
  ring.className = 'fx-ring';
  ring.style.left = x+'px'; ring.style.top = y+'px';
  fxHost.appendChild(ring);
  const confetti = ['./art/ui-star.jpg','./art/ui-shell.jpg','./art/ui-kite.jpg'];
  for (let i=0;i<18;i++) {
    const bit = document.createElement('span');
    bit.className = 'fx-bit';
    bit.style.backgroundImage = 'url("'+confetti[Math.floor(Math.random()*confetti.length)]+'")';
    const angle = Math.PI*2*i/18 + Math.random()*0.3;
    const dist = 60 + Math.random()*90;
    bit.style.left = x+'px'; bit.style.top = y+'px';
    bit.style.setProperty('--dx',(Math.cos(angle)*dist)+'px');
    bit.style.setProperty('--dy',(Math.sin(angle)*dist-30)+'px');
    bit.style.setProperty('--rot',(Math.random()*720-360)+'deg');
    bit.style.animationDelay = (Math.random()*0.12)+'s';
    fxHost.appendChild(bit);
    bit.addEventListener('animationend',()=>bit.remove(),{once:true});
  }
  ring.addEventListener('animationend',()=>ring.remove(),{once:true});
}
function update(change) {
  const next = JSON.parse(JSON.stringify(state));
  change(next);
  try { localStorage.setItem(key, JSON.stringify(next)); }
  catch { announce('保存失败，请检查浏览器存储空间后重试。'); return false; }
  state = next;
  readError = false;
  return true;
}
const today = () => state.days[dateKey()] || {};
const earned = () => Object.values(state.days).flatMap(day => Object.values(day)).reduce((sum, value) => sum + value.points, 0);
const allocated = () => state.requests.filter(request=>request.status !== 'denied' && request.currency !== 'family').reduce((sum, request)=>sum+request.cost,0);
const weekLabels = ['周日','周一','周二','周三','周四','周五','周六'];
function shiftDay(day, offset) {
  const date = new Date(day+'T00:00:00Z');
  date.setUTCDate(date.getUTCDate()+offset);
  return date.toISOString().slice(0,10);
}
const weekday = day => new Date(day+'T00:00:00Z').getUTCDay();
const planFor = day => ['sunday','school','school','school','school','friday','saturday'][weekday(day)];
const planTasks = (data,plan) => plan==='school'?data.tasks:data.plans[plan];
const activeTasks = () => planTasks(state,planFor(dateKey()));
const accountNames={dad:'爸爸',mom:'妈妈'};
const accountLedger = (owner,data=state) => {
  const acct=data.accounts?.[owner];
  const days=acct?acct.days:(owner==='dad'?data.familyDays||{}:{});
  let count=0, last='';
  return Object.entries(days).sort(([a],[b])=>a.localeCompare(b)).map(([date,met])=>{
    count=met?(last && shiftDay(last,1)===date?count+1:1):0;
    last=date;
    return {date,points:count*5,count,met};
  });
};
const accountOpening = (owner,data=state) => data.accounts?.[owner]?.opening ?? (owner==='dad'?(data.familyOpening||0):0);
const memberEarned = (owner,data=state) => accountOpening(owner,data)+accountLedger(owner,data).reduce((sum,row)=>sum+row.points,0);
const memberSpent = (owner,data=state) => data.requests.filter(r=>r.currency==='family'&&r.owner===owner&&r.status!=='denied').reduce((sum,r)=>sum+r.cost,0);
const memberBalance = (owner,data=state) => memberEarned(owner,data)-memberSpent(owner,data);
const familyBalance = (data=state) => memberBalance('dad',data)+memberBalance('mom',data);
const unit = entry => entry.currency==='family'?' 分':' 颗星';
function familyCard() {
  const date=dateKey();
  const row=accountLedger('dad').find(item=>item.date===date);
  const yesterday=accountLedger('dad').find(item=>item.date===shiftDay(date,-1));
  const status=row?(row.met?'今天已记 +'+row.points+' 分':'今天重新练习，下一次从 5 分开始。'):
    '爸妈今天做到的话，可加 '+(5*(1+(yesterday?.count||0)))+' 分。';
  return '<div class="card family-card"><h2 class="painted-heading"><img src="./art/ui-frog.jpg" alt="" draggable="false">爸妈加分计划</h2><p>'+status+'</p><p>小卖部余额 <strong>'+familyBalance()+' 分</strong></p><button class="quiet" data-open="shop">去小卖部</button></div>';
}
const stages = [
  [0,'窝里的小奶猫','./art/art-pet0.jpg'],
  [3,'藤篮里的小困猫','./art/pet-stage-01.jpg'],
  [5,'窗边伸懒腰','./art/pet-stage-02.jpg'],
  [8,'爱捡贝壳的小猫','./art/art-pet1.jpg'],
  [12,'潮池里的小爪印','./art/pet-stage-03.jpg'],
  [16,'木栈桥上的第一步','./art/pet-stage-04.jpg'],
  [20,'向日葵边的朋友','./art/pet-stage-05.jpg'],
  [24,'海岸探险猫','./art/art-pet2.jpg'],
  [30,'港湾纸船手','./art/pet-stage-06.jpg'],
  [36,'跳过漂流木','./art/pet-stage-07.jpg'],
  [43,'蓝夜看潮猫','./art/pet-stage-08.jpg'],
  [50,'灯塔守望猫','./art/art-pet3.jpg'],
  [65,'石阶上的旅行猫','./art/pet-stage-09.jpg'],
  [82,'花坡上的追风猫','./art/pet-stage-10.jpg'],
  [102,'海墙上的平衡猫','./art/pet-stage-11.jpg'],
  [125,'晚霞浮标猫','./art/pet-stage-12.jpg'],
  [152,'怀揣罗盘的猫','./art/pet-stage-13.jpg'],
  [184,'乘风的小船长','./art/pet-stage-14.jpg'],
  [222,'星空观测猫','./art/pet-stage-15.jpg'],
  [268,'追彗星的海岸猫','./art/pet-stage-16.jpg']
].map(([at,name,art])=>({at,name,art}));
const waterGoal = 8; // 每天建议 8 杯（约 1600ml）
const waterBonus = (data=state) => Object.values(data.waterDays||{}).filter(count=>count>=waterGoal).length;
function petCard(full=false) {
  const xp=earned()+Object.keys(state.mastered).length+waterBonus();
  const level=stages.filter(stage=>stage.at<=xp).length-1;
  const next=stages[level+1], pet=stages[level];
  const progress=next?Math.min(100,(xp-pet.at)*100/(next.at-pet.at)):100;
  return '<div class="card habitat '+(full?'habitat-full':'')+'"><img class="pet-scene" src="'+pet.art+'" alt="">'+
    '<div class="section-head"><h2>'+pet.name+'</h2><small class="tiny-tag">第 '+(level+1)+' / '+stages.length+' 阶段</small></div>'+
    '<p>'+xp+' 成长值'+(next?' · 距离下一阶段还差 '+(next.at-xp):' · 已解锁全部阶段')+'</p>'+
    '<div class="bar" role="progressbar" aria-label="猫咪成长进度" aria-valuenow="'+Math.round(progress)+'"><span style="width:'+progress+'%"></span></div>'+
    (full?'<p>每颗星星、每道攻克过的标点题和每次喝水达标，都会让猫咪一点点长大。新模样会在升级时揭晓。</p>':
      '<button class="quiet" data-open="pet">看看我的宠物</button>')+'</div>';
}
function renderPet() {
  return header('宠物小窝','攒成长值，看看小猫今天长成了什么样。')+'<div class="pane">'+petCard(true)+'</div>';
}
// ===== 喝水打卡 =====
const waterToday = () => state.waterDays[dateKey()] || 0;
function renderWater() {
  const cups=waterToday();
  const pct=Math.min(100,Math.round(cups*100/waterGoal));
  const week=Array.from({length:7},(_,i)=>{
    const day=shiftDay(dateKey(),i-6);
    return {day,cups:state.waterDays[day]||0};
  });
  const max=Math.max(waterGoal,...week.map(w=>w.cups));
  const reached=cups>=waterGoal;
  const tip=reached?'今天的喝水目标已经达成，真棒！记得少量多次，别一次喝太多。':
    cups>=waterGoal-2?'快到目标啦，再来几杯就完成啦。':
    '少量多次地喝，白开水最好。每次一小杯，身体更轻松。';
  return header('喝水打卡','专注学习时，也别忘了给身体补充水分。')+'<div class="pane">'+
    '<section class="card water-card"><div class="water-hero"><img class="water-photo" src="./art/art-water.jpg" alt="" aria-hidden="true"><div><h2>今天喝了 '+cups+' 杯</h2><p>建议每天 '+waterGoal+' 杯（约 1600 毫升）</p></div></div>'+
    '<div class="bar" role="progressbar" aria-label="今日喝水进度" aria-valuenow="'+cups+'" aria-valuemax="'+waterGoal+'"><span style="width:'+pct+'%"></span></div>'+
    '<p class="water-tip">'+tip+'</p><div class="actions"><button class="primary" data-water="1">＋ 喝了一杯</button>'+
    (cups?'<button class="quiet" data-water="-1">撤销一杯</button>':'')+'</div></section>'+
    '<section class="card"><h2>最近 7 天</h2><div class="water-week">'+week.map(row=>{
      const h=Math.round(row.cups*100/(max||waterGoal));
      const isToday=row.day===dateKey();
      return '<div class="water-day'+(isToday?' today':'')+'"><div class="water-bar-wrap"><span class="water-bar" style="height:'+h+'%"></span></div>'+
        '<small>'+weekLabels[weekday(row.day)].slice(1)+'</small><b>'+row.cups+'</b></div>';
    }).join('')+'</div><small>达到 '+waterGoal+' 杯会给宠物加 1 点成长值，每天只算一次。</small></section></div>';
}
function familySettings() {
  const ownerBlock = owner => {
    const log=accountLedger(owner).slice(-7).reverse();
    return '<div class="member-block"><h3>'+paintedImage(ART.avatars[owner],'family-avatar')+' '+accountNames[owner]+'的账户</h3>'+
      '<form id="family-form-'+owner+'" class="fields"><div class="form-grid"><label>记录日期<input type="date" name="day" required max="'+dateKey()+'" value="'+dateKey()+'"></label><label>今天做到了吗？<select name="met"><option value="yes">做到了</option><option value="no">今天重新练习</option></select></label></div><div class="actions"><button class="primary">保存这天记录</button></div></form>'+
      '<ul class="history">'+(log.map(row=>'<li>'+row.date+' · '+(row.met?'连续 '+row.count+' 天，+'+row.points+' 分':'重新开始')+'</li>').join('')||'<li>还没有记录</li>')+'</ul>'+
      '<form id="opening-form-'+owner+'" class="fields"><label>从纸本带过来的起始分<input name="opening" type="number" required min="0" max="99999" value="'+accountOpening(owner)+'"></label><div class="actions"><button class="quiet">保存起始分</button></div></form></div>';
  };
  return '<section class="card family-card"><h2>爸妈加分计划</h2><p>爸爸和妈妈各有一个独立账户。各自记录今天有没有做到不骂孩子，连续第 1、2、3 天分别 +5、+10、+15 分，以此类推。中断或漏记后下一次从 5 分开始，已得分数保留。兑换小卖部时可选从谁的账户扣。</p>'+
    ownerBlock('dad')+ownerBlock('mom')+'</section>';
}

editorPlan=planFor(dateKey());
function header(title, subtitle, compact=false) {
  return '<div class="top"><span class="date-display"><img src="./art/ui-calendar.jpg" alt="" draggable="false">'+dateFormatter.format(new Date())+'</span><span class="wallet"><img src="./art/ui-star.jpg" alt="" draggable="false">可用 '+(earned()-allocated())+' 颗</span></div>'+
  '<header class="hero'+(compact?' hero-compact':'')+'"><div class="hero-copy"><h1>'+title+'</h1><p>'+subtitle+'</p></div></header>';
}
const questStars = task => {
  const n = task.minutes>=20?3:task.minutes>0?2:1;
  return '★'.repeat(n)+'☆'.repeat(3-n);
};
const questFlag = '<img class="quest-flag" src="./art/ui-flag.jpg" alt="" draggable="false">';
function renderToday() {
  const list = activeTasks();
  const done = list.filter(task=>Object.hasOwn(today(),task.id)).length;
  const total = list.length;
  const next = list.find(task=>!Object.hasOwn(today(),task.id));
  const questRows = list.map((task,idx) => {
    const checked = Object.hasOwn(today(),task.id);
    const isNext = next && task.id===next.id;
    const status = checked?'done':isNext?'current':'todo';
    const node = checked?questFlag:'<b>'+(idx+1)+'</b>';
    return '<li class="quest '+status+'">'+
      '<div class="quest-node" aria-hidden="true">'+node+'</div>'+
      '<article class="quest-card">'+
        '<span class="quest-emoji" aria-hidden="true">'+(task.id==='snack'&&task.icon==='🥛'
          ?paintedImage('./art/ui-snack.jpg','painted-icon'):paintedIcon(task.icon))+'</span>'+
        '<div class="quest-info">'+(isNext?'<span class="quest-next">下一关</span>':'')+
        '<div class="task-name">'+escape(task.name)+'</div><small>'+escape(task.note)+'</small>'+
        '<span class="quest-stars" aria-hidden="true">'+questStars(task)+'</span></div>'+
        (task.minutes?'<button class="time-btn" data-timer="'+escape(task.id)+'">计时</button>':'<span class="tiny-tag">+'+task.points+' ★</span>')+
        '<button class="check" data-check="'+escape(task.id)+'" aria-pressed="'+checked+'" aria-label="'+escape((checked?'撤销':'完成')+task.name)+'">'+(checked?'✓':'')+'</button>'+
      '</article></li>';
  }).join('') || '<li class="quest todo"><article class="quest-card">请在家长设置中添加任务。</article></li>';
  return header('今日冒险地图',weekLabels[weekday(dateKey())]+' · '+planNames[planFor(dateKey())]+' · 沿着海岸闯关，点亮每一站')+
  '<div class="grid"><section><div class="section-head"><h2>闯关路线</h2><small>已完成 '+done+' / '+total+' 站</small></div>'+
  '<div class="quest-map" aria-label="今日任务闯关地图"><div class="quest-sky" aria-hidden="true"><i></i><i></i><i></i></div>'+
  '<ol class="quest-route">'+questRows+'</ol></div>'+
  '</section><aside><div class="card progress"><h2>今日进度</h2><strong>'+done+' / '+total+'</strong><div class="bar" role="progressbar" aria-label="已完成任务" aria-valuenow="'+done+'" aria-valuemax="'+(total||1)+'"><span style="width:'+(total?100*done/total:0)+'%"></span></div><p>今天获得 '+Object.values(today()).reduce((sum,row)=>sum+row.points,0)+' 颗星星</p></div>'+petCard()+
  '<div class="card mint"><h2>下一件事</h2><p>'+escape(next?.name || (total?'今天的任务都完成啦！':'今天还没有安排'))+'</p></div>'+familyCard()+'</aside></div>';
}
function renderShop() {
  const names={pending:'等家长确认',approved:'已兑换',denied:'已退回'};
  const accounts=[
    {key:'kid',name:'小孩',earned:earned(),spent:allocated(),balance:earned()-allocated()},
    {key:'dad',name:'爸爸',earned:memberEarned('dad'),spent:memberSpent('dad'),balance:memberBalance('dad')},
    {key:'mom',name:'妈妈',earned:memberEarned('mom'),spent:memberSpent('mom'),balance:memberBalance('mom')}
  ];
  const maxEarn=Math.max(1,...accounts.map(a=>a.earned));
  const accountCards=accounts.map(a=>{
    const savePct=Math.min(100,Math.round(a.earned*100/maxEarn));
    const spendPct=a.earned?Math.min(100,Math.round(a.spent*100/a.earned)):0;
    return '<article class="card account-card"><div class="account-title">'+paintedImage(ART.avatars[a.key],'family-avatar')+'<div><h2>'+a.name+'</h2><small>可用 '+a.balance+'</small></div></div>'+
      '<div class="acc-metric"><span>累计积攒</span><b>'+a.earned+'</b></div>'+
      '<div class="bar" role="progressbar" aria-label="'+a.name+'积攒进度" aria-valuenow="'+a.earned+'" aria-valuemax="'+maxEarn+'"><span style="width:'+savePct+'%"></span></div>'+
      '<div class="acc-metric"><span>累计消耗</span><b>'+a.spent+'</b></div>'+
      '<div class="bar spend" role="progressbar" aria-label="'+a.name+'消耗进度" aria-valuenow="'+a.spent+'" aria-valuemax="'+Math.max(1,a.earned)+'"><span style="width:'+spendPct+'%"></span></div></article>';
  }).join('');
  const cards = (family) => state.rewards.filter(reward=>(reward.currency==='family')===family).map(reward=>
    '<article class="card"><span class="emoji">'+paintedIcon(reward.icon)+'</span><h2>'+escape(reward.name)+'</h2><p>需要 '+reward.cost+unit(reward)+'</p>'+
    (family?'<label class="buy-owner">从谁账户扣<select data-owner="'+escape(reward.id)+'"><option value="dad">爸爸（'+memberBalance('dad')+' 分）</option><option value="mom">妈妈（'+memberBalance('mom')+' 分）</option></select></label>':'')+
    '<div class="actions"><button class="primary" data-buy="'+escape(reward.id)+'" '+((family?familyBalance():earned()-allocated())<reward.cost?'disabled':'')+'>申请兑换</button></div></article>').join('')||'<p>还没有奖励。</p>';
  return header('星星商店','用攒下的星星或爸妈积分兑换奖励，看看每个人攒了多少、花了多少。')+'<div class="pane">'+
    '<section class="card accounts-card"><h2>三个人的积分账户</h2><div class="accounts-grid">'+accountCards+'</div></section>'+
    '<h2 class="shop-heading">学习星星</h2><div class="shop-grid">'+cards(false)+
    '</div><h2 class="shop-heading sub painted-heading"><img src="./art/ui-frog.jpg" alt="" draggable="false">小卖部 · 爸爸 '+memberBalance('dad')+' 分 · 妈妈 '+memberBalance('mom')+' 分</h2><div class="shop-grid">'+cards(true)+
    '</div><div class="card sub"><h2>我的兑换记录</h2><ul class="history">'+(state.requests.slice().reverse().map(request=>'<li>'+escape(request.name)+' · '+request.cost+unit(request)+(request.owner?' · '+accountNames[request.owner]:'')+' · '+names[request.status]+'</li>').join('')||'<li>还没有兑换记录</li>')+'</ul></div></div>';
}
// ===== 作战通用引擎：标点 / 英文共用，含「答对加星」与「每题倒计时」 =====
const levelNames={0:'混合挑战',1:'基础',2:'进阶',3:'高手'};
const levelStars=level=>'★'.repeat(level)+'☆'.repeat(3-level);
const quizSeconds=level=>level>=3?30:level===2?25:20;
function createBattle(cfg) {
  let order=[], index=0, solved=false, correct=0, level=0, timedOut=false;
  let duration=0, deadline=0, ticker=null;
  const stop=()=>{ if(ticker){clearInterval(ticker);ticker=null;} };
  const current=()=>order[index];
  function newRound() {
    const pool=cfg.questions
      .map(([sentence,answer,wrong,hint,level,image,id,meaning,clue],index)=>
        ({sentence,answer,wrong,hint,level,image,id:id??index,meaning,clue}))
      .filter(item=>!level||item.level===level);
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
    order=pool.slice(0,15).map(quiz=>({...quiz,
      options:[quiz.answer,...quiz.wrong].map(value=>({value,sort:Math.random()})).sort((a,b)=>a.sort-b.sort).map(item=>item.value)
    }));
    index=0; solved=false; correct=0; timedOut=false;
  }
  function tick() {
    const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));
    const label=document.querySelector('#quiz-timer');
    if(label) label.textContent='剩余 '+left+'s';
    const fill=document.querySelector('#quiz-timebar-fill');
    if(fill){fill.style.width=(left/(duration||1)*100)+'%';fill.classList.toggle('urgent',left<=5);}
    if(left<=0){
      stop();timedOut=true;solved=true;render();
      announce('时间到啦！看看正确答案，下一题继续加油。');
    }
  }
  function syncTimer() {
    stop();
    if(page!==cfg.page || !current() || solved) return;
    duration=quizSeconds(current().level);
    deadline=Date.now()+duration*1000;
    const label=document.querySelector('#quiz-timer');
    if(label) label.textContent='剩余 '+duration+'s';
    const fill=document.querySelector('#quiz-timebar-fill');
    if(fill){fill.style.width='100%';fill.classList.remove('urgent');}
    ticker=setInterval(tick,200);
  }
  function view() {
    const quiz=current();
    const opening=header(cfg.title,cfg.subtitle,cfg.picture);
    const levels='<div class="card level-picker"><h2>选择难度</h2><div class="actions">'+Object.entries(levelNames).map(([value,name])=>
      '<button class="quiet '+(Number(value)===level?'active':'')+'" data-level="'+value+'">'+name+'</button>').join('')+
      '</div><small>'+cfg.levelTip+'</small></div>';
    if(!quiz) return opening+'<section class="pane card"><h2>这一轮完成啦！</h2><p>答对 '+correct+' / '+order.length+' 题，每答对一题都能得到 1 颗星星 ★。</p><button class="primary" data-restart>再练一轮</button></section>'+levels;
    const answer=solved?quiz.answer.split(' '):[];
    let blank=0;
    const sentence=quiz.sentence.replace(/□/g,()=>solved?'<mark>'+escape(answer[blank++]||answer[0])+'</mark>':'<mark>□</mark>');
    const prompt=quiz.image
      ? '<figure class="word-picture"><img width="256" height="256" src="'+quiz.image+'" alt="'+
          escape(solved?quiz.meaning:quiz.clue)+'"></figure>'
      : '<p class="quiz-sentence">'+sentence+'</p>';
    return opening+levels+'<section class="pane card quiz'+(quiz.image?' picture-quiz':'')+'"><div class="quiz-head"><h2>第 '+(index+1)+' / '+order.length+' 题</h2>'+
      '<span class="quiz-timer" id="quiz-timer" aria-label="本题剩余时间">剩余 '+quizSeconds(quiz.level)+'s</span>'+
      '<span class="quiz-level" title="难度">'+levelStars(quiz.level)+'</span></div>'+
      '<div class="quiz-timebar" aria-hidden="true"><span id="quiz-timebar-fill"></span></div>'+
      prompt+'<div class="punct-options">'+quiz.options.map(option=>'<button class="quiet'+(solved&&option===quiz.answer?' correct-option':'')+'" data-punctuation="'+escape(option)+'" '+(solved?'disabled':'')+'>'+escape(option)+'</button>').join('')+
      '</div><div class="feedback" id="feedback" role="status">'+(solved?(timedOut?'时间到！':'答对了！')+' '+quiz.hint:'')+'</div>'+
      '<div class="actions"><button class="quiet" data-hint>给我提示</button><button class="primary" data-next>'+(solved?'下一题':'跳过这题')+'</button></div></section>';
  }
  function handle(d) {
    if('hint' in d){const f=document.querySelector('#feedback');if(f&&current())f.textContent=current().image?current().clue:current().hint;return;}
    if('level' in d){level=Number(d.level)||0;newRound();render();return;}
    if('restart' in d){newRound();render();return;}
    if('next' in d){index++;solved=false;timedOut=false;render();main.querySelector('[data-punctuation], [data-restart]')?.focus();return;}
    if(d.punctuation!==undefined && !solved && current()){
      const quiz=current();
      if(d.punctuation===quiz.answer){
        const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));
        const used=Math.max(0,duration-left);
        stop();solved=true;correct++;
        const starKey=cfg.starPrefix+quiz.id;
        const already=Object.hasOwn(state.days[dateKey()]||{},starKey);
        const gotStar=!already && update(next=>{const log=next.days[dateKey()] ||= {};log[starKey]={points:1};});
        if(cfg.mastered && !state.mastered[quiz.id]) update(next=>{next.mastered[quiz.id]=true;});
        render();
        const nextBtn=main.querySelector('[data-next]');
        nextBtn?.focus();
        celebrate(nextBtn);
        announce(gotStar?'答对啦！获得 1 颗星星 ★（用时 '+used+' 秒）':'答对啦！这题今天已经拿过星星啦。');
      } else {
        const f=document.querySelector('#feedback');
        if(f) f.textContent='再试一次，或者先看看提示。';
      }
    }
  }
  newRound();
  return {view,handle,syncTimer,stop};
}
const punctuationBattle=createBattle({
  page:'punctuation',title:'标点大作战',subtitle:'中文和英文标点都有，挑一个难度开始闯关。',
  questions,starPrefix:'battle-p-',mastered:true,
  levelTip:'每轮随机抽 15 题；每题有倒计时，答对就能得到 1 颗星星 ★（同一题每天只算一次）。'
});
const englishBattle=createBattle({
  page:'english',title:'英文大作战',subtitle:'看图选出正确的英文单词。',
  questions:englishQuestions,starPrefix:'battle-e-',mastered:false,picture:true,
  levelTip:'基础看身边事物，进阶认动作，高手挑战海边词汇。64 道看图题，每轮随机抽 15 道，同一题每天最多得 1 颗星。'
});

// ===== 读书小屋：每天打卡 +2 星，可记录阅读分钟 =====
const readGoal=20;
const readChecked=day=>Object.hasOwn(state.days[day]||{},'habit-read');
function readStreak() {
  let streak=0, day=dateKey();
  if(!readChecked(day)) day=shiftDay(day,-1);
  while(readChecked(day)&&streak<9999){streak++;day=shiftDay(day,-1);}
  return streak;
}
function renderReading() {
  const day=dateKey(), checked=readChecked(day), minutes=state.readDays[day]||0;
  const pct=Math.min(100,Math.round(minutes*100/readGoal));
  const week=Array.from({length:7},(_,i)=>{
    const d=shiftDay(day,i-6);
    return {day:d,minutes:state.readDays[d]||0,checked:readChecked(d)};
  });
  const max=Math.max(readGoal,...week.map(w=>w.minutes));
  const totalDays=Object.keys(state.days).filter(readChecked).length;
  const totalMin=Object.values(state.readDays||{}).reduce((sum,v)=>sum+v,0);
  const streak=readStreak();
  return header('读书小屋','每天读一小会儿，攒下星星，也攒下好多故事。')+'<div class="pane">'+
    '<section class="card read-card"><div class="read-hero"><div class="read-badge" aria-hidden="true"><img src="./art/ui-nav-reading.jpg" alt="" draggable="false"></div>'+
      '<div><h2>'+(checked?'今天已经读完啦！':'今天读书打卡')+'</h2><p>打卡就能获得 <strong>2 颗星星 ★</strong>，还能记下今天读了多少分钟。</p></div></div>'+
    '<div class="bar" role="progressbar" aria-label="今日阅读进度" aria-valuenow="'+minutes+'" aria-valuemax="'+readGoal+'"><span style="width:'+pct+'%"></span></div>'+
    '<p class="water-tip">今天读了 '+minutes+' 分钟'+(minutes>=readGoal?'，已经达到小目标啦！':'，建议每天 '+readGoal+' 分钟。')+'</p>'+
    '<div class="actions"><button class="'+(checked?'quiet':'primary')+'" data-read="toggle">'+(checked?'✓ 已打卡 · 点此撤销':'今天读完啦 · +2★')+'</button>'+
      '<button class="quiet" data-read="10">＋ 10 分钟</button><button class="quiet" data-read="-10">－ 10 分钟</button></div></section>'+
    '<div class="read-stats"><div class="card"><h2>连续打卡</h2><strong>'+streak+' 天</strong><p>一天一天连起来，习惯就长出来啦。</p></div>'+
      '<div class="card"><h2>累计记录</h2><strong>'+totalDays+' 天</strong><p>一共读了约 '+totalMin+' 分钟，继续加油！</p></div></div>'+
    '<section class="card"><h2>最近 7 天</h2><div class="water-week">'+week.map(row=>{
      const h=Math.round(row.minutes*100/(max||readGoal));
      const isToday=row.day===day;
      return '<div class="water-day'+(isToday?' today':'')+'"><div class="water-bar-wrap"><span class="water-bar'+(row.checked?' read-bar':'')+'" style="height:'+h+'%"></span></div>'+
        '<small>'+weekLabels[weekday(row.day)].slice(1)+'</small><b>'+row.minutes+'</b></div>';
    }).join('')+'</div><small>柱子是当天阅读分钟数，颜色更亮的是已打卡的日子。达到 '+readGoal+' 分钟会更棒哦。</small></section></div>';
}

const pianoGoal=15;
const pianoReward=2;
const pianoStarKey='habit-piano';
const practiceMinutes=day=>state.practiceDays?.[day]||0;

function renderPiano() {
  const date=dateKey();
  const minutes=practiceMinutes(date);
  const rewarded=Object.hasOwn(today(),pianoStarKey);
  const progress=Math.round(Math.min(100,minutes*100/pianoGoal));
  const week=Array.from({length:7},(_,i)=>shiftDay(date,i-6));
  return header('弹琴','选一段喜欢的旋律，从慢慢练一个小节开始。',true)+'<div class="pane">'+
    '<section class="card learning-card"><div class="section-head"><h2 class="painted-heading"><img src="./art/ui-nav-piano.jpg" alt="" draggable="false">今天练了 '+minutes+' 分钟</h2><small class="tiny-tag">'+
    (rewarded?'今天已得 2 颗星':'累计 15 分钟得 2 颗星')+'</small></div>'+
    '<div class="bar" role="progressbar" aria-label="练琴进度" aria-valuenow="'+progress+'"><span style="width:'+progress+'%"></span></div>'+
    '<p>可以分几次练习。练完后记下实际练习的分钟数。</p><div class="actions">'+
    '<button class="primary" data-piano-timer>打开 15 分钟计时</button>'+
    '<button class="quiet" data-piano-add="5">记 5 分钟</button><button class="quiet" data-piano-add="10">记 10 分钟</button>'+
    '<button class="quiet" data-piano-add="15">记 15 分钟</button></div>'+
    '<form id="piano-form" class="fields piano-edit"><label>更正今天的总分钟数<input name="minutes" type="number" min="0" max="999" required value="'+minutes+'"></label>'+
    '<div><button class="quiet">保存更正</button></div></form></section>'+
    '<section class="card"><h2>最近 7 天</h2><ul class="habit-week">'+week.map(day=>
      '<li><small>'+weekLabels[weekday(day)]+'</small><b>'+practiceMinutes(day)+'</b><small>分钟</small></li>').join('')+'</ul></section></div>';
}

function savePractice(minutes) {
  if(!Number.isInteger(minutes)||minutes<0||minutes>999) return;
  const day=dateKey(), before=practiceMinutes(day);
  if(minutes===before) return;
  const reward=state.days[day]?.[pianoStarKey]?.points;
  if(reward&&minutes<pianoGoal&&earned()-allocated()<reward) {
    announce('这 2 颗星星已用于兑换，暂时不能把练习记录调整到目标以下。');
    return;
  }
  if(!update(next=>{
    const practice=next.practiceDays ||= {};
    if(minutes>0) practice[day]=minutes;
    else delete practice[day];
    if(minutes>=pianoGoal&&!reward) {
      const log=next.days[day] ||= {};
      log[pianoStarKey]={points:pianoReward};
    } else if(minutes<pianoGoal&&reward) {
      const log=next.days[day];
      delete log[pianoStarKey];
      if(!Object.keys(log).length) delete next.days[day];
    }
  })) return;
  render();
  if(minutes>=pianoGoal&&!reward) {
    celebrate(main.querySelector('[data-piano-timer]'));
    announce('达成今天的练琴目标，获得 2 颗星星！');
  } else announce('已保存今天的练琴时间。');
}

const mealFor=day=>state.mealDays?.[day]||{};

function renderMeals() {
  const date=dateKey(), todayMeals=mealFor(date);
  const week=Array.from({length:7},(_,i)=>shiftDay(date,i-6));
  const cards=Object.entries(mealNames).map(([meal,name])=>
    '<section class="card meal-card"><h2>'+name+'</h2><div class="meal-steps">'+
    Object.entries(mealSteps).map(([step,label])=>{
      const checked=todayMeals[meal]?.[step]===true;
      return '<button type="button" class="quiet meal-step" data-meal="'+meal+'" data-meal-step="'+step+'" aria-pressed="'+checked+
        '"><span aria-hidden="true">'+(checked?'✓':'○')+'</span> '+label+'</button>';
    }).join('')+'</div><div class="meal-feelings" role="group" aria-label="'+name+'后的感受"><small>吃完感觉</small>'+
    Object.entries(mealFeelings).map(([id,label])=>
      '<button type="button" class="quiet" data-meal="'+meal+'" data-meal-feeling="'+id+'" aria-pressed="'+(todayMeals[meal]?.feeling===id)+'">'+label+'</button>'
    ).join('')+'</div></section>').join('');
  return header('吃饭成长计划','每顿饭试一个小目标，饭后说说自己的感受。',true)+'<div class="pane">'+
    '<div class="meal-grid">'+cards+'</div>'+
    '<section class="card"><h2>最近 7 天</h2><ul class="habit-week">'+week.map(day=>
      '<li><small>'+weekLabels[weekday(day)]+'</small><b>'+Object.keys(mealFor(day)).length+'</b><small>餐有记录</small></li>').join('')+
    '</ul></section></div>';
}

function saveMealChoice(meal,step,feeling) {
  if(!Object.hasOwn(mealNames,meal)) return;
  if(feeling ? !Object.hasOwn(mealFeelings,feeling) : !Object.hasOwn(mealSteps,step)) return;
  const field=feeling?'feeling':step;
  const value=feeling||true;
  const day=dateKey(), checked=mealFor(day)[meal]?.[field]===value;
  if(!update(next=>{
    const days=next.mealDays ||= {};
    const meals=days[day] ||= {};
    const steps=meals[meal] ||= {};
    if(checked) {
      delete steps[field];
      if(!Object.keys(steps).length) delete meals[meal];
      if(!Object.keys(meals).length) delete days[day];
    } else steps[field]=value;
  })) return;
  render();
  const control=feeling?'[data-meal-feeling="'+feeling+'"]':'[data-meal-step="'+step+'"]';
  main.querySelector('[data-meal="'+meal+'"]'+control)?.focus({preventScroll:true});
  announce(checked?'已撤销这条记录。':feeling?'已记下饭后的感受。':'已记下一个吃饭小目标。');
}

function getPassword() {
  const raw=localStorage.getItem(passwordKey);
  if(!raw) return null;
  const record=JSON.parse(raw);
  if(!/^[0-9a-f]{32}$/.test(record?.salt)||!/^[0-9a-f]{64}$/.test(record?.hash)) throw new Error('Invalid password data');
  return record;
}
const parentUnlocked=()=>unlockedUntil>Date.now();
function lockParent() {
  unlockedUntil=0;
  changingPassword=false;
  editTask=null;editReward=null;
  clearTimeout(lockTimer);
  if(page==='parent') render();
}
function refreshParentLock() {
  unlockedUntil=Date.now()+5*60*1000;
  clearTimeout(lockTimer);
  lockTimer=setTimeout(lockParent,5*60*1000);
}
function passwordScreen(setup,change=false) {
  const title=change?'更改家长密码':setup?'设置家长密码':'家长设置已锁定';
  const subtitle=change?'先输入目前的密码。':setup?'请爸爸或妈妈第一次打开时设置密码。':'请爸爸或妈妈输入密码。';
  const input=(name,label,min,autocomplete)=>'<label>'+label+'<input type="password" name="'+name+'" required minlength="'+min+'" maxlength="64" autocomplete="'+autocomplete+'"></label>';
  return header(title,subtitle)+'<div class="pane"><section class="card password-card"><form id="parent-auth" class="fields">'+
    ((!setup||change)?input('current',change?'目前的密码':'家长密码',1,'current-password'):'')+
    ((setup||change)?input('new','新密码（至少 6 个字符）',6,'new-password')+input('confirm','再输一次新密码',6,'new-password'):'')+
    '<div class="actions"><button class="primary">'+(setup||change?'保存密码':'解锁家长设置')+'</button>'+
    (change?'<button class="quiet" type="button" data-cancel-password>取消</button>':'')+'</div>'+
    '<p id="auth-feedback" role="status"></p></form>'+
    (setup?'<p>密码仅保护这台设备上的家长入口。请使用一个独立的密码。</p>':'')+'</section></div>';
}
function renderParent() {
  let password;
  try { password=getPassword(); } catch { return header('家长设置','无法读取这台设备的密码设置。'); }
  if(!parentUnlocked()) return passwordScreen(!password);
  if(changingPassword) return passwordScreen(false,true);
  const list=planTasks(state,editorPlan);
  const task = list.find(item=>item.id===editTask);
  const reward = state.rewards.find(item=>item.id===editReward);
  const pending = state.requests.filter(request=>request.status==='pending');
  const recent = Object.keys(state.days).sort().reverse().slice(0,7);
  const n = (name,label,value,max,min=0) => '<label>'+label+'<input type="number" name="'+name+'" required min="'+min+'" max="'+max+'" value="'+value+'"></label>';
  return header('家长设置','修改日常安排，管理星星和奖励。')+'<div class="pane">'+
    '<div class="card"><h2>家长入口</h2><div class="actions"><button class="quiet" data-change-password>更改密码</button><button class="quiet" data-parent-lock>锁定</button></div><p id="offline-status">'+offlineText()+'</p></div>'+
    '<section class="card"><h2>离线安装与验收</h2><p>iPad 可在本机临时静态服务器下打开 http://localhost:8000，再添加到主屏幕。回到这里看到「离线内容已准备好」后，断开 Wi-Fi，从主屏幕图标重新打开并打卡一次。请勿清除浏览器网站数据；换网址前先在旧入口导出备份。</p></section>'+
     '<section class="card"><h2>任务模板</h2><div class="fields"><label>编辑哪一天的计划<select id="plan-select">'+Object.entries(planNames).map(([id,name])=>'<option value="'+id+'" '+(id===editorPlan?'selected':'')+'>'+name+'</option>').join('')+'</select></label></div><div class="edit-list">'+list.map((item,index)=>'<div class="edit-item"><span><span class="editor-icon" aria-hidden="true">'+paintedIcon(item.icon)+'</span>'+escape(item.name)+'</span><div class="actions"><button class="quiet" data-up="'+escape(item.id)+'" '+(!index?'disabled':'')+'>上移</button><button class="quiet" data-edit="'+escape(item.id)+'">编辑</button></div></div>').join('')+'</div>'+
    '<form id="task-form" class="fields"><h2>'+(task?'编辑任务':'新增任务')+'</h2><label>任务名<input name="name" required maxlength="45" value="'+escape(task?.name||'')+'"></label>'+
    '<label>提示或用品<input name="note" maxlength="90" value="'+escape(task?.note||'')+'"></label>'+
    '<div class="form-grid"><label>图标<select name="icon">'+taskIconOptions.map(([icon,label])=>'<option value="'+icon+'" '+(icon===task?.icon?'selected':'')+'>'+label+'</option>').join('')+'</select></label>'+
    n('points','星星数量',task?.points??1,20)+n('minutes','计时分钟（0 为关闭）',task?.minutes??0,180)+n('rest','休息分钟',task?.rest??0,30)+'</div>'+
    '<div class="actions"><button class="primary">保存任务</button>'+(task?'<button class="quiet" type="button" data-cancel-task>取消编辑</button><button class="quiet danger" type="button" data-delete="'+escape(task.id)+'">移出每日模板</button>':'')+'</div></form></section>'+
    familySettings()+'<section class="card"><h2>兑换审批</h2><div class="edit-list">'+(pending.map(item=>'<div class="edit-item"><span>'+escape(item.name)+' · '+item.cost+unit(item)+(item.owner?' · '+accountNames[item.owner]+'账户':'')+'</span><div class="actions"><button class="primary" data-approve="'+escape(item.id)+'">批准</button><button class="quiet" data-deny="'+escape(item.id)+'">退回</button></div></div>').join('')||'<p>目前没有待审批申请。</p>')+'</div></section>'+
    '<section class="card"><h2>设置奖励</h2><div class="edit-list">'+state.rewards.map(item=>'<div class="edit-item"><span>'+escape(item.name)+' · '+item.cost+unit(item)+'</span><button class="quiet" data-edit-reward="'+escape(item.id)+'">编辑</button></div>').join('')+'</div>'+
    '<form id="reward-form" class="fields"><label>奖励名称<input required maxlength="45" name="name" value="'+escape(reward?.name||'')+'"></label>'+n('cost','兑换价格',reward?.cost??5,999,1)+'<label>使用哪种积分<select name="currency"><option value="stars">学习星星</option><option value="family" '+(reward?.currency==='family'?'selected':'')+'>爸妈积分</option></select></label>' +'<div class="actions"><button class="primary">'+(reward?'保存修改':'新增奖励')+'</button>'+
    (reward?'<button type="button" class="quiet" data-cancel-reward>取消</button><button type="button" class="quiet danger" data-remove-reward="'+escape(reward.id)+'">下架</button>':'')+'</div></form></section>'+
    '<section class="card"><h2>AI 作业整理指令</h2><p>贴入老师的作业文字，生成可复制的指令。请用你常用的 AI 整理，核对结果后再添加到任务模板。这里的文字只在当前页面处理。</p>'+
    '<div class="fields"><label>作业原文（请先删掉姓名等信息）<textarea id="assignment" maxlength="3000" placeholder="例如：语文朗读课文两遍，数学完成第 18 页。"></textarea></label>'+
    '<button class="quiet" data-draft>生成整理指令</button><textarea id="prompt" readonly hidden aria-label="生成的 AI 指令"></textarea></div></section>'+
    '<section class="card"><h2>打卡历史和备份</h2><ul class="history">'+(recent.map(day=>'<li>'+escape(day)+' · 完成 '+Object.keys(state.days[day]).length+' 项</li>').join('')||'<li>还没有历史打卡。</li>')+
    '</ul><p>数据保存在当前设备的浏览器。换设备前可导出备份，导入会替换当前记录。每台设备单独设置密码，密码不包含在打卡备份里。</p><div class="actions"><button class="quiet" data-export>导出备份</button><button class="quiet" data-import>导入备份</button><input type="file" accept=".json,application/json" id="import-file" hidden></div></section></div>';
}
const pages = {piano:renderPiano,meals:renderMeals,today:renderToday,punctuation:punctuationBattle.view,english:englishBattle.view,reading:renderReading,water:renderWater,pet:renderPet,shop:renderShop,parent:renderParent};
function render() {
  activeDay = dateKey();
  main.innerHTML = pages[page]();
  document.querySelectorAll('#nav button').forEach(button=>{
    if (button.dataset.page===page) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  });
  punctuationBattle.syncTimer();
  englishBattle.syncTimer();
}
let interval, clock = null;
function timerText() {
  if (!clock) return;
  const remaining = Math.max(0, clock.deadline ? Math.ceil((clock.deadline-Date.now())/1000) : clock.seconds);
  if (remaining===0 && clock.deadline) {
    clock.seconds=0;
    clock.deadline=0;
    announce(clock.onBreak?'休息结束':'计时结束');
  }
  timerDialog.querySelector('.clock').textContent = String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0');
  timerDialog.querySelector('[data-run]').textContent = clock.deadline?'暂停':remaining?'开始':'重新计时';
  timerDialog.querySelector('[data-break]').hidden = !(!remaining && clock.rest && !clock.onBreak);
}
function openTimer(task) {
  clock={seconds:task.minutes*60,duration:task.minutes*60,rest:task.rest,deadline:0,onBreak:false};
  timerDialog.innerHTML='<h2>'+escape(task.name)+'</h2><p id="phase">计时</p><div class="clock"></div><div class="actions"><button class="primary" data-run>开始</button><button class="quiet" data-break hidden>开始休息</button><form method="dialog"><button class="quiet">关闭</button></form></div>';
  timerDialog.showModal();
  timerText();
  clearInterval(interval);
  interval=setInterval(timerText,250);
}
timerDialog.addEventListener('close',()=>{clearInterval(interval);clock=null;});
timerDialog.addEventListener('click',event=>{
  if (event.target.hasAttribute('data-run')) {
    if (clock.deadline) {
      clock.seconds=Math.max(0,Math.ceil((clock.deadline-Date.now())/1000));
      clock.deadline=0;
    } else {
      if (!clock.seconds) clock.seconds=clock.onBreak?clock.rest*60:clock.duration;
      clock.deadline=Date.now()+clock.seconds*1000;
    }
    timerText();
  }
  if (event.target.hasAttribute('data-break')) {
    clock.onBreak=true;
    clock.seconds=clock.rest*60;
    clock.deadline=Date.now()+clock.seconds*1000;
    timerDialog.querySelector('#phase').textContent='休息时间 · 喝口水，看看远处';
    timerText();
  }
});
function validBackup(data) {
  const record = value => !!value && typeof value==='object' && !Array.isArray(value);
  const str = value => typeof value==='string';
  const num = (value,max) => Number.isInteger(value)&&value>=0&&value<=max;
  const id = value => str(value)&&/^[\w-]{1,64}$/.test(value)&&!['__proto__','constructor','prototype'].includes(value);
  const date = value => /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(value+'T00:00:00Z')) && new Date(value+'T00:00:00Z').toISOString().slice(0,10)===value;
  const validTasks = list => Array.isArray(list) &&
    list.every(t=>record(t)&&id(t.id)&&str(t.name)&&str(t.icon)&&str(t.note)&&num(t.points,20)&&num(t.minutes,180)&&num(t.rest,30)) &&
    new Set(list.map(t=>t.id)).size===list.length;
  const currency = item => item.currency===undefined || ['stars','family'].includes(item.currency);
  const validWater = value => record(value)&&Object.entries(value).every(([day,count])=>date(day)&&day<=dateKey()&&num(count,99));
  const validRead = value => record(value)&&Object.entries(value).every(([day,min])=>date(day)&&day<=dateKey()&&num(min,999));
  const validMeals = value => record(value)&&Object.entries(value).every(([day,meals])=>
    date(day)&&day<=dateKey()&&record(meals)&&Object.entries(meals).every(([meal,steps])=>
      Object.hasOwn(mealNames,meal)&&record(steps)&&Object.entries(steps).every(([step,value])=>step==='feeling'
        ? str(value)&&Object.hasOwn(mealFeelings,value)
        : Object.hasOwn(mealSteps,step)&&value===true)));
  const validAccount = value => record(value)&&record(value.days)&&Object.entries(value.days).every(([day,met])=>date(day)&&day<=dateKey()&&typeof met==='boolean')&&num(value.opening,99999);
  const validAccounts = value => record(value)&&validAccount(value.dad)&&validAccount(value.mom);
  return record(data)&&[1,2,3,4,5].includes(data.version)&&
    (data.practiceDays===undefined||validRead(data.practiceDays))&&
    (data.mealDays===undefined||validMeals(data.mealDays))&&validTasks(data.tasks)&&Array.isArray(data.rewards)&&record(data.days)&&Array.isArray(data.requests)&&
    data.rewards.every(r=>record(r)&&id(r.id)&&str(r.name)&&str(r.icon)&&num(r.cost,999)&&r.cost>0&&currency(r))&&
    Object.entries(data.days).every(([day,items])=>/^\d{4}-\d{2}-\d{2}$/.test(day)&&record(items)&&Object.entries(items).every(([task,row])=>id(task)&&record(row)&&num(row.points,20)))&&
    data.requests.every(r=>record(r)&&id(r.id)&&str(r.name)&&num(r.cost,999)&&r.cost>0&&currency(r)&&['pending','approved','denied'].includes(r.status)&&(r.owner===undefined||['dad','mom'].includes(r.owner)))&&
    [data.rewards,data.requests].every(items=>new Set(items.map(item=>item.id)).size===items.length)&&
    (data.version===1 || (record(data.plans)&&Object.keys(weekendPlans).every(plan=>validTasks(data.plans[plan]))&&
      (data.version>=4||(record(data.familyDays)&&Object.entries(data.familyDays).every(([day,value])=>date(day)&&day<=dateKey()&&typeof value==='boolean')&&num(data.familyOpening,99999)))&&
      record(data.mastered)&&Object.entries(data.mastered).every(([q,value])=>/^(0|[1-9][0-9]*)$/.test(q)&&Number(q)<questions.length&&value===true)&&
      (data.version===2||validWater(data.waterDays))&&
      (data.version<4||validAccounts(data.accounts))&&
      (data.version<5||validRead(data.readDays))));
}
document.querySelector('#nav').addEventListener('click',event=>{
  const button=event.target.closest('[data-page]');
  if (!button) return;
  if(page==='parent'&&button.dataset.page!=='parent') lockParent();
  page=button.dataset.page;
  render();
  window.scrollTo(0,0);
});
main.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button) return;
  const d=button.dataset;
  if(page==='parent' && parentUnlocked()) {
    if('parentLock' in d){lockParent();return;}
    if('changePassword' in d){changingPassword=true;render();return;}
    if('cancelPassword' in d){changingPassword=false;render();return;}
    refreshParentLock();
  }
  if(page==='parent' && !parentUnlocked()) return;
  if(d.open) {page=d.open;render();window.scrollTo(0,0);return;}
  if(page==='piano'&&'pianoTimer' in d) {
    openTimer({name:'弹琴练习',minutes:pianoGoal,rest:0});
    return;
  }
  if(page==='piano'&&'pianoAdd' in d) {
    savePractice(Math.min(999,practiceMinutes(dateKey())+Number(d.pianoAdd)));
    return;
  }
  if(page==='meals'&&d.meal&&(d.mealStep||d.mealFeeling)) {
    saveMealChoice(d.meal,d.mealStep,d.mealFeeling);
    return;
  }
  if(d.check) {
    const task=activeTasks().find(item=>item.id===d.check);
    if(!task) return;
    const day=dateKey(), checked=Object.hasOwn(today(),task.id);
    if(checked && earned()-allocated()<today()[task.id].points) {
      announce('这些星星已用于兑换，暂时不能撤销打卡。'); return;
    }
    if(update(next=>{
      const log=next.days[day] ||= {};
      if(checked) {
        delete log[task.id];
        if (!Object.keys(log).length) delete next.days[day];
      } else log[task.id]={points:task.points};
    })) {
      render();
      const control=[...main.querySelectorAll('[data-check]')].find(control=>control.dataset.check===task.id);
      control?.focus({preventScroll:true});
      if(!checked) celebrate(control);
      announce(checked?'已撤销打卡':task.points?'打卡完成！获得 '+task.points+' 颗星星':'打卡完成！');
    }
  }
  if(d.water) {
    const delta=Number(d.water);
    const before=waterToday();
    const after=Math.max(0,Math.min(99,before+delta));
    if(after===before) return;
    if(update(next=>{next.waterDays[dateKey()]=after;})) {
      render();
      const btn=main.querySelector('[data-water]');
      if(delta>0 && (after===waterGoal||after===waterGoal+1)) celebrate(btn);
      announce(delta>0?'喝水 +1，身体棒棒！':(after?'已撤销一杯':'今天还没喝过水'));
    }
  }
  if(d.timer) {
    const task=activeTasks().find(item=>item.id===d.timer);
    if(task) openTimer(task);
  }
  if(d.read) {
    const day=dateKey(), starKey='habit-read';
    if(d.read==='toggle') {
      const checked=Object.hasOwn(today(),starKey);
      if(checked) {
        if(earned()-allocated()<2){announce('这 2 颗星星已用于兑换，暂时不能撤销。');return;}
        if(update(next=>{const log=next.days[day];if(log){delete log[starKey];if(!Object.keys(log).length)delete next.days[day];}delete next.readDays[day];})) {
          render();announce('已撤销今天的读书打卡。');
        }
      } else if(update(next=>{const log=next.days[day] ||= {};log[starKey]={points:2};next.readDays[day]=15;})) {
        render();celebrate(main.querySelector('[data-read="toggle"]'));announce('读书打卡完成！获得 2 颗星星 ★');
      }
    } else {
      const delta=Number(d.read)||0;
      const before=state.readDays[day]||0;
      const after=Math.max(0,Math.min(999,before+delta));
      if(after===before||!delta) return;
      if(update(next=>{next.readDays[day]=after;})) {render();announce('今天阅读 '+after+' 分钟，真棒！');}
    }
    return;
  }
  if(page==='punctuation'||page==='english') {
    (page==='punctuation'?punctuationBattle:englishBattle).handle(d);
    return;
  }
  if(d.buy) {
    const reward=state.rewards.find(item=>item.id===d.buy);
    if(!reward) return;
    const owner=reward.currency==='family'?(main.querySelector('[data-owner="'+CSS.escape(reward.id)+'"]')?.value||'dad'):undefined;
    const balance=reward.currency==='family'?memberBalance(owner):earned()-allocated();
    if(balance>=reward.cost && update(next=>next.requests.push({id:uid(),name:reward.name,cost:reward.cost,currency:reward.currency||'stars',owner,status:'pending'}))) {
      render();
      if(owner) celebrate(main.querySelector('[data-buy="'+CSS.escape(reward.id)+'"]'));
      announce(owner?'已从'+accountNames[owner]+'账户提交，等家长确认。':'已提交，等家长确认。');
    } else if(reward.currency==='family') announce(accountNames[owner]+'的余额不够，换一个账户或先攒积分。');
  }
  if(d.approve||d.deny) {
    const request=state.requests.find(item=>item.id===(d.approve||d.deny));
    if(request?.status==='pending' && update(next=>{next.requests.find(item=>item.id===request.id).status=d.approve?'approved':'denied';})) render();
  }
  if(d.edit||'cancelTask' in d) {
    editTask=d.edit||null;render();document.querySelector('#task-form input').focus();
  }
  if(d.editReward||'cancelReward' in d) {
    editReward=d.editReward||null;render();document.querySelector('#reward-form input').focus();
  }
  if(d.delete && update(next=>{const list=planTasks(next,editorPlan); const i=list.findIndex(item=>item.id===d.delete); if(i>=0) list.splice(i,1);})) {editTask=null;render();}
  if(d.removeReward && update(next=>{next.rewards=next.rewards.filter(item=>item.id!==d.removeReward);})) {editReward=null;render();}
  if(d.up && update(next=>{
    const list=planTasks(next,editorPlan);
    const i=list.findIndex(item=>item.id===d.up);
    if(i>0) [list[i-1],list[i]]=[list[i],list[i-1]];
  })) render();
  if('draft' in d) {
    const assignment=document.querySelector('#assignment').value.trim();
    if(!assignment) {announce('请先输入作业原文。');return;}
    const prompt=document.querySelector('#prompt');
    prompt.value='请将以下三年级作业拆成可独立完成的小任务。用表格返回「任务名｜科目｜预计分钟｜孩子看得懂的提示」。保留截止时间，超出 20 分钟的建议分段，含糊的内容标为待家长确认。请不要代写作业或自行补充老师没有布置的内容。\n\n作业原文：\n'+assignment;
    prompt.hidden=false;prompt.focus();prompt.select();
  }
  if('export' in d) {
    const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
    const link=document.createElement('a');
    link.href=url;link.download='star-study-backup-'+dateKey()+'.json';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  if('import' in d) document.querySelector('#import-file').click();
});
main.addEventListener('change',async event=>{
  if(page!=='parent'||!parentUnlocked()) return;
  if(event.target.id==='plan-select'){editorPlan=event.target.value;editTask=null;render();return;}
  if(event.target.id!=='import-file') return;
  const file=event.target.files[0];
  event.target.value='';
  if(!file) return;
  try {
    if(file.size>2_000_000) throw new Error();
    const data=JSON.parse(await file.text());
    if(!validBackup(data)) throw new Error();
    if(!confirm('导入会替换这台设备上的任务、积分和历史。确定导入？')) return;
    if(!parentUnlocked()||page!=='parent') return;
    if(update(next=>Object.assign(next,{practiceDays:{},mealDays:{}},upgrade(data)))) {editTask=null;editReward=null;render();announce('备份已导入。');}
  } catch {announce('无法导入，请选择星星学习台导出的有效备份。');}
});
main.addEventListener('submit',async event=>{
  event.preventDefault();
  const form=event.target;
  const input=new FormData(form);
  if(page==='piano'&&form.id==='piano-form') {
    savePractice(Number(input.get('minutes')));
    return;
  }
  if(form.id==='parent-auth' && page==='parent'){
    if(authBusy) return;
    const feedback=form.querySelector('#auth-feedback');
    const submit=form.querySelector('button[type="submit"], button.primary');
    const startingSession=unlockedUntil;
    const change=changingPassword&&parentUnlocked();
    const newPassword=input.get('new');
    authBusy=true;submit.disabled=true;
    try {
      const record=getPassword();
      if(newPassword!==null&&newPassword!==input.get('confirm')){
        feedback.textContent='两次输入的密码不一致。';return;
      }
      if(newPassword!==null&&newPassword.trim().length<6){
        feedback.textContent='请输入至少 6 个字符的密码。';return;
      }
      if(record) {
        if(record.retryAt>Date.now()) {feedback.textContent='尝试次数过多，请稍后重试。';return;}
        if(!await parentPasswords.match(input.get('current')||'',record)){
          const misses=(record.retryAt?0:record.misses||0)+1;
          localStorage.setItem(passwordKey,JSON.stringify({...record,misses,retryAt:misses>=5?Date.now()+60000:0}));
          feedback.textContent=misses>=5?'请等 1 分钟再试。':'密码不正确，请再试一次。';return;
        }
      }
      const replacement=(!record||change)&&newPassword!==null?await parentPasswords.make(newPassword):record;
      if(!replacement||!form.isConnected||page!=='parent'||startingSession!==unlockedUntil) return;
      localStorage.setItem(passwordKey,JSON.stringify({...replacement,misses:0,retryAt:0}));
      refreshParentLock();
      changingPassword=false;
      render();
      if(newPassword!==null) announce('家长密码已保存。');
    } catch {feedback.textContent='无法保存或验证密码，请检查浏览器是否允许保存本机数据。';}
    finally {authBusy=false;submit.disabled=false;}
    return;
  }
  if(page!=='parent'||!parentUnlocked()) return;
  refreshParentLock();
  const familyForm=form.id.match(/^family-form-(dad|mom)$/);
  const openingForm=form.id.match(/^opening-form-(dad|mom)$/);
  if(familyForm||openingForm) {
    const owner=(familyForm||openingForm)[1];
    const day=input.get('day'), met=input.get('met')==='yes', opening=Number(input.get('opening'));
    const candidate={...state,accounts:{dad:{...state.accounts.dad,days:{...state.accounts.dad.days}},
      mom:{...state.accounts.mom,days:{...state.accounts.mom.days}}}};
    if(familyForm) {
      if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||day>dateKey()) return;
      candidate.accounts[owner].days[day]=met;
    } else {
      if(!Number.isInteger(opening)||opening<0||opening>99999) return;
      candidate.accounts[owner].opening=opening;
    }
    if(memberBalance(owner,candidate)<0) {announce('这部分积分已经用于兑换，调整后余额不能为负。');return;}
    if(update(next=>{next.accounts=candidate.accounts;})) {
      render();announce(accountNames[owner]+'的积分已保存。');
    }
    return;
  }
  if(form.id==='task-form') {
    const item={id:editTask||uid(),icon:input.get('icon'),name:input.get('name').trim(),note:input.get('note').trim(),points:Number(input.get('points')),minutes:Number(input.get('minutes')),rest:Number(input.get('rest'))};
    if(!item.name){announce('请填写任务名。');return;}
    if(update(next=>{
      const list=planTasks(next,editorPlan);
      const i=list.findIndex(task=>task.id===item.id);
      if(i<0) list.push(item); else list[i]=item;
    })) {editTask=null;render();announce('任务已保存。');}
  }
  if(form.id==='reward-form') {
    const item={id:editReward||uid(),icon:state.rewards.find(r=>r.id===editReward)?.icon||'🎁',name:input.get('name').trim(),cost:Number(input.get('cost')),currency:input.get('currency')};
    if(!item.name){announce('请填写奖励名称。');return;}
    if(update(next=>{
      const i=next.rewards.findIndex(reward=>reward.id===item.id);
      if(i<0) next.rewards.push(item); else next.rewards[i]=item;
    })) {editReward=null;render();announce('奖励已保存。');}
  }
});
function checkDay() {if(dateKey()!==activeDay&&['today','piano','meals'].includes(page)) render();}
document.addEventListener('visibilitychange',checkDay);
setInterval(checkDay,30000);
render();
if(readError) announce('无法读取原有数据，请先检查浏览器存储。');
function offlineText() {
  if(offlineReady) return '离线内容已准备好。可以关掉 Wi-Fi，重新打开学习台测试。';
  return '此入口还没有离线缓存。家庭 HTTP 网址需要托管设备保持开启。';
}
function markOffline(event) {
  if(event.data?.type!=='study-desk-offline' || event.data?.version!==17) return;
  offlineReady=true;
  const status=document.querySelector('#offline-status');
  if(status) status.textContent=offlineText();
}
if('serviceWorker' in navigator && location.protocol!=='file:') {
  const check=()=>navigator.serviceWorker.controller?.postMessage({type:'study-desk-check'});
  navigator.serviceWorker.addEventListener('message',markOffline);
  navigator.serviceWorker.addEventListener('controllerchange',check);
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(check).catch(()=>{});
  if(navigator.storage?.persist) navigator.storage.persist().catch(()=>{});
}
