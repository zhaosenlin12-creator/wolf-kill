(() => {
  'use strict';

  const BUILTIN_UNITS = [
    {
      id: 'u1', name: 'Unit 1 · 运动与魔法手环',
      words: [
        { w: 'star', cn: '明星', syl: ['star'] }, { w: 'ping-pong', cn: '乒乓球', syl: ['ping', 'pong'] },
        { w: 'kick', cn: '踢', syl: ['kick'] }, { w: 'band', cn: '手环/带', syl: ['band'] },
        { w: 'very', cn: '非常', syl: ['ve', 'ry'] }, { w: 'fast', cn: '快速地', syl: ['fast'] },
        { w: 'sure', cn: '肯定的', syl: ['sure'] }, { w: 'hurt', cn: '感到疼痛', syl: ['hurt'] },
        { w: 'really', cn: '真的', syl: ['real', 'ly'] }, { w: 'wind', cn: '风', syl: ['wind'] },
        { w: 'ride', cn: '骑自行车', syl: ['ride'] }, { w: 'report', cn: '报告', syl: ['re', 'port'] },
        { w: 'wheelchair', cn: '轮椅', syl: ['wheel', 'chair'] }, { w: 'far', cn: '远', syl: ['far'] },
        { w: 'from', cn: '来自', syl: ['from'] }
      ]
    },
    {
      id: 'u2', name: 'Unit 2 · 城镇与问路导航',
      words: [
        { w: 'town', cn: '城镇', syl: ['town'] }, { w: 'train', cn: '火车', syl: ['train'] },
        { w: 'station', cn: '车站', syl: ['sta', 'tion'] }, { w: 'supermarket', cn: '超市', syl: ['su', 'per', 'mar', 'ket'] },
        { w: 'cinema', cn: '电影院', syl: ['ci', 'ne', 'ma'] }, { w: 'bus', cn: '公交车', syl: ['bus'] },
        { w: 'bus stop', cn: '公交车站', syl: ['bus', 'stop'] }, { w: 'hospital', cn: '医院', syl: ['hos', 'pi', 'tal'] },
        { w: 'police', cn: '警察', syl: ['po', 'lice'] }, { w: 'shop', cn: '商店', syl: ['shop'] },
        { w: 'first', cn: '首先', syl: ['first'] }, { w: 'left', cn: '向左', syl: ['left'] },
        { w: 'then', cn: '然后', syl: ['then'] }, { w: 'straight', cn: '笔直地', syl: ['straight'] },
        { w: 'turn', cn: '转弯', syl: ['turn'] }, { w: 'there', cn: '在那里', syl: ['there'] },
        { w: 'surprise', cn: '惊喜', syl: ['sur', 'prise'] }, { w: 'restaurant', cn: '餐馆', syl: ['res', 'tau', 'rant'] },
        { w: 'way', cn: '道路', syl: ['way'] }, { w: 'thanks', cn: '谢谢', syl: ['thanks'] },
        { w: 'buy', cn: '购买', syl: ['buy'] }, { w: 'writer', cn: '作家', syl: ['wri', 'ter'] },
        { w: 'often', cn: '经常', syl: ['of', 'ten'] }, { w: 'between', cn: '在…之间', syl: ['be', 'tween'] },
        { w: 'street', cn: '街道', syl: ['street'] }, { w: 'place', cn: '地方', syl: ['place'] },
        { w: 'near', cn: '靠近', syl: ['near'] }, { w: 'map', cn: '地图', syl: ['map'] }
      ]
    },
    {
      id: 'u3', name: 'Unit 3 · 梦想职业大冒险',
      words: [
        { w: 'everyone', cn: '每个人', syl: ['ev', 'ery', 'one'] }, { w: 'work', cn: '工作', syl: ['work'] },
        { w: 'hard', cn: '努力地', syl: ['hard'] }, { w: 'teacher', cn: '教师', syl: ['tea', 'cher'] },
        { w: 'driver', cn: '司机', syl: ['dri', 'ver'] }, { w: 'firefighter', cn: '消防员', syl: ['fire', 'figh', 'ter'] },
        { w: 'policeman', cn: '男警察', syl: ['po', 'lice', 'man'] }, { w: 'worker', cn: '工人', syl: ['wor', 'ker'] },
        { w: 'doctor', cn: '医生', syl: ['doc', 'tor'] }, { w: 'nurse', cn: '护士', syl: ['nurse'] },
        { w: 'teach', cn: '教授', syl: ['teach'] }, { w: 'sick', cn: '生病的', syl: ['sick'] },
        { w: 'gardener', cn: '园丁', syl: ['gar', 'de', 'ner'] }, { w: 'garden', cn: '花园', syl: ['gar', 'den'] },
        { w: 'tall', cn: '高大的', syl: ['tall'] }, { w: 'cleaner', cn: '清洁工', syl: ['clea', 'ner'] },
        { w: 'fire', cn: '火/火灾', syl: ['fire'] }, { w: 'animal', cn: '动物', syl: ['a', 'ni', 'mal'] },
        { w: 'grow', cn: '种植', syl: ['grow'] }, { w: 'taxi', cn: '出租车', syl: ['ta', 'xi'] },
        { w: 'farmer', cn: '农民', syl: ['far', 'mer'] }, { w: 'science', cn: '科学', syl: ['sci', 'ence'] },
        { w: 'question', cn: '问题', syl: ['ques', 'tion'] }, { w: 'scientist', cn: '科学家', syl: ['sci', 'en', 'tist'] },
        { w: 'because', cn: '因为', syl: ['be', 'cause'] }, { w: 'panda', cn: '大熊猫', syl: ['pan', 'da'] },
        { w: 'keeper', cn: '饲养员', syl: ['kee', 'per'] }, { w: 'house', cn: '房子', syl: ['house'] }
      ]
    },
    {
      id: 'u4', name: 'Unit 4 · 跳蚤市场与数字',
      words: [
        { w: 'zookeeper', cn: '动物园饲养员', syl: ['zoo', 'kee', 'per'] }, { w: 'bee', cn: '蜜蜂', syl: ['bee'] },
        { w: 'early', cn: '在早期', syl: ['ear', 'ly'] }, { w: 'go shopping', cn: '逛街购物', syl: ['go', 'shop', 'ping'] },
        { w: 'fifty', cn: '五十', syl: ['fif', 'ty'] }, { w: 'carrot', cn: '胡萝卜', syl: ['car', 'rot'] },
        { w: 'thirteen', cn: '十三', syl: ['thir', 'teen'] }, { w: 'seventy', cn: '七十', syl: ['se', 'ven', 'ty'] },
        { w: 'eleven', cn: '十一', syl: ['e', 'le', 'ven'] }, { w: 'thirty', cn: '三十', syl: ['thir', 'ty'] },
        { w: 'eighteen', cn: '十八', syl: ['eigh', 'teen'] }, { w: 'eighty', cn: '八十', syl: ['eigh', 'ty'] },
        { w: 'nineteen', cn: '十九', syl: ['nine', 'teen'] }, { w: 'sixteen', cn: '十六', syl: ['six', 'teen'] },
        { w: 'twenty', cn: '二十', syl: ['twen', 'ty'] }, { w: 'twelve', cn: '十二', syl: ['twelve'] },
        { w: 'hundred', cn: '一百', syl: ['hun', 'dred'] }, { w: 'market', cn: '市场', syl: ['mar', 'ket'] },
        { w: 'skateboard', cn: '滑板', syl: ['skate', 'board'] }, { w: 'noon', cn: '正午', syl: ['noon'] },
        { w: 'money', cn: '钱', syl: ['mo', 'ney'] }, { w: 'friend', cn: '朋友', syl: ['friend'] },
        { w: 'flower', cn: '花朵', syl: ['flo', 'wer'] }, { w: 'toy', cn: '玩具', syl: ['toy'] },
        { w: 'give', cn: '赠送', syl: ['give'] }, { w: 'spend', cn: '花费', syl: ['spend'] },
        { w: 'save', cn: '存钱', syl: ['save'] }, { w: 'holiday', cn: '假期', syl: ['ho', 'li', 'day'] },
        { w: 'share', cn: '共享', syl: ['share'] }, { w: 'should', cn: '应该', syl: ['should'] }
      ]
    },
    {
      id: 'u5', name: 'Unit 5 · 图形与美味世界',
      words: [
        { w: 'shape', cn: '形状', syl: ['shape'] }, { w: 'chocolate', cn: '巧克力', syl: ['cho', 'co', 'late'] },
        { w: 'triangle', cn: '三角形', syl: ['tri', 'an', 'gle'] }, { w: 'circle', cn: '圆形', syl: ['cir', 'cle'] },
        { w: 'rectangle', cn: '长方形', syl: ['rec', 'tan', 'gle'] }, { w: 'square', cn: '正方形', syl: ['square'] },
        { w: 'into', cn: '进入', syl: ['in', 'to'] }, { w: 'tummy', cn: '肚子', syl: ['tum', 'my'] },
        { w: 'yummy', cn: '美味的', syl: ['yum', 'my'] }, { w: 'wheel', cn: '车轮', syl: ['wheel'] },
        { w: 'another', cn: '另一个', syl: ['a', 'no', 'ther'] }, { w: 'a lot', cn: '许多', syl: ['a', 'lot'] },
        { w: 'line', cn: '线条', syl: ['line'] }
      ]
    },
    {
      id: 'u6', name: 'Unit 6 + Plays · 动物与戏剧',
      words: [
        { w: 'zoo', cn: '动物园', syl: ['zoo'] }, { w: 'sky', cn: '天空', syl: ['sky'] },
        { w: 'neck', cn: '脖子', syl: ['neck'] }, { w: 'strong', cn: '强壮的', syl: ['strong'] },
        { w: 'brave', cn: '勇敢的', syl: ['brave'] }, { w: 'heavy', cn: '重的', syl: ['hea', 'vy'] },
        { w: 'giraffe', cn: '长颈鹿', syl: ['gi', 'raffe'] }, { w: 'lion', cn: '狮子', syl: ['li', 'on'] },
        { w: 'elephant', cn: '大象', syl: ['e', 'le', 'phant'] }, { w: 'horse', cn: '马', syl: ['horse'] },
        { w: 'sheep', cn: '绵羊', syl: ['sheep'] }, { w: 'climb', cn: '攀登', syl: ['climb'] },
        { w: 'slow', cn: '缓慢的', syl: ['slow'] }, { w: 'perfect', cn: '完美的', syl: ['per', 'fect'] },
        { w: 'pet', cn: '宠物', syl: ['pet'] }, { w: 'hamster', cn: '仓鼠', syl: ['ham', 'ster'] },
        { w: 'cute', cn: '可爱的', syl: ['cute'] }, { w: 'parrot', cn: '鹦鹉', syl: ['par', 'rot'] },
        { w: 'shelter', cn: '避难所', syl: ['shel', 'ter'] }, { w: 'catch', cn: '接住', syl: ['catch'] },
        { w: 'grass', cn: '青草', syl: ['grass'] }, { w: 'farm', cn: '农场', syl: ['farm'] },
        { w: 'city', cn: '城市', syl: ['ci', 'ty'] }, { w: 'party', cn: '聚会', syl: ['par', 'ty'] },
        { w: 'gift', cn: '礼物', syl: ['gift'] }, { w: 'address', cn: '地址', syl: ['ad', 'dress'] },
        { w: 'snow', cn: '雪', syl: ['snow'] }, { w: 'knock', cn: '敲门', syl: ['knock'] },
        { w: 'hunter', cn: '猎人', syl: ['hun', 'ter'] }, { w: 'story', cn: '故事', syl: ['sto', 'ry'] },
        { w: 'never', cn: '决不', syl: ['ne', 'ver'] }, { w: 'trust', cn: '信任', syl: ['trust'] }
      ]
    }
  ];

  const SKINS = [
    { id: 'miku', name: '初音双马尾', img: 'assets/v4/v4_miku.png', cost: 0, reqLv: 1 },
    { id: 'detective', name: '粉发小侦探', img: 'assets/v4/v4_detective.png', cost: 0, reqLv: 1 },
    { id: 'mitsuri', name: '樱粉剑姬·蜜璃', img: 'assets/v4/v4_mitsuri.png', cost: 0, reqLv: 3 },
    { id: 'shinobu', name: '紫蝶剑姬·忍', img: 'assets/v4/v4_shinobu.png', cost: 0, reqLv: 5 },
    { id: 'muichiro', name: '青霞剑客·无一郎', img: 'assets/v4/v4_muichiro.png', cost: 0, reqLv: 8 },
    { id: 'blade', name: '日轮火焰剑士', img: 'assets/v4/v4_blade.png', cost: 180, reqLv: 1 },
    { id: 'tianyi', name: '洛天依歌姬', img: 'assets/v4/v4_tianyi.png', cost: 320, reqLv: 1 },
    { id: 'drill', name: '螺旋钻头王', img: 'assets/v4/v4_drill.png', cost: 500, reqLv: 1 }
  ];

  const RANK_TIERS = [
    { lv: 1, title: '青铜侦探', coinMult: 1, staminaRegen: 18, radarDist: 560, blockMs: 3600, perk: '初始开放两位角色' },
    { lv: 3, title: '白银神探', coinMult: 1.1, staminaRegen: 21, radarDist: 610, blockMs: 3800, perk: '解锁蜜璃，金币 +10%' },
    { lv: 5, title: '黄金王牌', coinMult: 1.2, staminaRegen: 24, radarDist: 660, blockMs: 4000, perk: '解锁忍，金币 +20%' },
    { lv: 8, title: '钻石大师', coinMult: 1.35, staminaRegen: 27, radarDist: 710, blockMs: 4300, perk: '解锁无一郎，金币 +35%' },
    { lv: 12, title: '王牌名侦探', coinMult: 1.5, staminaRegen: 30, radarDist: 760, blockMs: 4600, perk: '金币永久 +50%' }
  ];

  const NPC_NAMES = ['炭火少年', '樱粉蜜璃', '紫蝶忍', '青霞无一郎', '初音应援', '天依蓝', '螺旋Leo', '粉发小侦探', '神秘转校生'];
  const NPC_SKINS = ['blade', 'mitsuri', 'shinobu', 'muichiro', 'miku', 'tianyi', 'drill', 'detective', 'impostor'];

  const DEFAULT_REWARDS = [
    { id: 'r1', name: '兑换一根冰淇淋或零食', cost: 350 },
    { id: 'r2', name: '周末看一场动漫电影', cost: 800 },
    { id: 'r3', name: '挑一款二次元文具或贴纸', cost: 1200 },
    { id: 'r4', name: '选一个心仪的盲盒或礼物', cost: 2500 }
  ];

  const ROLE_OPTIONS = [
    { id: 'random', badge: '??', name: '随机对局', desc: '每局随机分配身份，体验完整规则。' },
    { id: 'crew', badge: '好', name: '好人侦探', desc: '完成校园校准，通过目击证据找出伪装者。' },
    { id: 'imp', badge: '伪', name: '伪装者演练', desc: '练习击倒、管道移动与断电节奏。' }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const pad2 = (value) => String(value).padStart(2, '0');
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const readJson = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (_) {
      return fallback;
    }
  };
  const readNumber = (key, fallback) => {
    try {
      const value = Number(localStorage.getItem(key));
      return Number.isFinite(value) ? value : fallback;
    } catch (_) {
      return fallback;
    }
  };

  let coins = readNumber('ec5_coins', 0);
  let xp = readNumber('ec5_xp', 0);
  let unlockedSkins = readJson('ec5_skins', ['miku', 'detective']);
  let unitStars = readJson('ec5_unit_stars', {});
  let dailyStats = readJson('ec5_daily', null) || { date: new Date().toDateString(), tasks: 0, lights: 0, votes: 0, claimed: {} };
  if (dailyStats.date !== new Date().toDateString()) dailyStats = { date: new Date().toDateString(), tasks: 0, lights: 0, votes: 0, claimed: {} };
  let wrongWords = readJson('ec5_wrong', []);
  let customUnits = readJson('ec5_custom_units', []);
  let rewards = readJson('ec5_rewards', null) || DEFAULT_REWARDS.map((reward) => ({ ...reward }));
  let redeemLogs = readJson('ec5_redeem_logs', []);
  let allUnits = [...customUnits, ...BUILTIN_UNITS];
  let selectedUnitId = allUnits.some((unit) => unit.id === 'u2') ? 'u2' : allUnits[0].id;
  let selectedSkinId = SKINS.some((skin) => skin.id === 'miku') ? 'miku' : SKINS[0].id;
  let selectedRoleChoice = 'random';
  let archiveTab = 'growth';

  const getLevel = () => Math.floor(xp / 120) + 1;
  const getRank = () => RANK_TIERS.slice().reverse().find((tier) => getLevel() >= tier.lv) || RANK_TIERS[0];
  const isSkinOwned = (skin) => unlockedSkins.includes(skin.id) || (skin.cost === 0 && getLevel() >= skin.reqLv);

  function saveProgress() {
    try {
      localStorage.setItem('ec5_coins', String(coins));
      localStorage.setItem('ec5_xp', String(xp));
      localStorage.setItem('ec5_skins', JSON.stringify(unlockedSkins));
      localStorage.setItem('ec5_unit_stars', JSON.stringify(unitStars));
      localStorage.setItem('ec5_daily', JSON.stringify(dailyStats));
      localStorage.setItem('ec5_wrong', JSON.stringify(wrongWords));
      localStorage.setItem('ec5_rewards', JSON.stringify(rewards));
      localStorage.setItem('ec5_redeem_logs', JSON.stringify(redeemLogs));
    } catch (_) {
      // Private browsing may reject storage; gameplay still remains functional.
    }
  }

  function addReward(baseCoins, baseXp) {
    const finalCoins = Math.round(baseCoins * getRank().coinMult);
    coins += finalCoins;
    xp += baseXp;
    saveProgress();
    return finalCoins;
  }

  function recordWrong(word) {
    if (!word || wrongWords.some((item) => item.w === word.w)) return;
    wrongWords.unshift({ w: word.w, cn: word.cn });
    wrongWords = wrongWords.slice(0, 40);
    saveProgress();
  }

  function shuffle(list) {
    const copy = list.slice();
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
  }

  // ---------------------------------------------------------------------------
  // World model: the same room geometry drives rendering, collision and A*.
  // ---------------------------------------------------------------------------

  const MAP_SCALE = 2800 / 1280;
  const WORLD = { w: 2800, h: 1575, zoom: 0.68 };
  const ACTOR_RADIUS = 28;
  const PLAYER_RADIUS = ACTOR_RADIUS;
  const PLAYER_SPEED = 312;
  const NAV_CELL = 28;
  const n = (value) => value * MAP_SCALE;
  const scaleRect = (x, y, w, h) => ({ x: n(x), y: n(y), w: n(w), h: n(h) });
  const scalePoint = ([x, y]) => ({ x: n(x), y: n(y) });
  const scalePolygon = (points) => points.map(scalePoint);

  // Walkable polygons are traced in native 1280x720 map pixels and then scaled.
  const HALLS = [
    scaleRect(38, 300, 1210, 108),
    scaleRect(606, 74, 74, 234),
    scaleRect(610, 405, 82, 260)
  ];

  const ROOM_SPECS = [
    {
      id: 'hospital', en: 'Hospital', cn: '医院', accent: '#24b09a', taskType: 'match', taskName: '词卡配对',
      bounds: [78, 80, 270, 202], task: [206, 196], door: [190, 277, 64, 37],
      zone: [[82, 91], [337, 83], [345, 98], [343, 240], [320, 262], [305, 278], [105, 278], [93, 260], [76, 112]]
    },
    {
      id: 'library', en: 'Library', cn: '图书馆', accent: '#e5a62a', taskType: 'choice', taskName: '词义速查',
      bounds: [358, 66, 248, 216], task: [492, 202], door: [466, 278, 64, 36],
      zone: [[369, 86], [403, 66], [590, 82], [605, 98], [605, 253], [592, 280], [365, 280], [357, 250], [358, 108]]
    },
    {
      id: 'cinema', en: 'Cinema', cn: '电影院', accent: '#e85a43', taskType: 'choice', taskName: '台词听辨',
      bounds: [704, 76, 248, 207], task: [824, 184], door: [778, 277, 64, 37],
      zone: [[708, 101], [736, 76], [932, 88], [950, 105], [950, 268], [932, 281], [716, 281], [703, 260], [703, 122]]
    },
    {
      id: 'power', en: 'Power', cn: '电力室', accent: '#3a9bd8', taskType: 'spell', taskName: '音节接线',
      bounds: [949, 93, 290, 190], task: [1090, 184], door: [1018, 279, 64, 36],
      zone: [[963, 93], [1216, 98], [1237, 113], [1237, 267], [1215, 281], [964, 281], [949, 261], [950, 114]]
    },
    {
      id: 'supermarket', en: 'Supermarket', cn: '超市', accent: '#ee8b2f', taskType: 'match', taskName: '商品核对',
      bounds: [54, 405, 260, 217], task: [184, 512], door: [174, 392, 64, 36],
      zone: [[76, 409], [300, 404], [313, 422], [313, 591], [296, 620], [78, 620], [54, 585], [55, 430]]
    },
    {
      id: 'police', en: 'Police', cn: '警局', accent: '#527ac0', taskType: 'cctv', taskName: '实时监控',
      bounds: [355, 415, 251, 235], task: [480, 534], door: [430, 393, 64, 34],
      zone: [[380, 416], [594, 415], [604, 436], [604, 632], [574, 648], [378, 648], [355, 626], [360, 433]]
    },
    {
      id: 'station', en: 'Station', cn: '车站', accent: '#8a70d1', taskType: 'choice', taskName: '广播核对',
      bounds: [701, 409, 260, 207], task: [795, 459], door: [778, 392, 64, 34],
      zone: [[716, 414], [938, 409], [961, 424], [729, 614], [701, 614], [701, 472]]
    },
    {
      id: 'restaurant', en: 'Restaurant', cn: '餐馆', accent: '#d56287', taskType: 'match', taskName: '菜单配对',
      bounds: [983, 419, 226, 200], task: [1086, 512], door: [1024, 392, 64, 36],
      zone: [[1007, 420], [1186, 419], [1208, 443], [1208, 592], [1181, 618], [1004, 618], [982, 589], [983, 452]]
    }
  ];

  const ROOMS = ROOM_SPECS.map((spec) => {
    const [bx, by, bw, bh] = spec.bounds;
    return {
      ...spec,
      x: n(bx), y: n(by), w: n(bw), h: n(bh),
      cx: n(bx + bw / 2), cy: n(by + bh / 2),
      doorX: n(spec.door[0] + spec.door[2] / 2),
      doorY: n(spec.door[1] + spec.door[3] / 2),
      taskX: n(spec.task[0]), taskY: n(spec.task[1]),
      zone: scalePolygon(spec.zone)
    };
  });
  const DOORS = ROOM_SPECS.map((spec) => ({ roomId: spec.id, ...scaleRect(...spec.door) }));
  const VENTS = [
    { id: 'vent-hospital', roomId: 'hospital', ...scalePoint([104, 116]), label: 'Hospital' },
    { id: 'vent-power', roomId: 'power', ...scalePoint([1208, 122]), label: 'Power' },
    { id: 'vent-market', roomId: 'supermarket', ...scalePoint([94, 578]), label: 'Supermarket' },
    { id: 'vent-restaurant', roomId: 'restaurant', ...scalePoint([1188, 580]), label: 'Restaurant' }
  ];
  const MEETING_TABLE = { x: n(640), y: n(350), r: n(24) };
  const OBSTACLES = [{ type: 'circle', x: MEETING_TABLE.x, y: MEETING_TABLE.y, r: MEETING_TABLE.r }];
  const SPAWN = { x: n(640), y: n(442) };
  const NAV_COLS = Math.ceil(WORLD.w / NAV_CELL);
  const NAV_ROWS = Math.ceil(WORLD.h / NAV_CELL);
  const NAV_TOTAL = NAV_COLS * NAV_ROWS;
  const NAV_OPEN = new Uint8Array(NAV_TOTAL);
  const NAV_DIRS = [
    [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
    [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142]
  ];
  const COLLISION_SAMPLES = Array.from({ length: 12 }, (_, index) => {
    const angle = (Math.PI * 2 * index) / 12;
    return [Math.cos(angle), Math.sin(angle)];
  });

  const inRect = (x, y, rect) => x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
  const inCircle = (x, y, circle) => Math.hypot(x - circle.x, y - circle.y) <= circle.r;
  function inPolygon(x, y, polygon) {
    let inside = false;
    for (let index = 0, previous = polygon.length - 1; index < polygon.length; previous = index, index += 1) {
      const currentPoint = polygon[index];
      const previousPoint = polygon[previous];
      const intersects = currentPoint.y > y !== previousPoint.y > y
        && x < ((previousPoint.x - currentPoint.x) * (y - currentPoint.y)) / (previousPoint.y - currentPoint.y) + currentPoint.x;
      if (intersects) inside = !inside;
    }
    return inside;
  }

  function pointWalkable(x, y) {
    let onFloor = HALLS.some((hall) => inRect(x, y, hall));
    if (!onFloor) onFloor = DOORS.some((door) => inRect(x, y, door));
    if (!onFloor) onFloor = ROOMS.some((room) => inPolygon(x, y, room.zone));
    if (!onFloor) return false;
    return !OBSTACLES.some((obstacle) => obstacle.type === 'circle' && inCircle(x, y, obstacle));
  }

  function canStand(x, y, radius = PLAYER_RADIUS) {
    if (x < 0 || x > WORLD.w || y < 0 || y > WORLD.h) return false;
    if (!pointWalkable(x, y)) return false;
    for (const [cos, sin] of COLLISION_SAMPLES) {
      if (!pointWalkable(x + cos * radius, y + sin * radius)) return false;
    }
    return true;
  }

  function clearLine(x1, y1, x2, y2, radius = ACTOR_RADIUS) {
    const distance = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(1, Math.ceil(distance / 6));
    for (let index = 1; index < steps; index += 1) {
      const t = index / steps;
      if (!canStand(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, radius)) return false;
    }
    return true;
  }

  function roomAt(x, y) {
    for (const room of ROOMS) if (inPolygon(x, y, room.zone)) return room;
    return null;
  }

  function roomById(id) {
    return ROOMS.find((room) => room.id === id) || null;
  }

  function roomName(room) {
    return room ? `${room.cn} ${room.en}` : '中央走廊';
  }

  function buildNavGrid() {
    for (let row = 0; row < NAV_ROWS; row += 1) {
      for (let col = 0; col < NAV_COLS; col += 1) {
        const x = (col + 0.5) * NAV_CELL;
        const y = (row + 0.5) * NAV_CELL;
        NAV_OPEN[row * NAV_COLS + col] = canStand(x, y, ACTOR_RADIUS + 1) ? 1 : 0;
      }
    }
  }

  function nearestNavNode(x, y) {
    const baseCol = clamp(Math.floor(x / NAV_CELL), 0, NAV_COLS - 1);
    const baseRow = clamp(Math.floor(y / NAV_CELL), 0, NAV_ROWS - 1);
    let best = -1;
    let bestDistance = Infinity;
    for (let radius = 0; radius <= 8 && best < 0; radius += 1) {
      for (let row = baseRow - radius; row <= baseRow + radius; row += 1) {
        for (let col = baseCol - radius; col <= baseCol + radius; col += 1) {
          if (row < 0 || row >= NAV_ROWS || col < 0 || col >= NAV_COLS) continue;
          if (Math.max(Math.abs(row - baseRow), Math.abs(col - baseCol)) !== radius) continue;
          const node = row * NAV_COLS + col;
          if (!NAV_OPEN[node]) continue;
          const distance = Math.hypot((col + 0.5) * NAV_CELL - x, (row + 0.5) * NAV_CELL - y);
          if (distance < bestDistance) {
            bestDistance = distance;
            best = node;
          }
        }
      }
    }
    return best;
  }

  function navPoint(node) {
    return { x: (node % NAV_COLS + 0.5) * NAV_CELL, y: (Math.floor(node / NAV_COLS) + 0.5) * NAV_CELL };
  }

  function lowerBoundPush(heap, item) {
    heap.push(item);
    let index = heap.length - 1;
    while (index > 0) {
      const parent = (index - 1) >> 1;
      if (heap[parent].f <= item.f) break;
      heap[index] = heap[parent];
      index = parent;
    }
    heap[index] = item;
  }

  function heapPop(heap) {
    const top = heap[0];
    const tail = heap.pop();
    if (heap.length && tail) {
      let index = 0;
      while (true) {
        const left = index * 2 + 1;
        const right = left + 1;
        if (left >= heap.length) break;
        let child = left;
        if (right < heap.length && heap[right].f < heap[left].f) child = right;
        if (heap[child].f >= tail.f) break;
        heap[index] = heap[child];
        index = child;
      }
      heap[index] = tail;
    }
    return top;
  }

  function findPath(startX, startY, targetX, targetY) {
    if (!canStand(targetX, targetY, ACTOR_RADIUS)) return [];
    if (clearLine(startX, startY, targetX, targetY, ACTOR_RADIUS)) return [{ x: targetX, y: targetY }];
    const start = nearestNavNode(startX, startY);
    const goal = nearestNavNode(targetX, targetY);
    if (start < 0 || goal < 0) return [];
    if (start === goal) return clearLine(startX, startY, targetX, targetY, ACTOR_RADIUS) ? [{ x: targetX, y: targetY }] : [];

    const gScore = new Float32Array(NAV_TOTAL);
    const parent = new Int32Array(NAV_TOTAL);
    const closed = new Uint8Array(NAV_TOTAL);
    gScore.fill(Infinity);
    parent.fill(-1);
    const goalCol = goal % NAV_COLS;
    const goalRow = Math.floor(goal / NAV_COLS);
    const heuristic = (node) => {
      const dx = Math.abs(node % NAV_COLS - goalCol);
      const dy = Math.abs(Math.floor(node / NAV_COLS) - goalRow);
      return Math.max(dx, dy) + 0.4142 * Math.min(dx, dy);
    };
    const open = [];
    gScore[start] = 0;
    lowerBoundPush(open, { node: start, f: heuristic(start) });

    while (open.length) {
      const current = heapPop(open).node;
      if (closed[current]) continue;
      if (current === goal) break;
      closed[current] = 1;
      const col = current % NAV_COLS;
      const row = Math.floor(current / NAV_COLS);
      for (const [dx, dy, cost] of NAV_DIRS) {
        const nc = col + dx;
        const nr = row + dy;
        if (nc < 0 || nr < 0 || nc >= NAV_COLS || nr >= NAV_ROWS) continue;
        const next = nr * NAV_COLS + nc;
        if (!NAV_OPEN[next] || closed[next]) continue;
        if (dx && dy) {
          if (!NAV_OPEN[row * NAV_COLS + nc] || !NAV_OPEN[nr * NAV_COLS + col]) continue;
        }
        const tentative = gScore[current] + cost;
        if (tentative >= gScore[next]) continue;
        gScore[next] = tentative;
        parent[next] = current;
        lowerBoundPush(open, { node: next, f: tentative + heuristic(next) });
      }
    }

    if (parent[goal] < 0) return [];
    const nodes = [];
    for (let node = goal; node >= 0; node = parent[node]) {
      nodes.push(node);
      if (node === start) break;
    }
    nodes.reverse();
    const points = [{ x: startX, y: startY }, ...nodes.map(navPoint), { x: targetX, y: targetY }];
    const smooth = [];
    let index = 0;
    while (index < points.length - 1) {
      let next = points.length - 1;
      while (next > index + 1 && !clearLine(points[index].x, points[index].y, points[next].x, points[next].y, ACTOR_RADIUS)) next -= 1;
      smooth.push({ x: points[next].x, y: points[next].y });
      index = next;
    }
    return smooth;
  }

  function moveWithCollision(actor, dx, dy) {
    const distance = Math.max(Math.abs(dx), Math.abs(dy));
    const steps = Math.max(1, Math.ceil(distance / 6));
    const stepX = dx / steps;
    const stepY = dy / steps;
    const oldX = actor.x;
    const oldY = actor.y;
    for (let index = 0; index < steps; index += 1) {
      if (canStand(actor.x + stepX, actor.y + stepY, actor.r || ACTOR_RADIUS)) {
        actor.x += stepX;
        actor.y += stepY;
      } else if (canStand(actor.x + stepX, actor.y, actor.r || ACTOR_RADIUS)) {
        actor.x += stepX;
      } else if (canStand(actor.x, actor.y + stepY, actor.r || ACTOR_RADIUS)) {
        actor.y += stepY;
      }
    }
    return Math.hypot(actor.x - oldX, actor.y - oldY);
  }

  buildNavGrid();

  const els = {
    lobbyHeader: $('#lobbyHeader'),
    lobbyScreen: $('#lobbyScreen'),
    archiveBtn: $('#archiveBtn'),
    rankChip: $('#rankChip'),
    rankLabel: $('#rankLabel'),
    coinBalance: $('#coinBalance'),
    heroPortrait: $('#heroPortrait'),
    heroStartBtn: $('#heroStartBtn'),
    heroGuideBtn: $('#heroGuideBtn'),
    rolePicker: $('#rolePicker'),
    unitGrid: $('#unitGrid'),
    unitCountHint: $('#unitCountHint'),
    gameScreen: $('#gameScreen'),
    canvas: $('#gameCanvas'),
    hudRoleBadge: $('#hudRoleBadge'),
    hudAliveInfo: $('#hudAliveInfo'),
    hudObjective: $('#hudObjective'),
    hudProgressFill: $('#hudProgressFill'),
    hudProgressText: $('#hudProgressText'),
    hudNextTask: $('#hudNextTask'),
    hudStaminaFill: $('#hudStaminaFill'),
    roomChip: $('#roomChip'),
    gameMapBtn: $('#gameMapBtn'),
    gamePauseBtn: $('#gamePauseBtn'),
    contextPrompt: $('#contextPrompt'),
    toastStack: $('#toastStack'),
    dangerVignette: $('#dangerVignette'),
    joyZone: $('#joyZone'),
    joyKnob: $('#joyKnob'),
    touchReportBtn: $('#touchReportBtn'),
    touchAbilityBtn: $('#touchAbilityBtn'),
    touchSprintBtn: $('#touchSprintBtn'),
    touchActionBtn: $('#touchActionBtn'),
    guideOverlay: $('#guideOverlay'),
    guideBody: $('#guideBody'),
    archiveOverlay: $('#archiveOverlay'),
    archiveCloseBtn: $('#archiveCloseBtn'),
    archiveTabs: $('#archiveTabs'),
    archiveBody: $('#archiveBody'),
    archiveRank: $('#archiveRank'),
    archiveCoins: $('#archiveCoins'),
    taskOverlay: $('#taskOverlay'),
    taskModal: $('#taskModal'),
    taskKicker: $('#taskKicker'),
    taskTitle: $('#taskTitle'),
    taskHint: $('#taskHint'),
    taskBody: $('#taskBody'),
    taskFeedback: $('#taskFeedback'),
    taskCloseBtn: $('#taskCloseBtn'),
    meetingOverlay: $('#meetingOverlay'),
    meetingTitle: $('#meetingTitle'),
    meetingSubtitle: $('#meetingSubtitle'),
    meetingAlive: $('#meetingAlive'),
    suspectsGrid: $('#suspectsGrid'),
    meetingEvidence: $('#meetingEvidence'),
    voteSkipBtn: $('#voteSkipBtn'),
    voteHint: $('#voteHint'),
    voteConfirmBtn: $('#voteConfirmBtn'),
    mapOverlay: $('#mapOverlay'),
    mapCanvas: $('#mapCanvas'),
    mapLegend: $('#mapLegend'),
    pauseOverlay: $('#pauseOverlay'),
    resumeBtn: $('#resumeBtn'),
    pauseGuideBtn: $('#pauseGuideBtn'),
    restartBtn: $('#restartBtn'),
    exitBtn: $('#exitBtn'),
    resultOverlay: $('#resultOverlay'),
    resultModal: $('#resultOverlay .modal-card'),
    resultStamp: $('#resultStamp'),
    resultTitle: $('#resultTitle'),
    resultReason: $('#resultReason'),
    resultReward: $('#resultReward'),
    resultRoles: $('#resultRoles'),
    againBtn: $('#againBtn'),
    resultLobbyBtn: $('#resultLobbyBtn')
  };
  const ctx = els.canvas.getContext('2d');
  const mapCtx = els.mapCanvas.getContext('2d');

  const IMAGES = {};
  function preloadImages() {
    const manifest = {
      ...Object.fromEntries(SKINS.map((skin) => [skin.id, skin.img])),
      impostor: 'assets/v4/v4_impostor.png',
      map_town: 'assets/v4/v4_map_town.jpg'
    };
    Object.entries(manifest).forEach(([key, src]) => {
      const image = new Image();
      image.src = src;
      IMAGES[key] = image;
    });
  }
  preloadImages();

  let audioContext = null;
  let speechRun = 0;
  const bgm = new Audio('assets/v4/bgm_game.mp3');
  bgm.loop = true;
  bgm.preload = 'none';
  bgm.volume = 0.32;

  function ensureAudio() {
    if (!audioContext) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) audioContext = new AudioCtor();
    }
    if (audioContext && audioContext.state === 'suspended') audioContext.resume().catch(() => {});
    return audioContext;
  }

  function tone(frequency, duration, type = 'sine', volume = 0.045, endFrequency = null) {
    const context = ensureAudio();
    if (!context) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + duration);
  }

  const sfx = {
    ok() {
      tone(520, 0.1, 'triangle', 0.05, 760);
      setTimeout(() => tone(780, 0.12, 'sine', 0.035), 70);
    },
    bad() {
      tone(180, 0.17, 'sawtooth', 0.035, 105);
    },
    alert() {
      tone(620, 0.12, 'square', 0.03, 420);
      setTimeout(() => tone(620, 0.12, 'square', 0.03, 420), 170);
    },
    win() {
      [440, 554, 659, 880].forEach((frequency, index) => setTimeout(() => tone(frequency, 0.14, 'triangle', 0.04), index * 80));
    }
  };

  function stopSpeech() {
    speechRun += 1;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  function speakWord(text, count = 2, rate = 0.86) {
    if (!text || !('speechSynthesis' in window)) return;
    stopSpeech();
    const run = speechRun;
    let remaining = count;
    const next = () => {
      if (run !== speechRun || remaining <= 0) return;
      remaining -= 1;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      utterance.pitch = 1;
      if (remaining > 0) utterance.onend = () => setTimeout(next, 150);
      window.speechSynthesis.speak(utterance);
    };
    next();
  }

  function startBgm() {
    ensureAudio();
    bgm.play().catch(() => {});
  }

  function stopBgm() {
    bgm.pause();
  }

  function setRole(role) {
    selectedRoleChoice = role;
    renderRolePicker();
    renderGuide();
  }

  function renderRolePicker() {
    els.rolePicker.innerHTML = ROLE_OPTIONS.map((role) => `
      <button class="role-option ${selectedRoleChoice === role.id ? 'is-active' : ''}" data-role="${role.id}" type="button" role="radio" aria-checked="${selectedRoleChoice === role.id}">
        <span class="role-option__check" aria-hidden="true"></span>
        <span class="role-option__icon" aria-hidden="true">${role.badge}</span>
        <strong>${role.name}</strong>
        <span>${role.desc}</span>
      </button>
    `).join('');
  }

  function renderUnitGrid() {
    els.unitCountHint.textContent = `共 ${allUnits.reduce((sum, unit) => sum + unit.words.length, 0)} 个词`;
    els.unitGrid.innerHTML = allUnits.map((unit) => {
      const stars = clamp(unitStars[unit.id] || 0, 0, 3);
      return `
        <button class="unit-option ${selectedUnitId === unit.id ? 'is-active' : ''}" data-unit="${escapeHtml(unit.id)}" type="button">
          <strong>${escapeHtml(unit.name)}</strong>
          <small>${unit.words.length} 个词</small>
          <span class="unit-stars" aria-label="${stars} 星">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span>
        </button>
      `;
    }).join('');
  }

  function refreshLobby() {
    const rank = getRank();
    els.rankLabel.textContent = `${rank.title} · Lv.${getLevel()}`;
    els.coinBalance.textContent = String(coins);
    const skin = SKINS.find((item) => item.id === selectedSkinId) || SKINS[0];
    els.heroPortrait.src = skin.img;
    els.heroPortrait.alt = skin.name;
    renderRolePicker();
    renderUnitGrid();
  }

  function renderGuide() {
    const roleCopy = selectedRoleChoice === 'imp'
      ? '你是伪装者：靠近好人后按 <kbd>E</kbd> 击倒；在通风口按 <kbd>F</kbd> 转移，或拉闸停电。'
      : selectedRoleChoice === 'crew'
        ? '你是好人：跟随地面路线，在任务点按 <kbd>E</kbd> 完成机关；断电时前往 Power 恢复电力。'
        : '每局随机分配阵营。无论身份，先看左上角目标，再按屏幕下方的情境提示行动。';
    els.guideBody.innerHTML = `
      <article class="guide-step">
        <span class="guide-step__num">01</span>
        <div><h3>先看目标，再行动</h3><p>${roleCopy}</p></div>
      </article>
      <article class="guide-step">
        <span class="guide-step__num">02</span>
        <div><h3>移动与互动</h3><p><kbd>WASD</kbd> / 方向键移动，<kbd>SHIFT</kbd> 冲刺，<kbd>E</kbd> 或 <kbd>空格</kbd> 互动，<kbd>F</kbd> 使用身份技能，<kbd>M</kbd> 打开地图，<kbd>ESC</kbd> 暂停。触屏设备使用左下摇杆和右下按钮。</p></div>
      </article>
      <article class="guide-step">
        <span class="guide-step__num">03</span>
        <div><h3>报告与会议只依据事实</h3><p>靠近倒地者按 <kbd>R</kbd> 报告。会议里的证据来自真实目击记录，不再随机编造指控；票数过半才会放逐。</p></div>
      </article>
    `;
  }

  function openGuide() {
    if (G.running && !G.paused) G.paused = true;
    renderGuide();
    els.guideOverlay.classList.add('is-open');
  }

  function closeGuide() {
    els.guideOverlay.classList.remove('is-open');
    if (G.running && !els.taskOverlay.classList.contains('is-open') && !els.mapOverlay.classList.contains('is-open') && !els.pauseOverlay.classList.contains('is-open')) {
      G.paused = false;
    }
  }

  function bountyDefinitions() {
    return [
      { key: 'tasks', title: '完成 6 个校园机关', current: dailyStats.tasks, required: 6, coins: 25, xp: 40 },
      { key: 'lights', title: '恢复 1 次断电', current: dailyStats.lights, required: 1, coins: 20, xp: 35 },
      { key: 'votes', title: '投出 1 名伪装者', current: dailyStats.votes, required: 1, coins: 30, xp: 45 }
    ];
  }

  function openArchive(tab = 'growth') {
    archiveTab = tab;
    renderArchive();
    els.archiveOverlay.classList.add('is-open');
  }

  function closeArchive() {
    els.archiveOverlay.classList.remove('is-open');
  }

  function renderArchive() {
    const rank = getRank();
    els.archiveRank.textContent = `${rank.title} · Lv.${getLevel()}`;
    els.archiveCoins.textContent = String(coins);
    $$('.archive-tab', els.archiveTabs).forEach((button) => button.classList.toggle('is-active', button.dataset.archiveTab === archiveTab));
    if (archiveTab === 'growth') {
      const bounties = bountyDefinitions();
      els.archiveBody.innerHTML = `
        <section class="archive-section">
          <h3>今日悬赏</h3>
          <p>每日 0 点刷新，完成后手动领取金币与经验。</p>
          <div class="bounty-grid">
            ${bounties.map((bounty) => {
              const ready = bounty.current >= bounty.required;
              const claimed = Boolean(dailyStats.claimed[bounty.key]);
              return `<div class="bounty-card ${ready && !claimed ? 'is-ready' : ''}">
                <strong>${bounty.title}</strong>
                <small>${Math.min(bounty.current, bounty.required)} / ${bounty.required} · +${bounty.coins} 金币 +${bounty.xp} 经验</small>
                <button class="button ${claimed ? 'button--quiet' : 'button--primary'}" data-action="claim-bounty" data-key="${bounty.key}" type="button" ${!ready || claimed ? 'disabled' : ''}>${claimed ? '已领取' : ready ? '领取奖励' : '进行中'}</button>
              </div>`;
            }).join('')}
          </div>
        </section>
        <section class="archive-section">
          <h3>${rank.title} · Lv.${getLevel()}</h3>
          <p>${rank.perk}。当前金币倍率 ×${rank.coinMult.toFixed(2)}，体力恢复 ${rank.staminaRegen}/秒。</p>
          <div class="skin-grid">
            ${SKINS.map((skin) => {
              const owned = isSkinOwned(skin);
              const active = selectedSkinId === skin.id;
              const label = owned ? (active ? '当前使用' : '点击使用') : skin.cost > 0 ? `${skin.cost} 金币解锁` : `Lv.${skin.reqLv} 解锁`;
              return `<button class="skin-card ${active ? 'is-active' : ''} ${owned ? '' : 'is-locked'}" data-action="skin" data-id="${skin.id}" type="button">
                <img src="${skin.img}" alt=""><strong>${skin.name}</strong><small>${label}</small>
              </button>`;
            }).join('')}
          </div>
        </section>
      `;
      return;
    }

    if (archiveTab === 'shop') {
      els.archiveBody.innerHTML = `
        <section class="archive-section">
          <h3>现实奖励</h3>
          <p>金币来自对局与悬赏。兑换记录只保存在当前浏览器。</p>
          <div class="reward-list">
            ${rewards.map((reward) => `<div class="reward-item">
              <div><strong>${escapeHtml(reward.name)}</strong><small>需要 ${reward.cost} 金币 · 当前 ${coins}</small></div>
              <div><button class="button button--primary" data-action="redeem" data-id="${reward.id}" type="button" ${coins < reward.cost ? 'disabled' : ''}>兑换</button> <button class="icon-button" data-action="delete-reward" data-id="${reward.id}" type="button" aria-label="删除奖励">×</button></div>
            </div>`).join('')}
          </div>
          <div class="archive-form">
            <strong>家长可添加现实奖励</strong>
            <div class="archive-form__row">
              <input id="newRewardName" placeholder="例如：周末看一场电影" maxlength="30">
              <input id="newRewardCost" type="number" min="50" value="500" aria-label="所需金币">
              <button class="button button--primary" data-action="add-reward" type="button">添加</button>
            </div>
          </div>
          ${redeemLogs.length ? `<section class="archive-section"><h3>兑换记录</h3><div class="wrong-list">${redeemLogs.slice(0, 6).map((log) => `<div class="wrong-item"><div><strong>${escapeHtml(log.name)}</strong><small>${escapeHtml(log.time)} · ${log.cost} 金币</small></div></div>`).join('')}</div></section>` : ''}
        </section>
      `;
      return;
    }

    els.archiveBody.innerHTML = `
      <section class="archive-section">
        <h3>导入自己的词库</h3>
        <p>每行一个词，格式为“英文 中文”。至少 3 行，导入后立即出现在大厅词库中。</p>
        <div class="archive-form">
          <input id="importTitle" value="我的新词库" maxlength="24" aria-label="词库名称">
          <textarea id="importText" placeholder="astronaut 宇航员&#10;rocket 火箭&#10;galaxy 银河"></textarea>
          <div><button class="button button--primary" data-action="import-words" type="button">生成词库</button></div>
        </div>
      </section>
      <section class="archive-section">
        <h3>错题复习 <small>(${wrongWords.length})</small></h3>
        <p>答错时自动收集，答会后可移除。</p>
        <div class="wrong-list">
          ${wrongWords.length ? wrongWords.map((word, index) => `<div class="wrong-item">
            <div><strong>${escapeHtml(word.w)}</strong><small>${escapeHtml(word.cn)}</small></div>
            <div><button class="button button--quiet" data-action="speak-wrong" data-index="${index}" type="button">朗读</button> <button class="button button--quiet" data-action="remove-wrong" data-index="${index}" type="button">已掌握</button></div>
          </div>`).join('') : '<div class="evidence-item is-empty">目前没有错题。</div>'}
        </div>
      </section>
    `;
  }

  function handleArchiveClick(event) {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'claim-bounty') {
      const bounty = bountyDefinitions().find((item) => item.key === button.dataset.key);
      if (bounty && bounty.current >= bounty.required && !dailyStats.claimed[bounty.key]) {
        dailyStats.claimed[bounty.key] = true;
        addReward(bounty.coins, bounty.xp);
        sfx.ok();
      }
    } else if (action === 'skin') {
      const skin = SKINS.find((item) => item.id === button.dataset.id);
      if (!skin) return;
      if (isSkinOwned(skin)) {
        selectedSkinId = skin.id;
      } else if (skin.cost > 0 && coins >= skin.cost) {
        coins -= skin.cost;
        unlockedSkins.push(skin.id);
        selectedSkinId = skin.id;
        saveProgress();
        sfx.ok();
      } else if (skin.cost === 0) {
        showToast(`达到 Lv.${skin.reqLv} 后自动解锁`, '');
      }
    } else if (action === 'redeem') {
      const reward = rewards.find((item) => item.id === button.dataset.id);
      if (reward && coins >= reward.cost) {
        coins -= reward.cost;
        redeemLogs.unshift({ name: reward.name, cost: reward.cost, time: new Date().toLocaleString('zh-CN', { hour12: false }) });
        redeemLogs = redeemLogs.slice(0, 20);
        saveProgress();
        sfx.ok();
      }
    } else if (action === 'delete-reward') {
      rewards = rewards.filter((item) => item.id !== button.dataset.id);
      saveProgress();
    } else if (action === 'add-reward') {
      const name = ($('#newRewardName', els.archiveBody)?.value || '').trim();
      const cost = Math.max(50, Number($('#newRewardCost', els.archiveBody)?.value) || 500);
      if (!name) return;
      rewards.push({ id: `r_${Date.now()}`, name, cost });
      saveProgress();
    } else if (action === 'import-words') {
      const title = ($('#importTitle', els.archiveBody)?.value || '').trim() || '我的词库';
      const lines = ($('#importText', els.archiveBody)?.value || '').trim().split(/\r?\n/);
      const words = [];
      lines.forEach((line) => {
        const match = line.trim().match(/^([A-Za-z][A-Za-z\s'-]*)\s+(.+)$/);
        if (match) words.push({ w: match[1].trim(), cn: match[2].trim(), syl: [match[1].trim()] });
      });
      if (words.length < 3) {
        showToast('至少输入 3 行，每行格式为“英文 中文”', 'danger');
        return;
      }
      const unit = { id: `custom_${Date.now()}`, name: `我的词库 · ${title}`, words };
      customUnits.unshift(unit);
      allUnits = [...customUnits, ...BUILTIN_UNITS];
      selectedUnitId = unit.id;
      saveProgress();
      refreshLobby();
      sfx.ok();
    } else if (action === 'speak-wrong') {
      const word = wrongWords[Number(button.dataset.index)];
      if (word) speakWord(word.w, 2, 0.82);
      return;
    } else if (action === 'remove-wrong') {
      wrongWords.splice(Number(button.dataset.index), 1);
      saveProgress();
    }
    refreshLobby();
    renderArchive();
  }

  const G = {
    running: false,
    paused: false,
    faction: 'crew',
    unit: BUILTIN_UNITS[1],
    wordPool: [],
    actors: [],
    tasks: [],
    elapsed: 0,
    crewProgress: 0,
    lightsOut: false,
    sabotageLeft: 0,
    sabotageCooldown: 0,
    aiSabotageTimer: 24,
    meetingCd: 0,
    impKillCd: 6,
    stamina: 100,
    sprintHeld: false,
    hbAcc: 0,
    camera: { x: 0, y: 0 },
    view: { w: 0, h: 0, dpr: 1, zoom: WORLD.zoom },
    keys: Object.create(null),
    joy: { active: false, dx: 0, dy: 0, pointerId: null },
    task: null,
    meeting: null,
    caseEvidence: [],
    lastDeath: null,
    navigation: { key: '', timer: 0, path: [] },
    debug: false,
    selectedVoteId: null,
    panicTimeout: null,
    closeTimeout: null,
    rafId: null,
    lastTs: 0
  };

  let lastHudStamp = '';

  function showToast(message, tone = '', duration = 3600) {
    const toast = document.createElement('div');
    toast.className = `toast ${tone ? `is-${tone}` : ''}`;
    toast.textContent = message;
    els.toastStack.append(toast);
    while (els.toastStack.children.length > 3) els.toastStack.firstElementChild.remove();
    setTimeout(() => {
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 200);
    }, duration);
  }

  function resizeCanvas() {
    const width = Math.max(1, els.gameScreen.clientWidth || window.innerWidth);
    const height = Math.max(1, els.gameScreen.clientHeight || window.innerHeight);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const zoom = width <= 760 ? 0.68 : Math.min(0.66, width / WORLD.w, height / WORLD.h);
    G.view = { w: width, h: height, dpr, zoom };
    els.canvas.width = Math.round(width * dpr);
    els.canvas.height = Math.round(height * dpr);
  }

  function spawnPoint(index, total = 10) {
    const angle = ((-index * (360 / total)) * Math.PI) / 180;
    return {
      x: MEETING_TABLE.x + Math.cos(angle) * n(140),
      y: MEETING_TABLE.y + Math.sin(angle) * n(34)
    };
  }

  function makeActor(index, impSlots) {
    const point = spawnPoint(index);
    const isPlayer = index === 0;
    const isImp = impSlots.includes(index);
    const skin = isPlayer ? (G.faction === 'imp' ? 'impostor' : selectedSkinId) : NPC_SKINS[index - 1];
    const name = isPlayer ? '我' : NPC_NAMES[index - 1];
    return {
      index,
      num: index + 1,
      name,
      skin,
      isPlayer,
      isImp,
      alive: true,
      reported: false,
      x: point.x,
      y: point.y,
      r: ACTOR_RADIUS,
      speed: isImp ? 245 : 184,
      facing: 1,
      runPhase: Math.random() * Math.PI * 2,
      isMoving: false,
      path: [],
      aiWait: 0.2 + Math.random() * 1.1,
      aiRoomId: null,
      killCd: isImp ? (isPlayer ? 6 : 9 + Math.random() * 7) : 0,
      stun: 0,
      immune: 0,
      repath: 0,
      stuck: 0,
      lastRoomId: null,
      sightings: {},
      chaseTarget: null
    };
  }

  function startGame() {
    stopSpeech();
    closeAllOverlays();
    G.faction = selectedRoleChoice === 'random' ? (Math.random() < 0.32 ? 'imp' : 'crew') : selectedRoleChoice;
    G.unit = allUnits.find((unit) => unit.id === selectedUnitId) || allUnits[0];
    G.wordPool = G.unit.words;
    G.actors = [];
    G.tasks = [];
    G.elapsed = 0;
    G.crewProgress = 0;
    G.lightsOut = false;
    G.sabotageLeft = 0;
    G.sabotageCooldown = 0;
    G.aiSabotageTimer = 20 + Math.random() * 12;
    G.meetingCd = 0;
    G.impKillCd = G.faction === 'imp' ? 6 : 0;
    G.stamina = 100;
    G.sprintHeld = false;
    G.hbAcc = 0;
    G.keys = Object.create(null);
    G.joy = { active: false, dx: 0, dy: 0, pointerId: null };
    G.task = null;
    G.meeting = null;
    G.selectedVoteId = null;
    G.caseEvidence = [];
    G.lastDeath = null;
    G.navigation = { key: '', timer: 0, path: [] };
    G.camera = { x: 0, y: 0 };
    G.paused = false;
    G.running = true;
    G.debug = false;
    lastHudStamp = '';
    els.dangerVignette.style.opacity = '0';
    els.contextPrompt.classList.remove('is-visible', 'is-danger');
    els.toastStack.replaceChildren();

    const impSlots = G.faction === 'imp' ? [0, 5] : [3, 8];
    for (let index = 0; index < 10; index += 1) G.actors.push(makeActor(index, impSlots));
    G.tasks = shuffle(ROOMS.filter((room) => room.taskType !== 'cctv')).slice(0, 4).map((room) => ({
      roomId: room.id,
      done: false
    }));

    els.lobbyHeader.classList.add('is-hidden');
    els.lobbyScreen.classList.add('is-hidden');
    els.gameScreen.classList.add('is-active');
    resizeCanvas();
    updateHud(true);
    startBgm();
    if (G.rafId) cancelAnimationFrame(G.rafId);
    G.lastTs = performance.now();
    G.rafId = requestAnimationFrame(frame);
    sfx.ok();

    if (G.faction === 'imp') {
      showToast('伪装者演练：靠近好人按 E 击倒，F 使用管道或拉闸。', 'danger', 5200);
    } else {
      showToast(`好人任务：完成 4 个英语机关，把学院终端校准到 100%。`, '', 5200);
    }
  }

  function exitGame() {
    G.running = false;
    G.paused = false;
    clearTaskTimers();
    stopSpeech();
    stopBgm();
    if (G.rafId) cancelAnimationFrame(G.rafId);
    G.rafId = null;
    closeAllOverlays();
    els.gameScreen.classList.remove('is-active');
    els.lobbyScreen.classList.remove('is-hidden');
    els.lobbyHeader.classList.remove('is-hidden');
    document.body.classList.remove('touch-mode');
    if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch-mode');
    refreshLobby();
  }

  function closeAllOverlays() {
    $$('.overlay').forEach((overlay) => overlay.classList.remove('is-open'));
  }

  function currentTask() {
    return G.tasks.find((task) => !task.done) || null;
  }

  function aliveCounts() {
    return {
      total: G.actors.filter((actor) => actor.alive).length,
      imps: G.actors.filter((actor) => actor.alive && actor.isImp).length,
      crew: G.actors.filter((actor) => actor.alive && !actor.isImp).length
    };
  }

  function updateHud(force = false) {
    if (!G.running || !G.actors.length) return;
    const player = G.actors[0];
    const counts = aliveCounts();
    const nextTask = currentTask();
    const nextRoom = nextTask ? roomById(nextTask.roomId) : null;
    const progress = Math.round(G.crewProgress);
    const aliveLabel = `存活 ${counts.total} / 10`;
    let role = G.faction === 'imp' ? '伪装者阵营' : '好人侦探';
    let objective = G.faction === 'imp' ? '伪装潜伏，阻止学院校准' : '完成校园校准';
    let next = G.faction === 'imp'
      ? (G.lightsOut ? `断电剩余 ${Math.ceil(G.sabotageLeft)} 秒` : G.impKillCd > 0 ? `击倒冷却 ${Math.ceil(G.impKillCd)} 秒` : '靠近好人后可击倒')
      : (G.lightsOut ? `紧急：前往 Power 恢复供电（${Math.ceil(G.sabotageLeft)} 秒）` : nextRoom ? `下一站：${nextRoom.cn} · ${nextRoom.taskName}` : '个人机关已完成，掩护队友完成校准');
    const stamp = [role, aliveLabel, objective, progress, next, Math.round(G.stamina)].join('|');
    if (!force && stamp === lastHudStamp) return;
    lastHudStamp = stamp;
    els.hudRoleBadge.textContent = role;
    els.hudRoleBadge.className = `role-badge ${G.faction === 'imp' ? 'is-imp' : 'is-crew'}`;
    els.hudAliveInfo.textContent = aliveLabel;
    els.hudObjective.textContent = objective;
    els.hudProgressFill.style.width = `${progress}%`;
    els.hudProgressFill.style.background = G.faction === 'imp' ? 'linear-gradient(90deg,#cc3654,#ef6b80)' : '';
    els.hudProgressText.textContent = `${progress}%`;
    els.hudNextTask.textContent = next;
    els.hudStaminaFill.style.width = `${clamp(G.stamina, 0, 100)}%`;
    const room = roomAt(player.x, player.y);
    els.roomChip.textContent = room ? `${room.cn} · ${room.en}` : '中央走廊';
  }

  function frame(timestamp) {
    if (!G.running) return;
    const dt = Math.min(0.05, Math.max(0, (timestamp - G.lastTs) / 1000));
    G.lastTs = timestamp;
    if (G.paused) {
      updateHud();
    } else {
      update(dt);
    }
    if (!G.running) return;
    if (G.paused) updateCamera(0, true);
    draw();
    G.rafId = requestAnimationFrame(frame);
  }

  function update(dt) {
    G.elapsed += dt;
    const player = G.actors[0];
    if (!player) return;
    G.meetingCd = Math.max(0, G.meetingCd - dt);
    G.sabotageCooldown = Math.max(0, G.sabotageCooldown - dt);
    G.impKillCd = Math.max(0, G.impKillCd - dt);
    G.actors.forEach((actor) => {
      actor.immune = Math.max(0, actor.immune - dt);
      actor.stun = Math.max(0, actor.stun - dt);
    });
    if (!player.alive) return;

    updatePlayer(dt);
    updateCrewProgress(dt);
    if (!G.running) return;
    updateSabotage(dt);
    if (!G.running) return;
    updateActors(dt);
    if (!G.running || G.paused) return;
    updateSightings(dt);
    updateDanger(dt);
    updateNavigation(dt);
    updateContextUi();
    updateCamera(dt);
    updateHud();
  }

  function updatePlayer(dt) {
    const player = G.actors[0];
    player.ventCd = Math.max(0, (player.ventCd || 0) - dt);
    let moveX = 0;
    let moveY = 0;
    if (G.keys.KeyW || G.keys.ArrowUp) moveY -= 1;
    if (G.keys.KeyS || G.keys.ArrowDown) moveY += 1;
    if (G.keys.KeyA || G.keys.ArrowLeft) moveX -= 1;
    if (G.keys.KeyD || G.keys.ArrowRight) moveX += 1;
    if (G.joy.active) {
      moveX = G.joy.dx;
      moveY = G.joy.dy;
    }
    const length = Math.hypot(moveX, moveY);
    if (length > 1) {
      moveX /= length;
      moveY /= length;
    }
    const wantsSprint = G.keys.ShiftLeft || G.keys.ShiftRight || G.sprintHeld;
    const sprinting = wantsSprint && length > 0.1 && G.stamina > 3;
    if (sprinting) G.stamina = Math.max(0, G.stamina - 29 * dt);
    else G.stamina = Math.min(100, G.stamina + getRank().staminaRegen * dt);
    const speed = PLAYER_SPEED * (sprinting ? 1.45 : 1);
    const moved = moveWithCollision(player, moveX * speed * dt, moveY * speed * dt);
    player.isMoving = moved > 0.15;
    if (Math.abs(moveX) > 0.05) player.facing = moveX < 0 ? -1 : 1;
    if (player.isMoving) player.runPhase += dt * (sprinting ? 18 : 13);
    const currentRoom = roomAt(player.x, player.y);
    player.lastRoomId = currentRoom ? currentRoom.id : null;
  }

  function updateCrewProgress(dt) {
    if (G.lightsOut) return;
    const counts = aliveCounts();
    if (!counts.crew) return;
    G.crewProgress = Math.min(100, G.crewProgress + dt * 1.08 * (counts.crew / 8));
    if (G.crewProgress >= 100) {
      endMatch(G.faction === 'crew', '学院终端校准完成', '所有校园站点已恢复连接，好人阵营完成目标。');
    }
  }

  function updateSabotage(dt) {
    if (G.lightsOut) {
      G.sabotageLeft -= dt;
      if (G.sabotageLeft <= 0) {
        endMatch(G.faction === 'imp', '校园彻底断电', '伪装者拖过了抢修时限，学院终端停止响应。');
      }
      return;
    }
    const aiImpAlive = G.actors.some((actor) => !actor.isPlayer && actor.alive && actor.isImp);
    if (!aiImpAlive) return;
    G.aiSabotageTimer -= dt;
    if (G.aiSabotageTimer <= 0) {
      G.aiSabotageTimer = 30 + Math.random() * 12;
      triggerSabotage(false);
    }
  }

  function triggerSabotage(byPlayer) {
    if (G.lightsOut) return;
    G.lightsOut = true;
    G.sabotageLeft = 32;
    G.sabotageCooldown = 28;
    if (G.faction === 'crew') {
      sfx.alert();
      showToast('全楼断电！32 秒内前往 Power 恢复供电，否则伪装者获胜。', 'danger', 5200);
    } else if (byPlayer) {
      showToast('已切断校园电源，校准进度暂停。', 'success');
    } else {
      showToast('队友切断了电源，趁混乱行动或阻止好人抢修。', '', 4200);
    }
    updateHud(true);
  }

  function updateCamera(dt, instant = false) {
    const player = G.actors[0];
    if (!player) return;
    const zoom = G.view.zoom || WORLD.zoom;
    const viewW = G.view.w / zoom;
    const viewH = G.view.h / zoom;
    const maxX = WORLD.w - viewW;
    const maxY = WORLD.h - viewH;
    const targetX = maxX <= 0 ? maxX / 2 : clamp(player.x - viewW / 2, 0, maxX);
    const targetY = maxY <= 0 ? maxY / 2 : clamp(player.y - viewH / 2, 0, maxY);
    if (instant) {
      G.camera.x = targetX;
      G.camera.y = targetY;
      return;
    }
    const ease = Math.min(1, dt * 7.5);
    G.camera.x += (targetX - G.camera.x) * ease;
    G.camera.y += (targetY - G.camera.y) * ease;
  }

  function chooseAiDestination(actor) {
    const options = ROOMS.filter((room) => room.id !== 'police' || Math.random() < 0.3);
    const room = options[Math.floor(Math.random() * options.length)] || ROOMS[0];
    let target = null;
    for (let attempt = 0; attempt < 12; attempt += 1) {
      const candidate = {
        x: room.taskX + (Math.random() - 0.5) * Math.min(110, room.w - 70),
        y: room.taskY + (Math.random() - 0.5) * Math.min(90, room.h - 70)
      };
      if (canStand(candidate.x, candidate.y, ACTOR_RADIUS)) {
        target = candidate;
        break;
      }
    }
    if (!target) target = { x: room.taskX, y: room.taskY };
    actor.aiRoomId = room.id;
    actor.path = findPath(actor.x, actor.y, target.x, target.y);
    actor.aiTarget = target;
  }

  function followPath(actor, speed, dt) {
    if (!actor.path.length) return true;
    let waypoint = actor.path[0];
    let dx = waypoint.x - actor.x;
    let dy = waypoint.y - actor.y;
    let distance = Math.hypot(dx, dy);
    if (distance < 11) {
      actor.path.shift();
      if (!actor.path.length) return true;
      waypoint = actor.path[0];
      dx = waypoint.x - actor.x;
      dy = waypoint.y - actor.y;
      distance = Math.hypot(dx, dy);
    }
    if (distance < 0.01) return false;
    const moved = moveWithCollision(actor, (dx / distance) * speed * dt, (dy / distance) * speed * dt);
    actor.isMoving = moved > 0.1;
    if (Math.abs(dx) > 2) actor.facing = dx < 0 ? -1 : 1;
    if (actor.isMoving) {
      actor.runPhase += dt * 12;
      actor.stuck = 0;
    } else {
      actor.stuck += dt;
      if (actor.stuck > 0.55) {
        actor.stuck = 0;
        actor.path = findPath(actor.x, actor.y, waypoint.x, waypoint.y);
        if (!actor.path.length) actor.aiWait = 0.3;
      }
    }
    return false;
  }

  function updateActors(dt) {
    for (const actor of G.actors) {
      if (actor.isPlayer || !actor.alive) continue;
      if (actor.stun > 0) {
        actor.isMoving = false;
        continue;
      }
      if (actor.isImp) actor.killCd = Math.max(0, actor.killCd - dt);
      const handled = updateImpostorAi(actor, dt);
      if (handled) continue;
      if (actor.aiWait > 0) {
        actor.aiWait -= dt;
        actor.isMoving = false;
        continue;
      }
      if (!actor.path.length) chooseAiDestination(actor);
      const finished = followPath(actor, actor.speed, dt);
      if (finished) {
        actor.isMoving = false;
        actor.aiWait = 0.7 + Math.random() * 1.7;
        actor.path = [];
      }
      const currentRoom = roomAt(actor.x, actor.y);
      actor.lastRoomId = currentRoom ? currentRoom.id : null;
    }
  }

  function updateImpostorAi(actor, dt) {
    if (!actor.isImp) return false;
    let target = null;
    if (actor.killCd <= 0) {
      const player = G.actors[0];
      const candidates = G.actors.filter((other) => other !== actor && other.alive && !other.isImp && other.immune <= 0);
      let bestDistance = Infinity;
      for (const other of candidates) {
        const distance = Math.hypot(other.x - actor.x, other.y - actor.y);
        const actorRoom = roomAt(actor.x, actor.y);
        const otherRoom = roomAt(other.x, other.y);
        const sameRoom = Boolean(actorRoom && otherRoom && actorRoom.id === otherRoom.id);
        const visible = distance < (G.lightsOut ? n(125) : n(150)) && clearLine(actor.x, actor.y, other.x, other.y, 0);
        if ((sameRoom || visible) && distance < bestDistance) {
          bestDistance = distance;
          target = other;
        }
      }
      if (target) actor.chaseTarget = target.num;
      else if (player.alive && player.immune <= 0) {
        const distance = Math.hypot(player.x - actor.x, player.y - actor.y);
        if (distance < n(95) && clearLine(actor.x, actor.y, player.x, player.y, 0)) {
          target = player;
          actor.chaseTarget = player.num;
        }
      }
    }
    if (!target) {
      actor.chaseTarget = null;
      return false;
    }
    const distance = Math.hypot(target.x - actor.x, target.y - actor.y);
    if (distance < (target.isPlayer ? n(29) : n(26))) {
      if (target.isPlayer) {
        openPanic(actor);
        return true;
      }
      knockDown(target, actor);
      actor.killCd = 20;
      actor.path = [];
      actor.aiWait = 1.1;
      return true;
    }
    actor.repath -= dt;
    if (actor.repath <= 0 || !actor.path.length) {
      actor.repath = 0.35;
      actor.path = findPath(actor.x, actor.y, target.x, target.y);
    }
    actor.isMoving = true;
    actor.aiWait = 0;
    followPath(actor, actor.speed + 38, dt);
    actor.lastRoomId = roomAt(actor.x, actor.y)?.id || null;
    return true;
  }

  function updateSightings(dt) {
    G.sightTick = (G.sightTick || 0) + dt;
    if (G.sightTick < 0.8) return;
    G.sightTick = 0;
    const alive = G.actors.filter((actor) => actor.alive);
    for (const witness of alive) {
      for (const target of alive) {
        if (witness === target) continue;
        const distance = Math.hypot(witness.x - target.x, witness.y - target.y);
        if (distance > 340 || !clearLine(witness.x, witness.y, target.x, target.y, 0)) continue;
        witness.sightings[target.num] = {
          targetNum: target.num,
          roomId: roomAt(target.x, target.y)?.id || null,
          time: G.elapsed
        };
      }
    }
  }

  function updateDanger(dt) {
    const player = G.actors[0];
    if (G.faction !== 'crew' || !player.alive) {
      els.dangerVignette.style.opacity = '0';
      return;
    }
    let nearest = Infinity;
    for (const actor of G.actors) {
      if (actor.isPlayer || !actor.alive || !actor.isImp || actor.stun > 0) continue;
      const distance = Math.hypot(actor.x - player.x, actor.y - player.y);
      const actorRoom = roomAt(actor.x, actor.y);
      const playerRoom = roomAt(player.x, player.y);
      const sameRoom = Boolean(actorRoom && playerRoom && actorRoom.id === playerRoom.id);
      const visible = clearLine(actor.x, actor.y, player.x, player.y, 0);
      if ((sameRoom || visible) && distance < nearest) nearest = distance;
    }
    const radius = getRank().radarDist;
    if (nearest < radius) {
      const intensity = clamp(1 - nearest / radius, 0, 1);
      els.dangerVignette.style.opacity = String((intensity * 0.72).toFixed(2));
      G.hbAcc -= dt;
      if (G.hbAcc <= 0) {
        tone(72, 0.1, 'sine', 0.03, 48);
        G.hbAcc = Math.max(0.36, 1.03 - intensity * 0.62);
      }
    } else {
      els.dangerVignette.style.opacity = '0';
    }
  }

  function updateNavigation(dt) {
    if (G.faction !== 'crew') {
      G.navigation.path = [];
      return;
    }
    const player = G.actors[0];
    const room = G.lightsOut ? roomById('power') : roomById(currentTask()?.roomId);
    if (!room) {
      G.navigation.path = [];
      return;
    }
    const key = `${room.id}|${G.lightsOut ? 'lights' : 'task'}`;
    G.navigation.timer -= dt;
    if (G.navigation.key !== key || G.navigation.timer <= 0 || !G.navigation.path.length) {
      G.navigation.key = key;
      G.navigation.timer = 0.8;
      G.navigation.path = findPath(player.x, player.y, room.taskX, room.taskY);
    }
  }

  function getNearbyBody() {
    const player = G.actors[0];
    if (!player?.alive) return null;
    return G.actors.find((actor) => !actor.isPlayer && !actor.alive && !actor.reported
      && Math.hypot(actor.x - player.x, actor.y - player.y) < n(42)) || null;
  }

  function getNearbyVent() {
    if (G.faction !== 'imp') return -1;
    const player = G.actors[0];
    if ((player.ventCd || 0) > 0) return -1;
    return VENTS.findIndex((vent) => Math.hypot(player.x - vent.x, player.y - vent.y) < n(44));
  }

  function getPrimaryContext() {
    const player = G.actors[0];
    if (!player?.alive) return null;
    if (G.faction === 'imp') {
      if (G.impKillCd > 0) return null;
      const victim = G.actors.find((actor) => !actor.isPlayer && actor.alive && !actor.isImp
        && Math.hypot(actor.x - player.x, actor.y - player.y) < n(45));
      return victim ? { type: 'kill', victim } : null;
    }
    if (G.lightsOut) {
      const power = roomById('power');
      if (Math.hypot(player.x - power.taskX, player.y - power.taskY) < n(42)) return { type: 'lights', room: power };
    }
    const task = G.tasks.find((item) => {
      if (item.done) return false;
      const room = roomById(item.roomId);
      return room && Math.hypot(player.x - room.taskX, player.y - room.taskY) < n(42);
    });
    if (task) return { type: 'task', task, room: roomById(task.roomId) };
    const police = roomById('police');
    if (Math.hypot(player.x - police.taskX, player.y - police.taskY) < n(42)) return { type: 'cctv', room: police };
    return null;
  }

  function getSupportContext() {
    const player = G.actors[0];
    if (!player?.alive || G.faction !== 'imp') return null;
    const ventIndex = getNearbyVent();
    if (ventIndex >= 0) return { type: 'vent', ventIndex };
    if (!G.lightsOut && G.sabotageCooldown <= 0) return { type: 'sabotage' };
    return null;
  }

  function getReportContext() {
    const player = G.actors[0];
    if (!player?.alive) return null;
    const body = getNearbyBody();
    if (body) return { type: 'report', body };
    if (G.meetingCd <= 0 && Math.hypot(player.x - MEETING_TABLE.x, player.y - MEETING_TABLE.y) < n(49)) {
      return { type: 'meeting' };
    }
    return null;
  }

  function updateContextUi() {
    const primary = getPrimaryContext();
    const support = getSupportContext();
    const report = getReportContext();
    let text = '';
    let key = 'E';
    let danger = false;
    if (primary) {
      if (primary.type === 'kill') {
        text = `击倒 ${primary.victim.num}号 · ${primary.victim.name}`;
        danger = true;
      } else if (primary.type === 'lights') text = '恢复 Power 供电';
      else if (primary.type === 'cctv') text = '查看实时监控';
      else text = `开始机关 · ${primary.room.taskName}`;
    } else if (report) {
      key = 'R';
      danger = Boolean(report.body);
      text = report.body ? `报告 ${report.body.num}号倒地` : '召开紧急会议';
    } else if (support?.type === 'vent') {
      key = 'F';
      text = `钻入管道 · 前往 ${VENTS[(support.ventIndex + 1) % VENTS.length].label}`;
    } else if (support?.type === 'sabotage') {
      key = 'F';
      text = '切断校园电源';
    }
    els.contextPrompt.classList.toggle('is-visible', Boolean(text));
    els.contextPrompt.classList.toggle('is-danger', danger);
    els.contextPrompt.innerHTML = text ? `<kbd>${key}</kbd><span>${text}</span>` : '';

    els.touchActionBtn.disabled = !primary;
    els.touchActionBtn.classList.toggle('is-ready', Boolean(primary));
    els.touchActionBtn.textContent = primary
      ? primary.type === 'kill' ? '击倒' : primary.type === 'lights' ? '供电' : primary.type === 'cctv' ? '监控' : '机关'
      : '互动';
    els.touchReportBtn.disabled = !report;
    els.touchReportBtn.textContent = report?.body ? '报告' : '会议';
    els.touchAbilityBtn.disabled = !support;
    els.touchAbilityBtn.textContent = support?.type === 'vent' ? '管道' : '断电';
  }

  function triggerPrimaryAction() {
    if (!G.running || G.paused || !G.actors[0]?.alive) return;
    const context = getPrimaryContext();
    if (!context) return;
    if (context.type === 'task') {
      openTask(context.task, context.room);
    } else if (context.type === 'lights') {
      openLightsTask(context.room);
    } else if (context.type === 'cctv') {
      openCctv(context.room);
    } else if (context.type === 'kill') {
      const victim = context.victim;
      knockDown(victim, G.actors[0]);
      G.impKillCd = 16;
      sfx.ok();
      const witnesses = G.lastDeath?.witnessNums || [];
      if (G.lastDeath?.killerNum === G.actors[0].num && witnesses.length) {
        showToast('目标已倒地。行动被附近的人目击，尽快处理或准备辩解。', 'danger', 4600);
      } else {
        showToast(`已击倒 ${victim.num}号，击倒进入冷却。`, 'success');
      }
      updateHud(true);
    }
  }

  function triggerSupportAction() {
    if (!G.running || G.paused || !G.actors[0]?.alive) return;
    const context = getSupportContext();
    if (!context) return;
    const player = G.actors[0];
    if (context.type === 'vent') {
      const destination = VENTS[(context.ventIndex + 1) % VENTS.length];
      player.x = destination.x;
      player.y = destination.y;
      player.path = [];
      player.ventCd = 7;
      G.navigation.path = [];
      G.navigation.timer = 0;
      sfx.ok();
      showToast(`管道转移至 ${destination.label}`, 'success');
    } else if (context.type === 'sabotage') {
      triggerSabotage(true);
    }
  }

  function triggerReportAction() {
    if (!G.running || G.paused || !G.actors[0]?.alive) return;
    const context = getReportContext();
    if (!context) return;
    if (context.type === 'report') {
      context.body.reported = true;
      startMeeting(`发现 ${context.body.num}号倒地`, context.body);
    } else if (context.type === 'meeting') {
      startMeeting('你按下了大厅紧急会议按钮', null);
    }
  }

  function clearTaskTimers() {
    if (G.panicTimeout) {
      clearTimeout(G.panicTimeout);
      G.panicTimeout = null;
    }
    if (G.closeTimeout) {
      clearTimeout(G.closeTimeout);
      G.closeTimeout = null;
    }
  }

  function setTaskFeedback(message, tone = '') {
    els.taskFeedback.textContent = message;
    els.taskFeedback.className = `task-feedback ${tone ? `is-${tone}` : ''}`;
  }

  function pickTaskWord(requireSyllables = false) {
    let candidates = G.wordPool;
    if (requireSyllables) {
      const multi = G.wordPool.filter((word) => word.syl && word.syl.length >= 2);
      if (multi.length) candidates = multi;
    }
    return candidates[Math.floor(Math.random() * candidates.length)] || BUILTIN_UNITS[0].words[0];
  }

  function taskDistractors(word, count = 2) {
    return shuffle(G.wordPool.filter((item) => item.w !== word.w)).slice(0, count);
  }

  function openTask(taskObj, room) {
    clearTaskTimers();
    stopSpeech();
    G.paused = true;
    G.keys = Object.create(null);
    G.joy.active = false;
    setTaskFeedback('');
    els.taskCloseBtn.style.display = 'inline-flex';
    els.taskKicker.textContent = `${room.en.toUpperCase()} / ${room.taskName}`;
    els.taskTitle.textContent = `${room.cn} · ${room.taskName}`;
    G.task = { mode: 'task', taskObj, room, resolved: false };
    if (room.taskType === 'match') {
      const pairs = shuffle(G.wordPool).slice(0, 3);
      let rightOrder = shuffle([0, 1, 2]);
      if (rightOrder.every((value, index) => value === index)) rightOrder = [rightOrder[1], rightOrder[2], rightOrder[0]];
      Object.assign(G.task, {
        kind: 'match',
        pairs,
        rightOrder,
        selected: null,
        matched: new Set()
      });
      els.taskHint.textContent = '先听左侧英文，再在右侧找到对应中文。完成 3 组即可。';
    } else if (room.taskType === 'spell') {
      const word = pickTaskWord(true);
      const bank = shuffle(word.syl.map((text, index) => ({ text, id: index })));
      Object.assign(G.task, { kind: 'spell', word, bank, built: [], used: new Set() });
      els.taskHint.textContent = '听清发音，按正确顺序点击音节。';
    } else {
      const word = pickTaskWord();
      const options = shuffle([word, ...taskDistractors(word, 2)]);
      Object.assign(G.task, { kind: 'choice', word, options });
      els.taskHint.textContent = '看英文、听发音，选出正确中文。';
    }
    renderTask();
    els.taskOverlay.classList.add('is-open');
    if (G.task.kind !== 'match') speakWord(G.task.word.w, 2, 0.84);
  }

  function openLightsTask(room) {
    clearTaskTimers();
    stopSpeech();
    G.paused = true;
    G.keys = Object.create(null);
    G.joy.active = false;
    setTaskFeedback('');
    els.taskCloseBtn.style.display = 'inline-flex';
    els.taskKicker.textContent = 'EMERGENCY / POWER RESTORE';
    els.taskTitle.textContent = '恢复供电';
    els.taskHint.textContent = `剩余 ${Math.ceil(G.sabotageLeft)} 秒。拼出正确音节即可恢复电力。`;
    const word = pickTaskWord(true);
    const bank = shuffle(word.syl.map((text, index) => ({ text, id: index })));
    G.task = { mode: 'lights', kind: 'spell', word, bank, built: [], used: new Set(), room, resolved: false };
    renderTask();
    els.taskOverlay.classList.add('is-open');
    speakWord(word.w, 2, 0.82);
  }

  function openCctv(room) {
    clearTaskTimers();
    stopSpeech();
    G.paused = true;
    G.keys = Object.create(null);
    G.joy.active = false;
    G.task = { mode: 'cctv', kind: 'cctv', room, resolved: false };
    els.taskCloseBtn.style.display = 'inline-flex';
    els.taskKicker.textContent = 'POLICE / LIVE CCTV';
    els.taskTitle.textContent = '实时监控';
    els.taskHint.textContent = '画面冻结在当前时刻。记下各房间人员，再回会议中核对证词。';
    setTaskFeedback('只记录当前可见事实，不做推断。');
    renderCctv();
    els.taskOverlay.classList.add('is-open');
  }

  function renderCctv() {
    els.taskBody.innerHTML = `<div class="cctv-grid">${ROOMS.map((room) => {
      const people = G.actors.filter((actor) => actor.alive && roomAt(actor.x, actor.y)?.id === room.id)
        .map((actor) => `${pad2(actor.num)}号 ${actor.name}`);
      return `<div class="cctv-room"><strong>CAM ${room.en.toUpperCase()}</strong>${people.length ? people.join('<br>') : '<span>无活动信号</span>'}</div>`;
    }).join('')}</div>`;
  }

  function renderTask(preserveFeedback = false) {
    if (!G.task || G.task.mode === 'cctv' || G.task.mode === 'panic') return;
    if (!preserveFeedback) setTaskFeedback('');
    const task = G.task;
    if (task.kind === 'choice') {
      els.taskBody.innerHTML = `
        <div class="task-prompt">
          <strong>${escapeHtml(task.word.w)}</strong>
          <span>选择正确中文</span>
          <button class="audio-button" data-task-action="speak" type="button">朗读两遍</button>
        </div>
        <div class="choice-grid">
          ${task.options.map((option, index) => `<button class="choice-button" data-task-action="choice" data-index="${index}" type="button">${escapeHtml(option.cn)}</button>`).join('')}
        </div>
      `;
      return;
    }
    if (task.kind === 'match') {
      els.taskBody.innerHTML = `
        <div class="match-board">
          <div class="match-column">
            ${task.pairs.map((pair, index) => `<button class="match-button ${task.selected === index ? 'is-selected' : ''} ${task.matched.has(index) ? 'is-matched' : ''}" data-task-action="match-en" data-index="${index}" type="button">${escapeHtml(pair.w)}</button>`).join('')}
          </div>
          <div class="match-column">
            ${task.rightOrder.map((pairIndex) => `<button class="match-button ${task.matched.has(pairIndex) ? 'is-matched' : ''}" data-task-action="match-cn" data-index="${pairIndex}" type="button">${escapeHtml(task.pairs[pairIndex].cn)}</button>`).join('')}
          </div>
        </div>
      `;
      return;
    }
    const target = task.word;
    els.taskBody.innerHTML = `
      <div class="task-prompt">
        <span>${task.mode === 'lights' ? '紧急供电目标' : '听音拼词'}</span>
        <strong>${escapeHtml(target.cn)}</strong>
        <button class="audio-button" data-task-action="speak" type="button">朗读两遍</button>
      </div>
      <div class="syllable-slots">${task.built.length ? task.built.map(escapeHtml).join(' + ') : '点击下方音节开始拼写'}</div>
      <div class="syllable-bank">
        ${task.bank.map((item, index) => `<button class="syllable-button" data-task-action="syllable" data-index="${index}" type="button" ${task.used.has(index) ? 'disabled' : ''}>${escapeHtml(item.text)}</button>`).join('')}
      </div>
    `;
  }

  function handleTaskClick(event) {
    const button = event.target.closest('button[data-task-action]');
    if (!button || !G.task || G.task.mode === 'panic' || G.task.resolved) return;
    const action = button.dataset.taskAction;
    if (action === 'speak' && G.task.word) {
      speakWord(G.task.word.w, 2, 0.82);
      return;
    }
    if (action === 'choice') {
      const selected = G.task.options[Number(button.dataset.index)];
      if (selected.w === G.task.word.w) finishTask();
      else wrongAnswer(G.task.word);
      return;
    }
    if (action === 'match-en') {
      G.task.selected = Number(button.dataset.index);
      speakWord(G.task.pairs[G.task.selected].w, 2, 0.86);
      renderTask(true);
      return;
    }
    if (action === 'match-cn') {
      if (G.task.selected === null) {
        setTaskFeedback('先点左侧英文，听发音后再配对。', '');
        return;
      }
      const pairIndex = Number(button.dataset.index);
      if (pairIndex === G.task.selected) {
        sfx.ok();
        G.task.matched.add(pairIndex);
        G.task.selected = null;
        setTaskFeedback(`已配对 ${G.task.matched.size} / 3`, 'good');
        if (G.task.matched.size >= 3) finishTask();
        else renderTask(true);
      } else {
        wrongAnswer(G.task.pairs[G.task.selected]);
        G.task.selected = null;
        renderTask(true);
      }
      return;
    }
    if (action === 'syllable') {
      const index = Number(button.dataset.index);
      if (G.task.used.has(index)) return;
      G.task.used.add(index);
      G.task.built.push(G.task.bank[index].text);
      if (G.task.built.length === G.task.word.syl.length) {
        if (G.task.built.join('') === G.task.word.syl.join('')) {
          finishTask();
        } else {
          wrongAnswer(G.task.word);
          G.task.built = [];
          G.task.used = new Set();
          renderTask(true);
        }
      } else {
        tone(520 + G.task.built.length * 80, 0.07, 'triangle', 0.028);
        renderTask(true);
      }
    }
  }

  function wrongAnswer(word) {
    recordWrong(word);
    sfx.bad();
    setTaskFeedback(`再听一次：${word.w} = ${word.cn}`, 'bad');
    speakWord(word.w, 3, 0.76);
  }

  function finishTask() {
    if (!G.task || G.task.resolved) return;
    G.task.resolved = true;
    sfx.ok();
    setTaskFeedback('回答正确，正在同步结果…', 'good');
    if (G.closeTimeout) clearTimeout(G.closeTimeout);
    G.closeTimeout = setTimeout(completeTaskSuccess, 560);
  }

  function completeTaskSuccess() {
    if (!G.task || !G.running) return;
    const finished = G.task;
    if (finished.mode === 'lights') {
      G.lightsOut = false;
      G.sabotageLeft = 0;
      G.sabotageCooldown = 8;
      dailyStats.lights += 1;
      const reward = addReward(15, 25);
      G.crewProgress = Math.min(100, G.crewProgress + 5);
      saveProgress();
      setTaskFeedback(`供电恢复！获得 ${reward} 金币。`, 'good');
      showToast('供电已恢复，学院校准继续进行。', 'success');
      if (G.closeTimeout) clearTimeout(G.closeTimeout);
      G.closeTimeout = setTimeout(() => {
        closeTask(true);
        checkWinCondition();
      }, 620);
      return;
    }
    if (finished.mode === 'task') {
      finished.taskObj.done = true;
      G.crewProgress = Math.min(100, G.crewProgress + 16);
      dailyStats.tasks += 1;
      const reward = addReward(12, 20);
      saveProgress();
      setTaskFeedback(`${finished.room.cn} 校准完成！获得 ${reward} 金币。`, 'good');
      showToast(`${finished.room.cn} 已接入学院终端，校准进度 +16%。`, 'success');
      if (G.closeTimeout) clearTimeout(G.closeTimeout);
      G.closeTimeout = setTimeout(() => {
        closeTask(true);
        checkWinCondition();
      }, 680);
    }
  }

  function closeTask(resume = true) {
    clearTaskTimers();
    stopSpeech();
    els.taskOverlay.classList.remove('is-open');
    G.task = null;
    if (G.running && resume) G.paused = false;
    updateHud(true);
  }

  function openPanic(attacker) {
    if (G.paused || !G.running || G.task) return;
    clearTaskTimers();
    stopSpeech();
    G.paused = true;
    G.keys = Object.create(null);
    G.joy.active = false;
    const word = pickTaskWord();
    const options = shuffle([word, ...taskDistractors(word, 2)]);
    G.task = { mode: 'panic', kind: 'choice', attacker, word, options, resolved: false };
    els.taskCloseBtn.style.display = 'none';
    els.taskKicker.textContent = 'LAST CHANCE / 紧急格挡';
    els.taskTitle.textContent = `${attacker.num}号 ${attacker.name} 正在靠近`;
    const seconds = (getRank().blockMs / 1000).toFixed(1);
    els.taskHint.textContent = `${seconds} 秒内选出正确中文。答对可震退对方并获得短暂无敌。`;
    setTaskFeedback('');
    els.taskBody.innerHTML = `
      <div class="task-prompt">
        <strong>${escapeHtml(word.w)}</strong>
        <span>快速选择正确中文</span>
        <button class="audio-button" data-task-action="speak" type="button">再听一次</button>
      </div>
      <div class="choice-grid">
        ${options.map((option, index) => `<button class="choice-button" data-task-action="panic-choice" data-index="${index}" type="button">${escapeHtml(option.cn)}</button>`).join('')}
      </div>
    `;
    els.taskOverlay.classList.add('is-open');
    speakWord(word.w, 2, 0.88);
    G.panicTimeout = setTimeout(() => answerPanic(false), getRank().blockMs);
  }

  function answerPanic(correct) {
    if (!G.task || G.task.mode !== 'panic' || G.task.resolved) return;
    G.task.resolved = true;
    const { attacker, word } = G.task;
    clearTaskTimers();
    stopSpeech();
    if (!correct) {
      recordWrong(word);
      sfx.bad();
      closeTask(false);
      knockDown(G.actors[0], attacker);
      showToast('格挡失败，你被击倒了。', 'danger', 4200);
      setTimeout(checkWinCondition, 450);
      return;
    }
    const player = G.actors[0];
    player.immune = 5;
    attacker.killCd = 14;
    attacker.stun = 4;
    attacker.chaseTarget = null;
    attacker.path = [];
    for (let step = 0; step < 16; step += 1) {
      const angle = Math.atan2(attacker.y - player.y, attacker.x - player.x) + (Math.random() - 0.5) * 0.8;
      const x = player.x + Math.cos(angle) * n(68);
      const y = player.y + Math.sin(angle) * n(68);
      if (canStand(x, y, ACTOR_RADIUS)) {
        attacker.x = x;
        attacker.y = y;
        break;
      }
    }
    const reward = addReward(8, 15);
    sfx.win();
    closeTask(true);
    showToast(`格挡成功，对方被震退。获得 ${reward} 金币。`, 'success');
  }

  function handlePanicChoice(event) {
    if (!G.task || G.task.mode !== 'panic' || G.task.resolved) return;
    const button = event.target.closest('button[data-task-action]');
    if (!button) return;
    if (button.dataset.taskAction === 'speak') {
      speakWord(G.task.word.w, 2, 0.88);
      return;
    }
    if (button.dataset.taskAction !== 'panic-choice') return;
    const selected = G.task.options[Number(button.dataset.index)];
    answerPanic(selected.w === G.task.word.w);
  }

  function knockDown(victim, killer) {
    if (!victim || !victim.alive || !killer) return;
    const victimRoom = roomAt(victim.x, victim.y);
    const witnessNums = G.actors.filter((actor) => {
      if (!actor.alive || actor === victim || actor === killer || actor.isImp) return false;
      const distanceVictim = Math.hypot(actor.x - victim.x, actor.y - victim.y);
      const distanceKiller = Math.hypot(actor.x - killer.x, actor.y - killer.y);
      return distanceVictim < n(180) && distanceKiller < n(190)
        && clearLine(actor.x, actor.y, victim.x, victim.y, 0)
        && clearLine(actor.x, actor.y, killer.x, killer.y, 0);
    }).map((actor) => actor.num);

    victim.alive = false;
    victim.reported = false;
    victim.path = [];
    victim.isMoving = false;
    victim.chaseTarget = null;
    victim.lastRoomId = victimRoom?.id || null;
    G.lastDeath = {
      victimNum: victim.num,
      killerNum: killer.num,
      roomId: victimRoom?.id || null,
      witnessNums,
      time: G.elapsed
    };
    G.caseEvidence.push(G.lastDeath);
    updateHud(true);

    const playerWitnessed = witnessNums.includes(1) && !victim.isPlayer;
    if (playerWitnessed) {
      const roomLabel = victimRoom ? roomName(victimRoom) : '中央走廊';
      showToast(`你目击：${killer.num}号在${roomLabel}靠近${victim.num}号，随后${victim.num}号倒地。`, 'danger', 5600);
    }
  }

  function latestDeathFor(bodyActor) {
    for (let index = G.caseEvidence.length - 1; index >= 0; index -= 1) {
      if (G.caseEvidence[index].victimNum === bodyActor.num) return G.caseEvidence[index];
    }
    return null;
  }

  function synthesizeMeetingEvidence(bodyActor) {
    const clues = [];
    let exposedKillerId = null;
    const death = bodyActor ? latestDeathFor(bodyActor) : null;
    if (bodyActor) {
      const room = roomAt(bodyActor.x, bodyActor.y) || roomById(bodyActor.lastRoomId);
      clues.push(`现场记录：${bodyActor.num}号倒地于 ${room ? roomName(room) : '中央走廊'}。`);
    }
    if (death) {
      const killer = G.actors.find((actor) => actor.num === death.killerNum);
      for (const witnessNum of death.witnessNums) {
        const witness = G.actors.find((actor) => actor.num === witnessNum);
        if (!witness?.alive || !killer?.alive) continue;
        const room = roomById(death.roomId);
        const who = witness.isPlayer ? '你的目击记录' : `${witness.num}号 ${witness.name} 作证`;
        clues.push(`${who}：${killer.num}号在 ${room ? roomName(room) : '中央走廊'} 靠近${bodyActor.num}号，随后${bodyActor.num}号倒地。`);
        exposedKillerId = killer.num;
      }
    }

    let sightingCount = 0;
    for (const witness of shuffle(G.actors.filter((actor) => actor.alive && !actor.isPlayer))) {
      if (sightingCount >= 3) break;
      const sightings = Object.values(witness.sightings || {}).filter((sighting) => {
        const target = G.actors.find((actor) => actor.num === sighting.targetNum);
        return target?.alive && target.num !== exposedKillerId && G.elapsed - sighting.time < 28;
      }).sort((a, b) => b.time - a.time);
      const latest = sightings[0];
      if (!latest) continue;
      const target = G.actors.find((actor) => actor.num === latest.targetNum);
      const room = roomById(latest.roomId);
      clues.push(`${witness.num}号 ${witness.name}：约 ${Math.max(1, Math.round(G.elapsed - latest.time))} 秒前看到 ${target.num}号在 ${room ? roomName(room) : '中央走廊'}。`);
      sightingCount += 1;
    }
    if (!clues.length) clues.push('当前没有可确认的目击证词。弃票不会损失进度。');
    return { clues, exposedKillerId };
  }

  function startMeeting(title, bodyActor) {
    if (G.paused || !G.running) return;
    clearTaskTimers();
    stopSpeech();
    G.paused = true;
    G.keys = Object.create(null);
    G.joy.active = false;
    G.actors.forEach((actor) => {
      actor.path = [];
      actor.isMoving = false;
      actor.chaseTarget = null;
    });
    const evidence = synthesizeMeetingEvidence(bodyActor);
    G.meeting = {
      title,
      bodyActor,
      clues: evidence.clues,
      exposedKillerId: evidence.exposedKillerId,
      selectedVoteId: null
    };
    G.selectedVoteId = null;
    els.meetingTitle.textContent = title;
    els.meetingSubtitle.textContent = bodyActor
      ? '证词来自真实目击与最近位置记录。票数超过存活人数一半才会放逐。'
      : '紧急会议没有现场证据时，系统不会虚构指控；可结合最近目击记录判断。';
    els.meetingAlive.textContent = `${aliveCounts().total} 人存活`;
    els.meetingEvidence.innerHTML = G.meeting.clues.map((clue) => `<div class="evidence-item">${escapeHtml(clue)}</div>`).join('');
    els.voteHint.textContent = '先选择一名存活玩家';
    els.voteConfirmBtn.disabled = true;
    renderSuspects();
    els.meetingOverlay.classList.add('is-open');
  }

  function renderSuspects() {
    const alive = G.actors.filter((actor) => actor.alive);
    els.suspectsGrid.innerHTML = alive.map((actor) => {
      const room = roomById(actor.lastRoomId);
      const image = IMAGES[actor.skin]?.src || 'assets/v4/v4_miku.png';
      const selected = G.selectedVoteId === actor.num;
      return `<button class="suspect-card ${selected ? 'is-selected' : ''}" data-suspect="${actor.num}" type="button" ${actor.isPlayer ? 'disabled' : ''}>
        <img src="${image}" alt="">
        <span><strong>${actor.num}号 · ${escapeHtml(actor.name)}</strong><small>${room ? roomName(room) : '中央走廊'}${actor.isPlayer ? ' · 你自己' : ''}</small></span>
      </button>`;
    }).join('');
  }

  function selectSuspect(num) {
    const target = G.actors.find((actor) => actor.num === num);
    if (!target?.alive || target.isPlayer) return;
    G.selectedVoteId = num;
    G.meeting.selectedVoteId = num;
    els.voteHint.textContent = `已选择 ${target.num}号 · ${target.name}`;
    els.voteConfirmBtn.disabled = false;
    renderSuspects();
  }

  function resolveMeeting(playerTargetNum) {
    if (!G.meeting) return;
    const alive = G.actors.filter((actor) => actor.alive);
    const votes = Object.fromEntries(alive.map((actor) => [actor.num, 0]));
    const targetIsValid = playerTargetNum && alive.some((actor) => actor.num === playerTargetNum && !actor.isPlayer);
    if (targetIsValid) votes[playerTargetNum] += 1;
    const exposed = G.meeting.exposedKillerId;
    const exposedActor = exposed ? G.actors.find((actor) => actor.num === exposed && actor.alive) : null;
    const player = G.actors[0];
    for (const actor of alive) {
      if (actor.isPlayer) continue;
      if (actor.isImp) {
        if (exposedActor && exposedActor.isImp) {
          const frameTargets = alive.filter((candidate) => !candidate.isImp && candidate !== actor);
          const framed = targetIsValid && frameTargets.some((candidate) => candidate.num === playerTargetNum)
            ? playerTargetNum
            : frameTargets.sort((a, b) => (b.isPlayer ? 1 : 0) - (a.isPlayer ? 1 : 0))[0]?.num;
          if (framed) votes[framed] += 1;
        } else if (targetIsValid) {
          const targetActor = G.actors.find((candidate) => candidate.num === playerTargetNum);
          if (targetActor && !targetActor.isImp) votes[playerTargetNum] += 1;
        }
      } else if (exposedActor) {
        votes[exposedActor.num] += 1;
      } else if (targetIsValid && playerTargetNum !== actor.num && Math.random() < 0.2) {
        votes[playerTargetNum] += 1;
      }
    }
    const ranking = alive.map((actor) => ({ actor, count: votes[actor.num] || 0 })).sort((a, b) => b.count - a.count);
    const top = ranking[0];
    const tied = ranking.length > 1 && ranking[1].count === top.count;
    const majority = Math.floor(alive.length / 2) + 1;
    const exiled = top && top.count >= majority && !tied ? top.actor : null;
    els.meetingOverlay.classList.remove('is-open');
    G.meeting = null;

    if (exiled) {
      exiled.alive = false;
      exiled.reported = true;
      exiled.path = [];
      if (exiled.isImp && G.faction === 'crew') {
        dailyStats.votes += 1;
        addReward(20, 30);
        saveProgress();
      }
      showToast(`${exiled.num}号 ${exiled.name} 被放逐，身份：${exiled.isImp ? '伪装者' : '好人'}。`, exiled.isImp ? 'success' : 'danger', 5200);
    } else {
      showToast('票数未过半或出现平票，本轮无人被放逐。', '', 4200);
    }
    G.meetingCd = 20;
    const survivors = G.actors.filter((actor) => actor.alive);
    survivors.forEach((actor, index) => {
      const point = spawnPoint(index, Math.max(1, survivors.length));
      actor.x = point.x;
      actor.y = point.y;
      actor.path = [];
      actor.aiWait = 0.5 + Math.random();
    });
    G.paused = false;
    G.navigation.path = [];
    G.navigation.timer = 0;
    updateHud(true);
    setTimeout(checkWinCondition, 420);
  }

  function checkWinCondition() {
    if (!G.running) return;
    const player = G.actors[0];
    const counts = aliveCounts();
    if (!player.alive) {
      endMatch(false, '你已出局', '本局行动到此结束，下一局可利用目击记录与冲刺提高生存率。');
    } else if (counts.imps === 0) {
      endMatch(G.faction === 'crew', '伪装者全部出局', '会议投票找出了全部伪装者，校园恢复安全。');
    } else if (counts.imps >= counts.crew) {
      endMatch(G.faction === 'imp', '伪装者掌控校园', '存活伪装者人数已达到或超过好人人数。');
    } else if (G.crewProgress >= 100) {
      endMatch(G.faction === 'crew', '学院终端校准完成', '所有校园站点恢复连接，好人阵营完成目标。');
    }
  }

  function endMatch(won, title, reason) {
    if (!G.running) return;
    G.running = false;
    G.paused = false;
    clearTaskTimers();
    stopSpeech();
    stopBgm();
    if (G.rafId) cancelAnimationFrame(G.rafId);
    G.rafId = null;
    const reward = won ? addReward(35, 50) : addReward(10, 16);
    if (won) {
      unitStars[selectedUnitId] = Math.min(3, (unitStars[selectedUnitId] || 0) + 1);
      saveProgress();
      sfx.win();
    } else {
      sfx.bad();
    }
    closeAllOverlays();
    els.resultModal.classList.toggle('is-loss', !won);
    els.resultStamp.textContent = won ? 'MISSION COMPLETE' : 'MISSION FAILED';
    els.resultTitle.textContent = won ? '对局胜利' : '对局失败';
    els.resultReason.textContent = `${title}。${reason}`;
    els.resultReward.textContent = `本局结算：+${reward} 金币，+${won ? 50 : 16} 经验`;
    els.resultRoles.textContent = `本局伪装者：${G.actors.filter((actor) => actor.isImp).map((actor) => `${actor.num}号 ${actor.name}`).join('、')}`;
    els.resultOverlay.classList.add('is-open');
  }

  function roundedRectPath(target, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    target.beginPath();
    target.moveTo(x + r, y);
    target.arcTo(x + width, y, x + width, y + height, r);
    target.arcTo(x + width, y + height, x, y + height, r);
    target.arcTo(x, y + height, x, y, r);
    target.arcTo(x, y, x + width, y, r);
    target.closePath();
  }

  function drawMapGeometry(target) {
    const mapImage = IMAGES.map_town;
    target.fillStyle = '#d8ceba';
    target.fillRect(0, 0, WORLD.w, WORLD.h);
    if (mapImage?.complete && mapImage.naturalWidth) {
      target.drawImage(mapImage, 0, 0, WORLD.w, WORLD.h);
    } else {
      target.fillStyle = '#efe6d3';
      HALLS.forEach((hall) => target.fillRect(hall.x, hall.y, hall.w, hall.h));
      ROOMS.forEach((room) => {
        target.fillStyle = `${room.accent}33`;
        target.beginPath();
        room.zone.forEach((point, index) => index ? target.lineTo(point.x, point.y) : target.moveTo(point.x, point.y));
        target.closePath();
        target.fill();
      });
    }
    target.save();
    target.fillStyle = 'rgba(255, 225, 130, 0.08)';
    target.strokeStyle = 'rgba(255, 239, 184, 0.34)';
    target.lineWidth = 2;
    DOORS.forEach((door) => {
      roundedRectPath(target, door.x, door.y, door.w, door.h, n(8));
      target.fill();
      target.stroke();
    });
    target.globalAlpha = 0.32;
    target.strokeStyle = '#ffe08a';
    target.lineWidth = 5;
    target.beginPath();
    target.arc(MEETING_TABLE.x, MEETING_TABLE.y, MEETING_TABLE.r + n(10), 0, Math.PI * 2);
    target.stroke();
    target.restore();
  }

  function drawRoomLabels(target) {
    target.save();
    target.textAlign = 'center';
    target.textBaseline = 'middle';
    target.font = '800 20px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    ROOMS.forEach((room) => {
      const label = `${room.cn} · ${room.en}`;
      const width = target.measureText(label).width + 28;
      const height = 34;
      const x = room.cx - width / 2;
      const y = room.y + n(7);
      roundedRectPath(target, x, y, width, height, height / 2);
      target.fillStyle = 'rgba(18, 30, 52, 0.9)';
      target.fill();
      target.strokeStyle = room.accent;
      target.lineWidth = 3;
      target.stroke();
      target.fillStyle = '#fff';
      target.fillText(label, room.cx, y + height / 2 + 0.5);
    });
    target.restore();
  }

  function drawObjectiveMarker(target, x, y, color, label, pulse, emphasized = true) {
    const radius = (emphasized ? 30 : 21) + pulse * (emphasized ? 5 : 2);
    target.save();
    target.globalAlpha = emphasized ? 1 : 0.72;
    target.strokeStyle = color;
    target.lineWidth = emphasized ? 6 : 4;
    target.beginPath();
    target.arc(x, y, radius, 0, Math.PI * 2);
    target.stroke();
    target.fillStyle = color;
    target.beginPath();
    target.moveTo(x, y - 12);
    target.lineTo(x + 12, y);
    target.lineTo(x, y + 12);
    target.lineTo(x - 12, y);
    target.closePath();
    target.fill();
    if (label) {
      target.font = '800 18px "Noto Sans SC", "Microsoft YaHei", sans-serif';
      target.textAlign = 'center';
      target.textBaseline = 'middle';
      const width = target.measureText(label).width + 26;
      roundedRectPath(target, x - width / 2, y + radius + 12, width, 34, 17);
      target.fillStyle = 'rgba(20, 33, 61, 0.9)';
      target.fill();
      target.fillStyle = '#fff';
      target.fillText(label, x, y + radius + 29);
    }
    target.restore();
  }

  function drawWorldMarkers(target, time) {
    const pulse = (Math.sin(time * 0.005) + 1) / 2;
    if (G.faction === 'crew') {
      if (G.lightsOut) {
        const power = roomById('power');
        drawObjectiveMarker(target, power.taskX, power.taskY, '#cc3654', `恢复供电 · ${Math.ceil(G.sabotageLeft)}s`, pulse, true);
      } else {
        const next = currentTask();
        G.tasks.forEach((task) => {
          if (task.done) return;
          const room = roomById(task.roomId);
          const emphasized = task === next;
          drawObjectiveMarker(target, room.taskX, room.taskY, emphasized ? '#d99a10' : '#d7a83f', emphasized ? '按 E 开始' : '', pulse, emphasized);
        });
      }
      const police = roomById('police');
      drawObjectiveMarker(target, police.taskX, police.taskY, '#2789c6', 'CCTV', pulse * 0.4, false);
    } else {
      VENTS.forEach((vent) => {
        target.save();
        target.fillStyle = 'rgba(20, 33, 61, 0.88)';
        target.strokeStyle = '#69d8f6';
        target.lineWidth = 4;
        roundedRectPath(target, vent.x - 36, vent.y - 25, 72, 50, 11);
        target.fill();
        target.stroke();
        target.strokeStyle = '#69d8f6';
        target.lineWidth = 3;
        for (let offset = -14; offset <= 14; offset += 14) {
          target.beginPath();
          target.moveTo(vent.x + offset, vent.y - 15);
          target.lineTo(vent.x + offset, vent.y + 15);
          target.stroke();
        }
        target.restore();
      });
    }
  }

  function drawNavigation(target) {
    if (G.faction !== 'crew' || !G.navigation.path.length) return;
    const player = G.actors[0];
    const points = [{ x: player.x, y: player.y }, ...G.navigation.path];
    target.save();
    target.fillStyle = G.lightsOut ? 'rgba(204, 54, 84, 0.62)' : 'rgba(217, 154, 16, 0.62)';
    for (let index = 0; index < points.length - 1; index += 1) {
      const from = points[index];
      const to = points[index + 1];
      const distance = Math.hypot(to.x - from.x, to.y - from.y);
      const steps = Math.max(1, Math.floor(distance / 44));
      for (let step = 1; step < steps; step += 1) {
        const t = step / steps;
        target.beginPath();
        target.arc(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t, 5.5, 0, Math.PI * 2);
        target.fill();
      }
    }
    target.restore();
  }

  function drawDebugGrid(target) {
    if (!G.debug) return;
    target.save();
    target.fillStyle = 'rgba(21, 156, 135, 0.24)';
    for (let row = 0; row < NAV_ROWS; row += 1) {
      for (let col = 0; col < NAV_COLS; col += 1) {
        if (!NAV_OPEN[row * NAV_COLS + col]) continue;
        target.fillRect(col * NAV_CELL + 7, row * NAV_CELL + 7, NAV_CELL - 14, NAV_CELL - 14);
      }
    }
    target.restore();
  }

  function drawActor(target, actor, time) {
    const image = IMAGES[actor.skin];
    if (!actor.alive) {
      if (actor.reported) return;
      target.save();
      target.translate(actor.x, actor.y);
      target.rotate(Math.PI / 2);
      target.globalAlpha = 0.82;
      if (image?.complete && image.naturalWidth) target.drawImage(image, -44, -44, 88, 88);
      else {
        target.fillStyle = '#cc3654';
        target.beginPath();
        target.arc(0, 0, 32, 0, Math.PI * 2);
        target.fill();
      }
      target.restore();
      target.save();
      target.strokeStyle = '#cc3654';
      target.lineWidth = 6;
      target.beginPath();
      target.arc(actor.x, actor.y, 42, 0, Math.PI * 2);
      target.stroke();
      const label = `${actor.num}号倒地 · R 报告`;
      target.font = '800 17px "Noto Sans SC", "Microsoft YaHei", sans-serif';
      target.textAlign = 'center';
      const width = target.measureText(label).width + 24;
      roundedRectPath(target, actor.x - width / 2, actor.y - 98, width, 31, 15);
      target.fillStyle = 'rgba(139, 26, 49, 0.92)';
      target.fill();
      target.fillStyle = '#fff';
      target.fillText(label, actor.x, actor.y - 82);
      target.restore();
      return;
    }

    const jump = actor.isMoving ? -Math.abs(Math.sin(actor.runPhase)) * 10 : 0;
    target.save();
    target.fillStyle = 'rgba(20, 27, 41, 0.22)';
    target.beginPath();
    target.ellipse(actor.x, actor.y + 4, 34, 12, 0, 0, Math.PI * 2);
    target.fill();
    if (actor.isPlayer || (G.faction === 'imp' && actor.isImp)) {
      target.strokeStyle = actor.isPlayer ? '#f4bd3c' : '#cc3654';
      target.lineWidth = actor.isPlayer ? 5.5 : 4;
      target.beginPath();
      target.ellipse(actor.x, actor.y + 3, 39, 15, 0, 0, Math.PI * 2);
      target.stroke();
    }
    target.translate(actor.x, actor.y + jump);
    target.scale(actor.facing || 1, 1);
    if (image?.complete && image.naturalWidth) target.drawImage(image, -47, -86, 94, 94);
    else {
      target.fillStyle = actor.isImp ? '#cc3654' : '#159c87';
      target.beginPath();
      target.arc(0, -38, 33, 0, Math.PI * 2);
      target.fill();
    }
    target.restore();

    const tag = actor.isPlayer ? `${actor.num}号 · 你` : `${actor.num}号`;
    target.save();
    target.font = '800 17px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    target.textAlign = 'center';
    const width = target.measureText(tag).width + 24;
    roundedRectPath(target, actor.x - width / 2, actor.y - 99 + jump, width, 31, 15);
    target.fillStyle = actor.isPlayer ? '#f4bd3c' : ((G.faction === 'imp' && actor.isImp) ? '#a92f4a' : 'rgba(20, 33, 61, 0.88)');
    target.fill();
    target.fillStyle = actor.isPlayer ? '#14213d' : '#fff';
    target.fillText(tag, actor.x, actor.y - 83 + jump);
    target.restore();
  }

  function draw() {
    if (!G.running) return;
    const { w: viewW, h: viewH, dpr, zoom } = G.view;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, viewW, viewH);
    ctx.fillStyle = '#d7d1c4';
    ctx.fillRect(0, 0, viewW, viewH);
    ctx.save();
    ctx.scale(zoom, zoom);
    ctx.translate(-G.camera.x, -G.camera.y);
    drawMapGeometry(ctx);
    drawRoomLabels(ctx);
    drawDebugGrid(ctx);
    drawNavigation(ctx);
    drawWorldMarkers(ctx, performance.now());
    G.actors.slice().sort((a, b) => a.y - b.y).forEach((actor) => drawActor(ctx, actor, performance.now()));
    ctx.restore();

    const player = G.actors[0];
    if (G.lightsOut && G.faction === 'crew' && player?.alive) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const screenX = (player.x - G.camera.x) * zoom;
      const screenY = (player.y - G.camera.y) * zoom;
      const gradient = ctx.createRadialGradient(screenX, screenY, 70, screenX, screenY, 340);
      gradient.addColorStop(0, 'rgba(6, 10, 22, 0)');
      gradient.addColorStop(0.48, 'rgba(6, 10, 22, 0.38)');
      gradient.addColorStop(0.82, 'rgba(6, 10, 22, 0.84)');
      gradient.addColorStop(1, 'rgba(6, 10, 22, 0.96)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, viewW, viewH);
    }
  }

  function drawOverview() {
    const width = els.mapCanvas.width;
    const height = els.mapCanvas.height;
    const scaleX = width / WORLD.w;
    const scaleY = height / WORLD.h;
    mapCtx.clearRect(0, 0, width, height);
    mapCtx.save();
    mapCtx.scale(scaleX, scaleY);
    drawMapGeometry(mapCtx);
    mapCtx.restore();
    mapCtx.save();
    mapCtx.textAlign = 'center';
    mapCtx.textBaseline = 'middle';
    mapCtx.font = '800 11px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    ROOMS.forEach((room) => {
      const x = room.cx * scaleX;
      const y = (room.y + n(10)) * scaleY;
      const label = `${room.cn} · ${room.en}`;
      const widthLabel = mapCtx.measureText(label).width + 16;
      roundedRectPath(mapCtx, x - widthLabel / 2, y - 11, widthLabel, 22, 11);
      mapCtx.fillStyle = 'rgba(20, 33, 61, 0.88)';
      mapCtx.fill();
      mapCtx.fillStyle = '#fff';
      mapCtx.fillText(label, x, y + 0.5);
    });
    if (G.faction === 'crew') {
      G.tasks.forEach((task) => {
        if (task.done) return;
        const room = roomById(task.roomId);
        mapCtx.fillStyle = '#f4bd3c';
        mapCtx.beginPath();
        mapCtx.arc(room.taskX * scaleX, room.taskY * scaleY, 6, 0, Math.PI * 2);
        mapCtx.fill();
        mapCtx.strokeStyle = '#fff';
        mapCtx.lineWidth = 2;
        mapCtx.stroke();
      });
    } else {
      VENTS.forEach((vent) => {
        mapCtx.fillStyle = '#2789c6';
        mapCtx.fillRect(vent.x * scaleX - 4, vent.y * scaleY - 4, 8, 8);
      });
    }
    G.actors.forEach((actor) => {
      if (!actor.alive) return;
      mapCtx.fillStyle = actor.isPlayer ? '#159c87' : actor.isImp && G.faction === 'imp' ? '#cc3654' : '#ffffff';
      mapCtx.beginPath();
      mapCtx.arc(actor.x * scaleX, actor.y * scaleY, actor.isPlayer ? 6 : 4, 0, Math.PI * 2);
      mapCtx.fill();
      mapCtx.strokeStyle = '#14213d';
      mapCtx.lineWidth = 1.5;
      mapCtx.stroke();
    });
    mapCtx.restore();
    els.mapLegend.innerHTML = G.faction === 'crew'
      ? `<div class="legend-item"><i class="legend-symbol"></i><span>你的位置</span></div>
         <div class="legend-item"><i class="legend-symbol is-task"></i><span>待完成的英语机关</span></div>
         <div class="legend-item"><i class="legend-symbol is-danger"></i><span>断电时前往 Power 恢复供电</span></div>
         <div class="legend-item"><i class="legend-symbol is-info"></i><span>Police 可查看实时监控</span></div>`
      : `<div class="legend-item"><i class="legend-symbol"></i><span>你的位置</span></div>
         <div class="legend-item"><i class="legend-symbol is-info"></i><span>四角的管道入口</span></div>
         <div class="legend-item"><i class="legend-symbol is-danger"></i><span>靠近好人后按 E 击倒</span></div>
         <div class="legend-item"><i class="legend-symbol is-task"></i><span>中央大厅可召开紧急会议</span></div>`;
  }

  function openMap() {
    if (!G.running || G.task || G.meeting) return;
    G.paused = true;
    G.keys = Object.create(null);
    G.joy.active = false;
    drawOverview();
    els.mapOverlay.classList.add('is-open');
  }

  function closeMap() {
    els.mapOverlay.classList.remove('is-open');
    if (G.running && !els.taskOverlay.classList.contains('is-open') && !els.guideOverlay.classList.contains('is-open')) G.paused = false;
  }

  function openPause() {
    if (!G.running || G.task || G.meeting) return;
    G.paused = true;
    G.keys = Object.create(null);
    G.joy.active = false;
    els.pauseOverlay.classList.add('is-open');
  }

  function closePause() {
    els.pauseOverlay.classList.remove('is-open');
    if (G.running) G.paused = false;
  }

  function closeNamedOverlay(id) {
    if (id === 'guideOverlay') closeGuide();
    else if (id === 'mapOverlay') closeMap();
  }

  function releaseMovementInputs() {
    G.keys = Object.create(null);
    G.sprintHeld = false;
    G.joy.active = false;
    G.joy.dx = 0;
    G.joy.dy = 0;
    els.joyKnob.style.transform = '';
  }

  function handleJoystick(event) {
    const rect = els.joyZone.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    let dx = event.clientX - centerX;
    let dy = event.clientY - centerY;
    const distance = Math.hypot(dx, dy);
    const limit = rect.width * 0.32;
    if (distance > limit) {
      dx = (dx / distance) * limit;
      dy = (dy / distance) * limit;
    }
    G.joy.dx = dx / limit;
    G.joy.dy = dy / limit;
    els.joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  }

  function releaseJoystick(event) {
    if (event && G.joy.pointerId !== event.pointerId) return;
    G.joy.active = false;
    G.joy.pointerId = null;
    G.joy.dx = 0;
    G.joy.dy = 0;
    els.joyKnob.style.transform = '';
  }

  function auditWorld() {
    const paths = ROOMS.map((room) => {
      const path = findPath(SPAWN.x, SPAWN.y, room.taskX, room.taskY);
      let clear = path.length > 0;
      let previous = { x: SPAWN.x, y: SPAWN.y };
      for (const point of path) {
        const distance = Math.hypot(point.x - previous.x, point.y - previous.y);
        const steps = Math.max(1, Math.ceil(distance / 4));
        for (let step = 1; step <= steps && clear; step += 1) {
          const t = step / steps;
          clear = canStand(previous.x + (point.x - previous.x) * t, previous.y + (point.y - previous.y) * t, ACTOR_RADIUS - 1);
        }
        previous = point;
      }
      return { room: room.id, reachable: path.length > 0, clear, waypoints: path.length };
    });
    const spawns = Array.from({ length: 10 }, (_, index) => {
      const point = spawnPoint(index);
      return canStand(point.x, point.y, ACTOR_RADIUS);
    });
    const targets = ROOMS.map((room) => ({ room: room.id, valid: canStand(room.taskX, room.taskY, ACTOR_RADIUS) }));
    const vents = VENTS.map((vent) => ({ vent: vent.id, valid: canStand(vent.x, vent.y, ACTOR_RADIUS) }));
    return {
      ok: paths.every((item) => item.reachable && item.clear)
        && spawns.every(Boolean)
        && targets.every((item) => item.valid)
        && vents.every((item) => item.valid),
      spawnValid: spawns.every(Boolean),
      targetsValid: targets.every((item) => item.valid),
      ventsValid: vents.every((item) => item.valid),
      navOpenCells: NAV_OPEN.reduce((sum, value) => sum + value, 0),
      paths
    };
  }

  const debugApi = {
    version: '2.0.0',
    world: {
      width: WORLD.w,
      height: WORLD.h,
      rooms: ROOMS.map((room) => ({ id: room.id, taskType: room.taskType, x: room.taskX, y: room.taskY })),
      vents: VENTS.length
    },
    collision: {
      pointWalkable,
      canStand,
      clearLine,
      findPath,
      audit: auditWorld
    },
    getState() {
      return {
        running: G.running,
        paused: G.paused,
        faction: G.faction,
        lightsOut: G.lightsOut,
        crewProgress: Math.round(G.crewProgress),
        task: G.task ? {
          mode: G.task.mode,
          kind: G.task.kind,
          word: G.task.word?.w || null,
          pairs: G.task.pairs?.map((pair) => pair.w) || null,
          resolved: G.task.resolved
        } : null,
        meeting: Boolean(G.meeting),
        player: G.actors[0] ? {
          x: Math.round(G.actors[0].x * 10) / 10,
          y: Math.round(G.actors[0].y * 10) / 10,
          alive: G.actors[0].alive,
          isImp: G.actors[0].isImp,
          immune: G.actors[0].immune,
          stamina: Math.round(G.stamina),
          room: roomAt(G.actors[0].x, G.actors[0].y)?.id || null
        } : null,
        actors: G.actors.map((actor) => ({ num: actor.num, name: actor.name, alive: actor.alive, isImp: actor.isImp, x: Math.round(actor.x), y: Math.round(actor.y), room: roomAt(actor.x, actor.y)?.id || null })),
        tasks: G.tasks.map((task) => ({ ...task })),
        caseEvidence: G.caseEvidence.map((item) => ({ ...item }))
      };
    },
    teleport(x, y) {
      const player = G.actors[0];
      if (!player || !canStand(x, y, ACTOR_RADIUS)) return false;
      player.x = x;
      player.y = y;
      player.path = [];
      G.navigation.path = [];
      G.navigation.timer = 0;
      return true;
    },
    teleportToTask(index = 0) {
      const available = G.tasks.filter((task) => !task.done);
      const item = index === 'current' ? available[0] : available[index];
      if (!item) return false;
      const room = roomById(item.roomId);
      return debugApi.teleport(room.taskX, room.taskY);
    },
    dropBody(victimNum = 2, killerNum = 4) {
      const victim = G.actors.find((actor) => actor.num === victimNum && !actor.isPlayer);
      const killer = G.actors.find((actor) => actor.num === killerNum && !actor.isPlayer);
      if (!victim?.alive || !killer?.alive || killer.isImp === victim.isImp) return false;
      knockDown(victim, killer);
      return true;
    },
    teleportNearBody() {
      const body = G.actors.find((actor) => !actor.isPlayer && !actor.alive && !actor.reported);
      if (!body) return false;
      for (let ring = 1; ring <= 4; ring += 1) {
        for (let step = 0; step < 16; step += 1) {
          const angle = (Math.PI * 2 * step) / 16;
          const x = body.x + Math.cos(angle) * 48 * ring;
          const y = body.y + Math.sin(angle) * 48 * ring;
          if (canStand(x, y, ACTOR_RADIUS)) return debugApi.teleport(x, y);
        }
      }
      return false;
    },
    teleportNearActor(num, distance = 52) {
      const target = G.actors.find((actor) => actor.num === num && actor.alive);
      if (!target) return false;
      for (let ring = 1; ring <= 4; ring += 1) {
        for (let step = 0; step < 18; step += 1) {
          const angle = (Math.PI * 2 * step) / 18;
          const x = target.x + Math.cos(angle) * distance * ring;
          const y = target.y + Math.sin(angle) * distance * ring;
          if (canStand(x, y, ACTOR_RADIUS)) return debugApi.teleport(x, y);
        }
      }
      return false;
    },
    forceSabotage() {
      triggerSabotage(false);
      return G.lightsOut;
    },
    startPanic(attackerNum = 4) {
      const attacker = G.actors.find((actor) => actor.num === attackerNum && actor.alive && actor.isImp);
      if (!attacker || G.task) return false;
      openPanic(attacker);
      return G.task?.mode === 'panic';
    },
    resolvePanic(correct) {
      if (G.task?.mode !== 'panic') return false;
      answerPanic(Boolean(correct));
      return true;
    },
    solveTask() {
      if (!G.task || G.task.mode === 'panic' || G.task.mode === 'cctv' || G.task.resolved) return false;
      finishTask();
      return true;
    },
    toggleDebug() {
      G.debug = !G.debug;
      return G.debug;
    }
  };
  Object.defineProperty(window, '__ENGLISH_CHASE__', { value: debugApi, configurable: false, writable: false });

  els.rolePicker.addEventListener('click', (event) => {
    const button = event.target.closest('[data-role]');
    if (button) setRole(button.dataset.role);
  });
  els.unitGrid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-unit]');
    if (!button) return;
    selectedUnitId = button.dataset.unit;
    renderUnitGrid();
    sfx.ok();
  });
  els.heroStartBtn.addEventListener('click', startGame);
  els.heroGuideBtn.addEventListener('click', openGuide);
  els.archiveBtn.addEventListener('click', () => openArchive('growth'));
  els.rankChip.addEventListener('click', () => openArchive('growth'));
  $('#brandHome').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  els.archiveCloseBtn.addEventListener('click', closeArchive);
  els.archiveTabs.addEventListener('click', (event) => {
    const button = event.target.closest('[data-archive-tab]');
    if (!button) return;
    archiveTab = button.dataset.archiveTab;
    renderArchive();
  });
  els.archiveBody.addEventListener('click', handleArchiveClick);

  $$('[data-close]').forEach((button) => button.addEventListener('click', () => closeNamedOverlay(button.dataset.close)));
  els.taskCloseBtn.addEventListener('click', () => {
    if (G.task?.mode !== 'panic') closeTask(true);
  });
  els.taskBody.addEventListener('click', (event) => {
    if (G.task?.mode === 'panic') handlePanicChoice(event);
    else handleTaskClick(event);
  });
  els.suspectsGrid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-suspect]');
    if (button && !button.disabled) selectSuspect(Number(button.dataset.suspect));
  });
  els.voteConfirmBtn.addEventListener('click', () => {
    if (G.selectedVoteId) resolveMeeting(G.selectedVoteId);
  });
  els.voteSkipBtn.addEventListener('click', () => resolveMeeting(null));
  els.gameMapBtn.addEventListener('click', openMap);
  els.gamePauseBtn.addEventListener('click', openPause);
  els.resumeBtn.addEventListener('click', closePause);
  els.pauseGuideBtn.addEventListener('click', () => {
    els.pauseOverlay.classList.remove('is-open');
    openGuide();
  });
  els.restartBtn.addEventListener('click', startGame);
  els.exitBtn.addEventListener('click', exitGame);
  els.againBtn.addEventListener('click', startGame);
  els.resultLobbyBtn.addEventListener('click', exitGame);

  els.joyZone.addEventListener('pointerdown', (event) => {
    if (!G.running || G.paused) return;
    event.preventDefault();
    G.joy.active = true;
    G.joy.pointerId = event.pointerId;
    els.joyZone.setPointerCapture(event.pointerId);
    handleJoystick(event);
  });
  els.joyZone.addEventListener('pointermove', (event) => {
    if (G.joy.active && G.joy.pointerId === event.pointerId) {
      event.preventDefault();
      handleJoystick(event);
    }
  });
  els.joyZone.addEventListener('pointerup', releaseJoystick);
  els.joyZone.addEventListener('pointercancel', releaseJoystick);
  els.touchActionBtn.addEventListener('click', triggerPrimaryAction);
  els.touchAbilityBtn.addEventListener('click', triggerSupportAction);
  els.touchReportBtn.addEventListener('click', triggerReportAction);
  els.touchSprintBtn.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    G.sprintHeld = true;
    els.touchSprintBtn.setPointerCapture(event.pointerId);
  });
  const stopSprint = () => {
    G.sprintHeld = false;
  };
  els.touchSprintBtn.addEventListener('pointerup', stopSprint);
  els.touchSprintBtn.addEventListener('pointercancel', stopSprint);
  els.touchSprintBtn.addEventListener('pointerleave', stopSprint);

  window.addEventListener('keydown', (event) => {
    const tag = event.target?.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    if (typing) return;

    if (!G.running && !els.lobbyScreen.classList.contains('is-hidden') && event.code === 'Enter'
      && !els.archiveOverlay.classList.contains('is-open') && !els.guideOverlay.classList.contains('is-open')
      && tag !== 'BUTTON') {
      event.preventDefault();
      startGame();
      return;
    }
    if (!G.running) return;
    G.keys[event.code] = true;
    if (event.code === 'Escape') {
      event.preventDefault();
      if (G.task) {
        if (G.task.mode !== 'panic') closeTask(true);
      } else if (els.guideOverlay.classList.contains('is-open')) closeGuide();
      else if (els.mapOverlay.classList.contains('is-open')) closeMap();
      else if (els.pauseOverlay.classList.contains('is-open')) closePause();
      else openPause();
      return;
    }
    if (event.code === 'F2') {
      event.preventDefault();
      G.debug = !G.debug;
      showToast(`碰撞网格：${G.debug ? '开启' : '关闭'}`, '', 1600);
      return;
    }
    if (G.paused || event.repeat) return;
    if (event.code === 'KeyM') {
      event.preventDefault();
      openMap();
    } else if (event.code === 'KeyE' || event.code === 'Space') {
      event.preventDefault();
      triggerPrimaryAction();
    } else if (event.code === 'KeyR') {
      event.preventDefault();
      triggerReportAction();
    } else if (event.code === 'KeyF') {
      event.preventDefault();
      triggerSupportAction();
    } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.code)) {
      event.preventDefault();
    }
  });
  window.addEventListener('keyup', (event) => {
    G.keys[event.code] = false;
  });
  window.addEventListener('blur', () => {
    if (!G.running) return;
    G.keys = Object.create(null);
    G.sprintHeld = false;
    releaseJoystick();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && G.running && !G.paused && !G.task && !G.meeting) openPause();
  });
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('orientationchange', () => {
    setTimeout(resizeCanvas, 120);
    setTimeout(resizeCanvas, 420);
  });

  if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch-mode');
  refreshLobby();
  renderGuide();
})();
