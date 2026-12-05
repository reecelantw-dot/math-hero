/* 英文題庫：想新增題目，照格式在清單裡多加一行即可。
   d 是難度：1 簡單、2 普通、3 較難（題目皆為自編，建議由老師或家長檢查）。 */
const ENG={
  // [表情符號, 單字, 難度]
  pic:[["🍎","apple",1],["🐱","cat",1],["🐶","dog",1],["📖","book",1],["☀️","sun",1],["🌙","moon",1],["🚗","car",1],["🏠","house",1],["🐟","fish",1],["🌳","tree",1],
    ["🐘","elephant",2],["🍌","banana",2],["🚌","bus",2],["✏️","pencil",2],["🎂","cake",2],["🐦","bird",2],["🌧️","rain",2],
    ["🚲","bicycle",3],["🦁","lion",3],["🌈","rainbow",3],["🍉","watermelon",3],["🎹","piano",3],
    ["🥁","drums",2],["🎸","guitar",2],["🎻","violin",2],["🎺","trumpet",3],["🎷","saxophone",3],
    ["🍞","bread",1],["🥛","milk",1],["🥚","egg",1],["🍊","orange",1],["🐷","pig",1],["🐮","cow",1],["🐴","horse",1],["🐸","frog",1],["🐰","rabbit",1],["⭐","star",1],["🔑","key",1],["🔥","fire",1],["🍇","grapes",2],["🥕","carrot",2],["🐑","sheep",2],["🐢","turtle",2],["🐍","snake",2],["🦆","duck",2],["🐔","chicken",2],["⏰","clock",2],["🚂","train",2],["🚢","ship",2],["👟","shoe",2],["🎩","hat",2],["🍕","pizza",2],["❄️","snow",2],["🐒","monkey",2],["🍓","strawberry",3],["✂️","scissors",3],["👓","glasses",3],["🎒","backpack",3],["🚀","rocket",3],["✈️","airplane",3],["☂️","umbrella",3],["🍦","ice cream",3],["🥪","sandwich",3]],
  // [英文, 中文, 難度]
  zh:[["red","紅色",1],["blue","藍色",1],["big","大的",1],["small","小的",1],["happy","快樂的",1],["water","水",1],["school","學校",1],["teacher","老師",1],["friend","朋友",1],["mother","媽媽",1],
    ["breakfast","早餐",2],["yesterday","昨天",2],["beautiful","美麗的",2],["library","圖書館",2],["brother","哥哥",2],
    ["vegetable","蔬菜",3],["dangerous","危險的",3],["weather","天氣",3],["birthday","生日",3],["favorite","最喜歡的",3],
    ["drums","鼓",2],["guitar","吉他",2],["violin","小提琴",2],["flute","長笛",2],["cello","大提琴",3],["cymbals","鈸",3],["keyboard","電子琴",3],["recorder","直笛",3],["saxophone","薩克斯風",3],["trumpet","喇叭",3],
    ["green","綠色",1],["yellow","黃色",1],["black","黑色",1],["white","白色",1],["eye","眼睛",1],["ear","耳朵",1],["nose","鼻子",1],["mouth","嘴巴",1],["hand","手",1],["foot","腳",1],["father","爸爸",1],["boy","男孩",1],["girl","女孩",1],["eat","吃",1],["drink","喝",1],["run","跑",1],["jump","跳",1],["sleep","睡覺",1],["Monday","星期一",2],["Sunday","星期日",2],["spring","春天",2],["summer","夏天",2],["autumn","秋天",2],["winter","冬天",2],["morning","早上",2],["night","晚上",2],["hospital","醫院",2],["market","市場",2],["park","公園",2],["kitchen","廚房",2],["doctor","醫生",2],["police","警察",2],["tired","累的",2],["hungry","餓的",2],["farmer","農夫",3],["difficult","困難的",3],["important","重要的",3],["delicious","美味的",3],["thirsty","口渴的",3],["museum","博物館",3],["airport","機場",3],["restaurant","餐廳",3],["language","語言",3],["homework","家庭作業",3]],
  // [提示表情符號, 缺一個字母的單字, 答案字母, 難度]
  spell:[["🍎","app_e","l",1],["🐶","d_g","o",1],["📖","b_ok","o",1],["☀️","s_n","u",1],["🚗","c_r","a",1],["🐟","f_sh","i",1],["🌳","tr_e","e",1],
    ["🏠","h_use","o",2],["🚌","b_s","u",2],["🎂","ca_e","k",2],["✏️","pen_il","c",2],["🍌","ban_na","a",2],
    ["🐘","ele_hant","p",3],["🌈","rain_ow","b",3],
    ["🥁","dr_ms","u",2],["🎸","guit_r","a",2],["🎻","vio_in","l",3],["🎺","trum_et","p",3],["🎷","sax_phone","o",3],
    ["🐷","p_g","i",1],["🐮","c_w","o",1],["🥚","e_g","g",1],["🥛","mil_","k",1],["⭐","st_r","a",1],["🔑","k_y","e",1],["🍞","br_ad","e",2],["🐸","fr_g","o",2],["🐰","rab_it","b",2],["🍊","or_nge","a",2],["🚂","tr_in","a",2],["🌸","flo_er","w",2],["⏰","cl_ck","o",2],["🐒","mon_ey","k",2],["🍇","gr_pes","a",3],["☂️","umbr_lla","e",3],["✈️","airp_ane","l",3],["🚀","roc_et","k",3],["🍓","straw_erry","b",3],["🥕","car_ot","r",3]],
  letters:["a","e","i","o","u","b","c","k","l","m","n","p","r","s","t","g","w","d","f","h"],
  // [單字, 反義字, 難度]
  ant:[["hot","cold",1],["big","small",1],["up","down",1],["open","close",1],["happy","sad",1],["day","night",1],["fast","slow",1],["old","new",1],["long","short",1],
    ["early","late",2],["easy","difficult",2],["clean","dirty",2],["strong","weak",2],["full","empty",2],["dark","bright",3],
    ["good","bad",1],["tall","short",1],["come","go",1],["in","out",1],["yes","no",1],["high","low",1],["wet","dry",2],["right","wrong",2],["buy","sell",2],["rich","poor",2],["thick","thin",2],["heavy","light",2],["near","far",2],["summer","winter",2],["begin","end",2],["laugh","cry",2],["love","hate",3],["push","pull",3],["borrow","lend",3]]
};
let _lastEng="";
function makeEng(dd=1){
  const ok=l=>l.filter(x=>x[x.length-1]<=dd);
  let q;
  for(let t=0;t<6;t++){
    const k=_pick(["pic","zh","spell","ant"]);
    if(k==="pic"){const [e,a]=_pick(ok(ENG.pic));q={text:`${e}　是哪個英文單字？`,ans:a,opts:_shuf([a,..._others(ENG.pic.map(x=>x[1]),3,a)])}}
    else if(k==="zh"){const [w,a]=_pick(ok(ENG.zh));q={text:`「${w}」的中文是？`,ans:a,opts:_shuf([a,..._others(ENG.zh.map(x=>x[1]),3,a)])}}
    else if(k==="spell"){const [e,w,a]=_pick(ok(ENG.spell));q={text:`${e}　${w}`,ans:a,opts:_shuf([a,..._others(ENG.letters,3,a)])}}
    else{const [w,a]=_pick(ok(ENG.ant));q={text:`「${w}」的反義字是？`,ans:a,opts:_shuf([a,..._others(ENG.ant.map(x=>x[1]),3,a)])}}
    if(q.text!==_lastEng)break;
  }
  _lastEng=q.text;q.chi=true;
  return q;
}
