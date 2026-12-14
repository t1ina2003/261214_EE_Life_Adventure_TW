// 肖像 / 表情 / 場景判定：梗圖裁切的人物依說話者與台詞關鍵字換臉。
// 同一份邏輯給瀏覽器（window.PORTRAIT_SYSTEM）與 node 測試（module.exports）共用。
(function (root) {
  "use strict";
  var VERSION = "?v=4";
  var PORTRAITS = {
    calm:      { src: "assets/portraits/hero-calm.jpg" + VERSION,  label: "平靜臉" },
    tired:     { src: "assets/portraits/hero-tired.jpg" + VERSION, label: "熬夜崩潰臉" },
    rich:      { src: "assets/portraits/hero-rich.jpg" + VERSION,  label: "得意有錢臉" },
    sour:      { src: "assets/portraits/hero-sour.jpg" + VERSION,  label: "不甘心臉" },
    elite:     { src: "assets/portraits/hero-elite.jpg" + VERSION, label: "精英臉" },
    professor: { src: "assets/portraits/professor.jpg" + VERSION,  label: "教授的凝視" },
    happy:     { src: "assets/portraits/happy.jpg" + VERSION,      label: "快樂小狗臉" },
    partner:   { src: "assets/portraits/partner.jpg" + VERSION,    label: "想太多的臉" },
    mom:       { src: "assets/portraits/mom.jpg" + VERSION,        label: "媽媽的凝視" },
    elder:     { src: "assets/portraits/elder.jpg" + VERSION,      label: "長輩訓話臉" }
  };

  function pick(key, label) {
    var p = PORTRAITS[key] || PORTRAITS.calm;
    return { key: PORTRAITS[key] ? key : "calm", src: p.src, label: label || p.label };
  }

  // 主角（旁白）表情：先看台詞關鍵字，再看數值門檻。
  function heroExpression(text, stats) {
    var t = String(text || "");
    var s = stats || {};
    if (/凌晨|半夜|深夜|熬夜|爆肝|on ?call|被 ?call|睡不著|沒睡|黑眼圈|急診|健檢|紅字|肝指數|累到|疲憊|值班|大夜/.test(t)) return pick("tired");
    if (/Dcard|酸言|酸民|不甘|嫉妒|羨慕|已讀不回|被拒絕|落榜|被當|孔乙己|自尊|輸給|比不上|小丑|IG ?限動|刺進眼睛/.test(t)) return pick("sour");
    if (/分紅|年終|獎金|入帳|股票|買房|頭期款|跑車|勞力士|有錢|存款|薪水入|加薪|發薪|ATM|存摺/.test(t)) return pick("rich");
    if (/推甄|錄取|paper|tape-?out|面試|offer|書卷獎|得獎|畢業典禮|上榜|頂刊/.test(t)) return pick("elite");
    if (/颱風假|放假|夜市|珍奶|旅行|滑雪|開心|快樂|下班了|週末/.test(t)) return pick("happy");
    if (Number(s.liver) >= 78) return pick("tired", "肝在抗議臉");
    if (Number(s.money) >= 150) return pick("rich", "存款給的底氣臉");
    if (Number(s.pride) >= 78) return pick("sour", "孔乙己值爆表臉");
    if (Number(s.happy) >= 82) return pick("happy");
    return pick("calm");
  }

  function portraitFor(line, node, stats) {
    var who = String((line && line.who) || "旁白");
    var text = String((line && line.text) || "");
    if (who === "媽媽") return pick("mom");
    if (who === "阿嬤") return pick("mom", "阿嬤的關心臉");
    if (/教授|口委|補習班老師/.test(who)) return pick("professor");
    if (/學姊|學妹/.test(who)) return pick("happy", who === "學姊小芬" ? "學姊的笑臉" : "學妹的笑臉");
    if (/伴侶|小宇/.test(who)) return pick("partner", "伴侶的臉");
    if (/主管|老闆/.test(who)) return pick("rich", "主管的笑臉");
    if (who === "Dcard網友") return pick("sour", "Dcard 酸民臉");
    if (who === "親戚") return pick("elder", "親戚的關心臉");
    if (/獵頭|房仲/.test(who)) return pick("elite", "業務的精英臉");
    if (who === "醫生") return pick("elder", "醫生的警告臉");
    if (who === "舊同事") return pick("sour", "舊同事的臉");
    if (who === "老鳥同事") return pick("tired", "老鳥的倦臉");
    if (who === "選課系統") return pick("tired", "系統已崩潰臉");
    if (/助教|系學會學長|學弟/.test(who)) return pick("elite", "學長的臉");
    if (who === "室友阿哲") {
      return /凌晨|三點|累|睡|爆肝|跳電|靠北|冒煙/.test(text)
        ? pick("tired", "阿哲熬夜臉")
        : pick("calm", "阿哲的臉");
    }
    // 旁白與未知說話者：主角表情依劇情/數值變化，永遠有圖不破圖。
    return heroExpression(text, stats);
  }

  var SCENES = {
    road: "assets/scenes/scene-road.jpg" + VERSION,
    city: "assets/scenes/scene-city.jpg" + VERSION,
    office: "assets/scenes/scene-office.jpg" + VERSION,
    campus: "assets/scenes/scene-campus.jpg" + VERSION,
    lab: "assets/scenes/scene-lab.jpg" + VERSION,
    hall: "assets/scenes/scene-hall.jpg" + VERSION,
    conference: "assets/scenes/scene-conference.jpg" + VERSION,
    phone: "assets/scenes/scene-phone.jpg" + VERSION,
    factory: "assets/scenes/scene-factory.jpg" + VERSION,
    lecture: "assets/scenes/scene-lecture.jpg" + VERSION
  };

  function sceneFor(node) {
    var n = node || {};
    var t = [n.stage, n.scene, n.title].join(" ");
    var key;
    if (/實驗室|機房|工作站|無塵室/.test(t)) key = "lab";
    else if (/辦公室|深夜書桌/.test(t)) key = "office";
    else if (/教授|研究室|口試|座談|教室|系館會議/.test(t)) key = "lecture";
    else if (/會議室|同學會|宴會|健檢|急診/.test(t)) key = "conference";
    else if (/夜市|KTV|熱炒|居酒屋|手搖|便利商店|麥當勞|市區|台北/.test(t)) key = "city";
    else if (/公司|廠區|園區|ATM|主管|訓練|樓梯間|辦公室|產線/.test(t)) key = "factory";
    else if (/補習|役政|網站|電腦前|Dcard|手機|被窩|床上/.test(t)) key = "phone";
    else if (/客廳|阿嬤家|老家|家裡|家門口|回鄉|客運/.test(t)) key = "road";
    else if (/宿舍|租屋|管理室|走廊|陽台/.test(t)) key = "hall";
    else if (/校園|系館|廣場|頂樓|母校|書桌|大一|大二|大三|大四|高三/.test(t)) key = "campus";
    else if (/碩/.test(t)) key = "lab";
    else if (/工作|十年後/.test(t)) key = "factory";
    else if (/隨機/.test(t)) key = "city";
    else key = "campus";
    return { key: key, src: SCENES[key] };
  }

  var api = { PORTRAITS: PORTRAITS, SCENES: SCENES, portraitFor: portraitFor, heroExpression: heroExpression, sceneFor: sceneFor };
  root.PORTRAIT_SYSTEM = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
