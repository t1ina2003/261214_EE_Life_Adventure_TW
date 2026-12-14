// 劇情: Claude(主線46節點) + Antigravity(隨機事件18+結局14); 協調整合: Muse
window.GAME_DATA = {
 "nodes": [
  {
   "id": "n01",
   "stage": "高三暑假",
   "title": "填志願之夜",
   "scene": "客廳",
   "lines": [
    {
     "who": "旁白",
     "text": "放榜那晚，電視在播颱風路徑，全家圍著一台筆電，比看颱風還緊張。"
    },
    {
     "who": "媽媽",
     "text": "填電機啦！隔壁陳媽媽的兒子讀電機，三十歲就在竹北買房了。"
    },
    {
     "who": "親戚",
     "text": "（家族LINE群組）讀什麼都好啦，以後過年紅包記得包大包一點。"
    },
    {
     "who": "旁白",
     "text": "你的游標在「電機工程學系」和「其實我也不知道我想幹嘛」之間來回飄。"
    }
   ],
   "choices": [
    {
     "text": "聽媽媽的，電機填第一志願",
     "sub": "孝順值滿點，人生自主權暫時寄放",
     "effects": {
      "gpa": 2,
      "happy": -3,
      "pride": 5,
      "money": 1
     },
     "flags": {
      "dream": "none"
     },
     "next": "n02",
     "toast": "媽媽在群組發了十張長輩圖慶祝，你還沒開學就被當成工程師了。"
    },
    {
     "text": "偷偷把喜歡的科系排前面",
     "sub": "結果分數只夠上電機，命運的冷笑話",
     "effects": {
      "happy": 3,
      "pride": -2,
      "social": 1,
      "skill": 1
     },
     "flags": {
      "dream": "other"
     },
     "next": "n02",
     "toast": "放榜了：電機系。宇宙聽到你的願望，然後已讀不回。"
    },
    {
     "text": "去廟裡擲筊決定",
     "sub": "把人生交給神明，至少出事可以怪祂",
     "effects": {
      "happy": 4,
      "pride": -4,
      "social": 2,
      "money": -1
     },
     "flags": {
      "dream": "god"
     },
     "next": "n02",
     "toast": "連續三個聖筊。神明也覺得你適合在竹科爆肝。"
    }
   ]
  },
  {
   "id": "n02",
   "stage": "大一",
   "title": "宿舍第一晚",
   "scene": "四人房宿舍",
   "lines": [
    {
     "who": "旁白",
     "text": "四人房，床板硬得像人生，冷氣要插卡，卡裡餘額是零。"
    },
    {
     "who": "室友阿哲",
     "text": "嗨我阿哲，高中玩樂團，我爸說吉他不能當飯吃，所以我來讀電機。"
    },
    {
     "who": "室友阿哲",
     "text": "欸你有帶延長線嗎？我帶了三台螢幕一台電競主機，宿舍電流應該撐得住吧？"
    },
    {
     "who": "媽媽",
     "text": "（LINE）到了沒？有吃飯嗎？冷氣不要吹整晚，會頭痛。"
    }
   ],
   "choices": [
    {
     "text": "跟阿哲開黑打到凌晨三點",
     "sub": "兄弟情建立，生理時鐘崩壞",
     "effects": {
      "social": 8,
      "happy": 6,
      "liver": 5,
      "gpa": -3
     },
     "flags": {
      "bro": true
     },
     "next": "n03",
     "toast": "跳電了。整層樓一起罵髒話，這就是大學的第一堂團體課。"
    },
    {
     "text": "乖乖整理書桌，先預習微積分",
     "sub": "你是那種會被室友默默當成怪人的人",
     "effects": {
      "gpa": 5,
      "skill": 3,
      "social": -4,
      "happy": -2
     },
     "flags": {},
     "next": "n03",
     "toast": "阿哲回頭看你一眼：「兄弟，今天才開學第零天。」"
    },
    {
     "text": "跟媽媽視訊四十五分鐘",
     "sub": "報平安報到室友都認識你媽了",
     "effects": {
      "happy": 3,
      "social": -3,
      "pride": -3,
      "liver": -1
     },
     "flags": {
      "mama": true
     },
     "next": "n03",
     "toast": "媽媽要求你把鏡頭轉一圈給她看宿舍，阿哲穿著內褲入鏡。"
    }
   ]
  },
  {
   "id": "n03",
   "stage": "大一",
   "title": "選課系統當機",
   "scene": "宿舍書桌",
   "lines": [
    {
     "who": "旁白",
     "text": "早上九點整，全校兩萬人同時按下「加選」。"
    },
    {
     "who": "選課系統",
     "text": "503 Service Unavailable。請稍後再試。（你的稍後可能是下學期）"
    },
    {
     "who": "學姊小芬",
     "text": "學弟，那門通識超甜，不點名期末交心得就A+，我大一是在7-11用超商wifi搶到的。"
    },
    {
     "who": "室友阿哲",
     "text": "靠北，我F5按到鍵盤冒煙了，學校系統是用馬鈴薯架的嗎？"
    }
   ],
   "choices": [
    {
     "text": "開三台裝置狂按F5拚了",
     "sub": "手指抽筋換一門甜課，值得",
     "effects": {
      "happy": 5,
      "liver": 4,
      "gpa": 3,
      "skill": -1
     },
     "flags": {
      "sweet_course": true
     },
     "next": "n04",
     "toast": "搶到了！但順手也誤加了一門早八的日文。"
    },
    {
     "text": "跑系辦拿紙本加簽單求老師",
     "sub": "用人情突破數位封鎖",
     "effects": {
      "social": 5,
      "pride": -4,
      "gpa": 2,
      "liver": 2
     },
     "flags": {
      "sign_up": true
     },
     "next": "n04",
     "toast": "老師簽了，但說：「我記住你的臉了。」這句話讓你背脊發涼。"
    },
    {
     "text": "隨便啦，被分到什麼上什麼",
     "sub": "佛系選課，人生隨機",
     "effects": {
      "happy": 2,
      "gpa": -4,
      "liver": -2,
      "pride": -1
     },
     "flags": {},
     "next": "n04",
     "toast": "你被分到一門叫「量子力學與人生哲學」的通識，期中要交十頁報告。"
    }
   ]
  },
  {
   "id": "n04",
   "stage": "大一",
   "title": "微積分期中前夜",
   "scene": "凌晨兩點的麥當勞",
   "lines": [
    {
     "who": "旁白",
     "text": "凌晨兩點的麥當勞，放眼望去半間店都是你的同學。"
    },
    {
     "who": "室友阿哲",
     "text": "我剛發現一件事，我連極限的定義都看不懂，那我前面八週在幹嘛？"
    },
    {
     "who": "學姊小芬",
     "text": "考古題傳你了，但陳老師每年都會出一題考古沒出過的，專門篩選人類。"
    },
    {
     "who": "教授陳老師",
     "text": "（課程公告）明天考試範圍：第一章到第五章，以及各位的良心。"
    }
   ],
   "choices": [
    {
     "text": "點一杯大冰奶，通宵刷考古題",
     "sub": "肝在哭，但分數會笑",
     "effects": {
      "gpa": 8,
      "liver": 8,
      "happy": -4,
      "skill": 3
     },
     "flags": {
      "allnighter": 1
     },
     "next": "n05",
     "toast": "考卷發下來那一刻你懂了：那題沒出過的，就是第一題。"
    },
    {
     "text": "睡飽再說，隨緣",
     "sub": "腦袋清醒但內容空白",
     "effects": {
      "gpa": -4,
      "liver": -4,
      "happy": 4,
      "pride": 2
     },
     "flags": {},
     "next": "n05",
     "toast": "精神超好地看著自己什麼都不會，這也是一種清明。"
    },
    {
     "text": "揪讀書會，實際上在聊八卦",
     "sub": "知識沒長，人脈長了",
     "effects": {
      "social": 8,
      "gpa": -2,
      "happy": 5,
      "liver": 3
     },
     "flags": {
      "study_group": true
     },
     "next": "n05",
     "toast": "你們三個小時討論了誰跟誰在一起，微積分討論了五分鐘。"
    }
   ]
  },
  {
   "id": "n05",
   "stage": "大一",
   "title": "社團博覽會",
   "scene": "校園廣場",
   "lines": [
    {
     "who": "旁白",
     "text": "社團攤位從圖書館一路排到活動中心，每攤都在發乖乖和糖果。"
    },
    {
     "who": "學姊小芬",
     "text": "來熱舞社啦！期末成發超熱血，而且電機系的來跳舞會被當成稀有動物。"
    },
    {
     "who": "室友阿哲",
     "text": "我要去吉他社，延續被我爸扼殺的夢想。"
    },
    {
     "who": "系學會學長",
     "text": "系學會缺幹部喔，寫在履歷上超好看，雖然面試官從來沒問過。"
    }
   ],
   "choices": [
    {
     "text": "加入熱舞社，挑戰自我",
     "sub": "肢體協調度跟電路一樣需要debug",
     "effects": {
      "happy": 8,
      "social": 7,
      "gpa": -4,
      "liver": 3
     },
     "flags": {
      "club": "dance"
     },
     "next": "n06",
     "toast": "第一次練舞你左右不分，學姊說你很有「工程師的節奏感」。"
    },
    {
     "text": "當系學會幹部",
     "sub": "辦迎新、算帳、被學弟妹靠北",
     "effects": {
      "social": 6,
      "skill": 2,
      "liver": 6,
      "pride": 4,
      "happy": -2
     },
     "flags": {
      "club": "council"
     },
     "next": "n06",
     "toast": "你負責的宿營預算超支兩萬，會計學長看你的眼神像看一顆燒掉的晶片。"
    },
    {
     "text": "不參加，回宿舍自學 Python",
     "sub": "孤獨的強者，或只是孤獨",
     "effects": {
      "skill": 7,
      "social": -6,
      "happy": -2,
      "gpa": 2
     },
     "flags": {
      "club": "none"
     },
     "next": "n06",
     "toast": "你寫出第一個爬蟲，用來搶學餐的限量雞腿便當。"
    }
   ]
  },
  {
   "id": "n06",
   "stage": "大一",
   "title": "第一次夜衝",
   "scene": "夜市與山路",
   "lines": [
    {
     "who": "旁白",
     "text": "晚上十一點，宿舍群組跳出一句：「夜衝，走不走？」"
    },
    {
     "who": "室友阿哲",
     "text": "我剛買了二手勁戰，八千塊，除了喇叭不會響以外全車都會響。"
    },
    {
     "who": "學姊小芬",
     "text": "先去夜市吃大腸包小腸配珍奶，再衝山上看日出，經典路線。"
    },
    {
     "who": "媽媽",
     "text": "（已讀）你明天不是有早八？"
    }
   ],
   "choices": [
    {
     "text": "衝了！夜市加山頂看日出",
     "sub": "青春的代價是早八缺席",
     "effects": {
      "happy": 10,
      "social": 7,
      "liver": 7,
      "gpa": -5,
      "money": -1
     },
     "flags": {
      "night_ride": true
     },
     "next": "n07",
     "toast": "日出很美，IG限動破百讚。點名單上你的名字旁邊是個空格。"
    },
    {
     "text": "只吃一輪夜市就回宿舍",
     "sub": "中庸之道，胃很滿意",
     "effects": {
      "happy": 5,
      "social": 3,
      "money": -1,
      "liver": 1
     },
     "flags": {},
     "next": "n07",
     "toast": "你帶了一袋鹹酥雞回宿舍，成為整層樓最受歡迎的人，持續十分鐘。"
    },
    {
     "text": "拒絕，明天還有早八",
     "sub": "理性的人沒有故事",
     "effects": {
      "gpa": 4,
      "social": -5,
      "happy": -4,
      "liver": -2
     },
     "flags": {},
     "next": "n07",
     "toast": "早八你準時到了，結果老師請假。群組裡全是日出照片。"
    }
   ]
  },
  {
   "id": "n07",
   "stage": "大一",
   "title": "冷氣卡與期末地獄",
   "scene": "悶熱宿舍",
   "lines": [
    {
     "who": "旁白",
     "text": "期末週，室外三十四度，冷氣卡餘額剩零點七度。"
    },
    {
     "who": "室友阿哲",
     "text": "我們四個輪流去超商儲值好不好？上次是我，我記得很清楚。"
    },
    {
     "who": "學姊小芬",
     "text": "普物期末會考整本，背不起來的就直接憑感覺解吧，物理本來就是感覺。"
    },
    {
     "who": "教授陳老師",
     "text": "這次期末我會調分，但我沒說是往哪個方向調。"
    }
   ],
   "choices": [
    {
     "text": "去圖書館蹭冷氣讀到閉館",
     "sub": "佔位戰比期末考還激烈",
     "effects": {
      "gpa": 8,
      "liver": 5,
      "happy": -3,
      "money": 1
     },
     "flags": {},
     "next": "n08",
     "toast": "你六點去排隊佔位，旁邊的人已經在那邊睡了一晚。"
    },
    {
     "text": "儲值冷氣卡，在宿舍讀",
     "sub": "錢包涼了，人也涼了",
     "effects": {
      "gpa": 5,
      "money": -2,
      "happy": 3,
      "social": 2
     },
     "flags": {},
     "next": "n08",
     "toast": "你儲了五百塊，阿哲說下次換他，你知道不會有下次。"
    },
    {
     "text": "放棄這科，暑修再說",
     "sub": "現在躺平，暑假還債",
     "effects": {
      "gpa": -10,
      "happy": 7,
      "liver": -4,
      "pride": -6
     },
     "flags": {
      "summer_class": true
     },
     "next": "n08",
     "toast": "成績出來：59分。陳老師的調分方向揭曉了。"
    }
   ]
  },
  {
   "id": "n08",
   "stage": "大二",
   "title": "選組的岔路",
   "scene": "系館走廊",
   "lines": [
    {
     "who": "學姊小芬",
     "text": "選IC設計就對了，進竹科分紅領到你懷疑人生，當然肝也會讓你懷疑人生。"
    },
    {
     "who": "教授陳老師",
     "text": "電力組現在很缺人，台電、綠能、儲能都要，雖然你們都覺得不潮。"
    },
    {
     "who": "室友阿哲",
     "text": "我要走資工方向，寫code可以穿拖鞋上班，而且不用碰會燒的東西。"
    },
    {
     "who": "旁白",
     "text": "選組單上的框框，像三種不同肝指數的人生。"
    }
   ],
   "choices": [
    {
     "text": "IC設計組，衝竹科",
     "sub": "晶片之島的主旋律",
     "effects": {
      "skill": 6,
      "liver": 5,
      "pride": 6,
      "happy": -2
     },
     "flags": {
      "group": "ic"
     },
     "next": "n09",
     "toast": "你在Dcard科技業板看了三小時分紅文，口水滴到鍵盤上。"
    },
    {
     "text": "電力組，鐵飯碗路線",
     "sub": "不潮，但颱風天大家都需要你",
     "effects": {
      "skill": 4,
      "pride": -2,
      "happy": 3,
      "liver": -2,
      "money": 2
     },
     "flags": {
      "group": "power"
     },
     "next": "n09",
     "toast": "同學問你為什麼選電力，你說：「因為電費一直漲。」"
    },
    {
     "text": "跟阿哲走資工方向",
     "sub": "LeetCode刷不完，但至少能穿拖鞋",
     "effects": {
      "skill": 5,
      "social": 4,
      "gpa": -2,
      "happy": 2
     },
     "flags": {
      "group": "cs"
     },
     "next": "n09",
     "toast": "你們一起開了個GitHub，三天後只剩你在commit。"
    }
   ]
  },
  {
   "id": "n09",
   "stage": "大二",
   "title": "電子學實驗燒晶片",
   "scene": "電子實驗室",
   "lines": [
    {
     "who": "旁白",
     "text": "一股焦味飄出，你的 op-amp 冒出一縷白煙，像在對你的大學生涯默哀。"
    },
    {
     "who": "室友阿哲",
     "text": "你是不是把 VCC 跟 GND 接反了？我上週也是，那顆現在當我的鑰匙圈。"
    },
    {
     "who": "助教",
     "text": "燒掉的自己去電子材料行買，報告照交，數據不能抄。"
    },
    {
     "who": "學姊小芬",
     "text": "別怕，我大二燒了三顆，現在都在幫公司做 tape-out 了。"
    }
   ],
   "choices": [
    {
     "text": "自掏腰包買新的，認真重做",
     "sub": "痛過才會記得哪隻腳是接地",
     "effects": {
      "skill": 8,
      "money": -1,
      "liver": 4,
      "gpa": 3
     },
     "flags": {},
     "next": "n10",
     "toast": "第二次成功了，示波器上的波形美得讓你想哭。"
    },
    {
     "text": "堅稱是麵包板本來就壞的",
     "sub": "甩鍋是一種職場預習",
     "effects": {
      "pride": 4,
      "social": -4,
      "skill": -3,
      "gpa": -2
     },
     "flags": {
      "blame": true
     },
     "next": "n10",
     "toast": "助教拿起你的麵包板測了一下，完全正常。空氣凝結了三秒。"
    },
    {
     "text": "跟阿哲借數據「參考」一下",
     "sub": "兄弟的波形就是你的波形",
     "effects": {
      "gpa": 2,
      "skill": -5,
      "social": 3,
      "pride": -3
     },
     "flags": {
      "copy_lab": true
     },
     "next": "n10",
     "toast": "你們兩個的數據連雜訊都一模一樣，助教笑了，你沒笑。"
    }
   ]
  },
  {
   "id": "n10",
   "stage": "大二",
   "title": "打工還是躺平",
   "scene": "手搖飲店門口",
   "lines": [
    {
     "who": "媽媽",
     "text": "你這個月生活費是不是又花完了？上個月才匯的欸。"
    },
    {
     "who": "學姊小芬",
     "text": "我手上有家教case，國三數學，一小時八百，家長很兇但匯錢很快。"
    },
    {
     "who": "室友阿哲",
     "text": "我在手搖飲打工，時薪基本工資，但員工飲料可以喝到飽，半糖去冰無限續。"
    },
    {
     "who": "旁白",
     "text": "你打開網銀：存款餘額，三位數。"
    }
   ],
   "choices": [
    {
     "text": "接家教，教國三數學",
     "sub": "發現自己國中數學也忘光了",
     "effects": {
      "money": 6,
      "liver": 4,
      "pride": 3,
      "gpa": -2,
      "skill": 1
     },
     "flags": {
      "job": "tutor"
     },
     "next": "n11",
     "toast": "學生問你為什麼要學微積分，你答不出來，因為你自己也想問。"
    },
    {
     "text": "跟阿哲去手搖飲打工",
     "sub": "搖到手臂比二頭肌還壯",
     "effects": {
      "money": 4,
      "social": 6,
      "happy": 3,
      "liver": 5,
      "gpa": -3
     },
     "flags": {
      "job": "boba"
     },
     "next": "n11",
     "toast": "一個客人點了「微微糖、少少冰、珍珠只要三顆」，你開始理解客服人員。"
    },
    {
     "text": "躺平，跟媽媽再要一點",
     "sub": "孝順的反面是啃老",
     "effects": {
      "money": 2,
      "happy": 4,
      "pride": -8,
      "liver": -3
     },
     "flags": {
      "job": "none"
     },
     "next": "n11",
     "toast": "媽媽匯了錢，附帶一句：「你表哥大二就在賺自己的學費了。」"
    }
   ]
  },
  {
   "id": "n11",
   "stage": "大二",
   "title": "聯誼與心動",
   "scene": "KTV包廂",
   "lines": [
    {
     "who": "室友阿哲",
     "text": "跟外文系聯誼！電機系出席率百分之兩百，外文系來了三個。"
    },
    {
     "who": "旁白",
     "text": "抽鑰匙配對，你抽到一個叫小宇的人，笑起來很好看。"
    },
    {
     "who": "小宇",
     "text": "你們電機系是不是都會修電腦？我的筆電開機要五分鐘。"
    },
    {
     "who": "學姊小芬",
     "text": "談戀愛會影響GPA，不談會影響人生，自己選。"
    }
   ],
   "choices": [
    {
     "text": "鼓起勇氣約小宇看電影",
     "sub": "心跳比示波器還不穩",
     "effects": {
      "happy": 10,
      "social": 5,
      "gpa": -4,
      "money": -2,
      "pride": 3
     },
     "flags": {
      "love": true
     },
     "next": "n12",
     "toast": "小宇答應了！你連續三天在宿舍傻笑，阿哲說你像中毒。"
    },
    {
     "text": "幫忙重灌筆電，然後就沒有然後",
     "sub": "官方認證工具人",
     "effects": {
      "skill": 3,
      "social": 2,
      "happy": -5,
      "pride": -5
     },
     "flags": {
      "single": true,
      "tool_man": true
     },
     "next": "n12",
     "toast": "筆電開機變五秒了。小宇說謝謝，然後去跟資管系的人吃宵夜。"
    },
    {
     "text": "不唱歌了，回宿舍寫作業",
     "sub": "單身的人GPA比較高，大概",
     "effects": {
      "gpa": 5,
      "skill": 2,
      "happy": -4,
      "social": -4
     },
     "flags": {
      "single": true
     },
     "next": "n12",
     "toast": "你的作業滿分，你的IG追蹤數也是零成長。"
    }
   ]
  },
  {
   "id": "n12",
   "stage": "大三",
   "title": "找專題教授",
   "scene": "教授辦公室門口",
   "lines": [
    {
     "who": "學姊小芬",
     "text": "陳老師實驗室有冷氣、有咖啡機，代價是每週一早上八點meeting。"
    },
    {
     "who": "教授陳老師",
     "text": "你GPA多少？會Verilog嗎？會Python嗎？最重要的，你會熬夜嗎？"
    },
    {
     "who": "室友阿哲",
     "text": "我找了一個放牛吃草的老師，聽說他自己一學期只來學校三次。"
    },
    {
     "who": "旁白",
     "text": "專題，是電機系學生第一次真正被當成廉價勞工的儀式。"
    }
   ],
   "choices": [
    {
     "text": "進陳老師實驗室",
     "sub": "冷氣是免費的，肝不是",
     "effects": {
      "skill": 9,
      "liver": 6,
      "gpa": 3,
      "happy": -3
     },
     "flags": {
      "lab": "chen"
     },
     "next": "n13",
     "toast": "第一天學長就給你一包程式碼，說：「前一個學弟寫的，他已經逃了。」"
    },
    {
     "text": "跟阿哲找涼教授",
     "sub": "自由的代價是要自己找方向",
     "effects": {
      "happy": 6,
      "skill": -2,
      "liver": -3,
      "pride": -2
     },
     "flags": {
      "lab": "chill"
     },
     "next": "n13",
     "toast": "你的指導教授回信了，內容只有兩個字：「可以。」"
    },
    {
     "text": "找有業界合作的教授",
     "sub": "也許能提早認識未來的老闆",
     "effects": {
      "skill": 5,
      "money": 2,
      "social": 4,
      "liver": 4
     },
     "flags": {
      "lab": "industry"
     },
     "next": "n13",
     "toast": "合作廠商給了你一張NDA，你連這是做什麼的都不能跟媽媽說。"
    }
   ]
  },
  {
   "id": "n13",
   "stage": "大三",
   "title": "專題爆肝與demo",
   "scene": "深夜實驗室",
   "lines": [
    {
     "who": "旁白",
     "text": "demo前一晚十一點，你的FPGA板子突然不亮了。"
    },
    {
     "who": "室友阿哲",
     "text": "我把實驗室的泡麵全吃完了，你的板子還是沒亮，是不是它在抗議？"
    },
    {
     "who": "教授陳老師",
     "text": "明天評審有業界的人，不要給我丟臉，也不要給你自己丟臉。"
    },
    {
     "who": "媽媽",
     "text": "（凌晨一點LINE）睡了沒？不要熬夜啦，肝會壞掉。"
    }
   ],
   "choices": [
    {
     "text": "通宵debug到天亮",
     "sub": "真男人真女人都靠紅牛",
     "effects": {
      "skill": 10,
      "liver": 10,
      "gpa": 4,
      "happy": -4
     },
     "flags": {
      "demo": "live"
     },
     "next": "n14",
     "toast": "早上七點板子亮了，原因是有條線沒插緊。你笑著笑著就哭了。"
    },
    {
     "text": "先錄好備用demo影片",
     "sub": "現場翻車就播影片，業界常識",
     "effects": {
      "skill": 3,
      "liver": 4,
      "pride": -2,
      "gpa": 3
     },
     "flags": {
      "demo": "video"
     },
     "next": "n14",
     "toast": "評審問：「這是現場跑的嗎？」你說：「是……昨天的現場。」"
    },
    {
     "text": "放棄硬修，準備一個動人的故事",
     "sub": "技術不夠，簡報來湊",
     "effects": {
      "social": 6,
      "pride": 4,
      "skill": -4,
      "gpa": -2
     },
     "flags": {
      "demo": "story"
     },
     "next": "n14",
     "toast": "你講失敗經驗講到評審點頭，最後拿了最佳簡報獎。荒謬但有效。"
    }
   ]
  },
  {
   "id": "n14",
   "stage": "大三",
   "title": "竹科企業參訪",
   "scene": "新竹科學園區",
   "lines": [
    {
     "who": "旁白",
     "text": "遊覽車開進竹科，停車場清一色白色休旅車和電動車，像大型工程師培養皿。"
    },
    {
     "who": "主管老K",
     "text": "我們這邊年終加分紅，好的年份可以領到二三十個月，當然不保證啦。"
    },
    {
     "who": "學姊小芬",
     "text": "（實習中）溫馨提醒，on call手機要隨身，洗澡也要帶進去。"
    },
    {
     "who": "室友阿哲",
     "text": "識別證掛在脖子上好帥喔，我要拍一張發IG。"
    }
   ],
   "choices": [
    {
     "text": "主動跟老K要名片問實習",
     "sub": "積極到有點尷尬，但有用",
     "effects": {
      "social": 6,
      "pride": -3,
      "skill": 2,
      "money": 1
     },
     "flags": {
      "know_k": true
     },
     "next": "n15",
     "toast": "老K說：「年輕人不錯，暑假來實習吧，記得帶肝來。」"
    },
    {
     "text": "狂拿贈品和員工餐廳便當",
     "sub": "今天的戰利品：三個環保袋一支筆",
     "effects": {
      "happy": 6,
      "money": 1,
      "social": -1,
      "pride": -2
     },
     "flags": {},
     "next": "n15",
     "toast": "員工餐廳便當比學餐好吃十倍，你開始認真考慮賣肝。"
    },
    {
     "text": "舉手問：「請問平均幾點下班？」",
     "sub": "說出大家都想問的那句話",
     "effects": {
      "pride": 5,
      "social": -4,
      "happy": 3,
      "skill": 1
     },
     "flags": {
      "ask_hours": true
     },
     "next": "n15",
     "toast": "全場安靜三秒，老K笑著說：「看專案。」大家都懂了。"
    }
   ]
  },
  {
   "id": "n15",
   "stage": "大四",
   "title": "大四十字路口",
   "scene": "畢業前的系館頂樓",
   "lines": [
    {
     "who": "媽媽",
     "text": "讀研究所啦，碩士起薪差很多，你舅舅也這樣說。"
    },
    {
     "who": "教授陳老師",
     "text": "推甄我可以幫你寫推薦信，前提是你要留在我的實驗室。"
    },
    {
     "who": "室友阿哲",
     "text": "我要直接當兵然後工作，我這輩子不想再看到考卷。"
    },
    {
     "who": "學姊小芬",
     "text": "出國啊，PhD有獎學金，雖然你會變成那種吃不起外食的留學生。"
    }
   ],
   "choices": [
    {
     "text": "推甄研究所",
     "sub": "再多兩年，換一張竹科門票",
     "effects": {
      "gpa": 4,
      "skill": 3,
      "liver": 3,
      "money": -3
     },
     "flags": {
      "route": "grad"
     },
     "next": "g01",
     "toast": "你推甄上了陳老師實驗室，學姊拍拍你的肩：「歡迎回來地獄。」",
     "req": {
      "min": {
       "gpa": 48
      },
      "label": "GPA 太低，推甄教授已讀不回（需 GPA ≥ 48）"
     }
    },
    {
     "text": "直接就業或考國考",
     "sub": "早點賺錢，早點被扣稅",
     "effects": {
      "money": 4,
      "happy": 2,
      "pride": -2,
      "skill": 1
     },
     "flags": {
      "route": "job"
     },
     "next": "j01",
     "toast": "你把104履歷更新了，自傳寫了三句，其中兩句是在道歉。"
    },
    {
     "text": "準備出國申請",
     "sub": "美國夢，代價是存款和睡眠",
     "effects": {
      "pride": 6,
      "money": -6,
      "liver": 4,
      "skill": 3
     },
     "flags": {
      "route": "abroad"
     },
     "next": "a01",
     "toast": "你買了一本TOEFL單字書，媽媽問你是不是要移民。",
     "req": {
      "min": {
       "skill": 42
      },
      "label": "實力不足，申請季先被勸退（需實力 ≥ 42）"
     }
    }
   ]
  },
  {
   "id": "g01",
   "stage": "碩一",
   "title": "實驗室 meeting",
   "scene": "會議室",
   "lines": [
    {
     "who": "旁白",
     "text": "週一早上八點，十二個人擠在一間會議室，空氣中瀰漫著恐懼與咖啡。"
    },
    {
     "who": "教授陳老師",
     "text": "上週你說要跑的模擬呢？結果呢？圖呢？"
    },
    {
     "who": "學姊小芬",
     "text": "（小聲）我從竹科逃回來讀博了，別問，報告前先深呼吸。"
    },
    {
     "who": "室友阿哲",
     "text": "（LINE）我在站哨，今天看到流星，你呢？"
    }
   ],
   "choices": [
    {
     "text": "硬掰進度，講得很有自信",
     "sub": "簡報能力也是研究能力的一部分",
     "effects": {
      "pride": 5,
      "skill": -2,
      "liver": 4,
      "social": 2
     },
     "flags": {
      "bluff": true
     },
     "next": "g02",
     "toast": "陳老師點點頭：「很好，那下週把你說的這些都做出來。」完了。"
    },
    {
     "text": "老實說：「還沒跑完。」",
     "sub": "誠實是美德，也是被罵的理由",
     "effects": {
      "pride": -5,
      "gpa": 2,
      "skill": 3,
      "happy": -4
     },
     "flags": {},
     "next": "g02",
     "toast": "陳老師沉默了十秒，那十秒比你整個大學都漫長。"
    },
    {
     "text": "跟學姊借圖先頂一下",
     "sub": "學術界的互助會",
     "effects": {
      "social": 4,
      "skill": -3,
      "pride": -2,
      "happy": 2
     },
     "flags": {
      "borrow_fig": true
     },
     "next": "g02",
     "toast": "陳老師說：「這張圖我好像看過。」學姊在旁邊默默喝咖啡。"
    }
   ]
  },
  {
   "id": "g02",
   "stage": "碩一",
   "title": "模擬與paper死線",
   "scene": "工作站機房",
   "lines": [
    {
     "who": "旁白",
     "text": "工作站被二十個job塞滿，你的模擬排在第二十一個，預計跑完時間：下輩子。"
    },
    {
     "who": "教授陳老師",
     "text": "投稿截止是美國時間，所以台灣時間你還多一天，不要浪費。"
    },
    {
     "who": "學姊小芬",
     "text": "記住，deadline如果寫AoE，就是地球最後一個時區，可以再撐幾小時。"
    },
    {
     "who": "媽媽",
     "text": "中秋節不回來烤肉喔？表哥都帶女朋友回來了。"
    }
   ],
   "choices": [
    {
     "text": "三天不睡衝投稿",
     "sub": "肝指數直接衝紅線",
     "effects": {
      "skill": 9,
      "liver": 12,
      "happy": -6,
      "gpa": 4
     },
     "flags": {
      "paper": "top"
     },
     "next": "g03",
     "toast": "截止前三分鐘按下送出，網站轉圈圈轉了兩分鐘，你差點升天。"
    },
    {
     "text": "改投小型研討會保命",
     "sub": "不求頂會，求畢業",
     "effects": {
      "skill": 4,
      "liver": 3,
      "happy": 3,
      "pride": -3
     },
     "flags": {
      "paper": "small"
     },
     "next": "g03",
     "toast": "研討會在墾丁舉辦，你決定把它當成公費旅遊。"
    },
    {
     "text": "回家烤肉，模擬掛著跑",
     "sub": "人生除了paper還有肉",
     "effects": {
      "happy": 8,
      "social": 4,
      "skill": -3,
      "gpa": -3
     },
     "flags": {
      "paper": "late"
     },
     "next": "g03",
     "toast": "回到實驗室發現模擬跑到一半跳電，大樓在年度保養。"
    }
   ]
  },
  {
   "id": "g03",
   "stage": "碩二",
   "title": "老闆說再留一學期",
   "scene": "教授辦公室",
   "lines": [
    {
     "who": "教授陳老師",
     "text": "你的論文還不夠完整，我覺得你再留一學期，對你比較好。"
    },
    {
     "who": "旁白",
     "text": "你看了一眼實驗室新進的三個碩一，突然懂了：他需要有人帶學弟。"
    },
    {
     "who": "學姊小芬",
     "text": "我當年多留兩學期，你這只是新手村而已。"
    },
    {
     "who": "媽媽",
     "text": "同學都去竹科上班了，你怎麼還在學校？要不要媽媽打給教授？"
    }
   ],
   "choices": [
    {
     "text": "上Dcard匿名發文抱怨教授",
     "sub": "網友會挺你，教授可能也會看到",
     "effects": {
      "happy": 6,
      "pride": 4,
      "social": -3,
      "gpa": -2
     },
     "flags": {
      "complain_prof": true
     },
     "next": "g04",
     "toast": "文章爆了，留言第一名：「是不是陳XX？」你立刻刪文，但已經被截圖。"
    },
    {
     "text": "默默接受，順便帶學弟",
     "sub": "多一學期學費，換一份人情",
     "effects": {
      "skill": 5,
      "money": -4,
      "liver": 5,
      "happy": -5,
      "social": 3
     },
     "flags": {
      "stay_extra": true
     },
     "next": "g04",
     "toast": "學弟問你為什麼還沒畢業，你說：「因為我很有責任感。」眼神空洞。"
    },
    {
     "text": "準備好資料跟老師正面談",
     "sub": "用數據說服人，工程師的浪漫",
     "effects": {
      "pride": 6,
      "skill": 3,
      "social": -2,
      "liver": 3
     },
     "flags": {
      "negotiate": true
     },
     "next": "g04",
     "toast": "陳老師看完你的時程表，嘆氣：「好吧，但口試前每週給我進度。」"
    }
   ]
  },
  {
   "id": "g04",
   "stage": "碩二",
   "title": "碩士口試",
   "scene": "系館會議室",
   "lines": [
    {
     "who": "學姊小芬",
     "text": "點心要買好一點，口委吃得開心，問題就少一半，這是科學。"
    },
    {
     "who": "口委",
     "text": "你這個方法，跟前幾年那篇的差別到底在哪裡？"
    },
    {
     "who": "教授陳老師",
     "text": "（點頭）這個問題很好，你回答一下。（完全沒有要幫你的意思）"
    },
    {
     "who": "旁白",
     "text": "你的手心在冒汗，投影片在第十七頁，腦袋在第零頁。"
    }
   ],
   "choices": [
    {
     "text": "冷靜回答，條理分明",
     "sub": "兩年的肝沒有白爆",
     "effects": {
      "skill": 6,
      "pride": 6,
      "gpa": 5,
      "happy": 4
     },
     "flags": {
      "defense": "great"
     },
     "next": "c01",
     "toast": "口委說：「回答得不錯。」你出門後在走廊上無聲尖叫。"
    },
    {
     "text": "坦承沒想過，記下來回去補",
     "sub": "誠實面對，修改意見三頁",
     "effects": {
      "pride": -4,
      "skill": 3,
      "liver": 5,
      "gpa": 2
     },
     "flags": {
      "defense": "revise"
     },
     "next": "c01",
     "toast": "通過了，但修改要求比你的論文本文還長。"
    },
    {
     "text": "買頂級點心加手搖飲討好",
     "sub": "用胃說服大腦",
     "effects": {
      "money": -2,
      "social": 6,
      "pride": -3,
      "happy": 3
     },
     "flags": {
      "defense": "snack"
     },
     "next": "c01",
     "toast": "口委吃著蛋黃酥，問題越問越少，最後在聊哪家珍奶好喝。"
    }
   ]
  },
  {
   "id": "j01",
   "stage": "大四",
   "title": "國考補習班與面試季",
   "scene": "台北補習街",
   "lines": [
    {
     "who": "旁白",
     "text": "補習街的教室擠滿了想進國營的人，冷氣強到像在冷凍人生。"
    },
    {
     "who": "補習班老師",
     "text": "台電、中油、中華電信，考上就是一輩子的鐵飯碗！颱風假照領還有加班費！"
    },
    {
     "who": "室友阿哲",
     "text": "我在104投了一百封履歷，回我的只有詐騙集團跟保險業務。"
    },
    {
     "who": "主管老K",
     "text": "我記得你，參訪那個。來面試吧，白板題三題，不難。"
    }
   ],
   "choices": [
    {
     "text": "全力準備國考",
     "sub": "每天十小時，跟補習班便當培養感情",
     "effects": {
      "gpa": 3,
      "liver": 6,
      "happy": -5,
      "money": -3,
      "skill": 3
     },
     "flags": {
      "exam": true
     },
     "next": "j02",
     "toast": "你把電力系統跟電機機械背到夢裡都在算功率因數。"
    },
    {
     "text": "刷題衝竹科面試",
     "sub": "白板題是工程師的成年禮",
     "effects": {
      "skill": 7,
      "liver": 5,
      "pride": 3,
      "happy": -2
     },
     "flags": {
      "tech_interview": true
     },
     "next": "j02",
     "toast": "面試第三題你答到一半，老K說：「OK，我們聊聊你的興趣吧。」是好是壞？"
    },
    {
     "text": "兩邊都要，時間管理大師",
     "sub": "樣樣通樣樣鬆",
     "effects": {
      "liver": 10,
      "skill": 3,
      "social": -3,
      "happy": -4
     },
     "flags": {
      "exam": true,
      "tech_interview": true
     },
     "next": "j02",
     "toast": "你在補習班教室偷寫LeetCode，被補習班老師點名回答問題。"
    }
   ]
  },
  {
   "id": "j02",
   "stage": "大四",
   "title": "offer與放榜",
   "scene": "家裡客廳",
   "lines": [
    {
     "who": "旁白",
     "text": "同一週，國考放榜和offer信同時寄到，命運很會挑時間。"
    },
    {
     "who": "主管老K",
     "text": "年薪含分紅，第一年大概落在一百多萬到兩百萬之間，看公司狀況啦。"
    },
    {
     "who": "媽媽",
     "text": "國營比較穩啦，不會被裁員，你舅舅說那裡退休金很好。"
    },
    {
     "who": "親戚",
     "text": "我朋友的兒子在大公司上班，年薪三百萬喔，你呢？"
    }
   ],
   "choices": [
    {
     "text": "接竹科offer，衝了",
     "sub": "錢很多，時間很少",
     "effects": {
      "money": 10,
      "liver": 8,
      "pride": 6,
      "happy": -2
     },
     "flags": {
      "career": "tech"
     },
     "next": "c01",
     "toast": "你在IG發了一張識別證照，親戚按讚之後私訊問你薪水多少。"
    },
    {
     "text": "選國營，鐵飯碗到手",
     "sub": "穩定到可以預測三十年後的自己",
     "effects": {
      "money": 5,
      "happy": 5,
      "liver": -3,
      "pride": 2
     },
     "flags": {
      "career": "state"
     },
     "next": "c01",
     "toast": "你被分發到離家三百公里的地方，媽媽說：「穩定最重要。」"
    },
    {
     "text": "都先不接，等更好的",
     "sub": "騎驢找馬，或是騎驢找驢",
     "effects": {
      "pride": 5,
      "money": -3,
      "happy": -3,
      "skill": 2
     },
     "flags": {
      "career": "waiting"
     },
     "next": "c01",
     "toast": "兩週後你收到一封信，是另一間公司的感謝函。"
    }
   ]
  },
  {
   "id": "a01",
   "stage": "大四",
   "title": "TOEFL與申請季",
   "scene": "深夜書桌",
   "lines": [
    {
     "who": "旁白",
     "text": "TOEFL考了三次，口說分數像台灣薪水一樣停滯不前。"
    },
    {
     "who": "學姊小芬",
     "text": "SOP千萬不要寫你從小就喜歡拆收音機，美國教授一年看八百篇。"
    },
    {
     "who": "教授陳老師",
     "text": "推薦信你先寫草稿給我，我再看看要不要簽。"
    },
    {
     "who": "媽媽",
     "text": "申請費一間三千多？你要申請十五間？那是半年的生活費欸。"
    }
   ],
   "choices": [
    {
     "text": "海投十五間，亂槍打鳥",
     "sub": "機率論終於派上用場",
     "effects": {
      "money": -6,
      "liver": 6,
      "pride": 2,
      "skill": 2
     },
     "flags": {
      "apply": "wide"
     },
     "next": "a02",
     "toast": "你一個月寫了十五份SOP，每份都在說你夢想就是那間學校。"
    },
    {
     "text": "精選五間，認真套磁教授",
     "sub": "品質勝於數量，希望啦",
     "effects": {
      "money": -2,
      "skill": 5,
      "social": 4,
      "liver": 3
     },
     "flags": {
      "apply": "focused"
     },
     "next": "a02",
     "toast": "你寄了二十封信給國外教授，回信率百分之五，其中一封是自動回覆。"
    },
    {
     "text": "花錢找代辦",
     "sub": "專業的交給專業，錢包交給命運",
     "effects": {
      "money": -10,
      "liver": -3,
      "pride": -4,
      "happy": 3
     },
     "flags": {
      "apply": "agency"
     },
     "next": "a02",
     "toast": "代辦寫的SOP很漂亮，漂亮到你自己都不認識那個人。"
    }
   ]
  },
  {
   "id": "a02",
   "stage": "大四",
   "title": "國外offer來了",
   "scene": "凌晨三點的床上",
   "lines": [
    {
     "who": "旁白",
     "text": "凌晨三點，信箱跳出一封標題是Congratulations的信，你以為在做夢。"
    },
    {
     "who": "學姊小芬",
     "text": "恭喜！提醒你，RA獎學金就是換個國家當廉價勞工，但薪水是美金。"
    },
    {
     "who": "小宇",
     "text": "所以你要去那麼多年？那我們……之後怎麼辦？"
    },
    {
     "who": "媽媽",
     "text": "國外很危險，你每天都要報平安，還有要帶大同電鍋。"
    }
   ],
   "choices": [
    {
     "text": "接受全額獎學金的PhD",
     "sub": "五年起跳，頭髮可能剩一半",
     "effects": {
      "pride": 10,
      "skill": 6,
      "happy": 3,
      "social": -4,
      "liver": 4
     },
     "flags": {
      "abroad_offer": true,
      "abroad_type": "phd"
     },
     "next": "c01",
     "toast": "你打包了兩大箱泡麵和一台電鍋，海關看你的眼神充滿理解。"
    },
    {
     "text": "接自費碩士，畢業直接找工作",
     "sub": "燒錢換一張外商入場券",
     "effects": {
      "money": -12,
      "pride": 6,
      "skill": 4,
      "happy": 2
     },
     "flags": {
      "abroad_offer": true,
      "abroad_type": "ms"
     },
     "next": "c01",
     "toast": "媽媽默默把定存解約了，你發誓以後一定要用美金孝順她。"
    },
    {
     "text": "拒絕offer，留在台灣",
     "sub": "有時候愛和家比學位更重要",
     "effects": {
      "happy": 5,
      "social": 6,
      "pride": -6,
      "money": 3
     },
     "flags": {
      "abroad_offer": false
     },
     "next": "c01",
     "toast": "你回信婉拒，然後在Dcard看到有人說那間學校超難進，失眠一晚。"
    }
   ]
  },
  {
   "id": "c01",
   "stage": "畢業",
   "title": "兵役與研替抉擇",
   "scene": "役政署網站",
   "lines": [
    {
     "who": "旁白",
     "text": "不管走哪條路，台灣男生的人生總要過兵役這一關，就算不用當兵也得聽朋友講當兵的故事。"
    },
    {
     "who": "室友阿哲",
     "text": "我退伍了！跟你說，軍訓真的能練出八塊……肥肉，伙食太好了。"
    },
    {
     "who": "主管老K",
     "text": "研替要綁三年，薪水照領，只是不能跳槽，你自己想清楚。"
    },
    {
     "who": "媽媽",
     "text": "去當兵也好，磨練一下，回來就長大了。"
    }
   ],
   "choices": [
    {
     "text": "申請研發替代役",
     "sub": "三年賣身契，但薪水照領",
     "effects": {
      "money": 8,
      "skill": 6,
      "liver": 7,
      "happy": -3,
      "pride": 2
     },
     "flags": {
      "service": "rdss"
     },
     "next": "w01",
     "toast": "你簽了約，老K拍拍你：「這三年，我們會好好照顧你的肝。」"
    },
    {
     "text": "直接去當兵，速戰速決",
     "sub": "站哨數星星，順便思考人生",
     "effects": {
      "happy": 2,
      "social": 6,
      "money": -3,
      "liver": -5,
      "skill": -2
     },
     "flags": {
      "service": "army"
     },
     "next": "w01",
     "toast": "新訓第一天班長問誰是電機系，你舉手，然後被派去修全連的延長線。"
    },
    {
     "text": "選替代役，在公家單位服務",
     "sub": "影印機會成為你最好的朋友",
     "effects": {
      "happy": 4,
      "liver": -3,
      "money": -2,
      "skill": -1,
      "social": 3
     },
     "flags": {
      "service": "alt"
     },
     "next": "w01",
     "toast": "你被分到區公所，第一天就修好了卡紙三年的影印機，被當成神。"
    }
   ]
  },
  {
   "id": "w01",
   "stage": "畢業",
   "scene": "租屋處書桌",
   "lines": [
    {
     "who": "旁白",
     "text": "畢業典禮的學士帽還沒還，你的信箱已經躺著三封 offer。"
    },
    {
     "who": "媽媽",
     "text": "隔壁王媽媽說她兒子去那個台積什麼的，一年分紅可以買一台車欸。"
    },
    {
     "who": "室友阿哲",
     "text": "我跟你說，選公司就像選夜市攤位，排最長的不一定最好吃，但通常不會踩雷。"
    },
    {
     "who": "學姊小芬",
     "text": "我只給你一句：先想清楚你願意拿什麼換錢，肝、時間，還是頭髮。"
    }
   ],
   "choices": [
    {
     "text": "晶圓廠設備/製程工程師，四班二輪",
     "sub": "薪水漂亮、分紅香，代價是日夜顛倒、手機永遠不能靜音",
     "effects": {
      "money": 10,
      "liver": 8,
      "happy": -4,
      "pride": 6,
      "skill": 5
     },
     "flags": {
      "career": "tsmc"
     },
     "next": "w02",
     "toast": "恭喜你，從此你的生理時鐘由機台決定。"
    },
    {
     "text": "IC 設計公司，數位/類比 RD",
     "sub": "冷氣房寫 code 看波形，但 tape-out 前一個月你會忘記家人的長相",
     "effects": {
      "money": 7,
      "liver": 6,
      "happy": 2,
      "pride": 8,
      "skill": 8
     },
     "flags": {
      "career": "ic"
     },
     "next": "w02",
     "toast": "你成功變成 Dcard 上被羨慕也被詛咒的那種人。",
     "req": {
      "min": {
       "skill": 45
      },
      "label": "IC 設計面試被電（需實力 ≥ 45）"
     }
    },
    {
     "text": "系統廠/國營/外商，求一個準時下班",
     "sub": "錢少一截、分紅看天，但晚上有機會看到太陽下山的樣子",
     "effects": {
      "money": 3,
      "liver": -3,
      "happy": 6,
      "pride": -4,
      "skill": 3
     },
     "flags": {
      "career": "system"
     },
     "next": "w02",
     "toast": "親戚可能會問「怎麼沒去台積」，但你的肝會默默感謝你。"
    }
   ],
   "title": "第一份工作選公司"
  },
  {
   "id": "w02",
   "stage": "工作第1年",
   "scene": "公司訓練教室",
   "lines": [
    {
     "who": "旁白",
     "text": "新人第一週，你領到一張識別證、一疊 SOP，還有一套連 IG 都不能拍的保密規定。"
    },
    {
     "who": "主管老K",
     "text": "歡迎歡迎，我們這邊很 nice 的，就是事情多一點、步調快一點、責任重一點。"
    },
    {
     "who": "老鳥同事",
     "text": "SOP 看看就好，真正的 SOP 在我腦袋裡，你要用便當換。"
    },
    {
     "who": "室友阿哲",
     "text": "（LINE）兄弟你那邊連穿個無塵衣都要考試喔？我這邊第一天就在幫主管訂便當。"
    }
   ],
   "choices": [
    {
     "text": "把 SOP 全部讀完還做筆記",
     "sub": "認真會被看見，也會被叫去做所有沒人要做的事",
     "effects": {
      "skill": 8,
      "liver": 4,
      "happy": -3,
      "social": -2
     },
     "flags": {},
     "next": "w03",
     "toast": "老K記住你了：「那個很認真的新人，這個也給他。」"
    },
    {
     "text": "每天幫老鳥買珍奶，套話學眉角",
     "sub": "一杯五十五，一週兩百七，換一句「這台機台會騙人」",
     "effects": {
      "money": -2,
      "social": 8,
      "skill": 5,
      "pride": -3
     },
     "flags": {},
     "next": "w03",
     "toast": "半糖少冰的人脈，比 SOP 好用十倍。"
    },
    {
     "text": "準時打卡下班，先保住生活",
     "sub": "第一週就準時走？整個部門的眼神都在幫你算考績",
     "effects": {
      "happy": 6,
      "liver": -3,
      "social": -5,
      "pride": 3
     },
     "flags": {},
     "next": "w03",
     "toast": "你走出大門那刻，背後傳來一聲意味深長的「辛苦囉～」"
    }
   ],
   "title": "新人第一週"
  },
  {
   "id": "w03",
   "stage": "工作第1年",
   "scene": "凌晨三點的床上",
   "lines": [
    {
     "who": "旁白",
     "text": "凌晨 3:12，手機在床頭震得像要起飛。"
    },
    {
     "who": "主管老K",
     "text": "欸，機台/server 掛了，你是 on call 對吧？我先睡了，明天早上給我報告。"
    },
    {
     "who": "伴侶小宇",
     "text": "……你的手機又在叫了，我明天七點要起床欸。"
    },
    {
     "who": "旁白",
     "text": "你看著天花板，思考人生，也思考 error log。"
    }
   ],
   "choices": [
    {
     "text": "立刻騎機車衝回公司",
     "sub": "半夜的竹科路上只有你跟一隻野狗",
     "effects": {
      "skill": 7,
      "liver": 9,
      "pride": 4,
      "happy": -5
     },
     "flags": {},
     "next": "w04",
     "toast": "你修好了，天也亮了，野狗看你的眼神多了一點尊敬。"
    },
    {
     "text": "遠端連線，邊打哈欠邊 debug",
     "sub": "筆電發熱、你發抖，小宇發脾氣",
     "effects": {
      "skill": 5,
      "liver": 6,
      "happy": -3,
      "social": -3
     },
     "flags": {},
     "next": "w04",
     "toast": "問題解了，但你枕頭上留下了筆電的形狀。"
    },
    {
     "text": "假裝沒聽到，早上再說「收訊不好」",
     "sub": "短暫的好夢，換長久的考績陰影",
     "effects": {
      "liver": -4,
      "happy": 4,
      "pride": -6,
      "social": -6
     },
     "flags": {},
     "next": "w04",
     "toast": "隔天全組都知道你家「收訊不好」，有人默默送你一支新手機殼。"
    }
   ],
   "title": "半夜 on call"
  },
  {
   "id": "w04",
   "stage": "工作第1年",
   "scene": "ATM 前",
   "lines": [
    {
     "who": "旁白",
     "text": "發薪日的晚上，你在 ATM 前多看了存摺兩眼，確認不是多按了一個零。"
    },
    {
     "who": "室友阿哲",
     "text": "分紅入帳了吼？請客啦！不請就是不把我當兄弟！"
    },
    {
     "who": "媽媽",
     "text": "錢先存起來，不要學人家亂買，你小時候的撲滿到現在都還是我幫你保管的。"
    },
    {
     "who": "Dcard網友",
     "text": "「第一年分紅拿去買 iPhone 跟 Switch 的舉手」底下三百則留言。"
    }
   ],
   "choices": [
    {
     "text": "全部丟 0050，開始存竹北頭期款",
     "sub": "財務自由的第一步，快樂延遲的第一天",
     "effects": {
      "money": 10,
      "happy": -3,
      "pride": 4
     },
     "flags": {},
     "next": "w05",
     "toast": "你的帳戶開始複利，你的生活開始複習怎麼節儉。"
    },
    {
     "text": "換新機車＋請阿哲吃燒肉",
     "sub": "錢花了會回來，兄弟情花了就沒了（大概）",
     "effects": {
      "money": -6,
      "happy": 8,
      "social": 7
     },
     "flags": {},
     "next": "w05",
     "toast": "阿哲吃到第三盤和牛時說：「你是我這輩子最好的朋友。」"
    },
    {
     "text": "拿一半包紅包給爸媽",
     "sub": "媽媽嘴上說不用，手已經在數了",
     "effects": {
      "money": -4,
      "happy": 5,
      "social": 4,
      "pride": 5
     },
     "flags": {},
     "next": "w05",
     "toast": "媽媽轉頭就在家族群組 PO：「我兒子/女兒孝順喔」。"
    }
   ],
   "title": "第一次分紅"
  },
  {
   "id": "w05",
   "stage": "工作第2年",
   "scene": "主管辦公室",
   "lines": [
    {
     "who": "主管老K",
     "text": "你今年表現不錯喔，真的不錯。"
    },
    {
     "who": "主管老K",
     "text": "但是呢，考績這個東西要分配，今年先讓學長拿，明年一定輪到你，我保證。"
    },
    {
     "who": "旁白",
     "text": "你突然覺得這張餅的形狀很眼熟，去年學長好像也吃過同一張。"
    },
    {
     "who": "學姊小芬",
     "text": "（LINE）主管說明年的時候，記得錄音。開玩笑的。一半啦。"
    }
   ],
   "choices": [
    {
     "text": "笑著點頭：「好的老闆，我會繼續努力」",
     "sub": "吞下餅，順便吞下自尊",
     "effects": {
      "pride": -6,
      "social": 5,
      "happy": -4,
      "liver": 3
     },
     "flags": {},
     "next": "w06",
     "toast": "老K拍拍你肩膀，餅很香，可惜不能吃。"
    },
    {
     "text": "拿出整年的成果數據據理力爭",
     "sub": "贏了考績，可能輸了往後的好日子",
     "effects": {
      "pride": 8,
      "social": -6,
      "money": 4,
      "skill": 3
     },
     "flags": {},
     "next": "w06",
     "toast": "老K沉默三秒說「我再爭取看看」，這三秒很長。"
    },
    {
     "text": "回家默默更新 104 履歷",
     "sub": "不吵不鬧，但開始看外面的風景",
     "effects": {
      "happy": 3,
      "pride": 3,
      "skill": 2,
      "social": -2
     },
     "flags": {},
     "next": "w06",
     "toast": "履歷更新成功，104 立刻推薦你「業務專員」。謝謝喔。"
    }
   ],
   "title": "主管畫餅"
  },
  {
   "id": "w06",
   "stage": "工作第2年",
   "scene": "阿嬤家客廳圓桌",
   "lines": [
    {
     "who": "旁白",
     "text": "大年初二，圓桌上有佛跳牆、烏魚子，以及一位手拿高粱的三叔。"
    },
    {
     "who": "親戚",
     "text": "欸你現在在竹科喔？一個月多少？有沒有兩百萬？我同事兒子說他們隨便都三百欸。"
    },
    {
     "who": "媽媽",
     "text": "哎呀小孩子的薪水問那個幹嘛啦……（眼神示意你講個漂亮數字）"
    },
    {
     "who": "親戚",
     "text": "那有沒有對象？買房了沒？什麼時候生？"
    }
   ],
   "choices": [
    {
     "text": "含糊帶過：「還好啦，餓不死」",
     "sub": "三叔不滿意，但你的隱私活下來了",
     "effects": {
      "pride": -2,
      "social": -2,
      "happy": 3
     },
     "flags": {},
     "next": "w07",
     "toast": "三叔自己腦補了一個數字，隔天整個家族都以為你年薪三百。"
    },
    {
     "text": "直接報年薪含分紅",
     "sub": "面子贏了，借錢的電話也要來了",
     "effects": {
      "pride": 9,
      "social": 3,
      "money": -5,
      "happy": -2
     },
     "flags": {},
     "next": "w07",
     "toast": "初三表弟就打來說想創業，問你要不要入股手搖店。"
    },
    {
     "text": "反問三叔：「那你退休金多少？」",
     "sub": "台灣人過年的核武選項，使用前請三思",
     "effects": {
      "pride": 6,
      "social": -8,
      "happy": 7
     },
     "flags": {},
     "next": "w07",
     "toast": "全桌瞬間安靜，只剩阿嬤笑到假牙差點飛出來。"
    }
   ],
   "title": "過年親戚問薪水"
  },
  {
   "id": "w07",
   "stage": "工作第3年",
   "scene": "下班的捷運/交通車上",
   "lines": [
    {
     "who": "旁白",
     "text": "晚上十點，你在交通車上滑 IG 限動，一張一張刺進眼睛。"
    },
    {
     "who": "室友阿哲",
     "text": "（限動）北海道滑雪第三天，雪好軟，人生好難 #慢活"
    },
    {
     "who": "學姊小芬",
     "text": "（限動）牽了新車，感謝這幾年辛苦的自己。"
    },
    {
     "who": "旁白",
     "text": "還有一個大學同學在美國讀博，限動是陽光、草地，還有一隻松鼠。"
    }
   ],
   "choices": [
    {
     "text": "立刻訂機票去日本，你也要限動",
     "sub": "花錢買心理平衡，刷卡時很平衡，帳單來時不平衡",
     "effects": {
      "money": -8,
      "happy": 8,
      "liver": -3,
      "pride": 4
     },
     "flags": {},
     "next": "w08",
     "toast": "你發了一則雪景限動，阿哲按了愛心，然後私訊：「你特休哪來的？」"
    },
    {
     "text": "關掉 IG，打開 Coursera 進修",
     "sub": "別人在雪地，你在 Verilog 裡",
     "effects": {
      "skill": 8,
      "happy": -4,
      "liver": 3
     },
     "flags": {},
     "next": "w08",
     "toast": "你的技能樹長出一根新枝，社群動態長出一片荒原。"
    },
    {
     "text": "在每個人限動下回「羨慕」然後睡覺",
     "sub": "最便宜的社交，最真誠的崩潰",
     "effects": {
      "social": 4,
      "happy": -3,
      "pride": -3
     },
     "flags": {},
     "next": "w08",
     "toast": "你一共回了十二個「羨慕」，打字打到大拇指抽筋。"
    }
   ],
   "title": "IG 限動比較大會"
  },
  {
   "id": "w08",
   "stage": "工作第3年",
   "scene": "凌晨一點的被窩",
   "lines": [
    {
     "who": "旁白",
     "text": "凌晨一點睡不著，你打開 Dcard 科技業板，看到一篇「輪班仔跟 RD 到底誰比較慘」。"
    },
    {
     "who": "Dcard網友",
     "text": "B12 樓：輪班仔領那麼多還抱怨，不爽不要做。"
    },
    {
     "who": "Dcard網友",
     "text": "B13 樓：樓上沒輪過班吧，你半夜三點吃過一碗冷掉的雞腿便當嗎？"
    },
    {
     "who": "旁白",
     "text": "你的手指懸在鍵盤上，像懸在懸崖邊。"
    }
   ],
   "choices": [
    {
     "text": "發一篇酸文：「輪班仔就是用肝換錢的工具人」",
     "sub": "爽一晚，可能被截圖到你們公司群組",
     "effects": {
      "happy": 5,
      "social": -7,
      "pride": 4,
      "liver": 2
     },
     "flags": {
      "dcard_rant": true
     },
     "next": "w09",
     "toast": "文章衝上熱門，三百則留言，其中一則是你們部門的人。"
    },
    {
     "text": "寫一篇誠懇的工作心得文",
     "sub": "用心寫兩小時，按讚數 7",
     "effects": {
      "social": 5,
      "liver": 4,
      "pride": 3,
      "skill": 2
     },
     "flags": {},
     "next": "w09",
     "toast": "有一個學弟私訊說「謝謝學長姐」，你覺得這 7 個讚很值得。"
    },
    {
     "text": "潛水看戲，吃完一包乖乖就睡",
     "sub": "不參戰的人，才是真正的贏家（之一）",
     "effects": {
      "happy": 3,
      "liver": 3,
      "money": -1
     },
     "flags": {},
     "next": "w09",
     "toast": "乖乖是綠色的，所以明天機台應該不會當。應該。"
    }
   ],
   "title": "Dcard 深夜發文"
  },
  {
   "id": "w09",
   "stage": "工作第4年",
   "scene": "公司樓梯間",
   "lines": [
    {
     "who": "獵頭",
     "text": "您好，我是 XX 顧問的 Amanda，看到您的 LinkedIn，有個機會很適合您。"
    },
    {
     "who": "獵頭",
     "text": "一家外商，薪水多 30%，在內湖，或是另一家新創，給股票，未來可能 IPO 喔。"
    },
    {
     "who": "主管老K",
     "text": "（剛好走進樓梯間）欸你在這裡講電話喔？等等開會別遲到。"
    },
    {
     "who": "旁白",
     "text": "你壓低聲音，心跳比上次 tape-out 還快。"
    }
   ],
   "choices": [
    {
     "text": "跳外商，追求 work-life balance",
     "sub": "英文會議開到你懷疑人生，但下午五點有人下班不用偷偷摸摸",
     "effects": {
      "money": 6,
      "happy": 5,
      "pride": 5,
      "social": -3,
      "skill": 3
     },
     "flags": {
      "career": "foreign"
     },
     "next": "w10",
     "toast": "第一次 1-on-1，主管問你「How are you feeling?」你差點哭出來。"
    },
    {
     "text": "賭新創，股票可能變成竹北一棟房",
     "sub": "也可能變成一張很有紀念價值的壁紙",
     "effects": {
      "money": -5,
      "skill": 10,
      "liver": 7,
      "happy": 3,
      "pride": 4
     },
     "flags": {
      "career": "startup"
     },
     "next": "w10",
     "toast": "你的新辦公室有懶骨頭跟啤酒機，也有凌晨兩點的 standup。"
    },
    {
     "text": "婉拒，留下來等老K的餅",
     "sub": "熟悉的痛，至少知道哪裡會痛",
     "effects": {
      "social": 4,
      "pride": -3,
      "happy": -2,
      "liver": 3
     },
     "flags": {},
     "next": "w10",
     "toast": "Amanda 說「沒關係，我們保持聯絡」，你知道她下次會打給你同事。"
    }
   ],
   "title": "獵頭來電"
  },
  {
   "id": "w10",
   "stage": "工作第4年",
   "scene": "巷口居酒屋",
   "lines": [
    {
     "who": "旁白",
     "text": "下班後的居酒屋，串燒冒煙，生啤冒泡，前同事冒出一個請求。"
    },
    {
     "who": "舊同事",
     "text": "欸，你們下週那場內部技術簡報，可以幫我拍一下投影片就好？只是參考啦，沒別的意思。"
    },
    {
     "who": "舊同事",
     "text": "我現在公司那邊卡關很久，你幫我，我介紹一個超好的位子給你，薪水這個數。（比了個手勢）"
    },
    {
     "who": "旁白",
     "text": "你突然想起入職第一天簽的那張保密協定，字很小，但罰則很大。"
    }
   ],
   "choices": [
    {
     "text": "心一軟：「拍個一兩張應該沒差吧」",
     "sub": "一張照片，可能就是新聞頭條加上調查局便當",
     "effects": {
      "money": 8,
      "pride": -8,
      "happy": -6,
      "social": 3
     },
     "flags": {
      "leak": true
     },
     "next": "w11",
     "toast": "你按下快門的那一刻，居酒屋的電視剛好在播「科技業洩密案」新聞。"
    },
    {
     "text": "放下筷子：「這個真的不行，我們喝酒就好」",
     "sub": "場面很尷尬，但你晚上睡得著",
     "effects": {
      "pride": 8,
      "social": -4,
      "happy": 4
     },
     "flags": {
      "honest": true
     },
     "next": "w11",
     "toast": "他尷尬地乾了整杯生啤，你多點了一盤雞皮串壓壓驚。"
    },
    {
     "text": "打哈哈轉移話題，然後提早離席",
     "sub": "沒答應也沒拒絕，回家把他的 LINE 設成靜音",
     "effects": {
      "social": -2,
      "pride": 2,
      "happy": -2
     },
     "flags": {},
     "next": "w11",
     "toast": "你在機車上想了一路，決定明天去跟法務喝杯咖啡。"
    }
   ],
   "title": "居酒屋的幫個小忙"
  },
  {
   "id": "w11",
   "stage": "工作第5年",
   "scene": "竹北預售屋接待中心",
   "lines": [
    {
     "who": "房仲",
     "text": "這間三房兩廳，走路到高鐵十五分鐘，單價才 XX 萬，現在不買明年就更貴了！"
    },
    {
     "who": "伴侶小宇",
     "text": "頭期款要三百多萬欸……我們要不要先算一下，三十年房貸還完我們幾歲？"
    },
    {
     "who": "媽媽",
     "text": "（電話）買房才有根啦！不夠的話媽媽這邊還有一點，嫁妝/老本先給你們。"
    },
    {
     "who": "旁白",
     "text": "樣品屋的燈光很溫暖，牆上的貸款試算表很冰冷。"
    }
   ],
   "choices": [
    {
     "text": "咬牙簽約，背上三十年房貸",
     "sub": "從此每一次想離職，房貸都會在你耳邊輕聲說「不行」",
     "effects": {
      "money": -12,
      "happy": 5,
      "pride": 7,
      "liver": 4
     },
     "flags": {},
     "next": "w12",
     "toast": "恭喜成為竹北屋主，你的薪水從此只是房貸的過路財神。"
    },
    {
     "text": "繼續租，把錢拿去投資",
     "sub": "自由是自由了，但過年又要被問「怎麼還不買房」",
     "effects": {
      "money": 5,
      "happy": 3,
      "pride": -4
     },
     "flags": {},
     "next": "w12",
     "toast": "房仲說「你會後悔」，你說「那我們十年後再約」。"
    },
    {
     "text": "接受媽媽的老本，買小一點",
     "sub": "拿家裡的錢很燙手，但房子是真的",
     "effects": {
      "money": -6,
      "pride": -3,
      "social": 4,
      "happy": 4
     },
     "flags": {},
     "next": "w12",
     "toast": "媽媽說錢不用還，但從此她每週日都要來你家「看看」。"
    }
   ],
   "title": "竹北看房"
  },
  {
   "id": "w12",
   "stage": "工作第5年",
   "scene": "健檢中心",
   "lines": [
    {
     "who": "旁白",
     "text": "公司年度健檢報告出爐，你打開信封，紅字多到像過年春聯。"
    },
    {
     "who": "醫生",
     "text": "GPT/GOT 都超標喔，你是常熬夜還是常喝酒？還是兩個都有？"
    },
    {
     "who": "室友阿哲",
     "text": "（LINE）我也是紅字！我們來比誰比較紅，輸的請鹹酥雞。"
    },
    {
     "who": "伴侶小宇",
     "text": "你看吧，我就說你不能再每天喝三罐咖啡配消夜。"
    }
   ],
   "choices": [
    {
     "text": "開始運動，下班去跑步",
     "sub": "第一週很勵志，第二週開始找理由",
     "effects": {
      "liver": -10,
      "happy": 4,
      "money": -2,
      "skill": -2
     },
     "flags": {},
     "next": "w13",
     "toast": "你買了一雙三千塊的慢跑鞋，它目前最常出現在鞋櫃。"
    },
    {
     "text": "買一堆保健食品，邊吃邊加班",
     "sub": "薑黃、B群、魚油，你的抽屜就是一間藥妝店",
     "effects": {
      "liver": -3,
      "money": -4,
      "skill": 4
     },
     "flags": {},
     "next": "w13",
     "toast": "同事都來跟你要 B 群，你的人緣意外變好了一點。"
    },
    {
     "text": "紅字？那是體檢中心機器壞了",
     "sub": "肝不會說話，但它會記仇",
     "effects": {
      "liver": 8,
      "happy": 3,
      "skill": 5,
      "pride": 3
     },
     "flags": {},
     "next": "w13",
     "toast": "你把報告塞進抽屜最深處，跟大學的期中考考卷放在一起。"
    }
   ],
   "title": "健康檢查紅字"
  },
  {
   "id": "w13",
   "stage": "工作第6年",
   "scene": "晚上十點的家門口",
   "lines": [
    {
     "who": "伴侶小宇",
     "text": "今天是我們交往紀念日，你說好七點回來，現在十點了。"
    },
    {
     "who": "旁白",
     "text": "餐桌上的蛋糕已經融了一半，蠟燭還沒點，但小宇的火已經點了。"
    },
    {
     "who": "主管老K",
     "text": "（LINE）明天客戶要 demo，你今晚可以再看一下嗎？辛苦了 🙏"
    },
    {
     "who": "伴侶小宇",
     "text": "你到底是跟我在一起，還是跟你公司在一起？"
    }
   ],
   "choices": [
    {
     "text": "關掉手機，好好陪小宇",
     "sub": "今晚陪伴侶，明天陪老K的臉色",
     "effects": {
      "happy": 7,
      "social": -3,
      "skill": -3,
      "pride": -2
     },
     "flags": {},
     "next": "w14",
     "toast": "小宇終於笑了，你的手機裡多了十七則未讀。"
    },
    {
     "text": "「再給我一小時就好」然後打開筆電",
     "sub": "這一小時，可能是你們關係的最後一小時",
     "effects": {
      "skill": 5,
      "liver": 6,
      "happy": -10,
      "social": -4
     },
     "flags": {
      "love_break": true
     },
     "next": "w14",
     "toast": "隔天早上，桌上留了一張紙條和一把備用鑰匙。"
    },
    {
     "text": "一邊吃蛋糕一邊用手機回老K",
     "sub": "兩邊都顧，兩邊都不滿意",
     "effects": {
      "happy": -3,
      "liver": 3,
      "social": 2
     },
     "flags": {},
     "next": "w14",
     "toast": "小宇說「你真的很會」，你不確定這是稱讚。"
    }
   ],
   "title": "加班與家人"
  },
  {
   "id": "w14",
   "stage": "工作第7年",
   "scene": "會議室",
   "lines": [
    {
     "who": "主管老K",
     "text": "公司要在海外開新廠，上面點名你，越南或墨西哥，你選一個。"
    },
    {
     "who": "主管老K",
     "text": "外派加給很不錯喔，回來直接升，這是好機會啦，我年輕的時候想去都沒得去。"
    },
    {
     "who": "媽媽",
     "text": "（電話）墨西哥？那邊不是很危險嗎？越南至少比較近，過年可以回來吧？"
    },
    {
     "who": "室友阿哲",
     "text": "去啊！回來就是主管了，順便幫我帶越南咖啡。"
    }
   ],
   "choices": [
    {
     "text": "接下外派，拎著電鍋出國",
     "sub": "錢翻倍、升官有望，但你可能錯過家裡很多事",
     "effects": {
      "money": 10,
      "skill": 8,
      "happy": -5,
      "social": -6,
      "liver": 5
     },
     "flags": {
      "expat": true
     },
     "next": "w15",
     "toast": "你在機場跟媽媽揮手，行李箱裡塞了三包泡麵跟一罐辣椒醬。"
    },
    {
     "text": "婉拒：「家裡有狀況，真的走不開」",
     "sub": "升遷名單可能從此跳過你",
     "effects": {
      "happy": 5,
      "pride": -3,
      "social": 3,
      "money": -3
     },
     "flags": {},
     "next": "w15",
     "toast": "老K點點頭，但你看見他在名單上劃掉了什麼。"
    },
    {
     "text": "談條件：每季回台、配住宿、薪水再加",
     "sub": "敢開口就有機會，也有機會被說不懂感恩",
     "effects": {
      "pride": 6,
      "money": 4,
      "social": -4
     },
     "flags": {},
     "next": "w15",
     "toast": "人資說「我們研究一下」，然後研究了三個月。"
    }
   ],
   "title": "外派通知"
  },
  {
   "id": "w15",
   "stage": "工作第8年",
   "scene": "颱風夜的廠區",
   "lines": [
    {
     "who": "旁白",
     "text": "颱風登陸，全台放颱風假，除了你。"
    },
    {
     "who": "主管老K",
     "text": "廠區停電，備援撐不了多久，產線一停就是幾億，你現在能進來嗎？"
    },
    {
     "who": "伴侶小宇",
     "text": "外面風那麼大，你真的要騎車出去？我們家陽台的花都飛走了欸。"
    },
    {
     "who": "Dcard網友",
     "text": "「颱風假在家耍廢的同時，記得感謝還在廠裡的工程師們」三千讚。"
    }
   ],
   "choices": [
    {
     "text": "穿雨衣冒雨衝回去搶修",
     "sub": "英雄的背影很帥，第二天的感冒很真",
     "effects": {
      "skill": 9,
      "liver": 8,
      "pride": 7,
      "happy": -4,
      "money": 3
     },
     "flags": {},
     "next": "w16",
     "toast": "產線保住了，你的機車被風吹倒在停車場，像一位壯烈犧牲的戰友。"
    },
    {
     "text": "遠端指揮現場的學弟處理",
     "sub": "你在家很安全，學弟在廠裡很崩潰",
     "effects": {
      "skill": 5,
      "social": -3,
      "liver": 3,
      "happy": 2
     },
     "flags": {},
     "next": "w16",
     "toast": "學弟凌晨四點傳來「學長/學姐，它好了」，後面加了一個哭臉。"
    },
    {
     "text": "「抱歉，我家停電手機快沒電了」",
     "sub": "這次是真的停電，但沒人相信",
     "effects": {
      "happy": 4,
      "pride": -5,
      "social": -6,
      "liver": -3
     },
     "flags": {},
     "next": "w16",
     "toast": "手機真的沒電了，你在黑暗中吃完了家裡最後一包科學麵。"
    }
   ],
   "title": "颱風夜搶修"
  },
  {
   "id": "w16",
   "stage": "工作第8年",
   "scene": "熱炒店包廂",
   "lines": [
    {
     "who": "旁白",
     "text": "畢業五年的同學會，熱炒店的桌上擺著三杯雞、炒水蓮，還有各種人生。"
    },
    {
     "who": "室友阿哲",
     "text": "我跟你們說，我現在在做 AI 新創，雖然還沒賺錢，但很有未來。"
    },
    {
     "who": "學姊小芬",
     "text": "我上個月離職了，在花蓮開民宿，現在每天看海，偶爾看帳單。"
    },
    {
     "who": "教授陳老師",
     "text": "（特地來）你們現在都好有出息喔，有誰要回來幫我帶學生的嗎？"
    }
   ],
   "choices": [
    {
     "text": "大聲分享自己的升遷跟分紅",
     "sub": "全場掌聲，散場後有人默默把你限動設成不看",
     "effects": {
      "pride": 8,
      "social": -4,
      "happy": 3
     },
     "flags": {},
     "next": "w17",
     "toast": "阿哲小聲說「你變了」，然後跟你借了兩萬。"
    },
    {
     "text": "老實說自己很累，最近常常想離職",
     "sub": "說出來的那瞬間，發現大家都一樣",
     "effects": {
      "happy": 6,
      "social": 7,
      "pride": -4
     },
     "flags": {},
     "next": "w17",
     "toast": "整桌一起乾杯，敬「一樣累的我們」，老闆多送一盤炸溪蝦。"
    },
    {
     "text": "埋頭吃三杯雞，什麼都不說",
     "sub": "同學會的終極生存法：嘴巴塞滿就不用回答",
     "effects": {
      "happy": 3,
      "social": -2,
      "money": -1
     },
     "flags": {},
     "next": "w17",
     "toast": "你吃掉了一整盤三杯雞，獲得「同學會最飽的人」成就。"
    }
   ],
   "title": "五年同學會"
  },
  {
   "id": "w17",
   "stage": "工作第9年",
   "scene": "母校系館",
   "lines": [
    {
     "who": "教授陳老師",
     "text": "今天請你回來跟學弟妹分享職涯，隨便講講就好，他們很崇拜你喔。"
    },
    {
     "who": "學弟",
     "text": "學長/學姐，請問去竹科真的會爆肝嗎？還是我們應該出國讀書？"
    },
    {
     "who": "學妹",
     "text": "我 GPA 不高，是不是就沒救了？我好想進 IC 設計……"
    },
    {
     "who": "旁白",
     "text": "你看著台下二十幾雙發亮的眼睛，想起當年坐在同一張椅子上的自己。"
    }
   ],
   "choices": [
    {
     "text": "講真話：「爆肝是真的，錢也是真的，你們自己選」",
     "sub": "不夠勵志，但夠誠實",
     "effects": {
      "social": 5,
      "pride": 4,
      "happy": 3
     },
     "flags": {},
     "next": "w18",
     "toast": "演講結束後，三個學弟留下來問你機車停哪，你覺得他們聽懂了。"
    },
    {
     "text": "講勵志故事：「只要努力一定會成功」",
     "sub": "台下鼓掌，你心裡有一點點心虛",
     "effects": {
      "social": 6,
      "pride": 5,
      "happy": -2
     },
     "flags": {},
     "next": "w18",
     "toast": "學弟妹拍了你的投影片發 IG，標籤「人生導師」。"
    },
    {
     "text": "私下加學妹 LINE，幫她看履歷",
     "sub": "多一個人脈，少一個週末",
     "effects": {
      "social": 8,
      "happy": 4,
      "liver": 2,
      "skill": 2
     },
     "flags": {},
     "next": "w18",
     "toast": "半年後學妹傳來「我上了！」，你比自己升官還開心。"
    }
   ],
   "title": "學弟妹來問出路"
  },
  {
   "id": "w18",
   "stage": "工作第9年",
   "scene": "教授研究室",
   "lines": [
    {
     "who": "教授陳老師",
     "text": "說真的，你要不要考慮回來讀博？學校這邊需要業界經驗的老師。"
    },
    {
     "who": "教授陳老師",
     "text": "讀完博士，我這邊有位子可以推薦你，不然出國讀，視野也很不一樣。"
    },
    {
     "who": "伴侶小宇",
     "text": "你要回去當學生？那房貸怎麼辦？"
    },
    {
     "who": "旁白",
     "text": "你看了看研究室的書架，突然很懷念那段可以只想一個問題想一整天的日子。"
    }
   ],
   "choices": [
    {
     "text": "在職讀博，目標回母校當教授",
     "sub": "前提：你得同時扛工作、論文跟升等壓力，週末從此消失",
     "effects": {
      "skill": 10,
      "liver": 8,
      "money": -5,
      "pride": 8,
      "happy": -3
     },
     "flags": {
      "career": "professor"
     },
     "next": "w19",
     "toast": "你重新領到學生證，學餐阿姨問你「是哪個老師的家長？」",
     "req": {
      "min": {
       "skill": 52
      },
      "label": "教職缺競爭激烈（需實力 ≥ 52）"
     }
    },
    {
     "text": "辭職出國讀博，賭一個全新人生",
     "sub": "前提：存款要夠撐五年、英文要過、伴侶要願意等或一起走",
     "effects": {
      "money": -12,
      "skill": 10,
      "happy": 6,
      "social": -5,
      "pride": 6
     },
     "flags": {
      "career": "phd_abroad"
     },
     "next": "w19",
     "toast": "你終於也有限動拍陽光、草地，還有一隻松鼠了。",
     "req": {
      "min": {
       "skill": 58
      },
      "label": "國外博班門檻很高（需實力 ≥ 58）"
     }
    },
    {
     "text": "謝謝老師，我還是繼續在業界",
     "sub": "博士夢收進抽屜，跟健檢報告放在一起",
     "effects": {
      "money": 4,
      "happy": -2,
      "pride": -2,
      "skill": 3
     },
     "flags": {},
     "next": "w19",
     "toast": "陳老師說「沒關係，門一直開著」，你知道那扇門會越來越重。"
    }
   ],
   "title": "讀博/教授的誘惑"
  },
  {
   "id": "w19",
   "stage": "工作第10年",
   "scene": "回老家的客運上",
   "lines": [
    {
     "who": "旁白",
     "text": "週末回老家，客運經過熟悉的稻田跟檳榔攤，你突然覺得心很安靜。"
    },
    {
     "who": "媽媽",
     "text": "你爸最近膝蓋不好，家裡那些事我一個人有時候顧不來。"
    },
    {
     "who": "媽媽",
     "text": "隔壁阿明考上台電，現在每天五點半就下班，還可以回家吃飯欸。"
    },
    {
     "who": "室友阿哲",
     "text": "（LINE）回鄉？你會無聊死的啦，我們這種人是需要壓力才能活的。"
    }
   ],
   "choices": [
    {
     "text": "辭職回鄉，接家裡的事或在地找工作",
     "sub": "薪水砍半，但每天都吃得到媽媽煮的飯",
     "effects": {
      "money": -10,
      "happy": 10,
      "liver": -8,
      "pride": -5,
      "social": 5
     },
     "flags": {
      "career": "hometown"
     },
     "next": "w20",
     "toast": "你在老家買了一台二手小貨車，第一週就被鄰居拜託載了三次菜。"
    },
    {
     "text": "下班K書，考國營台電",
     "sub": "再當一次考生，換一個穩定到可以預測退休日的人生",
     "effects": {
      "gpa": 5,
      "liver": 5,
      "happy": 3,
      "money": -3,
      "pride": 3
     },
     "flags": {
      "career": "taipower"
     },
     "next": "w20",
     "toast": "你重新打開電路學課本，發現大學的筆記比你想像的還認真。"
    },
    {
     "text": "「再撐幾年，等錢存夠再說」",
     "sub": "每個人都說再撐幾年，幾年後還在說",
     "effects": {
      "money": 6,
      "liver": 4,
      "happy": -5
     },
     "flags": {},
     "next": "w20",
     "toast": "客運開回竹科，你把手機的家鄉照片設成桌布。"
    }
   ],
   "title": "回鄉的念頭"
  },
  {
   "id": "w20",
   "stage": "十年後",
   "scene": "清晨的陽台",
   "lines": [
    {
     "who": "旁白",
     "text": "十年後的某個清晨，你難得早起，泡了一杯咖啡，站在陽台看天慢慢亮起來。"
    },
    {
     "who": "旁白",
     "text": "手機裡有老K的訊息、阿哲的新創募資簡報、小芬的民宿訂房連結，還有媽媽問你今天吃飯了沒。"
    },
    {
     "who": "旁白",
     "text": "你想起大一那個在宿舍搶冷氣卡、選課當機的自己，他大概想不到你會走到這裡。"
    },
    {
     "who": "伴侶小宇",
     "text": "（或是空蕩蕩的屋子）……所以，接下來你想怎麼過？"
    }
   ],
   "choices": [
    {
     "text": "衝！再拚一個十年，目標副總或自己創業",
     "sub": "肝還沒壞就繼續用，夢還沒醒就繼續做",
     "effects": {
      "money": 10,
      "skill": 8,
      "liver": 10,
      "pride": 8,
      "happy": -4
     },
     "flags": {
      "final": "push"
     },
     "next": "END",
     "toast": "你把咖啡一口乾掉，打開筆電，太陽也被你逼著上班了。"
    },
    {
     "text": "穩。照顧好身體、家人跟存款",
     "sub": "不再追著誰跑，只是好好地走",
     "effects": {
      "money": 3,
      "liver": -6,
      "happy": 7,
      "social": 5
     },
     "flags": {
      "final": "steady"
     },
     "next": "END",
     "toast": "你準時下班，回家煮了一鍋湯，這是你這十年最好喝的一碗。"
    },
    {
     "text": "放下。把工牌收起來，去過另一種人生",
     "sub": "可能是夜市擺攤、可能是環島、可能只是好好睡一覺",
     "effects": {
      "money": -8,
      "happy": 12,
      "liver": -10,
      "pride": -6,
      "skill": -3
     },
     "flags": {
      "final": "letgo"
     },
     "next": "END",
     "toast": "你把識別證收進抽屜，跟健檢報告、博士夢放在一起，然後關上它。"
    }
   ],
   "title": "十年後的清晨"
  },
  {
   "id": "x01",
   "stage": "大二",
   "scene": "宿舍書桌",
   "lines": [
    {
     "who": "旁白",
     "text": "學期成績公布，你打開選課系統，螢幕跳出一行紅字：「學業成績二分之一不及格」。"
    },
    {
     "who": "室友阿哲",
     "text": "靠北，你被二一了？我以為你每天熬夜是在念書，原來是在打 LOL。"
    },
    {
     "who": "媽媽",
     "text": "（電話）學校寄信到家裡了，你爸現在在客廳很安靜，安靜到我害怕。"
    },
    {
     "who": "學姊小芬",
     "text": "不要慌，我大二也差點被二一，重點是接下來怎麼辦。"
    }
   ],
   "choices": [
    {
     "text": "痛定思痛，刪掉遊戲，每天泡圖書館",
     "sub": "開始自律的第一天，圖書館冷氣強到你懷疑人生",
     "effects": {
      "gpa": 10,
      "happy": -6,
      "social": -4,
      "liver": 4,
      "skill": 4
     },
     "flags": {
      "gpa_comeback": true
     },
     "next": "n09",
     "toast": "你成功連續去了圖書館十四天，連櫃台阿姨都開始跟你打招呼。"
    },
    {
     "text": "找學姊小芬借考古題跟筆記",
     "sub": "站在巨人的肩膀上，順便欠巨人一頓飯",
     "effects": {
      "gpa": 7,
      "social": 5,
      "money": -2,
      "pride": -3
     },
     "flags": {},
     "next": "n09",
     "toast": "學姊的筆記字跡工整到像印刷品，你第一次覺得電磁學有點可愛。"
    },
    {
     "text": "「沒差啦，大學就是要玩」",
     "sub": "母湯喔，再一次就要收拾行李回家了",
     "effects": {
      "gpa": -6,
      "happy": 6,
      "pride": -5,
      "social": 3
     },
     "flags": {
      "gpa_danger": true
     },
     "next": "n09",
     "toast": "你繼續開黑，阿哲默默把你的名字從「室友」改成「前室友（預定）」。"
    }
   ],
   "title": "二一警告"
  },
  {
   "id": "x02",
   "stage": "工作",
   "scene": "凌晨的急診室",
   "lines": [
    {
     "who": "旁白",
     "text": "凌晨兩點，你在 tape-out/產線報告前眼前一黑，醒來時已經躺在急診室的病床上。"
    },
    {
     "who": "醫生",
     "text": "肝指數高到我以為檢驗機器壞了，你這個年紀身體是這樣用的嗎？"
    },
    {
     "who": "伴侶小宇",
     "text": "（紅著眼眶）我說了幾百次了，你從來都不聽。"
    },
    {
     "who": "主管老K",
     "text": "（LINE）聽說你進醫院了？好好休息！對了，那份報告明天還交得出來嗎？"
    }
   ],
   "choices": [
    {
     "text": "請長假，把身體當成最重要的專案",
     "sub": "考績可能吃土，但人活著才有考績",
     "effects": {
      "liver": -12,
      "happy": 6,
      "money": -5,
      "skill": -4,
      "pride": -3
     },
     "flags": {
      "rest": true
     },
     "next": "w12",
     "toast": "你第一次請了兩週假，發現原來平日早上的公園有這麼多人在打太極。"
    },
    {
     "text": "在病床上用手機回老K：「可以，沒問題」",
     "sub": "點滴一邊滴，你的肝一邊哭",
     "effects": {
      "liver": 8,
      "skill": 4,
      "pride": -6,
      "happy": -8,
      "social": -4
     },
     "flags": {},
     "next": "w12",
     "toast": "護理師看到你在病床上開筆電，默默把你的點滴調慢了。"
    },
    {
     "text": "把老K的訊息截圖發到 Dcard",
     "sub": "爽一下很真，人資約談也很真",
     "effects": {
      "happy": 5,
      "pride": 6,
      "social": -5,
      "liver": -3
     },
     "flags": {
      "rant_hospital": true
     },
     "next": "w12",
     "toast": "文章三小時衝上熱門，留言區一片「快逃」，老K隔天突然變得很關心你。"
    }
   ],
   "title": "肝爆表送急診"
  }
 ],
 "randoms": [
  {
   "id": "r01",
   "stage": "隨機事件",
   "title": "颱風假開獎夜",
   "scene": "租屋處",
   "lines": [
    {
     "who": "旁白",
     "text": "晚上八點整，全台人民同步盯著手機螢幕，氣氛比樂透開獎還緊張。"
    },
    {
     "who": "室友阿哲",
     "text": "靠北！宣布停班停課了啦！衝不衝 KTV 夜唱還是去搶電影票？"
    },
    {
     "who": "旁白",
     "text": "窗外目前無風無雨，只有班群裡一排「謝謝市長」刷到手機當機。"
    }
   ],
   "choices": [
    {
     "text": "趁還沒下雨衝去電影院人擠人",
     "sub": "搶先享受連假，但明天得用肝補進度",
     "effects": {
      "happy": 5,
      "social": 4,
      "money": -1,
      "liver": 3,
      "skill": -2
     },
     "flags": {
      "typhoon_movie": true
     },
     "next": "RETURN",
     "toast": "電影看到一半外面狂風暴雨，騎車回家變落湯雞但 IG 限動讚數破百。"
    },
    {
     "text": "乖乖窩被窩補眠順便寫作業",
     "sub": "聽起來很自律，但大機率滑手機滑到半夜",
     "effects": {
      "liver": -4,
      "gpa": 3,
      "social": -3,
      "happy": -1
     },
     "flags": {},
     "next": "RETURN",
     "toast": "隔天睡醒發現外面出大太陽，後悔沒跟團但肝指數確實回血了一點。"
    }
   ]
  },
  {
   "id": "r02",
   "stage": "隨機事件",
   "title": "珍奶買一送一之亂",
   "scene": "手搖飲店門口",
   "lines": [
    {
     "who": "旁白",
     "text": "經過巷口手搖店，紅布條寫著「歡慶週年，珍奶買一送一」，人龍已經排到隔壁機車行。"
    },
    {
     "who": "伴侶小宇",
     "text": "欸好划算喔！我們剛好兩個人，排一下啦，應該半小時就到了。"
    },
    {
     "who": "旁白",
     "text": "太陽毒到柏油路在冒煙，你低頭看了一眼待辦事項跟正在發燙的額頭。"
    }
   ],
   "choices": [
    {
     "text": "為了免費那杯硬著頭皮排到底",
     "sub": "省了六十塊，花了四十分鐘人生跟體力",
     "effects": {
      "happy": 4,
      "social": 3,
      "liver": 2,
      "skill": -2
     },
     "flags": {
      "boba_hunter": true
     },
     "next": "RETURN",
     "toast": "咬到第一口溫熱珍珠的瞬間覺得真香，順便把一週糖分扣打用光。"
    },
    {
     "text": "直接去隔壁原價買兩杯閃人",
     "sub": "用新台幣換時間，被當成盤子也認了",
     "effects": {
      "money": -1,
      "pride": 3,
      "social": -2,
      "happy": 2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "小宇碎念你不懂精打細算，但你吹著冷氣看排隊人潮覺得自己贏了。"
    }
   ]
  },
  {
   "id": "r03",
   "stage": "隨機事件",
   "title": "老戰友路邊顧路",
   "scene": "大馬路邊",
   "lines": [
    {
     "who": "旁白",
     "text": "綠燈一亮你催下油門，老戰友機車發出一聲淒厲的「噗——」就直接熄火在路中央。"
    },
    {
     "who": "旁白",
     "text": "後面喇叭聲此起彼落，你滿頭大汗把車牽上人行道，一公里外的機車行彷彿在海市蜃樓裡。"
    },
    {
     "who": "老闆",
     "text": "同學，這個皮帶斷了喔，順便幫你看一下電瓶跟火星塞，一起換比較安全啦。"
    }
   ],
   "choices": [
    {
     "text": "含淚點頭請老闆一次修到好",
     "sub": "荷包直接大失血，但至少不用流汗走回家",
     "effects": {
      "money": -3,
      "happy": -2,
      "liver": -1,
      "skill": 2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "聽到報價差點原地往生，老闆還親切補一句「我算你學生價很便宜了」。"
    },
    {
     "text": "先把車鎖路邊改搭公車明天再處理",
     "sub": "省下今天的痛，換成明天雙倍的麻煩",
     "effects": {
      "liver": 4,
      "happy": -4,
      "pride": -2,
      "money": 1
     },
     "flags": {
      "scooter_broken": true
     },
     "next": "RETURN",
     "toast": "牽車牽到懷疑人生，上公車時滿身汗味讓隔壁乘客默默往後退了兩步。"
    }
   ]
  },
  {
   "id": "r04",
   "stage": "隨機事件",
   "title": "宿舍深夜大跳電",
   "scene": "宿舍",
   "lines": [
    {
     "who": "旁白",
     "text": "晚上十一點半，整層樓突然「啪」一聲陷入黑暗，冷氣瞬間斷氣，電風扇緩緩停擺。"
    },
    {
     "who": "室友阿哲",
     "text": "靠北啦！哪個白目又在房裡煮電磁爐配吹風機？！我的期末報告還沒存檔欸！"
    },
    {
     "who": "旁白",
     "text": "走廊上立刻爆出此起彼落的哀號聲，室內氣溫以肉眼可見的速度狂飆。"
    }
   ],
   "choices": [
    {
     "text": "抓起筆電逃去 24 小時速食店避難",
     "sub": "花錢買冷氣跟插座，順便多吞一份宵夜",
     "effects": {
      "money": -1,
      "gpa": 3,
      "liver": 3,
      "happy": 2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "點了一杯中薯吹冷氣到天亮，環顧四周全都是同樣來逃難的熟面孔。"
    },
    {
     "text": "乾脆上頂樓吹風跟室友聊人生",
     "sub": "電沒了但青春還在，順便免費餵飽蚊子",
     "effects": {
      "social": 5,
      "happy": 3,
      "gpa": -2,
      "liver": 2
     },
     "flags": {
      "dorm_blackout_bro": true
     },
     "next": "RETURN",
     "toast": "用滿腿紅豆冰換來一場深夜交心，隔天早上才發現電其實半小時後就來了。"
    }
   ]
  },
  {
   "id": "r05",
   "stage": "隨機事件",
   "title": "早八突襲唱名",
   "scene": "教室",
   "lines": [
    {
     "who": "旁白",
     "text": "你正縮在被窩裡思考要不要翹掉早八，班群突然跳出一連串紅色驚嘆號。"
    },
    {
     "who": "室友阿哲",
     "text": "快滾過來！陳老師今天吃錯藥，說三分鐘後要一個一個點名！"
    },
    {
     "who": "教授陳老師",
     "text": "我先說好喔，今天無故缺席的期末總分直接扣五分，到時候不要來信求情。"
    }
   ],
   "choices": [
    {
     "text": "套上拖鞋素顏五分鐘飆進教室",
     "sub": "用生命保住出席率，儀容什麼的先放一邊",
     "effects": {
      "gpa": 4,
      "liver": 3,
      "pride": -3,
      "happy": -2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "喘著氣推開門剛好唸到你的名字，全班行注目禮看你穿著睡褲衝進來。"
    },
    {
     "text": "拉高棉被直接躺平，五分送他",
     "sub": "睡眠尊嚴不容妥協，大不了期末拚回來",
     "effects": {
      "liver": -4,
      "happy": 3,
      "gpa": -5,
      "pride": 2
     },
     "flags": {
      "skipped_rollcall": true
     },
     "next": "RETURN",
     "toast": "這一覺睡得特別香甜，直到期末成績單出來發現自己剛好差兩分被當。"
    }
   ]
  },
  {
   "id": "r06",
   "stage": "隨機事件",
   "title": "夜市射氣球面子戰",
   "scene": "夜市",
   "lines": [
    {
     "who": "旁白",
     "text": "夜市攤位上掛著一隻比人還高的醜萌娃娃，老闆熱情地往你手裡塞了一把飛鏢。"
    },
    {
     "who": "伴侶小宇",
     "text": "欸你看那隻！好可愛喔！你之前不是說你很準嗎？幫我射啦！"
    },
    {
     "who": "老闆",
     "text": "帥哥，一局一百全中直接抱走，伴侶在旁邊看不能漏氣喔！"
    }
   ],
   "choices": [
    {
     "text": "為了面子硬著頭皮連砸三局",
     "sub": "飛鏢歪到像沒開過光，老闆笑得比你還開心",
     "effects": {
      "money": -2,
      "social": 4,
      "pride": -2,
      "happy": 3
     },
     "flags": {},
     "next": "RETURN",
     "toast": "花了三百塊最後只換到一隻批發價三十塊的小鑰匙圈，但至少哄到對方笑了。"
    },
    {
     "text": "理性勸退轉戰隔壁買鹽酥雞",
     "sub": "親手戳破浪漫泡泡，但至少肚子是真的飽",
     "effects": {
      "happy": 2,
      "money": 1,
      "social": -3,
      "pride": 2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "小宇嘴上說你很務實，但整個晚上默默吃掉了你一半的甜不辣跟魷魚。"
    }
   ]
  },
  {
   "id": "r07",
   "stage": "隨機事件",
   "title": "選課天選之人",
   "scene": "宿舍電腦前",
   "lines": [
    {
     "who": "旁白",
     "text": "選課系統在十二點整準時轉圈當機，你狂按 F5 按到食指快抽筋。"
    },
    {
     "who": "旁白",
     "text": "網頁奇蹟似地刷出來的瞬間，全校最搶手的「電影賞析與人生」竟然顯示加選成功！"
    },
    {
     "who": "學姊小芬",
     "text": "靠北你什麼歐皇體質？！那堂課不用考試又給九十五分，快去買大樂透！"
    }
   ],
   "choices": [
    {
     "text": "立刻截圖發 IG 限動狂炫耀",
     "sub": "爽度直接拉滿，順便收穫全班滿滿的恨意",
     "effects": {
      "happy": 5,
      "pride": 5,
      "social": -3,
      "gpa": 2
     },
     "flags": {
      "sweet_course": true
     },
     "next": "RETURN",
     "toast": "限動回覆整排都是「已檢舉」跟「母湯喔」，但你的嘴角完全壓不下來。"
    },
    {
     "text": "咬牙拿甜課跟室友換一門硬核選修",
     "sub": "為了實力跟人情忍痛割愛，內心在滴血",
     "effects": {
      "skill": 4,
      "social": 5,
      "happy": -3,
      "gpa": -2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "阿哲感動到請你吃了一頓熱炒，你卻盯著密密麻麻的硬課表默默泛淚。"
    }
   ]
  },
  {
   "id": "r08",
   "stage": "隨機事件",
   "title": "深夜 PTT 科技板大爆卦",
   "scene": "電腦前",
   "lines": [
    {
     "who": "旁白",
     "text": "原本只是想查個專題資料，手滑點開 PTT 科技業板跟八卦板，竟撞見一篇萬眾矚目的大爆卦。"
    },
    {
     "who": "Dcard網友",
     "text": "卡一個！聽說某竹科大廠又出包了，跪求好心人私訊懶人包！"
    },
    {
     "who": "旁白",
     "text": "底下推文已經蓋到爆，你瞄了一眼時鐘，不知不覺已經凌晨一點半。"
    }
   ],
   "choices": [
    {
     "text": "化身鍵盤柯南把十篇回文全追完",
     "sub": "跟上最新吃瓜進度，明天早起直接變喪屍",
     "effects": {
      "happy": 4,
      "social": 3,
      "liver": 4,
      "skill": -2
     },
     "flags": {
      "ptt_nightowl": true
     },
     "next": "RETURN",
     "toast": "把整串瓜啃完才發現是假消息，氣到在推文底下怒留一句「浪費我時間」。"
    },
    {
     "text": "狠心關掉所有分頁強制上床睡覺",
     "sub": "成功保住自己的肝，卻感覺被世界拋棄",
     "effects": {
      "liver": -3,
      "skill": 2,
      "happy": -2,
      "social": -2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "隔天大家都在狂笑昨晚那個離譜八卦，你一臉茫然彷彿剛從山頂洞出關。"
    }
   ]
  },
  {
   "id": "r09",
   "stage": "隨機事件",
   "title": "媽媽的愛心水果箱",
   "scene": "宿舍管理室",
   "lines": [
    {
     "who": "旁白",
     "text": "管理室阿姨喊住你，指著地上一個比你行李箱還重的大紙箱。"
    },
    {
     "who": "媽媽",
     "text": "寶貝喔，我寄了一箱芭樂跟蓮霧過去，還有肉鬆，記得每天吃水果不要只吃泡麵！"
    },
    {
     "who": "旁白",
     "text": "你開箱瞬間眼眶微熱，但裡面足足塞了二十顆巨無霸芭樂，一個人吃到過期都吃不完。"
    }
   ],
   "choices": [
    {
     "text": "洗好切盤分送給室友跟學姊吃",
     "sub": "把媽媽的愛變成社交貨幣，順便清空間",
     "effects": {
      "social": 5,
      "happy": 3,
      "liver": 1,
      "skill": -1
     },
     "flags": {},
     "next": "RETURN",
     "toast": "大家邊啃芭樂邊誇你媽超會挑水果，還順便幫你把冰箱空間清空了。"
    },
    {
     "text": "自己硬著頭皮當三餐每天狂嗑",
     "sub": "省下好幾天餐費，但胃裡全是滿滿纖維質",
     "effects": {
      "money": 2,
      "liver": -2,
      "happy": -2,
      "social": -1
     },
     "flags": {},
     "next": "RETURN",
     "toast": "連啃五天芭樂吃到懷疑人生，最後還是有兩顆在桌角默默軟爛掉。"
    }
   ]
  },
  {
   "id": "r10",
   "stage": "隨機事件",
   "title": "超商第二件六折陷阱",
   "scene": "便利商店",
   "lines": [
    {
     "who": "旁白",
     "text": "走進超商原本只想買一瓶二十五塊的無糖綠，卻被貨架上的「同品項第二件六折」牌子定住。"
    },
    {
     "who": "旁白",
     "text": "你腦中的電機系數學模組高速運轉：買兩瓶平均才二十塊，只買一瓶感覺像虧了五塊？"
    },
    {
     "who": "旁白",
     "text": "轉角還看到「i珍食」貼紙閃閃發光，店員已經拿著掃碼槍面帶微笑看著你。"
    }
   ],
   "choices": [
    {
     "text": "湊滿六折再順手抓一包打折餅乾",
     "sub": "以為自己精打細算，其實多花了一倍的錢",
     "effects": {
      "happy": 4,
      "money": -2,
      "pride": -1,
      "liver": 1
     },
     "flags": {},
     "next": "RETURN",
     "toast": "結帳一百多塊走出店門才突然清醒：我原本不是只打算花二十五塊嗎？"
    },
    {
     "text": "咬牙只買一瓶原價無糖綠就閃人",
     "sub": "成功戰勝資本主義陷阱，心裡卻隱隱覺得虧",
     "effects": {
      "pride": 3,
      "money": 1,
      "happy": -2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "走回家的路上一直覺得沒湊六折很虧，但至少少攝取了五百大卡熱量。"
    }
   ]
  },
  {
   "id": "r11",
   "stage": "隨機事件",
   "title": "國家級地震警報",
   "scene": "室內",
   "lines": [
    {
     "who": "旁白",
     "text": "手機突然爆出震耳欲聾的國家級警報嗡嗡聲，下一秒整棟樓開始左右劇烈狂晃。"
    },
    {
     "who": "室友阿哲",
     "text": "靠北好大！快跑還是躲桌下？！欸我的電競螢幕不要倒啊！"
    },
    {
     "who": "旁白",
     "text": "吊燈搖得像鐘擺，你的大腦瞬間在「逃命」跟「先扶主機並發地震文」之間瘋狂拉扯。"
    }
   ],
   "choices": [
    {
     "text": "第一時間衝過去死命抱住電腦螢幕",
     "sub": "資料比命還重要，理工人的神秘求生本能",
     "effects": {
      "skill": 2,
      "pride": 2,
      "happy": -2,
      "liver": 2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "停下來後確認螢幕完好無損，趕緊上網留一句「有感」，結果大家已經洗了三百則。"
    },
    {
     "text": "乖乖打開房門躲到桌子底下保命",
     "sub": "教科書等級避難動作，事後可能被笑太緊張",
     "effects": {
      "liver": -2,
      "happy": 2,
      "pride": -2,
      "social": 1
     },
     "flags": {},
     "next": "RETURN",
     "toast": "平安度過後滑手機看全台各地報震度，這才發現自己緊張到還抓著一包衛生紙。"
    }
   ]
  },
  {
   "id": "r12",
   "stage": "隨機事件",
   "title": "尾牙抽獎殘念秀",
   "scene": "飯店宴會廳",
   "lines": [
    {
     "who": "旁白",
     "text": "尾牙現場燈光閃爆，台上總經理高喊「現在抽出十萬現金大獎」，全場嗨到屋頂快掀翻。"
    },
    {
     "who": "主管老K",
     "text": "欸年輕人手氣最旺了，等一下抽到頭獎記得請全組喝星巴克喔！"
    },
    {
     "who": "旁白",
     "text": "大螢幕滾動停下，念出來的編號竟然跟你只差一號，主持人笑著補一句「沒關係還有安慰獎」。"
    }
   ],
   "choices": [
    {
     "text": "笑著收下五百塊超商禮券用力鼓掌",
     "sub": "內心在滴血但表面要大氣，社會人的必修課",
     "effects": {
      "social": 4,
      "money": 1,
      "happy": -3,
      "pride": -1
     },
     "flags": {},
     "next": "RETURN",
     "toast": "老K拍拍你肩膀說「明年一定中」，你心想明年我還在不在這家公司都不好說。"
    },
    {
     "text": "化悲憤為食量把龍蝦跟生魚片吃回本",
     "sub": "抽不到獎沒關係，桌菜一定要吃到賺回來",
     "effects": {
      "happy": 4,
      "liver": 3,
      "social": -2,
      "pride": 1
     },
     "flags": {
      "banquet_eater": true
     },
     "next": "RETURN",
     "toast": "一個人掃掉半盤油飯跟三碗佛跳牆，回家撐到睡不著但心靈徹底獲得平衡。"
    }
   ]
  },
  {
   "id": "r13",
   "stage": "隨機事件",
   "title": "捷運讓座心理戰",
   "scene": "捷運車廂",
   "lines": [
    {
     "who": "旁白",
     "text": "你累到靈魂幾乎出竅，好不容易搶到一個普通座位，下一站卻上來一位頭髮微白的阿姨。"
    },
    {
     "who": "旁白",
     "text": "她就站在你正前方拉著吊環，眼神看似放空又好像在掃描整排座位。"
    },
    {
     "who": "旁白",
     "text": "你內心天人交戰：讓座怕她覺得被叫老生氣，不讓又怕明天變成網路公審主角。"
    }
   ],
   "choices": [
    {
     "text": "馬上起身微笑說「這邊請坐」",
     "sub": "雙腿快斷了但道德光環拉滿，賭她會開心",
     "effects": {
      "social": 4,
      "pride": 3,
      "liver": 3,
      "happy": -1
     },
     "flags": {},
     "next": "RETURN",
     "toast": "阿姨笑瞇瞇地連說謝謝年輕人，你扶著柱子一路站到終點，小腿差點抽筋。"
    },
    {
     "text": "戴上耳機閉眼裝睡一路撐到底",
     "sub": "保住疲憊的雙腿，但全程緊繃根本沒放鬆",
     "effects": {
      "liver": -2,
      "pride": -3,
      "happy": -2,
      "social": -2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "每一站都在偷瞄阿姨到底下車沒，裝睡裝得比寫程式還心累。"
    }
   ]
  },
  {
   "id": "r14",
   "stage": "隨機事件",
   "title": "雲端發票突然響了",
   "scene": "租屋處",
   "lines": [
    {
     "who": "旁白",
     "text": "單月二十五號，你抱著「反正從來沒中過」的心態點開雲端發票 App。"
    },
    {
     "who": "旁白",
     "text": "畫面竟然炸出彩帶特效：「恭喜中獎！獎金 1,000 元！」"
    },
    {
     "who": "室友阿哲",
     "text": "靠北真的假的？！中一千欸，見者有份，晚上熱炒配啤酒走起啦！"
    }
   ],
   "choices": [
    {
     "text": "大方請室友喝手搖杯加吃鹹酥雞",
     "sub": "橫財散出去換一晚的快樂跟全寢稱讚",
     "effects": {
      "social": 5,
      "happy": 4,
      "pride": 2,
      "liver": 2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "請完幾乎一毛不剩，但被室友尊稱為乾爹一整晚，炸雞配可樂真香。"
    },
    {
     "text": "默默設定自動匯款存進銀行戶頭",
     "sub": "一毛不拔才是存錢密碼，雖然會被唸小氣",
     "effects": {
      "money": 2,
      "pride": 2,
      "social": -3,
      "happy": 1
     },
     "flags": {},
     "next": "RETURN",
     "toast": "阿哲嘴你很沒義氣，但看著戶頭數字跳動你還是露出了務實的微笑。"
    }
   ]
  },
  {
   "id": "r15",
   "stage": "隨機事件",
   "title": "半夜重機級打呼聲",
   "scene": "宿舍",
   "lines": [
    {
     "who": "旁白",
     "text": "凌晨兩點半，你明天還有硬仗要打，上鋪卻傳來宛如重機狂催油門的轟隆打呼聲。"
    },
    {
     "who": "室友阿哲",
     "text": "呼——噗嚕嚕嚕——呼——！"
    },
    {
     "who": "旁白",
     "text": "那節奏忽快忽慢還帶著低音共振，連鐵床架都在微微發抖，你盯著天花板眼神逐漸失焦。"
    }
   ],
   "choices": [
    {
     "text": "把衛生紙揉成耳塞硬撐到天亮",
     "sub": "不想撕破臉，但明天黑眼圈直接掉到下巴",
     "effects": {
      "liver": 4,
      "happy": -3,
      "gpa": -2,
      "social": 2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "整晚聽著杜比立體聲交響曲，早起照鏡子覺得自己比阿哲還像剛跑完馬拉松。"
    },
    {
     "text": "敲床板把他叫醒拜託他翻身睡",
     "sub": "換來短暫清淨，風險是明天氣氛有點尷尬",
     "effects": {
      "liver": -2,
      "gpa": 2,
      "social": -3,
      "pride": 2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "阿哲一臉無辜說「我哪有打呼」，結果十分鐘後他又無縫接軌重啟引擎。"
    }
   ]
  },
  {
   "id": "r16",
   "stage": "隨機事件",
   "title": "冷氣遙控器主權戰",
   "scene": "宿舍",
   "lines": [
    {
     "who": "旁白",
     "text": "室外體感溫度飆破三十八度，房間裡的冷氣溫度卻瞬間引爆外交危機。"
    },
    {
     "who": "室友阿哲",
     "text": "靠北幹嘛開二十四度啦！冷氣卡剩不到五十塊了，開二十七度配電風扇就夠涼了吧！"
    },
    {
     "who": "旁白",
     "text": "你看著自己全濕的背心，再看看他蓋著厚棉被發抖的模樣，手上的遙控器顯得無比沉重。"
    }
   ],
   "choices": [
    {
     "text": "霸氣自掏腰包儲值冷氣卡開到爽",
     "sub": "用鈔能力解決階級矛盾，冷氣吹到會結霜",
     "effects": {
      "money": -2,
      "happy": 5,
      "social": 3,
      "pride": 2
     },
     "flags": {
      "ac_tycoon": true
     },
     "next": "RETURN",
     "toast": "阿哲瞬間改口喊你一聲老大，還貼心地幫你跑腿買了一杯大冰紅。"
    },
    {
     "text": "妥協調到二十七度把電風扇開到最強",
     "sub": "省錢又環保，只是半夜得熱醒三次擦汗",
     "effects": {
      "money": 1,
      "liver": 3,
      "happy": -3,
      "social": 2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "電風扇吹出來的全是熱風，但月底看冷氣卡餘額的時候確實少痛了一點。"
    }
   ]
  },
  {
   "id": "r17",
   "stage": "隨機事件",
   "title": "辦公室的邪惡下午茶",
   "scene": "辦公室",
   "lines": [
    {
     "who": "旁白",
     "text": "下午三點半，茶水間飄來陣陣炸雞排配珍奶的邪惡香氣，公司群組瞬間刷滿貼圖。"
    },
    {
     "who": "主管老K",
     "text": "這週趕專案辛苦大家了，我訂了雞排跟手搖飲，快去拿喔！對了五點前記得把報表寄給我。"
    },
    {
     "who": "旁白",
     "text": "你聞著金黃酥脆的胡椒香，再回頭看螢幕上還沒跑完的模擬跟滿屏紅字警告。"
    }
   ],
   "choices": [
    {
     "text": "先衝茶水間搶最酥那塊邊吃邊聊",
     "sub": "免費的最香，但晚上大概要多加班半小時",
     "effects": {
      "happy": 5,
      "social": 4,
      "liver": 3,
      "skill": -1
     },
     "flags": {},
     "next": "RETURN",
     "toast": "邊啃雞排邊聽隔壁部門八卦，雖然多留了半小時但靈魂被炸物徹底治癒。"
    },
    {
     "text": "忍痛繼續盯螢幕把報表趕完再說",
     "sub": "效率滿分，但輪到你時只剩冷掉的無糖綠",
     "effects": {
      "skill": 4,
      "happy": -3,
      "social": -2,
      "liver": 2
     },
     "flags": {},
     "next": "RETURN",
     "toast": "報表準時寄出去了，但瞄到同事桌上的雞排骨頭，你突然有一秒很想離職。"
    }
   ]
  },
  {
   "id": "r18",
   "stage": "隨機事件",
   "title": "阿嬤的三顆巨無霸高麗菜",
   "scene": "老家門口",
   "lines": [
    {
     "who": "旁白",
     "text": "週末回老家吃飯，準備騎車北上時阿嬤從廚房拖出三大袋沉甸甸的紅白塑膠袋。"
    },
    {
     "who": "阿嬤",
     "text": "你在外面都瘦成這樣！這三顆高麗菜自己種的沒農藥，還有滷肉跟筍乾，全部載回去！"
    },
    {
     "who": "媽媽",
     "text": "欸機車腳踏板根本放不下啦，叫他帶一顆就好！"
    },
    {
     "who": "阿嬤",
     "text": "不行啦，三顆才夠吃一個禮拜，在外面餓到怎麼辦！"
    }
   ],
   "choices": [
    {
     "text": "咬牙把三大袋全塞上機車載回租屋處",
     "sub": "雙腳完全沒地方放，但阿嬤笑得像朵花",
     "effects": {
      "happy": 4,
      "social": 4,
      "money": 2,
      "liver": 3
     },
     "flags": {
      "grandma_cabbage": true
     },
     "next": "RETURN",
     "toast": "一路像特技演員一樣把菜載回家，接下來連吃七天高麗菜炒蛋，暖胃又暖心。"
    },
    {
     "text": "撒嬌哄阿嬤說宿舍冰箱爆滿只帶一顆",
     "sub": "騎車輕鬆很多，但轉頭還是有點小小愧疚",
     "effects": {
      "liver": -2,
      "happy": 2,
      "social": -2,
      "money": 1
     },
     "flags": {},
     "next": "RETURN",
     "toast": "阿嬤嘴上說好啦好啦，轉身還是偷偷往你後背包硬塞了兩條地瓜跟五顆橘子。"
    }
   ]
  }
 ],
 "endings": [
  {
   "id": "taipower",
   "type": "一般結局",
   "title": "台電區處",
   "tagline": "沒上護國神山沒關係，至少我的肝還留在自己身上。",
   "text": "你把履歷從竹科抽回來，換上制服走進區處辦公室，桌上的保溫杯每天準時泡著茶。同學群組還在比誰的分紅又買了哪一戶預售屋，你只是滑過去按個讚，順手關掉螢幕準備下班。偶爾颱風夜還是得盯著停電通報待命，心裡也會閃過一秒「我當年念電機是為了這個嗎」的疑問。但當你傍晚五點半騎車吹著風去黃昏市場買菜，發現自己還記得家裡每個人的口味。日子沒有大富大貴，卻穩穩地把你接住了。",
   "verdict": "沒贏在薪資單上，但贏回了準時吃晚餐的人生。",
   "img": "assets/endings/taipower.jpg"
  },
  {
   "id": "paper",
   "type": "結局",
   "title": "紙醉金迷",
   "tagline": "戶頭數字一直往上跳，只是你偶爾會忘記自己是為了什麼這麼累。",
   "text": "一線大廠的識別證掛在胸前，年薪和分紅終於追上當年系館裡流傳的傳說。週末你在高樓餐酒館點著看不懂名字的調酒，刷卡買下學生時代連標籤都不敢翻開的精品，好像花錢就能把加班的疲憊抵銷。凌晨一點從公司叫車回竹北，後座看出去的霓虹跟紅綠燈糊成一片，手機裡還躺著三封未讀的急件。健檢報告上的紅字一年比一年多，你卻還是捨不得放開這張讓人上癮的金色門票。至少在關燈睡著前的那一刻，你知道自己真的靠雙手拚出了一點底氣。",
   "verdict": "用肝換來的繁華是真的，半夜突然襲來的空虛也是真的。",
   "img": "assets/endings/paper.jpg"
  },
  {
   "id": "cctv",
   "type": "壞結局",
   "title": "監視器",
   "tagline": "你盯著螢幕上的時間一秒一秒跳，卻分不清是你在看它，還是它把你關住了。",
   "text": "無塵室外的監控牆永遠亮著冷白的光，你的工作就是盯緊每一個跳動的數值與警報燈。大夜班輪久了，連白天曬到太陽都覺得刺眼，放假回家只想把窗簾拉起來補眠。螢幕角落的時間戳記日復一日往前走，你感覺自己的青春被錄成一段沒有重點的循環畫面。偶爾滑到大學同學出國旅遊的限動，你默默把手機扣回桌上，連羨慕的力氣都快沒了。如果哪天真的撐不住了，記得你隨時有權力走出這間沒有窗戶的房間。",
   "verdict": "別把人生過成一段只剩報警聲的二十四小時錄影。",
   "img": "assets/endings/cctv.jpg"
  },
  {
   "id": "elite",
   "type": "好結局",
   "title": "精緻利己",
   "tagline": "我沒有變得冷血，只是終於學會把力氣留給值得的自己。",
   "text": "你很早就看懂這場遊戲的規則，選最香的實驗室、跳薪資最高的職缺，絕不為公司的畫餅多留一分鐘。每天早上喝著自己手沖的單品，下班準時進健身房，戶頭裡定期定額的部位穩穩長大。有人在背後說你太現實、太會算計，你聽完只是微笑，懶得花時間替自己辯護。偶爾在安靜的套房裡，你也會察覺那道保護自己的牆砌得有點高，讓真心變得不太好靠近。但至少你不再內耗，也不用再看任何人的臉色過活。",
   "verdict": "有點距離感，卻把人生經營得比誰都乾淨俐落。",
   "img": "assets/endings/elite.jpg"
  },
  {
   "id": "woman",
   "type": "一般結局",
   "title": "女力",
   "tagline": "我不是來當什麼勵志標語的，我只是來把這個電路解完。",
   "text": "從男女比九比一的電機系館一路走到研發部門，你早就習慣會議室裡偶爾飄來的驚訝眼神。有人好心建議你去當比較輕鬆的 PM，也有人預設你不懂硬體，你沒多吵，只用一次次乾淨的驗證數據讓對方閉嘴。其實有時候也會累，累在好像永遠要比別人多證明三分，才算剛好及格。後來實驗室和新團隊陸續來了幾個學妹，你在茶水間順手幫她們把踩過的坑畫好重點。你沒想過要扛起多大的旗幟，只是把路走寬了一點，好讓後面的人不用那麼緊繃。",
   "verdict": "不用刻意證明自己有多強，實力本身就是最好的底氣。",
   "img": "assets/endings/woman.jpg"
  },
  {
   "id": "dog",
   "type": "好結局",
   "title": "快樂小狗",
   "tagline": "不跟大家擠破頭了，今天的鹽酥雞跟晚風比較重要。",
   "text": "你挑了一份薪水夠花、主管不情緒勒索的工作，正式退出科技業的軍備競賽。別人煩惱職等卡關跟房貸壓力，你最煩惱的是週五晚上要吃火鍋還是拉麵，還有週末去海邊會不會下雨。偶爾看到以前同窗升官發財，你也會短暫酸一下，但咬一口剛炸好的雞排就全忘了。朋友總說你活得像一隻沒心沒肺的小狗，給一點陽光和零食就能搖尾巴開心一整天。在這個大家都緊繃到快斷線的世界裡，能這麼單純地快樂其實超了不起。",
   "verdict": "別人追求年薪破幾百，你直接實現了情緒價值自由。",
   "img": "assets/endings/dog.jpg"
  },
  {
   "id": "professor",
   "type": "一般結局",
   "title": "功成名就",
   "tagline": "兜了一大圈，你終究還是坐進了當年最怕敲門的那間辦公室。",
   "text": "門牌上印著你的姓氏與職稱，書架上排滿期刊、論文跟寫不完的計畫書。每個禮拜的進度會議上，你端著微涼的黑咖啡，看著台下眼神渙散的研究生，忽然想起當年站在投影片前面發抖的自己。拿到終身職的那天沒有想像中激動，只是終於鬆了一口氣，覺得這十幾年的熬夜總算有了交代。有時候還是會懷念當純粹學生、不用煩惱經費和評鑑的日子，但看著實驗室的燈亮到深夜，你又覺得一切很踏實。輪到你站在講台上了，這次你想當一個讓學生沒那麼害怕的大人。",
   "verdict": "換你當老闆了，記得別變成當年自己最討厭的樣子。",
   "img": "assets/endings/professor.jpg"
  },
  {
   "id": "kong",
   "type": "壞結局",
   "title": "孔乙己的長衫",
   "tagline": "那張燙金的文憑明明該是翅膀，怎麼走著走著變成了拖住腳踝的長衫。",
   "text": "筆電螢幕停在求職網站的已讀未回，你坐在咖啡廳角落，心裡反覆默念著「我可是頂大電機出來的」。待遇差一點的職缺你點不下去，條件好的面試又一關關石沉大海，日子就在挑剔與焦慮之間悄悄溜走。朋友勸你先找份工作蹲著再跳槽，你嘴上說好，轉頭卻還是拉不下那張讀書人的臉面。其實你比誰都慌，只是害怕一旦脫下這件長衫，就連最後一點自尊也會一起不見。總有一天你會發現，肯先彎腰出發的人，其實一點都不丟臉。",
   "verdict": "學歷是你的底牌，不是拿來把自己困在原地的枷鎖。",
   "img": "assets/endings/kong.jpg"
  },
  {
   "id": "system",
   "type": "一般結局",
   "title": "系統廠",
   "tagline": "雖然沒進一線神壇，但至少我在台北有手搖飲跟一起罵規格的戰友。",
   "text": "沒擠進傳說中的 IC 設計窄門，你落腳在北部的系統廠，每天和電路圖、料表跟改不完的客戶需求搏鬥。專案趕起來一樣要進工廠駐點、追廠商交期，薪水在論壇上總被拿出來開玩笑，卻也默默撐起了你的日常。中午跟同事擠在巷口自助餐邊夾菜邊吐槽規格書寫得像天書，那種革命情感意外地讓人安心。偶爾滑到竹科朋友的薪資截圖還是會羨慕幾秒，但想想不用每天塞在交流道上，心情又平衡了回來。平凡沒有不好，能把一個個產品穩穩送進量產，本來就是很扎實的本事。",
   "verdict": "論壇嘴歸嘴，真正在這行撐起半邊天的還是你們這群人。",
   "img": "assets/endings/system.jpg"
  },
  {
   "id": "brain",
   "type": "特殊結局",
   "title": "換了腦袋",
   "tagline": "以前最討厭聽主管畫大餅，現在換你站在白板前講得比誰都順口。",
   "text": "當年剛進公司時你發誓一輩子只看技術不搞政治，結果某次轉調管理職後，整個人像被重灌了系統。你開始習慣把「這個不可能」改成「我們來對齊一下資源」，把工程師的抱怨翻譯成簡報裡漂亮的風險控管。深夜照鏡子時，偶爾會被西裝裡那個圓滑得有點陌生的自己嚇到，忍不住問當年那個熱血菜鳥去了哪裡。只是你心裡也明白，如果不學會用這顆新腦袋看世界，你早就死在上一場專案風暴裡了。既然換了位子，至少把開會時間縮短一半，當作對過去自己的小小致敬吧。",
   "verdict": "恭喜完成系統升級，順便懷念一下原本那顆單純的腦袋。",
   "img": "assets/endings/brain.jpg"
  },
  {
   "id": "abroad",
   "type": "好結局",
   "title": "大雪與頂刊（出國讀博）",
   "tagline": "在零下十度的異鄉熬過無數個被退稿的夜，終於等來一封讓眼眶發熱的錄取信。",
   "text": "窗外大雪已經下到第三天，你在異鄉的小公寓裡用電鍋煮了一鍋不算道地的滷肉飯，配著剛收到的審稿意見書。一個人扛過語言隔閡、實驗失敗和想家想得發慌的冬天，好幾次都差點訂了機票直接回台灣。直到某個清晨，頂刊的信件靜靜躺在信箱裡，你盯著那行「論文已獲接受」看了足足五分鐘才敢笑出來。推開窗，冷冽的空氣灌進房間，你忽然覺得那些沒人看見的孤單，原來都有人默默算數。離家好幾千公里，你終於在雪地裡踩出了屬於自己的腳印。",
   "verdict": "把寂寞熬成學位與論文，你比自己以為的還耐寒。",
   "img": "assets/endings/abroad.svg"
  },
  {
   "id": "foreign",
   "type": "好結局",
   "title": "螢幕那端的日出（外商WFH）",
   "tagline": "不用擠捷運也不用塞車，唯一要對抗的只有時差和床的引力。",
   "text": "你的辦公室就在房間書桌旁，穿著居家棉褲跟大洋彼岸的同事開會，鏡頭外還躺著一隻打呼的貓。少了通勤和無意義的寒暄，你把省下來的時間拿去泡咖啡、買早餐，或是趁沒會的下午去散個步。當然也有跨時區加班到眼睛發酸、整天沒跟真人講到話的孤獨時刻，偶爾會覺得自己像活在螢幕裡的幽靈。但當你結束清晨的視訊會議，拉開窗簾看見台北的天空慢慢亮成橘紅色，那份掌控時間的自由還是迷人得要命。原來好好工作跟好好生活，真的可以不用二選一。",
   "verdict": "治好了通勤焦慮，順便解鎖了穿睡褲領高薪的夢幻成就。",
   "img": "assets/endings/foreign.svg"
  },
  {
   "id": "hometown",
   "type": "一般結局",
   "title": "夜市人生（回鄉開店）",
   "tagline": "示波器換成了煎台，但你用電機人的邏輯把家鄉的小店撐了起來。",
   "text": "你把履歷收進抽屜，搭上南下的火車回到老家，在夜市旁頂下一間小小的店面重新開始。以前念過的專業其實沒白費，收銀機當機自己修、招牌燈條自己焊，連備料動線都被你優化得像產線一樣順。每天收攤時滿身油煙、腰痠背痛，賺的都是實打實的辛苦錢，卻再也不用半夜被急件簡訊嚇醒。熟客經過會順口喊你的名字、多塞兩顆自家種的橘子給你，那種被鄰里記住的溫度是冷氣房裡買不到的。兜了一大圈回到出發的地方，原來這才是你最舒服的頻率。",
   "verdict": "離開了科技業的戰場，卻在家鄉的煙火氣裡找到了主場。",
   "img": "assets/endings/hometown.svg"
  },
  {
   "id": "startup",
   "type": "特殊結局",
   "title": "車庫裡的獨角獸（創業）",
   "tagline": "帳上現金永遠像在倒數，但你從沒像現在這樣清醒地活著。",
   "text": "你推掉穩妥的大廠錄取通知，跟兩個一樣瘋狂的夥伴租下悶熱的共享空間，桌上堆滿焊到一半的原型板和喝空的超商咖啡。簡報改到第四十版、投資人已讀不回、帳上資金剩不到半年，好幾個凌晨你都在懷疑自己是不是衝動過頭。親戚長輩看不懂你在忙什麼，連你自己都不敢保證明天會不會成了下一個失敗案例。可當第一個陌生客戶真的刷卡買下你們從零做出來的東西，那種心跳加速的感覺比任何一次分紅都還滾燙。管它最後會不會變成獨角獸，至少這輩子你真的親手造過一場夢。",
   "verdict": "風險高到讓人冒冷汗，但那雙發亮的眼睛騙不了人。",
   "img": "assets/endings/startup.svg"
  }
 ]
};
