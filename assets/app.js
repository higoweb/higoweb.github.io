/* ============================================================
   HIGO — 交互脚本
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 年份 ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());

  /* ---------- 滚动揭示 ---------- */
  var revealTargets = document.querySelectorAll(
    ".card, .power, .machine, .quotes blockquote, .faq details, .terminal, .dev-text, .super-stage, .sec-head"
  );
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  var pending = Array.prototype.slice.call(revealTargets);

  function revealCheck() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    pending = pending.filter(function (el) {
      var r = el.getBoundingClientRect();
      // 进入视口下方 8% 以内就显示；已经滚过视口的也一并显示，避免快速滚动漏标
      if (r.top < vh * 0.92) {
        var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.style.transitionDelay = Math.min(idx, 6) * 60 + "ms";
        el.classList.add("in");
        return false;
      }
      return true;
    });
  }

  revealCheck();

  var rafPending = false;
  function onScroll() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () {
      rafPending = false;
      revealCheck();
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  window.addEventListener("load", revealCheck);
  setTimeout(revealCheck, 400);

  /* ---------- 标语机 ---------- */
  var sloganParts = {
    a: ["碰一下", "拖一拖", "喊一声", "连上就好", "一碰即传", "说走就走"],
    b: ["万物互联", "超级终端", "多屏协同", "任务接续", "分布式能力", "生态阵列"],
    c: ["就是这么快", "就是这么稳", "不需要解释", "试过就回不去", "安排得明明白白", "当场懂了"]
  };
  var sloganOut = document.getElementById("sloganOut");
  var sloganBtn = document.getElementById("sloganBtn");
  var sloganCopy = document.getElementById("sloganCopy");
  var sloganHint = document.getElementById("sloganHint");
  var count = 1;

  var sloganSeeds = [
    "遥遥领先的生态，碰一下就懂了。",
    "不是设备多，是它们都认识彼此。",
    "你的手机、平板、手表，正在开一场只有它们懂的会。"
  ];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function makeSlogan() {
    var pool = [
      function () { return pick(sloganParts.a) + "，" + pick(sloganParts.b) + "，" + pick(sloganParts.c) + "。"; },
      function () { return pick(sloganParts.b) + "不是口号，" + pick(sloganParts.c) + "。"; },
      function () { return pick(sloganParts.b) + "，用过一次就" + pick(["回不去了", "离不开了", "戒不掉了", "真香了"]) + "。"; },
      function () { return pick(sloganParts.a) + "，整个世界就" + pick(["过来了", "连上了", "懂你了", "归你了"]) + "。"; }
    ];
    var out = pick(pool)();
    if (sloganSeeds.indexOf(out) !== -1) return makeSlogan();
    return out;
  }

  function showSlogan() {
    if (!sloganOut) return;
    sloganOut.classList.remove("pop");
    void sloganOut.offsetWidth;
    sloganOut.textContent = makeSlogan();
    sloganOut.classList.add("pop");
    count++;
    if (sloganHint) {
      sloganHint.textContent = "已生成 " + count + " 条，其中 " + Math.max(1, Math.round(count * 0.7)) + " 条可发朋友圈。";
    }
  }

  if (sloganBtn) sloganBtn.addEventListener("click", showSlogan);

  if (sloganCopy) {
    sloganCopy.addEventListener("click", function () {
      var text = sloganOut ? sloganOut.textContent : "";
      var done = function () {
        var old = sloganCopy.textContent;
        sloganCopy.textContent = "已复制 ✓";
        setTimeout(function () { sloganCopy.textContent = old; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  }

  /* ---------- 型号生成器 ---------- */
  var modelName = document.getElementById("modelName");
  var modelBtn = document.getElementById("modelBtn");
  var modelBadge = document.getElementById("modelBadge");
  var modelText = document.getElementById("modelText");

  var series = ["Mate", "Pura", "nova", "畅享", "FreeBuds", "Watch", "MatePad", "Vision"];
  var suffixes = [
    "Pro", "Pro Max", "Pro+", "RS 非凡大师", "Ultra", "SE", "S 典藏版", "X 折叠版",
    "Air", "Plus", "Lite", "GT 跑者版", "Pro 探索版", "青春版", "至尊版"
  ];
  var taglines = [
    "一碰就传，一传就爱。",
    "生来就是为了被全家桶包围。",
    "官方还没发布，但你的朋友们已经想买了。",
    "买它，是对生活的一次温柔革命。",
    "接上超级终端的那一刻，你会笑出声。",
    "价格未定，心意已决。",
    "研发团队内部评价：值得。",
    "它不是手机，它是你手腕/口袋/桌上的一位成员。",
    "续航长到可以陪你熬完一整部剧。",
    "配色灵感来自深夜的充电指示灯。"
  ];
  var emojis = ["✦", "◆", "◈", "▲", "★", "❖"];

  function makeModel() {
    var name = modelName ? modelName.value.trim() : "";
    if (!name) {
      if (modelName) {
        modelName.focus();
        modelName.placeholder = "先留个名字，不然没法命名 😅";
      }
      return;
    }
    // 纯英文名统一成首字母大写；中文名原样保留，避免拼出重复的品牌前缀
    var display = /^[\x00-\x7F]+$/.test(name)
      ? name.charAt(0).toUpperCase() + name.slice(1)
      : name;
    var label = display + " " + pick(series) + " " + pick(suffixes);
    var badge = pick(emojis) + " " + name.slice(0, 4).toUpperCase() + " EDITION";
    if (modelBadge) modelBadge.textContent = badge;
    if (modelText) {
      modelText.classList.remove("pop");
      void modelText.offsetWidth;
      modelText.textContent = label + " —— " + pick(taglines);
      modelText.classList.add("pop");
    }
  }

  if (modelBtn) modelBtn.addEventListener("click", makeModel);
  if (modelName) {
    modelName.addEventListener("keydown", function (e) {
      if (e.key === "Enter") makeModel();
    });
    modelName.addEventListener("input", function () {
      modelName.placeholder = "输入你的名字（或昵称）";
    });
  }

  /* ---------- 加入 HIGO ---------- */
  var joinCard = document.getElementById("joinCard");
  var joinName = document.getElementById("joinName");
  var joinBtn = document.getElementById("joinBtn");
  var joinReset = document.getElementById("joinReset");
  var joinHint = document.getElementById("joinHint");
  var originPick = document.getElementById("originPick");
  var jcName = document.getElementById("jcName");
  var jcOrigin = document.getElementById("jcOrigin");
  var jcAvatar = document.getElementById("jcAvatar");
  var jcNo = document.getElementById("jcNo");
  var jcDate = document.getElementById("jcDate");

  var ORIGINS = {
    monkey: { name: "不懂事的猴子", short: "猴", avatar: "猴", hint: "欢迎，你本来就是我们中最常见的物种。" },
    fruit: { name: "水果上的蛆", short: "蛆", avatar: "蛆", hint: "欢迎，敢于自嘲的人通常过得更快乐。" },
    dev: { name: "眼里有光的开发者", short: "开", avatar: "{ }", hint: "欢迎，愿你的构建永远通过。" }
  };
  var pickedOrigin = "monkey";
  var joined = false;

  if (originPick) {
    originPick.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-origin]");
      if (!b) return;
      pickedOrigin = b.dataset.origin;
      Array.prototype.forEach.call(originPick.children, function (c) {
        c.classList.toggle("on", c === b);
      });
      if (!joined && jcOrigin) jcOrigin.textContent = "出身：" + ORIGINS[pickedOrigin].name;
    });
  }

  function memberNo() {
    return String(Math.floor(Math.random() * 9000000) + 1000000);
  }

  function joinHigo() {
    if (!joinName || !joinCard) return;
    var raw = joinName.value.trim();
    if (!raw) {
      joinName.focus();
      joinName.placeholder = "不填也能入会，但填了更像回事 😌";
      return;
    }
    var o = ORIGINS[pickedOrigin];
    joined = true;
    jcName.textContent = raw;
    jcOrigin.textContent = "出身：" + o.name;
    jcAvatar.textContent = o.avatar;
    jcAvatar.className = "jc-avatar " + pickedOrigin;
    jcNo.textContent = "No. " + memberNo();
    var d = new Date();
    jcDate.textContent = d.getFullYear() + "." + String(d.getMonth() + 1).padStart(2, "0") + "." + String(d.getDate()).padStart(2, "0") + " · 入会";
    joinCard.classList.remove("issued");
    void joinCard.offsetWidth;
    joinCard.classList.add("issued");
    if (joinHint) joinHint.textContent = "入会成功。" + o.hint + " 会员卡仅在本页面有效，但它代表的态度可以带走。";
  }

  if (joinBtn) joinBtn.addEventListener("click", joinHigo);
  if (joinName) {
    joinName.addEventListener("keydown", function (e) {
      if (e.key === "Enter") joinHigo();
    });
    joinName.addEventListener("input", function () {
      joinName.placeholder = "比如：猴哥 / 果蛆 / 阿蒙";
    });
  }
  if (joinReset) {
    joinReset.addEventListener("click", function () {
      joined = false;
      if (joinName) joinName.value = "";
      if (jcName) jcName.textContent = "你的 HIGO 代号";
      if (jcOrigin) jcOrigin.textContent = "出身：" + ORIGINS[pickedOrigin].name;
      if (jcAvatar) { jcAvatar.textContent = "?"; jcAvatar.className = "jc-avatar"; }
      if (jcNo) jcNo.textContent = "No. 0000000";
      if (jcDate) jcDate.textContent = "2026 · 入会";
      if (joinCard) joinCard.classList.remove("issued");
      if (joinHint) joinHint.textContent = "已清空，随时可以再来一次。";
      if (joinName) joinName.focus();
    });
  }

  /* ---------- 超级终端 ---------- */
  var nodes = Array.prototype.slice.call(document.querySelectorAll(".node"));
  var hub = document.querySelector(".hub");
  var tip = document.getElementById("superTip");
  var wires = Array.prototype.slice.call(document.querySelectorAll(".wire"));
  var onSet = new Set();
  var tips = [
    "点任意设备开始组队",
    "第一台已接入超级终端",
    "两台在手，设备开始互相认识了",
    "三台，你已经有点专业了",
    "全家桶凑齐，超级终端启动！"
  ];

  function paintSuper() {
    var n = onSet.size;
    nodes.forEach(function (nd, i) {
      var on = onSet.has(nd.dataset.node);
      nd.classList.toggle("on", on);
      var st = nd.querySelector(".node-state");
      if (st) st.textContent = on ? "已连接" : "未连接";
      if (wires[i]) {
        wires[i].style.opacity = on ? "1" : ".18";
        wires[i].style.stroke = on ? "#d6ff3f" : "#f2efe7";
        wires[i].style.strokeWidth = on ? "3" : "2";
        wires[i].style.animation = on ? "dash 1.1s linear infinite" : "none";
      }
    });
    if (hub) hub.classList.toggle("hot", n >= 2);
    if (tip) {
      tip.textContent = tips[Math.min(n, tips.length - 1)];
    }
  }

  // 虚线流动
  var styleTag = document.createElement("style");
  styleTag.textContent = "@keyframes dash { to { stroke-dashoffset: -32; } }";
  document.head.appendChild(styleTag);

  nodes.forEach(function (nd) {
    nd.addEventListener("click", function () {
      var key = nd.dataset.node;
      if (onSet.has(key)) onSet.delete(key);
      else onSet.add(key);
      paintSuper();
    });
  });

  /* ---------- 终端打字机 ---------- */
  var termOut = document.getElementById("termOut");
  var termLines = [
    { cls: "c-green", t: "// 欢迎来到 HIGO 开发终端 v1.0" },
    { cls: "", t: "$ higo init --template=harmonyos-app" },
    { cls: "c-blue", t: "✔ 正在创建工程 higo-demo..." },
    { cls: "c-blue", t: "✔ 已生成 12 个文件" },
    { cls: "c-blue", t: "✔ 依赖已就绪（DevEco Studio 建议先更新一下）" },
    { cls: "", t: "$ higo build --multi-device" },
    { cls: "c-lime", t: "✓ 手机  ✓ 平板  ✓ 手表  ✓ 车机" },
    { cls: "c-lime", t: "✓ 一次开发，多端部署成功" },
    { cls: "c-pink", t: "提示：真正的鸿蒙开发，请前往 developer.huawei.com" },
    { cls: "", t: "$ " }
  ];

  var termStarted = false;

  function typeTerminal() {
    if (!termOut || termStarted) return;
    termStarted = true;

    var li = 0, ci = 0, current = null;

    function step() {
      if (li >= termLines.length) {
        var cur = document.createElement("span");
        cur.className = "cursor";
        termOut.appendChild(cur);
        return;
      }
      var line = termLines[li];
      if (!current) {
        current = document.createElement("div");
        if (line.cls) current.className = line.cls;
        termOut.appendChild(current);
        ci = 0;
      }
      if (ci < line.t.length) {
        current.textContent = line.t.slice(0, ci + 1);
        ci++;
        var delay = line.t.charAt(ci - 1) === " " ? 26 : 16 + Math.random() * 26;
        setTimeout(step, delay);
      } else {
        li++;
        current = null;
        setTimeout(step, line.t === "" ? 60 : 220);
      }
    }
    step();
  }

  var term = document.querySelector(".terminal");
  if (term && "IntersectionObserver" in window) {
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          typeTerminal();
          tio.disconnect();
        }
      });
    }, { threshold: 0.3 });
    tio.observe(term);
  } else {
    typeTerminal();
  }

  /* ---------- 彩蛋：连点 logo 5 次 ---------- */
  var logo = document.querySelector(".logo-mark");
  var logoHits = 0, logoLast = 0;
  if (logo) {
    logo.addEventListener("click", function () {
      var now = Date.now();
      if (now - logoLast > 1200) logoHits = 0;
      logoLast = now;
      logoHits++;
      if (logoHits === 5) {
        logoHits = 0;
        logo.animate(
          [{ transform: "rotate(-2deg) scale(1)" },
           { transform: "rotate(360deg) scale(1.25)" },
           { transform: "rotate(-2deg) scale(1)" }],
          { duration: 900, easing: "cubic-bezier(.2,.8,.2,1)" }
        );
        if (tip) tip.textContent = "彩蛋：你找到了 HIGO 的隐藏提示 —— 早点睡。";
        if (sloganOut) {
          sloganOut.textContent = "彩蛋达成：HIGO 认证资深生态玩家 ✦";
          sloganOut.classList.remove("pop");
          void sloganOut.offsetWidth;
          sloganOut.classList.add("pop");
        }
      }
    });
  }
})();
