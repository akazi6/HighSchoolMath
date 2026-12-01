(() => {
  "use strict";

  const CONFIG = window.MATH_PATH_CONFIG || {};
  const GUEST_KEY = "mathPathGuest_v1";
  const SESSION_KEY = "mathPathSession_v1";
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const choose = (list) => list[rand(0, list.length - 1)];
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const frac = (n, d) => {
    const g = gcd(n, d) || 1;
    const sign = d < 0 ? -1 : 1;
    const nn = n / g * sign, dd = Math.abs(d) / g;
    return { answer: dd === 1 ? String(nn) : `${nn}/${dd}`, numeric: nn / dd };
  };
  const q = (prompt, value, hint, solution, unit = "") => ({ prompt, answer: String(value), numeric: Number(value), hint, solution, unit });
  const qf = (prompt, n, d, hint, solution) => ({ prompt, ...frac(n, d), hint, solution });
  const topic = (course, name, make, level = 1) => ({ course, name, make, level, id: `${course}-${name}` });

  const TOPICS = [
    topic("中1", "正負の数", () => {
      const a = rand(-9, 9), b = rand(-9, 9), op = choose(["＋", "−", "×"]);
      const result = op === "＋" ? a + b : op === "−" ? a - b : a * b;
      return q(`${a} ${op} (${b}) を計算しなさい。`, result, "かっこの中の符号に注意して、計算の順序を確認しよう。", `符号を確認して計算すると、答えは ${result} です。`);
    }),
    topic("中1", "文字と式", () => {
      const a = rand(2, 8), b = rand(-9, 9), x = rand(2, 7), value = a * x + b;
      return q(`式 ${a}x ${b < 0 ? "− " + -b : "+ " + b} に x = ${x} を代入した値を求めなさい。`, value, "x のところに指定された数を入れて、掛け算を先に計算します。", `${a} × ${x} ${b < 0 ? "− " + -b : "+ " + b} = ${value} です。`);
    }),
    topic("中1", "一次方程式", () => {
      const x = rand(-7, 8), a = rand(2, 6), b = rand(-9, 9), c = a * x + b;
      return q(`${a}x ${b < 0 ? "− " + -b : "+ " + b} = ${c} を解きなさい。`, x, "まず定数項を反対側へ移し、そのあと両辺を x の係数で割ろう。", `${a}x = ${c - b} となるので、x = ${x} です。`);
    }),
    topic("中1", "比例・反比例", () => {
      const a = rand(2, 8), x = rand(2, 9), y = a * x;
      return q(`y は x に比例し、比例定数は ${a} です。x = ${x} のときの y を求めなさい。`, y, "比例の式は y = ax です。", `y = ${a} × ${x} = ${y} です。`);
    }),
    topic("中1", "平面図形", () => {
      const b = rand(4, 15), h = rand(2, 12), area = b * h / 2;
      return q(`底辺 ${b} cm、高さ ${h} cm の三角形の面積を求めなさい。`, area, "三角形の面積は、底辺 × 高さ ÷ 2 です。", `${b} × ${h} ÷ 2 = ${area} cm² です。`, "cm²");
    }),
    topic("中1", "空間図形", () => {
      const a = rand(2, 8), b = rand(2, 8), c = rand(2, 8), volume = a * b * c;
      return q(`縦 ${a} cm、横 ${b} cm、高さ ${c} cm の直方体の体積を求めなさい。`, volume, "直方体の体積は、縦 × 横 × 高さ です。", `${a} × ${b} × ${c} = ${volume} cm³ です。`, "cm³");
    }),
    topic("中1", "データの活用", () => {
      const xs = Array.from({ length: 4 }, () => rand(2, 20)), total = xs.reduce((a, b) => a + b, 0);
      return q(`4人の得点は ${xs.join("、")} 点です。平均点を求めなさい。`, total / 4, "平均は、すべての値の合計を個数で割ります。", `(${xs.join(" + ")}) ÷ 4 = ${total / 4} 点です。`, "点");
    }),
    topic("中2", "式の計算", () => {
      const a = rand(-5, 8), b = rand(-5, 8), value = 2 * a - b;
      return q(`a = ${a}, b = ${b} のとき、2a − b の値を求めなさい。`, value, "文字を数に置き換え、負の数を引くときの符号に注意します。", `2 × (${a}) − (${b}) = ${value} です。`);
    }),
    topic("中2", "連立方程式", () => {
      const x = rand(-5, 9), y = rand(-5, 9), s = x + y, d = x - y;
      return q(`連立方程式 x + y = ${s}, x − y = ${d} の解の x の値を求めなさい。`, x, "2つの式を足すと y が消去できます。", `2x = ${s + d} より、x = ${x} です。`);
    }),
    topic("中2", "一次関数", () => {
      const a = rand(-5, 5) || 2, b = rand(-8, 8), x = rand(-4, 6), y = a * x + b;
      return q(`一次関数 y = ${a}x ${b < 0 ? "− " + -b : "+ " + b} で、x = ${x} のときの y を求めなさい。`, y, "x の値を式に代入します。", `y = ${a} × (${x}) ${b < 0 ? "− " + -b : "+ " + b} = ${y} です。`);
    }),
    topic("中2", "図形の性質", () => {
      const a = rand(45, 100), b = rand(40, 100), third = rand(45, 100), missing = 360 - a - b - third;
      return q(`四角形の3つの内角が ${a}°、${b}°、${third}° です。残りの内角を求めなさい。`, missing, "四角形の内角の和は 360° です。", `360° − ${a}° − ${b}° − ${third}° = ${missing}° です。`, "°");
    }),
    topic("中2", "場合の数", () => {
      const shirts = rand(2, 6), pants = rand(2, 5), n = shirts * pants;
      return q(`シャツが ${shirts} 種類、ズボンが ${pants} 種類あります。シャツとズボンを1つずつ選ぶ組合せは何通りですか。`, n, "シャツの選び方ごとに、ズボンの選び方を掛けます。", `${shirts} × ${pants} = ${n} 通りです。`, "通り");
    }),
    topic("中2", "確率", () => {
      const red = rand(2, 5), blue = rand(2, 5), f = frac(red, red + blue);
      return { prompt: `赤玉 ${red} 個、青玉 ${blue} 個が入った袋から1個取り出します。赤玉を引く確率を答えなさい。`, ...f, hint: "赤玉の個数を、玉の合計数で割ります。", solution: `${red} ÷ (${red} + ${blue}) = ${f.answer} です。約分して答えます。` };
    }),
    topic("中3", "展開・因数分解", () => {
      const a = rand(2, 9), b = rand(2, 9);
      return q(`(x + ${a})(x + ${b}) を展開したときの x の係数を求めなさい。`, a + b, "x の項は、x × 定数 と 定数 × x から出てきます。", `x の係数は ${a} + ${b} = ${a + b} です。`);
    }),
    topic("中3", "平方根", () => {
      const a = rand(2, 12);
      return q(`√(${a * a}) の値を求めなさい。`, a, "√ は、2乗すると中の数になる正の数を表します。", `√(${a}²) = ${a} です。`);
    }),
    topic("中3", "二次方程式", () => {
      const r1 = rand(-6, 2), r2 = rand(r1 + 1, 8), sum = r1 + r2, product = r1 * r2;
      return q(`x² − (${sum})x + (${product}) = 0 の解のうち、大きい方を求めなさい。`, r2, "積が product、和が sum になる2数を探すと因数分解できます。", `(x − (${r1}))(x − (${r2})) = 0 より、解は ${r1}, ${r2}。大きい方は ${r2} です。`);
    }),
    topic("中3", "関数 y=ax²", () => {
      const a = choose([-4, -3, -2, 2, 3, 4]), x = rand(-5, 5) || 2, y = a * x * x;
      return q(`関数 y = ${a}x² で、x = ${x} のときの y を求めなさい。`, y, "x の2乗を先に求めてから、a を掛けます。", `y = ${a} × (${x})² = ${y} です。`);
    }),
    topic("中3", "相似", () => {
      const ratio = rand(2, 5), small = rand(2, 9), large = small * ratio;
      return q(`相似比が 1 : ${ratio} の図形で、小さい図形の辺が ${small} cm です。対応する大きい図形の辺を求めなさい。`, large, "対応する辺の長さは、相似比と同じ割合で変わります。", `${small} × ${ratio} = ${large} cm です。`, "cm");
    }),
    topic("中3", "円", () => {
      const r = rand(2, 10), coefficient = r * r;
      return q(`半径 ${r} cm の円の面積を、πを使って「□π cm²」と表します。□に入る数を求めなさい。`, coefficient, "円の面積は πr² です。πの係数だけを答えます。", `π × ${r}² = ${coefficient}π cm² なので、□は ${coefficient} です。`);
    }),
    topic("中3", "三平方の定理", () => {
      const [a, b, c] = choose([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), scale = rand(1, 3);
      return q(`直角三角形の直角をはさむ辺が ${a * scale} cm と ${b * scale} cm です。斜辺の長さを求めなさい。`, c * scale, "三平方の定理 a² + b² = c² を使います。", `√((${a * scale})² + (${b * scale})²) = ${c * scale} cm です。`, "cm");
    }),
    topic("中3", "標本調査", () => {
      const population = choose([100, 200, 300, 400, 500]), sample = population / 10, inSample = rand(1, sample - 1), estimate = inSample * 10;
      return q(`${population}人の集団から ${sample} 人を無作為に調べると、${inSample} 人が該当しました。集団全体では約何人と推定できますか。`, estimate, "標本での割合を、全体の人数に当てはめます。", `${inSample}/${sample} の割合なので、${population} × ${inSample}/${sample} = 約 ${estimate} 人です。`, "人");
    }),
    topic("数I", "数と式", () => {
      const a = rand(2, 9), b = rand(-9, 9), x = rand(-6, 6), value = a * x + b;
      return q(`式 ${a}x ${b < 0 ? "− " + -b : "+ " + b} の値を、x = ${x} のとき求めなさい。`, value, "代入した数をかっこに入れて計算します。", `${a} × (${x}) ${b < 0 ? "− " + -b : "+ " + b} = ${value} です。`);
    }),
    topic("数I", "二次関数", () => {
      const a = choose([-3, -2, 2, 3]), h = rand(-5, 5), k = rand(-6, 8), b = -2 * a * h, c = a * h * h + k;
      return q(`二次関数 y = ${a}x² ${b < 0 ? "− " + -b + "x" : "+ " + b + "x"} ${c < 0 ? "− " + -c : "+ " + c} の頂点の x 座標を求めなさい。`, h, "頂点の x 座標は −b/(2a)。平方完成でも確認できます。", `y = ${a}(x − (${h}))² ${k < 0 ? "− " + -k : "+ " + k} と変形できるので、x 座標は ${h} です。`);
    }),
    topic("数I", "集合と命題", () => {
      const n = rand(3, 8), count = 2 ** n;
      return q(`要素が ${n} 個ある集合の部分集合は全部で何個ありますか。`, count, "各要素について、部分集合に入れる・入れないの2通りがあります。", `2 を ${n} 回掛けるので、2^${n} = ${count} 個です。`, "個");
    }),
    topic("数I", "図形と計量", () => {
      const [opp, hyp] = choose([[3, 5], [4, 5], [5, 13], [8, 17]]), f = frac(opp, hyp);
      return { prompt: `直角三角形で、角 θ の向かいの辺が ${opp} cm、斜辺が ${hyp} cm です。sin θ を答えなさい。`, ...f, hint: "sin θ は、角の向かいの辺 ÷ 斜辺です。", solution: `sin θ = ${opp}/${hyp} = ${f.answer} です。` };
    }),
    topic("数I", "データの分析", () => {
      const xs = Array.from({ length: 5 }, () => rand(40, 90)), sum = xs.reduce((a, b) => a + b, 0);
      return q(`データ ${xs.join("、")} の平均値を求めなさい。`, sum / xs.length, "平均値は、データの合計を個数で割ります。", `${sum} ÷ ${xs.length} = ${sum / xs.length} です。`);
    }),
    topic("数A", "場合の数", () => {
      const n = rand(4, 8), ways = n * (n - 1);
      return q(`${n}人から委員長と副委員長を1人ずつ選ぶ方法は何通りですか。`, ways, "役職が異なるので、選ぶ順序を区別します。", `${n} × (${n} − 1) = ${ways} 通りです。`, "通り");
    }),
    topic("数A", "確率", () => {
      const total = rand(5, 12), red = rand(1, total - 1), f = frac(red, total);
      return { prompt: `${total}枚のカードのうち当たりは ${red} 枚です。1枚引くとき、当たりを引く確率を答えなさい。`, ...f, hint: "当たりの枚数を、カードの総数で割ります。", solution: `${red}/${total} を約分して ${f.answer} です。` };
    }),
    topic("数A", "図形の性質", () => {
      const sides = rand(5, 10), sum = (sides - 2) * 180;
      return q(`正 ${sides} 角形の内角の和を求めなさい。`, sum, "n角形の内角の和は (n − 2) × 180° です。", `(${sides} − 2) × 180° = ${sum}° です。`, "°");
    }),
    topic("数A", "整数の性質", () => {
      const a = rand(2, 15), b = rand(2, 15), m = rand(3, 9), r = (a * b) % m;
      return q(`${a} × ${b} を ${m} で割った余りを求めなさい。`, r, "積を計算してから、${m} の倍数を取り除きます。".replace("${m}", String(m)), `${a * b} = ${Math.floor(a * b / m)} × ${m} + ${r} です。余りは ${r} です。`);
    }),
    topic("数II", "式と証明", () => {
      const a = rand(2, 9), b = rand(2, 9), coefficient = 4 * a * b;
      return q(`(x + ${a})² − (x − ${b})² を展開したときの x の係数を求めなさい。`, 2 * (a + b), "平方を展開して、x の係数だけをまとめます。", `(x² + ${2 * a}x + ${a * a}) − (x² − ${2 * b}x + ${b * b})。係数は ${2 * a} + ${2 * b} = ${2 * (a + b)} です。`);
    }),
    topic("数II", "複素数と方程式", () => {
      const a = rand(-8, 8), c = rand(-8, 8), b = rand(-6, 6), d = rand(-6, 6);
      return q(`複素数 (${a} + ${b}i) + (${c} + ${d}i) の実部を求めなさい。`, a + c, "実部どうし、虚部どうしをそれぞれ足します。", `実部は ${a} + ${c} = ${a + c} です。`);
    }),
    topic("数II", "図形と方程式", () => {
      const [a, b, c] = choose([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), scale = rand(1, 3), x = rand(-5, 3), y = rand(-5, 3);
      return q(`2点 A(${x}, ${y})、B(${x + a * scale}, ${y + b * scale}) の間の距離を求めなさい。`, c * scale, "2点間の距離は √((x座標の差)² + (y座標の差)²) です。", `√((${a * scale})² + (${b * scale})²) = ${c * scale} です。`);
    }),
    topic("数II", "三角関数", () => {
      const angle = choose([30, 150, 210, 330]), value = [30, 150].includes(angle) ? 0.5 : -0.5;
      return q(`sin ${angle}° の値を求めなさい。`, value, "基準角 30° の正弦の値は 1/2。第何象限かで符号が決まります。", `sin ${angle}° = ${value} です。`);
    }),
    topic("数II", "指数・対数", () => {
      const x = rand(2, 9), base = choose([2, 3, 5]);
      return q(`${base}^x = ${base ** x} を満たす x の値を求めなさい。`, x, "同じ底どうしの累乗を見比べます。", `${base}^${x} = ${base ** x} なので、x = ${x} です。`);
    }),
    topic("数II", "微分・積分", () => {
      const a = rand(2, 7), b = rand(-5, 5), x = rand(-3, 4), value = 2 * a * x + b;
      return q(`f(x) = ${a}x² ${b < 0 ? "− " + -b + "x" : "+ " + b + "x"} のとき、f'(${x}) を求めなさい。`, value, "f'(x) = 2ax + b にしてから x を代入します。", `f'(x) = ${2 * a}x ${b < 0 ? "− " + -b : "+ " + b}。x = ${x} を代入すると ${value} です。`);
    }),
    topic("数B", "数列", () => {
      const first = rand(-5, 10), diff = rand(2, 8), n = rand(5, 20), value = first + (n - 1) * diff;
      return q(`初項 ${first}、公差 ${diff} の等差数列の第 ${n} 項を求めなさい。`, value, "等差数列の一般項は aₙ = a₁ + (n − 1)d です。", `${first} + (${n} − 1) × ${diff} = ${value} です。`, "項");
    }),
    topic("数B", "統計的な推測", () => {
      const p = choose([0.2, 0.25, 0.4, 0.6]), n = choose([50, 100, 200]), value = p * n;
      return q(`成功確率 ${p} の試行を ${n} 回行います。成功回数の期待値を求めなさい。`, value, "二項分布の期待値は、試行回数 × 成功確率です。", `${n} × ${p} = ${value} 回です。`, "回");
    }),
    topic("数B", "数学と社会生活", () => {
      const principal = choose([10000, 20000, 50000]), rate = choose([0.02, 0.03, 0.05]), years = rand(1, 4), interest = principal * rate * years;
      return q(`${principal.toLocaleString()}円を年利 ${rate * 100}% の単利で ${years} 年間預けます。利息はいくらですか。`, interest, "単利の利息 = 元金 × 年利 × 年数 です。", `${principal.toLocaleString()} × ${rate} × ${years} = ${interest.toLocaleString()}円です。`, "円");
    }),
    topic("数III", "極限", () => {
      const a = rand(-8, 12), b = rand(1, 9);
      return q(`数列 aₙ = ${a} + ${b}/n の n → ∞ の極限を求めなさい。`, a, "n が限りなく大きくなると、${b}/n は 0 に近づきます。".replace("${b}", String(b)), `lim (${a} + ${b}/n) = ${a} + 0 = ${a} です。`);
    }),
    topic("数III", "微分法", () => {
      const x = rand(-4, 5), value = 3 * x * x;
      return q(`f(x) = x³ のとき、f'(${x}) を求めなさい。`, value, "x³ の導関数は 3x² です。", `f'(${x}) = 3 × (${x})² = ${value} です。`);
    }),
    topic("数III", "積分法", () => {
      const a = rand(1, 5), b = choose([3, 6]), value = a * b * b * b / 3;
      return q(`∫₀^${b} ${a}x² dx の値を求めなさい。`, value, "∫ ax² dx = (a/3)x³。上端と下端を代入します。", `[(${a}/3)x³]₀^${b} = ${a} × ${b}³ ÷ 3 = ${value} です。`);
    }),
    topic("数C", "ベクトル", () => {
      const [a, b, c] = choose([[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
      return q(`直交するベクトル u, v の大きさが |u| = ${a}, |v| = ${b} です。|u + v| を求めなさい。`, c, "直交するので、|u + v|² = |u|² + |v|² です。", `√(${a}² + ${b}²) = ${c} です。`);
    }),
    topic("数C", "平面上の曲線", () => {
      const [a, b, c] = choose([[5, 4, 3], [13, 5, 12], [17, 8, 15]]);
      return q(`楕円 x²/${a * a} + y²/${b * b} = 1 の焦点距離を c とします。c の値を求めなさい。`, c, "楕円では c² = a² − b² です。", `c² = ${a * a} − ${b * b} = ${c * c} より、c = ${c} です。`);
    }),
    topic("数C", "複素数平面", () => {
      const [a, b, c] = choose([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), sign = choose([1, -1]);
      return q(`複素数 z = ${a} ${sign > 0 ? "+" : "−"} ${b}i の絶対値 |z| を求めなさい。`, c, "|a + bi| = √(a² + b²) です。虚部の符号は2乗すると消えます。", `|z| = √(${a}² + ${b}²) = ${c} です。`);
    })
  ];

  const defaultGuest = () => ({ username: "ゲスト", answers: 0, correct: 0, studySeconds: 0, currentScope: "未選択", topicStats: {}, activeDays: [], todayAnswers: 0, dayKey: "" });
  let guest = readJSON(GUEST_KEY, defaultGuest());
  let state = structuredCloneSafe(guest);
  let session = readJSON(SESSION_KEY, null);
  let currentProblem = null;
  let authMode = "signup";
  let activeRank = "answers";
  let sessionAnswers = 0;
  let pendingStudySeconds = 0;
  let lastTick = Date.now();
  let toastTimer = null;

  function readJSON(key, fallback) {
    try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
    catch { return fallback; }
  }
  function structuredCloneSafe(value) { return JSON.parse(JSON.stringify(value)); }
  function saveGuest() { localStorage.setItem(GUEST_KEY, JSON.stringify(guest)); }
  function saveSession() { session ? localStorage.setItem(SESSION_KEY, JSON.stringify(session)) : localStorage.removeItem(SESSION_KEY); }
  function remoteReady() { return Boolean(CONFIG.supabaseUrl && CONFIG.supabasePublishableKey && CONFIG.supabaseUrl.startsWith("https://")); }
  function isRemoteUser() { return Boolean(session?.access_token); }
  function notify(message) {
    const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
  }
  function rangeLabel() {
    const value = $("#rangeSelect").value;
    if (value === "high_all") return "高校数学のすべて";
    if (value === "junior_all") return "中学数学のすべて";
    if (/^中[123]$/.test(value)) return `中学${value.slice(1)}年`;
    return value;
  }
  function selectedScope() {
    const course = $("#rangeSelect").value;
    const selected = $("#topicSelect").value;
    const currentTopic = TOPICS.find(t => t.id === selected);
    return `${rangeLabel()}${currentTopic ? ` · ${currentTopic.name}` : ""}`;
  }
  function getFilteredTopics() {
    const range = $("#rangeSelect").value;
    return TOPICS.filter(t => {
      if (range === "high_all") return !t.course.startsWith("中");
      if (range === "junior_all") return t.course.startsWith("中");
      return t.course === range;
    });
  }
  function updateTopicOptions() {
    const select = $("#topicSelect"), old = select.value, topics = getFilteredTopics();
    select.innerHTML = '<option value="all">すべての単元</option>' + topics.map(t => `<option value="${escapeHTML(t.id)}">${escapeHTML(t.name)}</option>`).join("");
    if (topics.some(t => t.id === old)) select.value = old;
    renderRangeSummary();
  }
  function renderRangeSummary() {
    const range = $("#rangeSelect").value, topics = getFilteredTopics(), picked = TOPICS.find(t => t.id === $("#topicSelect").value);
    const label = range === "high_all" ? "6教科" : range === "junior_all" ? "中学3学年" : "";
    $("#rangeSummary").textContent = picked ? `${rangeLabel()} · ${picked.name}` : `${rangeLabel()}${label ? ` · ${label}からランダムに出題` : "の単元からランダムに出題"}`;
    $("#coverageCount").textContent = `${topics.length}単元`;
  }
  function setCurrentScope() {
    const scope = selectedScope();
    state.currentScope = scope;
    if (isRemoteUser()) callRPC("set_math_path_scope", { p_current_scope: scope }).catch(() => {});
    else { guest.currentScope = scope; saveGuest(); }
    renderStats();
  }
  function randomProblem() {
    const filtered = getFilteredTopics();
    const chosenTopic = TOPICS.find(t => t.id === $("#topicSelect").value) || choose(filtered);
    if (!chosenTopic) return;
    currentProblem = { ...chosenTopic.make(), ...{ course: chosenTopic.course, topic: chosenTopic.name, level: chosenTopic.level, id: chosenTopic.id } };
    $("#emptyQuestion").hidden = true;
    $("#activeQuestion").hidden = false;
    $("#questionCourse").textContent = currentProblem.course;
    $("#questionTopic").textContent = currentProblem.topic;
    $("#questionPrompt").textContent = currentProblem.prompt;
    $("#answerUnit").textContent = currentProblem.unit || "";
    $("#answerInput").value = "";
    $("#answerInput").disabled = false;
    $("#submitAnswer").disabled = false;
    $("#feedbackBox").hidden = true;
    $("#hintBox").hidden = true;
    $("#hintBox").textContent = `ヒント：${currentProblem.hint}`;
    $("#solutionBox").hidden = true;
    $("#solutionBox").innerHTML = `<strong>解き方</strong>${escapeHTML(currentProblem.solution)}`;
    $("#nextQuestion").hidden = true;
    $("#hintButton").hidden = false;
    $("#answerInput").focus({ preventScroll: true });
    setCurrentScope();
  }
  function parseNumericAnswer(raw) {
    const value = raw.trim().replace(/[，,\s]/g, "").replace(/^(x|y|答え)=/i, "").replace(/[。]$/, "");
    const fractionMatch = value.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
    if (fractionMatch && Number(fractionMatch[2]) !== 0) return Number(fractionMatch[1]) / Number(fractionMatch[2]);
    if (/^-?\d+(?:\.\d+)?$/.test(value)) return Number(value);
    return null;
  }
  function checkAnswer(raw) {
    if (!currentProblem) return false;
    const expected = currentProblem.numeric;
    if (Number.isFinite(expected)) {
      const parsed = parseNumericAnswer(raw);
      return parsed !== null && Math.abs(parsed - expected) < 1e-8;
    }
    return raw.replace(/\s/g, "").toLowerCase() === currentProblem.answer.replace(/\s/g, "").toLowerCase();
  }
  async function submitAnswer() {
    if (!currentProblem || $("#answerInput").disabled) return;
    const raw = $("#answerInput").value;
    if (!raw.trim()) { notify("答えを入力してください。"); $("#answerInput").focus(); return; }
    const correct = checkAnswer(raw);
    $("#answerInput").disabled = true; $("#submitAnswer").disabled = true;
    const feedback = $("#feedbackBox"); feedback.hidden = false; feedback.className = `feedback-box ${correct ? "correct" : "incorrect"}`;
    feedback.textContent = correct ? "正解！よくできました。" : `おしい！正解は ${currentProblem.answer}${currentProblem.unit} です。解き方も確認してみましょう。`;
    $("#solutionBox").hidden = false; $("#nextQuestion").hidden = false; $("#hintButton").hidden = true;
    state.answers += 1; if (correct) state.correct += 1; sessionAnswers += 1;
    state.topicStats[currentProblem.id] ||= { answers: 0, correct: 0, name: currentProblem.topic, course: currentProblem.course };
    state.topicStats[currentProblem.id].answers += 1;
    if (correct) state.topicStats[currentProblem.id].correct += 1;
    if (isRemoteUser()) {
      callRPC("record_math_path_attempt", { p_is_correct: correct, p_current_scope: state.currentScope }).catch(() => notify("記録の同期に失敗しました。接続を確認してください。"));
      localStorage.setItem(`mathPathTopics_${session.user.id}`, JSON.stringify(state.topicStats));
    } else { guest = structuredCloneSafe(state); saveGuest(); }
    renderStats(); renderProfile();
  }
  function renderStats() {
    const accuracy = state.answers ? Math.round(state.correct / state.answers * 100) : null;
    $("#totalAnswers").textContent = state.answers.toLocaleString();
    $("#totalCorrect").textContent = state.correct.toLocaleString();
    $("#accuracyValue").textContent = accuracy === null ? "—%" : `${accuracy}%`;
    $("#accuracyFill").style.width = `${accuracy || 0}%`;
    $("#totalTime").textContent = Math.floor(state.studySeconds / 60).toLocaleString();
    $("#totalTimeUnit").textContent = "分";
    $("#currentScopeFoot").textContent = state.currentScope || "未選択";
    $("#sideMinutes").textContent = `${Math.floor(state.studySeconds / 60)}分`;
    $("#sideProgressFill").style.width = `${Math.min(100, state.studySeconds / 600 * 100)}%`;
    $("#streakCount").textContent = String(sessionAnswers);
  }
  function renderProfile() {
    const name = state.username || "ゲスト", accuracy = state.answers ? Math.round(state.correct / state.answers * 100) : null;
    $("#accountName").textContent = name; $("#avatarInitial").textContent = name.slice(0, 1); $("#topAvatar").textContent = name.slice(0, 1);
    $("#accountStatus").textContent = isRemoteUser() ? "アカウント接続中" : "この端末に保存中";
    $("#profileName").textContent = name; $("#profileAvatar").textContent = name.slice(0, 1);
    $("#profileMode").textContent = isRemoteUser() ? "アカウントに学習記録を保存中" : "学習記録はこの端末に保存されます";
    $("#profileAnswers").innerHTML = `${state.answers.toLocaleString()}<span>問</span>`;
    $("#profileCorrect").innerHTML = `${state.correct.toLocaleString()}<span>問</span>`;
    $("#profileAccuracy").textContent = accuracy === null ? "—%" : `${accuracy}%`;
    $("#profileTime").innerHTML = `${Math.floor(state.studySeconds / 60).toLocaleString()}<span>分</span>`;
    $("#profileScope").textContent = state.currentScope || "まだ選んでいません";
    const rows = Object.values(state.topicStats || {}).sort((a, b) => b.answers - a.answers).slice(0, 5);
    $("#topicProgressList").innerHTML = rows.length ? rows.map(item => {
      const pct = item.answers ? Math.round(item.correct / item.answers * 100) : 0;
      return `<div class="topic-progress-item"><span>${escapeHTML(item.course)} · ${escapeHTML(item.name)}</span><strong>${item.correct}/${item.answers}</strong><span class="topic-track"><i style="width:${pct}%"></i></span></div>`;
    }).join("") : '<div class="no-topic-progress">問題を解くと、単元ごとの記録が表示されます。</div>';
  }
  function renderCoverage() {
    const groups = [
      { label: "MIDDLE 01", title: "中学1年", range: "中1", color: "middle" },
      { label: "MIDDLE 02", title: "中学2年", range: "中2", color: "middle" },
      { label: "MIDDLE 03", title: "中学3年", range: "中3", color: "middle" },
      { label: "HIGH SCHOOL", title: "数I・数A", range: "数I", subtitle: "数I / 数A" },
      { label: "HIGH SCHOOL", title: "数II・数B", range: "数II", subtitle: "数II / 数B" },
      { label: "HIGH SCHOOL", title: "数III・数C", range: "数III", subtitle: "数III / 数C" }
    ];
    $("#coverageGrid").innerHTML = groups.map(g => `<button class="coverage-card ${g.color || ""}" data-coverage-range="${g.range}"><span class="coverage-kicker">${g.label}</span><strong>${g.title}</strong><small>${g.subtitle || TOPICS.filter(t => t.course === g.range).map(t => t.name).join(" · ")}</small><span class="coverage-arrow">↗</span></button>`).join("");
  }
  function showView(name) {
    $$(".page-view").forEach(view => view.classList.toggle("active", view.id === `view-${name}`));
    $$(".nav-item").forEach(nav => nav.classList.toggle("active", nav.dataset.view === name));
    $("#topSection").textContent = name === "practice" ? "問題演習" : name === "ranking" ? "ランキング" : "学習記録";
    if (name === "ranking") loadRanking();
    if (name === "profile") renderProfile();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function openAccount() {
    const modal = $("#accountModal"); modal.hidden = false;
    const available = remoteReady();
    $("#authForms").hidden = !available || isRemoteUser();
    $("#logoutButton").hidden = !isRemoteUser();
    if (!available) {
      $("#authConfigNotice").innerHTML = "アカウント登録と複数人の共有ランキングを使うには、<strong>Supabase</strong> の接続設定が必要です。<br>プロジェクトを作成し、README の手順で <code>config.js</code> を設定してください。ゲストの練習はこのまま利用できます。";
    } else if (isRemoteUser()) {
      $("#authConfigNotice").innerHTML = `「${escapeHTML(state.username)}」でログイン中です。学習記録とランキングはアカウントに保存されます。`;
    } else {
      $("#authConfigNotice").innerHTML = "アカウントに登録すると、学習記録を端末間で同期し、共有ランキングに参加できます。表示名にはニックネームを使ってください。";
      $("#authForms").hidden = false;
    }
  }
  function closeAccount() { $("#accountModal").hidden = true; }
  function updateAuthForm() {
    const signup = authMode === "signup";
    $$(".auth-tab").forEach(button => button.classList.toggle("active", button.dataset.authMode === authMode));
    $("#usernameField").hidden = !signup;
    $("#usernameInput").required = signup;
    $("#passwordInput").autocomplete = signup ? "new-password" : "current-password";
    $("#authSubmitText").textContent = signup ? "アカウントを作成" : "ログイン";
  }
  async function authRequest(path, body) {
    const response = await fetch(`${CONFIG.supabaseUrl.replace(/\/$/, "")}/auth/v1/${path}`, {
      method: "POST", headers: { apikey: CONFIG.supabasePublishableKey, "Content-Type": "application/json" }, body: JSON.stringify(body)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.msg || data.message || data.error_description || "認証に失敗しました。");
    return data;
  }
  async function handleAuth(event) {
    event.preventDefault();
    if (!remoteReady()) return;
    const email = $("#emailInput").value.trim(), password = $("#passwordInput").value;
    const button = $(".auth-submit"); button.disabled = true;
    try {
      if (authMode === "signup") {
        const username = $("#usernameInput").value.trim();
        if (username.length < 2) throw new Error("表示名は2文字以上にしてください。");
        const data = await authRequest("signup", { email, password, data: { username } });
        if (data.access_token) {
          session = normalizeSession(data); saveSession(); pendingStudySeconds = 0;
          await loadRemoteProfile(); closeAccount(); renderStats(); renderProfile(); notify("アカウントを作成しました。学習記録が同期されます。");
        } else {
          notify("確認メールを送信しました。メールを確認してからログインしてください。");
        }
      } else {
        const data = await authRequest("token?grant_type=password", { email, password });
        session = normalizeSession(data); saveSession(); pendingStudySeconds = 0; await loadRemoteProfile(); closeAccount(); renderStats(); renderProfile(); notify("ログインしました。学習記録を同期しました。");
      }
    } catch (error) { notify(authMessage(error.message)); }
    finally { button.disabled = false; }
  }
  function normalizeSession(data) {
    return { access_token: data.access_token, refresh_token: data.refresh_token, expires_at: data.expires_at || Math.floor(Date.now() / 1000) + (data.expires_in || 3600), user: data.user };
  }
  async function captureRedirectSession() {
    if (!remoteReady() || !location.hash.includes("access_token=")) return;
    const params = new URLSearchParams(location.hash.slice(1));
    const accessToken = params.get("access_token"), refreshToken = params.get("refresh_token");
    if (!accessToken || !refreshToken) return;
    try {
      const response = await fetch(`${CONFIG.supabaseUrl.replace(/\/$/, "")}/auth/v1/user`, { headers: { apikey: CONFIG.supabasePublishableKey, Authorization: `Bearer ${accessToken}` } });
      const user = response.ok ? await response.json() : null;
      if (user) {
        session = normalizeSession({ access_token: accessToken, refresh_token: refreshToken, expires_at: Number(params.get("expires_at")) || Math.floor(Date.now() / 1000) + Number(params.get("expires_in") || 3600), user });
        saveSession();
      }
    } catch { /* 確認後はログイン画面からも入れます */ }
    history.replaceState(null, "", location.pathname + location.search);
  }
  function authMessage(message) {
    if (/already registered/i.test(message)) return "このメールアドレスは登録済みです。ログインをお試しください。";
    if (/invalid login credentials/i.test(message)) return "メールアドレスまたはパスワードを確認してください。";
    if (/password should be at least/i.test(message)) return "パスワードは8文字以上にしてください。";
    if (/username|duplicate key/i.test(message)) return "その表示名は使えないようです。別のニックネームを試してください。";
    return message;
  }
  async function ensureFreshSession() {
    if (!session?.refresh_token) return false;
    if (session.expires_at > Math.floor(Date.now() / 1000) + 60) return true;
    try {
      const data = await authRequest("token?grant_type=refresh_token", { refresh_token: session.refresh_token });
      session = normalizeSession(data); saveSession(); return true;
    } catch { session = null; saveSession(); return false; }
  }
  async function loadRemoteProfile() {
    if (!await ensureFreshSession()) throw new Error("ログインの有効期限が切れました。もう一度ログインしてください。");
    const response = await fetch(`${CONFIG.supabaseUrl.replace(/\/$/, "")}/rest/v1/profiles?id=eq.${encodeURIComponent(session.user.id)}&select=username,total_answers,correct_answers,study_seconds`, {
      headers: { apikey: CONFIG.supabasePublishableKey, Authorization: `Bearer ${session.access_token}` }
    });
    const rows = await response.json().catch(() => []);
    if (!response.ok || !rows[0]) throw new Error("プロフィールを読み込めません。README のデータベース設定を確認してください。");
    const row = rows[0];
    const statusResponse = await fetch(`${CONFIG.supabaseUrl.replace(/\/$/, "")}/rest/v1/study_status?id=eq.${encodeURIComponent(session.user.id)}&select=current_scope`, { headers: { apikey: CONFIG.supabasePublishableKey, Authorization: `Bearer ${session.access_token}` } });
    const statusRows = await statusResponse.json().catch(() => []);
    if (!statusResponse.ok || !statusRows[0]) throw new Error("学習範囲を読み込めません。README のデータベース設定を確認してください。");
    state.username = row.username; state.answers = Number(row.total_answers); state.correct = Number(row.correct_answers);
    state.studySeconds = Number(row.study_seconds); state.currentScope = statusRows[0].current_scope;
    state.topicStats = readJSON(`mathPathTopics_${session.user.id}`, {});
  }
  async function callRPC(name, body, keepalive = false) {
    if (!await ensureFreshSession()) throw new Error("ログインが必要です。");
    const response = await fetch(`${CONFIG.supabaseUrl.replace(/\/$/, "")}/rest/v1/rpc/${name}`, {
      method: "POST", headers: { apikey: CONFIG.supabasePublishableKey, Authorization: `Bearer ${session.access_token}`, "Content-Type": "application/json" }, body: JSON.stringify(body), keepalive
    });
    if (!response.ok) { const data = await response.json().catch(() => ({})); throw new Error(data.message || "同期に失敗しました。"); }
  }
  async function logout() {
    await flushStudyTime();
    try {
      if (session?.access_token) await fetch(`${CONFIG.supabaseUrl.replace(/\/$/, "")}/auth/v1/logout`, { method: "POST", headers: { apikey: CONFIG.supabasePublishableKey, Authorization: `Bearer ${session.access_token}` } });
    } catch { /* ローカルのログアウトは続けます */ }
    session = null; saveSession(); state = structuredCloneSafe(guest); closeAccount(); renderStats(); renderProfile(); notify("ログアウトしました。");
  }
  async function loadRanking() {
    const field = activeRank === "answers" ? "total_answers" : activeRank === "correct" ? "correct_answers" : "study_seconds";
    $("#rankMetricLabel").textContent = activeRank === "answers" ? "回答数" : activeRank === "correct" ? "正答数" : "学習時間";
    $("#rankingScope").textContent = remoteReady() ? "共有ランキング" : "この端末内";
    let entries = [];
    if (remoteReady()) {
      try {
        if (isRemoteUser()) await ensureFreshSession();
        const headers = { apikey: CONFIG.supabasePublishableKey };
        if (session?.access_token) headers.Authorization = `Bearer ${session.access_token}`;
        const response = await fetch(`${CONFIG.supabaseUrl.replace(/\/$/, "")}/rest/v1/profiles?select=username,total_answers,correct_answers,study_seconds&order=${field}.desc&limit=50`, { headers });
        const rows = await response.json();
        if (!response.ok) throw new Error("ランキングを読み込めませんでした。");
        entries = rows.filter(row => Number(row.total_answers) + Number(row.study_seconds) > 0).map(row => ({ name: row.username, score: Number(row[field]) }));
        $("#rankingFootnote").textContent = "登録ユーザーの累計記録を表示しています。ランキングにはニックネームのみが表示されます。";
      } catch (error) { $("#rankingFootnote").textContent = `${error.message} 接続設定を確認してください。`; }
    } else {
      if (Number(guest.answers) + Number(guest.studySeconds) > 0) entries = [{ name: guest.username || "ゲスト", score: activeRank === "answers" ? guest.answers : activeRank === "correct" ? guest.correct : guest.studySeconds }];
      $("#rankingFootnote").textContent = "この端末に保存された記録を表示しています。共有ランキングには Supabase 接続が必要です。";
    }
    entries.sort((a, b) => b.score - a.score);
    $("#rankingEmpty").hidden = entries.length > 0;
    $("#leaderboardRows").innerHTML = entries.map((entry, index) => `<div class="leaderboard-row"><span class="rank-number">${String(index + 1).padStart(2, "0")}</span><span class="rank-person"><span class="rank-avatar">${escapeHTML(entry.name.slice(0, 1))}</span><strong>${escapeHTML(entry.name)}</strong></span><span class="rank-score">${activeRank === "time" ? formatDuration(entry.score) : entry.score.toLocaleString()}<small>${activeRank === "time" ? "" : "問"}</small></span></div>`).join("");
  }
  function formatDuration(seconds) {
    const min = Math.floor(seconds / 60), h = Math.floor(min / 60), m = min % 60;
    return h ? `${h}時間${m}分` : `${min}分`;
  }
  function escapeHTML(value) { return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function currentDayKey() { return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(new Date()); }
  function tick() {
    const now = Date.now(), elapsed = Math.floor((now - lastTick) / 1000); lastTick = now;
    if (document.hidden || elapsed < 1 || elapsed > 30) return;
    state.studySeconds += elapsed; pendingStudySeconds += elapsed;
    if (!isRemoteUser()) {
      const today = currentDayKey();
      if (guest.dayKey !== today) { guest.dayKey = today; guest.todayAnswers = 0; }
      if (!guest.activeDays.includes(today)) guest.activeDays.push(today);
      guest.studySeconds = state.studySeconds; guest.currentScope = state.currentScope; guest.activeDays = guest.activeDays.slice(-60); saveGuest();
    }
    renderStats();
    if (pendingStudySeconds >= 60) flushStudyTime();
  }
  async function flushStudyTime(keepalive = false) {
    if (pendingStudySeconds < 1 || !isRemoteUser()) return;
    const seconds = Math.min(60, pendingStudySeconds); pendingStudySeconds -= seconds;
    try { await callRPC("add_math_path_study_time", { p_seconds: seconds }, keepalive); }
    catch { pendingStudySeconds += seconds; }
  }
  function renderDate() {
    $("#todayDate").textContent = new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", month: "long", day: "numeric", weekday: "short" }).format(new Date());
  }
  async function start() {
    await captureRedirectSession();
    renderDate(); renderCoverage(); updateTopicOptions();
    if (isRemoteUser() && remoteReady()) {
      if (await ensureFreshSession()) {
        try { await loadRemoteProfile(); }
        catch (error) { notify(error.message); session = null; saveSession(); state = structuredCloneSafe(guest); }
      } else state = structuredCloneSafe(guest);
    }
    renderStats(); renderProfile();
    $("#rangeSelect").addEventListener("change", () => { updateTopicOptions(); setCurrentScope(); });
    $("#topicSelect").addEventListener("change", () => { renderRangeSummary(); setCurrentScope(); });
    $("#generateBtn").addEventListener("click", randomProblem);
    $("#skipBtn").addEventListener("click", () => currentProblem ? randomProblem() : notify("範囲を選んで問題を出してください。"));
    $("#submitAnswer").addEventListener("click", submitAnswer);
    $("#answerInput").addEventListener("keydown", event => { if (event.key === "Enter") submitAnswer(); });
    $("#nextQuestion").addEventListener("click", randomProblem);
    $("#hintButton").addEventListener("click", () => { $("#hintBox").hidden = !$("#hintBox").hidden; });
    $$("[data-view]").forEach(button => button.addEventListener("click", () => showView(button.dataset.view)));
    $$("[data-quick]").forEach(button => button.addEventListener("click", () => {
      const value = button.dataset.quick === "中学数学のすべて" ? "junior_all" : button.dataset.quick;
      $("#rangeSelect").value = value; updateTopicOptions(); setCurrentScope();
    }));
    $("#coverageGrid").addEventListener("click", event => {
      const button = event.target.closest("[data-coverage-range]"); if (!button) return;
      $("#rangeSelect").value = button.dataset.coverageRange; updateTopicOptions(); setCurrentScope(); showView("practice"); $("#rangeSelect").focus();
    });
    $$(".rank-tab").forEach(tab => tab.addEventListener("click", () => {
      activeRank = tab.dataset.rank; $$(".rank-tab").forEach(t => t.classList.toggle("active", t === tab)); loadRanking();
    }));
    ["#accountButton", "#topAvatar", "#setupLink", "#profileAccountButton"].forEach(selector => $(selector).addEventListener("click", openAccount));
    $("#closeModal").addEventListener("click", closeAccount);
    $("#accountModal").addEventListener("click", event => { if (event.target === $("#accountModal")) closeAccount(); });
    $("#authForm").addEventListener("submit", handleAuth);
    $$(".auth-tab").forEach(tab => tab.addEventListener("click", () => { authMode = tab.dataset.authMode; updateAuthForm(); }));
    $("#logoutButton").addEventListener("click", logout);
    document.addEventListener("visibilitychange", () => { if (document.hidden) flushStudyTime(true); });
    window.addEventListener("beforeunload", () => { if (isRemoteUser()) flushStudyTime(true); });
    setInterval(tick, 10000);
    updateAuthForm();
  }

  start();
})();
