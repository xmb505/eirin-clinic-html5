(function () {
  var FONT_POP       = '"HYYaYaJ", "汉仪丫丫体简", "ZCOOL KuaiLe", "YouYuan", "幼圆", sans-serif';
  var FONT_LOGO      = FONT_POP;
  var FONT_BOLD      = '"MiSans", "Noto Sans CJK SC", "Microsoft YaHei", "SimHei", sans-serif';
  var FONT_IMPACT    = '"Smiley Sans", "得意黑", "ZCOOL QingKe HuangYou", "MiSans", sans-serif';
  var FONT_BRUSH     = '"ZiYuYongHongTi", "字语咏宏体", "STXingkai", "华文行楷", "Ma Shan Zheng", "Noto Serif CJK SC", serif';
  var FONT_NEWSPAPER = '"Noto Serif CJK SC", "Source Han Serif SC", "STSong", "SimSun", serif';
  var FONT_LYRIC     = '"YouYuan", "幼圆", "HYZhongYuanB5", "汉仪中圆B5", "MiSans", "Noto Sans CJK SC", sans-serif';

  var currentMode = "zh"; // "zh" | "bilingual" | "ja"
  var currentRenderFrame = 1;
  var originals = {};

  // Track exact 1-based frame being rendered so shared shapes (e.g. shape62/shape78/text79)
  // only override inside their intended scene.
  if (window.EirinClinicAnimation && typeof window.EirinClinicAnimation.renderFrame === "function") {
    var origRenderFrame = window.EirinClinicAnimation.renderFrame;
    window.EirinClinicAnimation.renderFrame = function (frameNum, targetCtx, width, height) {
      currentRenderFrame = Math.round(frameNum);
      return origRenderFrame.call(this, frameNum, targetCtx, width, height);
    };
  }

  function getMode() {
    return currentMode;
  }

  function setMode(mode) {
    if (mode === "zh" || mode === "bilingual" || mode === "ja") {
      currentMode = mode;
    }
    return currentMode;
  }

  function wrap(name, renderer) {
    var orig = window[name];
    if (typeof orig !== "function") return;
    originals[name] = orig;
    window[name] = function (ctx, ctrans, frame, ratio, time) {
      if (currentMode === "ja") {
        return orig(ctx, ctrans, frame, ratio, time);
      }
      return renderer(orig, ctx, ctrans, frame, ratio, time);
    };
  }

  function applyColor(ctrans, rgba) {
    return tocolor(ctrans.apply(rgba.slice()));
  }

  function drawLyric(orig, ctx, ctrans, frame, ratio, time, spec) {
    var color = applyColor(ctrans, [87, 84, 107, 1]);
    var cx = spec.centerX;

    if (currentMode === "bilingual") {
      ctx.save();
      ctx.translate(cx, 175);
      ctx.scale(0.68, 0.68);
      ctx.translate(-cx, -280);
      orig(ctx, ctrans, frame, ratio, time);
      ctx.restore();

      ctx.save();
      ctx.font = "700 260px " + FONT_LYRIC;
      ctx.fillStyle = color;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(spec.zh, cx, 465, 8800);
      ctx.restore();
      return;
    }

    ctx.save();
    ctx.font = "700 325px " + FONT_LYRIC;
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(spec.zh, cx, 280, 8800);
    ctx.restore();
  }

  function drawLines(ctx, ctrans, lines) {
    ctx.save();
    ctx.textBaseline = "alphabetic";
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      var weight = ln.weight || "600";
      var family = ln.font || (ln.serif ? FONT_NEWSPAPER : FONT_LYRIC);
      ctx.font = weight + " " + ln.size + "px " + family;
      ctx.fillStyle = applyColor(ctrans, ln.color);
      ctx.textAlign = ln.align || "left";
      if (ln.maxWidth) {
        ctx.fillText(ln.text, ln.x, ln.y, ln.maxWidth);
      } else {
        ctx.fillText(ln.text, ln.x, ln.y);
      }
    }
    ctx.restore();
  }

  function drawVertical(ctx, ctrans, spec) {
    ctx.save();
    var weight = spec.weight || "600";
    var family = spec.font || (spec.serif ? FONT_NEWSPAPER : FONT_LYRIC);
    ctx.font = weight + " " + spec.size + "px " + family;
    ctx.fillStyle = applyColor(ctrans, spec.color);
    ctx.textAlign = spec.align || "left";
    ctx.textBaseline = spec.baseline || "alphabetic";
    for (var i = 0; i < spec.chars.length; i++) {
      if (!spec.chars[i]) continue;
      ctx.fillText(spec.chars[i], spec.x, spec.ys[i]);
    }
    ctx.restore();
  }

  function overrideLyric(name, centerX, zh) {
    wrap(name, function (orig, ctx, ctrans, frame, ratio, time) {
      drawLyric(orig, ctx, ctrans, frame, ratio, time, { centerX: centerX, zh: zh });
    });
  }

  function overrideLines(name, lines) {
    wrap(name, function (_orig, ctx, ctrans) {
      drawLines(ctx, ctrans, lines);
    });
  }

  function overrideVertical(name, spec) {
    wrap(name, function (_orig, ctx, ctrans) {
      drawVertical(ctx, ctrans, spec);
    });
  }

  // ── 19 Bottom Lyrics (gentle rounded subtitle font) ──
  overrideLyric("text58",  1520, "仿佛能直达月球一般");
  overrideLyric("text89",  1140, "在绵延不绝的长队中");
  overrideLyric("text135", 1900, "无数患者慕名齐聚于此");
  overrideLyric("text213", 1140, "蓬莱的诊疗所");
  overrideLyric("text242", 1140, "人心本就捉摸不定");
  overrideLyric("text257",  950, "恋爱就像油腻食物");
  overrideLyric("text266", 2470, "不知不觉就变得三高发福");
  overrideLyric("text302", 1520, "心脏早已动脉硬化");
  overrideLyric("text319",  950, "相思病这种病啊");
  overrideLyric("text333", 2280, "无论哪个女孩都会痛苦不堪");
  overrideLyric("text347", 1900, "怀抱着仿佛要裂开的胸口");
  overrideLyric("text384", 1330, "我来给你开药哦");
  overrideLyric("text404", 2090, "珍藏的恋爱处方笺");
  overrideLyric("text430", 1520, "很快就会好起来的");
  overrideLyric("text444", 1860, "你的爱恋 请多保重");
  overrideLyric("text492",  950, "若是人人都会罹患的");
  overrideLyric("text497", 1140, "不治之症的话");
  overrideLyric("text512", 2850, "就只能与它相伴活下去了呀");
  overrideLyric("text530",  950, "药量管够直到永远");

  // ── Preloader (Frame 1) ──
  overrideLines("text14", [{ text: "高画质", x: 280, y: 240, size: 225, color: [112, 132, 159, 1], align: "center", weight: "700", font: FONT_LYRIC, maxWidth: 660 }]);
  overrideLines("text15", [{ text: "高画质", x: 280, y: 240, size: 225, color: [152, 167, 186, 1], align: "center", weight: "700", font: FONT_LYRIC, maxWidth: 660 }]);
  overrideLines("text18", [{ text: "中画质", x: 210, y: 240, size: 225, color: [112, 132, 159, 1], align: "center", weight: "700", font: FONT_LYRIC, maxWidth: 620 }]);
  overrideLines("text19", [{ text: "中画质", x: 210, y: 240, size: 225, color: [152, 167, 186, 1], align: "center", weight: "700", font: FONT_LYRIC, maxWidth: 620 }]);
  overrideLines("text22", [{ text: "低画质", x: 195, y: 240, size: 225, color: [112, 132, 159, 1], align: "center", weight: "700", font: FONT_LYRIC, maxWidth: 620 }]);
  overrideLines("text23", [{ text: "低画质", x: 195, y: 240, size: 225, color: [152, 167, 186, 1], align: "center", weight: "700", font: FONT_LYRIC, maxWidth: 620 }]);
  overrideLines("text28", [{ text: "加载中...", x: 840, y: 280, size: 265, color: [112, 132, 159, 1], align: "center", weight: "700", font: FONT_LYRIC, maxWidth: 1700 }]);
  overrideLines("text29", [{ text: "加载中...", x: 840, y: 280, size: 265, color: [152, 167, 186, 1], align: "center", weight: "700", font: FONT_LYRIC, maxWidth: 1700 }]);
  overrideLines("text31", [{ text: "播放", x: 330, y: 280, size: 285, color: [112, 132, 159, 1], align: "center", weight: "700", font: FONT_LYRIC, maxWidth: 720 }]);
  overrideLines("text32", [{ text: "播放", x: 330, y: 280, size: 285, color: [125, 147, 168, 1], align: "center", weight: "700", font: FONT_LYRIC, maxWidth: 720 }]);

  // ── Letty gag (Frames 772–823): 体验者 L.W小姐(18) — ALL 12 chars unified in Ming/Serif ──
  overrideLines("text283", [{ text: "体", x: 0, y: 280, size: 320, color: [35, 36, 41, 1], weight: "500", font: FONT_NEWSPAPER }]);
  overrideLines("text282", [{ text: "验", x: 0, y: 280, size: 320, color: [35, 36, 41, 1], weight: "500", font: FONT_NEWSPAPER }]);
  overrideLines("text281", [{ text: "者", x: 0, y: 280, size: 320, color: [35, 36, 41, 1], weight: "500", font: FONT_NEWSPAPER }]);
  overrideLines("text280", [{ text: "L",  x: 0, y: 200, size: 240, color: [35, 36, 41, 1], weight: "500", font: FONT_NEWSPAPER }]);
  overrideLines("text279", [{ text: ".",  x: 0, y: 200, size: 240, color: [35, 36, 41, 1], weight: "500", font: FONT_NEWSPAPER }]);
  overrideLines("text278", [{ text: "W",  x: 0, y: 200, size: 240, color: [35, 36, 41, 1], weight: "500", font: FONT_NEWSPAPER }]);
  overrideLines("text277", [{ text: "小", x: 0, y: 200, size: 240, color: [35, 36, 41, 1], weight: "500", font: FONT_NEWSPAPER }]);
  overrideLines("text276", [{ text: "姐", x: 0, y: 200, size: 240, color: [35, 36, 41, 1], weight: "500", font: FONT_NEWSPAPER }]);
  overrideLines("text275", [{ text: "(",  x: 0, y: 200, size: 240, color: [35, 36, 41, 1], weight: "500", font: FONT_NEWSPAPER }]);
  overrideLines("text274", [{ text: "1",  x: 0, y: 200, size: 240, color: [35, 36, 41, 1], weight: "500", font: FONT_NEWSPAPER }]);
  overrideLines("text273", [{ text: "8",  x: 0, y: 200, size: 240, color: [35, 36, 41, 1], weight: "500", font: FONT_NEWSPAPER }]);
  overrideLines("text272", [{ text: ")",  x: 0, y: 200, size: 240, color: [35, 36, 41, 1], weight: "500", font: FONT_NEWSPAPER }]);
  overrideVertical("text286", {
    chars: ["为", "什", "么", "是", "我", "…"],
    x: 23,
    ys: [150, 320, 490, 660, 830, 990],
    size: 165,
    color: [187, 189, 196, 1],
    align: "left",
    baseline: "alphabetic",
    font: FONT_POP,
    weight: "600"
  });

  // ── Symptoms (Frames 1051–1164): 症状 其之 ①②⑨④ — ALL 8 chars unified in upright bold sans ──
  overrideLines("text330", [{ text: "症", x: 0, y: 340, size: 400, color: [71, 72, 84, 1], font: FONT_BOLD, weight: "800" }]);
  overrideLines("text332", [{ text: "状", x: 0, y: 340, size: 400, color: [71, 72, 84, 1], font: FONT_BOLD, weight: "800" }]);
  overrideLines("text334", [{ text: "其", x: 0, y: 340, size: 400, color: [71, 72, 84, 1], font: FONT_BOLD, weight: "800" }]);
  overrideLines("text335", [{ text: "之", x: 0, y: 340, size: 400, color: [71, 72, 84, 1], font: FONT_BOLD, weight: "800" }]);
  overrideLines("text336", [{ text: "①", x: 0, y: 340, size: 400, color: [71, 72, 84, 1], font: FONT_BOLD, weight: "800" }]);
  overrideLines("text339", [{ text: "②", x: 0, y: 340, size: 400, color: [71, 72, 84, 1], font: FONT_BOLD, weight: "800" }]);
  overrideLines("text340", [{ text: "⑨", x: 0, y: 340, size: 400, color: [71, 72, 84, 1], font: FONT_BOLD, weight: "800" }]);
  overrideLines("text343", [{ text: "④", x: 0, y: 340, size: 400, color: [71, 72, 84, 1], font: FONT_BOLD, weight: "800" }]);

  // ── Street / Clinic / Medicine (Frames 1375–2034) ──
  overrideLines("text368", [
    { text: "好困…要死了", x: 0, y: 140, size: 165, color: [156, 157, 171, 1], font: FONT_POP, weight: "600" }
  ]);
  overrideLines("text371", [
    { text: "消灾解厄请找", x: 0, y: 140, size: 160, color: [156, 158, 167, 1], font: FONT_LYRIC, weight: "700", maxWidth: 1000 },
    { text: "博丽神社", x: 0, y: 420, size: 285, color: [172, 83, 90, 1], font: FONT_BRUSH, weight: "700", maxWidth: 1060 }
  ]);
  overrideLines("text376", [
    { text: "超好喝", x: 0, y: 240, size: 295, color: [255, 204, 51, 1], font: FONT_POP, weight: "700" },
    { text: "　　啤酒现售！", x: 0, y: 460, size: 165, color: [201, 103, 103, 1], font: FONT_POP, weight: "600" },
    { text: "荷取工厂", x: 0, y: 880, size: 430, color: [64, 87, 80, 1], font: FONT_BOLD, weight: "800", maxWidth: 1520 }
  ]);
  overrideLines("text381", [
    { text: "兜裆布就找这里！", x: 0, y: 160, size: 185, color: [201, 103, 103, 1], font: FONT_POP, weight: "700", maxWidth: 1200 }
  ]);
  overrideLines("text382", [
    { text: "香霖堂", x: 0, y: 300, size: 390, color: [62, 62, 74, 1], font: FONT_BRUSH, weight: "700" }
  ]);
  overrideLines("text383", [
    { text: "营业至晚9点", x: 0, y: 140, size: 165, color: [62, 62, 74, 1], font: FONT_LYRIC, weight: "700", maxWidth: 1020 }
  ]);
  overrideLines("text391", [
    { text: "处方笺", x: 0, y: 560, size: 650, color: [62, 62, 74, 1], font: FONT_NEWSPAPER, weight: "700" }
  ]);
  overrideLines("text394", [
    { text: "血管收缩剂", x: 0, y: 560, size: 640, color: [85, 85, 115, 1], font: FONT_BOLD, weight: "800" }
  ]);
  overrideLines("text395", [
    { text: "盐酸四氢唑啉", x: 0, y: 560, size: 640, color: [85, 85, 115, 1], font: FONT_BOLD, weight: "800", maxWidth: 5600 }
  ]);
  overrideLines("text397", [
    { text: "秘传外用药", x: 0, y: 220, size: 285, color: [186, 82, 82, 1], font: FONT_BRUSH, weight: "700" }
  ]);

  // ── Alice's Prescription Sheet (Frames 1545–1601) ──
  overrideLines("text413", [
    { text: "开具日期", x: 0, y: 180, size: 200, color: [0, 0, 0, 1], weight: "600", font: FONT_NEWSPAPER }
  ]);
  overrideVertical("text414", {
    chars: ["处", "方"],
    x: 0,
    ys: [180, 1620],
    size: 200,
    color: [0, 0, 0, 1],
    font: FONT_NEWSPAPER,
    weight: "600"
  });
  overrideVertical("text415", {
    chars: ["患", "者"],
    x: 0,
    ys: [180, 900],
    size: 200,
    color: [0, 0, 0, 1],
    font: FONT_NEWSPAPER,
    weight: "600"
  });
  overrideLines("text417", [
    { text: "爱丽丝·玛格特罗依德", x: 0, y: 240, size: 260, color: [62, 62, 74, 1], weight: "600", font: FONT_NEWSPAPER, maxWidth: 2300 }
  ]);
  overrideLines("text419", [
    { text: "因魔理沙引起的疾患", x: 0, y: 240, size: 270, color: [0, 0, 51, 1], weight: "600", font: FONT_NEWSPAPER },
    { text: "以及动脉硬化", x: 0, y: 520, size: 270, color: [0, 0, 51, 1], weight: "600", font: FONT_NEWSPAPER },
    { text: "处置：异丙苯过氧化氢", x: 0, y: 1080, size: 270, color: [0, 0, 51, 1], weight: "600", font: FONT_NEWSPAPER, maxWidth: 4900 }
  ]);
  overrideLines("text420", [
    { text: "医师　八意永琳", x: 0, y: 240, size: 280, color: [0, 0, 51, 1], weight: "600", font: FONT_NEWSPAPER }
  ]);
  overrideLines("text422", [
    { text: "魔法使", x: 0, y: 240, size: 280, color: [0, 0, 51, 1], weight: "600", font: FONT_NEWSPAPER }
  ]);
  overrideLines("text423", [
    { text: "姓名", x: 0, y: 240, size: 280, color: [0, 0, 51, 1], weight: "600", font: FONT_NEWSPAPER }
  ]);
  overrideLines("text424", [
    { text: "种族", x: 0, y: 240, size: 280, color: [0, 0, 51, 1], weight: "600", font: FONT_NEWSPAPER }
  ]);

  // ── Patchouli / Reitaisai (Frames 2197–2617) ──
  overrideLines("text477", [
    { text: "东方", x: 0, y: 1280, size: 1580, color: [255, 255, 255, 0.353], font: FONT_BRUSH, weight: "700" },
    { text: "风神", x: 0, y: 2780, size: 1580, color: [255, 255, 255, 0.353], font: FONT_BRUSH, weight: "700" },
    { text: "录", x: 0, y: 4280, size: 1580, color: [255, 255, 255, 0.353], font: FONT_BRUSH, weight: "700" }
  ]);
  overrideLines("text480", [
    { text: "满身疮痍", x: 0, y: 1280, size: 1620, color: [237, 222, 228, 1], font: FONT_BRUSH, weight: "700", maxWidth: 6000 }
  ]);
  overrideLines("text490", [
    { text: "博丽神社例", x: 0, y: 240, size: 280, color: [62, 62, 74, 1], font: FONT_NEWSPAPER, weight: "600" },
    { text: "　　邀请函", x: 0, y: 520, size: 280, color: [62, 62, 74, 1], font: FONT_NEWSPAPER, weight: "600" }
  ]);
  overrideLines("text515", [
    { text: "博丽神社例大祭", x: 0, y: 240, size: 280, color: [94, 68, 69, 1], font: FONT_NEWSPAPER, weight: "600", maxWidth: 1960 },
    { text: "　邀请函", x: 0, y: 520, size: 280, color: [94, 68, 69, 1], font: FONT_NEWSPAPER, weight: "600" }
  ]);
  overrideLines("text517", [
    { text: "处方笺", x: 0, y: 240, size: 280, color: [62, 62, 74, 1], font: FONT_NEWSPAPER, weight: "600" }
  ]);

  // ── Bunbunmaru Newspaper Ads & Masthead (Frames 2618–2795) ──
  overrideLines("text525", [
    { text: "文文速报　5月号", x: 0, y: 145, size: 185, color: [62, 62, 74, 1], font: FONT_BRUSH, weight: "700" }
  ]);
  overrideLines("text527", [
    { text: "【广告】", x: 0, y: 140, size: 160, color: [62, 62, 74, 1], font: FONT_NEWSPAPER, weight: "700" },
    { text: "遭遇诈骗请拨", x: 0, y: 340, size: 160, color: [62, 62, 74, 1], font: FONT_NEWSPAPER, weight: "600", maxWidth: 960 },
    { text: "110报警！！", x: 0, y: 540, size: 160, color: [62, 62, 74, 1], font: FONT_NEWSPAPER, weight: "600", maxWidth: 960 }
  ]);
  overrideLines("text528", [
    { text: "【广告】", x: 0, y: 140, size: 160, color: [62, 62, 74, 1], font: FONT_NEWSPAPER, weight: "700" },
    { text: "立刻就能见面！", x: 0, y: 340, size: 160, color: [62, 62, 74, 1], font: FONT_NEWSPAPER, weight: "600", maxWidth: 1220 }
  ]);
  overrideLines("text529", [
    { text: "【广告】", x: 0, y: 140, size: 160, color: [62, 62, 74, 1], font: FONT_NEWSPAPER, weight: "700" },
    { text: "什么都能包办！", x: 0, y: 340, size: 160, color: [62, 62, 74, 1], font: FONT_NEWSPAPER, weight: "600", maxWidth: 1220 },
    { text: "境界商事", x: 0, y: 540, size: 165, color: [62, 62, 74, 1], font: FONT_BRUSH, weight: "700" }
  ]);

  // ── End Screen Buttons (Frames 2729–2795) ──
  overrideLines("text625", [
    { text: "前往特设页面", x: 1380, y: 380, size: 440, color: [255, 255, 255, 1], align: "center", font: FONT_LYRIC, weight: "700", maxWidth: 2760 }
  ]);
  overrideLines("text629", [
    { text: "重播", x: 920, y: 380, size: 440, color: [255, 255, 255, 1], align: "center", font: FONT_LYRIC, weight: "700", maxWidth: 1840 }
  ]);

  // ── Vector Geometry Helpers ──
  var ZP = window.EirinClinicZhPaths || null;

  function fillPathData(ctx, ctrans, pathData, rgba) {
    ctx.fillStyle = applyColor(ctrans, rgba);
    drawPath(ctx, pathData, false);
    ctx.fill("evenodd");
  }

  function strokePathData(ctx, ctrans, pathData, rgba, lineWidth, cap, join) {
    ctx.save();
    ctx.strokeStyle = applyColor(ctrans, rgba);
    ctx.lineWidth = lineWidth;
    ctx.lineCap = cap || "round";
    ctx.lineJoin = join || "round";
    drawPath(ctx, pathData, true, "NORMAL");
    ctx.restore();
  }

  function drawStickerChar(ctx, ctrans, ch, x, y, size, fillRgba, whiteRgba, borderRgba, shadowRgba, strokeW, fontFamily, weight, rot) {
    ctx.save();
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    ctx.font = (weight || "900") + " " + size + "px " + (fontFamily || FONT_LOGO);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.miterLimit = 2;

    if (shadowRgba) {
      ctx.save();
      ctx.translate(size * 0.055, size * 0.065);
      ctx.strokeStyle = applyColor(ctrans, shadowRgba);
      ctx.fillStyle = applyColor(ctrans, shadowRgba);
      ctx.lineWidth = strokeW;
      ctx.strokeText(ch, 0, 0);
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    }
    if (borderRgba) {
      ctx.strokeStyle = applyColor(ctrans, borderRgba);
      ctx.lineWidth = strokeW + size * 0.045;
      ctx.strokeText(ch, 0, 0);
    }
    if (whiteRgba) {
      ctx.strokeStyle = applyColor(ctrans, whiteRgba);
      ctx.lineWidth = strokeW;
      ctx.strokeText(ch, 0, 0);
    }
    ctx.fillStyle = applyColor(ctrans, fillRgba);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  }

  function drawNewspaperColumn(ctx, ctrans, text, x, y, charStep, size, rgba, rot, fontFamily) {
    ctx.save();
    ctx.font = "600 " + size + "px " + (fontFamily || FONT_NEWSPAPER);
    ctx.fillStyle = applyColor(ctrans, rgba);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    var chars = Array.from(text);
    for (var i = 0; i < chars.length; i++) {
      ctx.save();
      ctx.translate(x, y + i * charStep);
      if (rot) ctx.rotate(rot);
      ctx.fillText(chars[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawTextAlongPoints(ctx, ctrans, text, startX, startY, endX, endY, size, rgba, angle, fontFamily, weight, maxW) {
    ctx.save();
    ctx.translate((startX + endX) * 0.5, (startY + endY) * 0.5);
    ctx.rotate(angle);
    ctx.font = (weight || "800") + " " + size + "px " + (fontFamily || FONT_BRUSH);
    ctx.fillStyle = applyColor(ctrans, rgba);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (maxW) {
      ctx.fillText(text, 0, 0, maxW);
    } else {
      ctx.fillText(text, 0, 0);
    }
    ctx.restore();
  }

  // ── Item 1: 原作 上海爱丽丝幻乐团 (Frames 21–123, ALL 10 chars unified in FONT_POP!) ──
  function drawPopOutlinedChar(ctx, ctrans, ch, x, y, size, fillRgba, strokeW) {
    ctx.save();
    ctx.font = "700 " + size + "px " + FONT_POP;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.strokeStyle = applyColor(ctrans, [255, 255, 255, 1]);
    ctx.lineWidth = strokeW;
    ctx.strokeText(ch, x, y);
    ctx.fillStyle = applyColor(ctrans, fillRgba);
    ctx.fillText(ch, x, y);
    ctx.restore();
  }

  // Guard shared shape62 (原作 on <=123, 原曲 on 229..320)
  wrap("shape62", function (orig, ctx, ctrans, frame, ratio, time) {
    if (currentRenderFrame > 123) return orig(ctx, ctrans, frame, ratio, time);
    drawPopOutlinedChar(ctx, ctrans, "原", 0, 0, 440, [52, 63, 75, 1], 78);
  });
  wrap("shape64", function (_orig, ctx, ctrans) {
    drawPopOutlinedChar(ctx, ctrans, "作", 0, 0, 440, [85, 101, 125, 1], 78);
  });

  var zhouPairs = [
    ["shape65", "text67", "上", [85, 101, 125, 1], false],
    ["shape68", "text69", "海", [52, 63, 75, 1],   false],
    ["shape70", "text71", "爱", [85, 101, 125, 1], false],
    ["shape72", "text73", "丽", [52, 63, 75, 1],   false],
    ["shape76", "text77", "丝", [85, 101, 125, 1], false],
    ["shape78", "text79", "幻", [52, 63, 75, 1],   true],  // shared with 千年幻想郷 at 229..320
    ["shape80", "text81", "乐", [85, 101, 125, 1], false],
    ["shape82", "text83", "团", [52, 63, 75, 1],   false]
  ];
  for (var zi = 0; zi < zhouPairs.length; zi++) {
    (function (shapeName, textName, ch, fillRgba, guardFrame123) {
      wrap(shapeName, function (orig, ctx, ctrans, frame, ratio, time) {
        if (guardFrame123 && currentRenderFrame > 123) return orig(ctx, ctrans, frame, ratio, time);
        ctx.save();
        ctx.font = "700 440px " + FONT_POP;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.strokeStyle = applyColor(ctrans, [255, 255, 255, 1]);
        ctx.fillStyle = applyColor(ctrans, [255, 255, 255, 1]);
        ctx.lineWidth = 78;
        ctx.strokeText(ch, 0, 0);
        ctx.fillText(ch, 0, 0);
        ctx.restore();
      });
      wrap(textName, function (orig, ctx, ctrans, frame, ratio, time) {
        if (guardFrame123 && currentRenderFrame > 123) return orig(ctx, ctrans, frame, ratio, time);
        ctx.save();
        ctx.font = "700 440px " + FONT_POP;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = applyColor(ctrans, fillRgba);
        ctx.fillText(ch, 300, 300);
        ctx.restore();
      });
    })(zhouPairs[zi][0], zhouPairs[zi][1], zhouPairs[zi][2], zhouPairs[zi][3], zhouPairs[zi][4]);
  }

  // ── Item 2: Logo 大排长龙的 / 永琳的恋爱诊所 (Frames 332–453, FONT_LOGO + exact uniform spacing) ──
  wrap("shape212", function (_orig, ctx, ctrans) {
    var topChars = [
      { ch: "大", x: -1760, y: -30, rot: -0.06, color: [116, 135, 158, 1] },
      { ch: "排", x: -880,  y: -5,  rot:  0.04, color: [154, 105, 123, 1] },
      { ch: "长", x: 0,     y: -25, rot: -0.03, color: [116, 135, 158, 1] },
      { ch: "龙", x: 880,   y:  10, rot:  0.05, color: [154, 105, 123, 1] },
      { ch: "的", x: 1760,  y: -20, rot: -0.04, color: [116, 135, 158, 1] }
    ];
    for (var i = 0; i < topChars.length; i++) {
      var c = topChars[i];
      drawStickerChar(
        ctx, ctrans, c.ch, c.x, c.y, 780,
        c.color, [251, 253, 253, 1], [109, 113, 120, 1], [0, 0, 0, 0.39],
        130, FONT_LOGO, "700", c.rot
      );
    }
  });

  // Exact local X offsets yielding uniform 52px stage intervals (84,136,188,240,292,344,396)
  var logoBottom = [
    ["shape214", "永", [122, 82, 95, 1],  -0.06, 1070,  35, -30],
    ["shape215", "琳", [85, 101, 125, 1],  0.04, 1050, 298, -30],
    ["shape216", "的", [122, 82, 95, 1],  -0.04, 1030, 416, -30],
    ["shape217", "恋", [85, 101, 125, 1],  0.05, 1060, 603, -30],
    ["shape218", "爱", [122, 82, 95, 1],  -0.05, 1060, 486, -30],
    ["shape219", "诊", [85, 101, 125, 1],  0.04, 1060, 214, -30],
    ["shape220", "所", [122, 82, 95, 1],  -0.05, 1050, -49, -30]
  ];
  for (var li = 0; li < logoBottom.length; li++) {
    (function (spec) {
      wrap(spec[0], function (_orig, ctx, ctrans) {
        drawStickerChar(
          ctx, ctrans, spec[1], spec[5], spec[6], spec[4],
          spec[2], [251, 253, 253, 1], [97, 99, 107, 1], [0, 0, 0, 0.39],
          155, FONT_LOGO, "700", spec[3]
        );
      });
    })(logoBottom[li]);
  }

  // ── Item 3: 高压高糖高脂 (Frames 774–823, FONT_IMPACT + level baseline + even spacing) ──
  var metaSpecs = [
    ["shape289", "高", -3000],
    ["shape290", "压", -1800],
    ["shape291", "高",  -600],
    ["shape292", "糖",   600],
    ["shape293", "高",  1800],
    ["shape294", "脂",  3000]
  ];
  for (var mi = 0; mi < metaSpecs.length; mi++) {
    (function (name, ch, cx) {
      wrap(name, function (_orig, ctx, ctrans) {
        ctx.save();
        ctx.translate(cx, 0);
        ctx.transform(1, 0, -0.04, 1, 0, 0);
        ctx.font = "700 1140px " + FONT_IMPACT;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.strokeStyle = applyColor(ctrans, [40, 106, 149, 1]);
        ctx.lineWidth = 130;
        ctx.strokeText(ch, 0, 0);
        var grd = ctx.createLinearGradient(0, -560, 0, 560);
        grd.addColorStop(0.0, applyColor(ctrans, [255, 255, 255, 1]));
        grd.addColorStop(1.0, applyColor(ctrans, [145, 176, 227, 1]));
        ctx.fillStyle = grd;
        ctx.fillText(ch, 0, 0);
        ctx.restore();
      });
    })(metaSpecs[mi][0], metaSpecs[mi][1], metaSpecs[mi][2]);
  }

  // ── Item 3b: 動脈硬化 → 动脉硬化 (Frames 881–939, crisp upright heavy FONT_BOLD) ──
  var arteryChars = [
    { ch: "动", x: -1830 },
    { ch: "脉", x:  -610 },
    { ch: "硬", x:   610 },
    { ch: "化", x:  1830 }
  ];
  wrap("shape307", function (_orig, ctx, ctrans) {
    ctx.save();
    ctx.font = "900 1140px " + FONT_BOLD;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.miterLimit = 2;
    // Offset drop shadow
    ctx.save();
    ctx.translate(95, 155);
    ctx.strokeStyle = applyColor(ctrans, [0, 0, 0, 0.32]);
    ctx.fillStyle = applyColor(ctrans, [0, 0, 0, 0.32]);
    ctx.lineWidth = 165;
    for (var i = 0; i < arteryChars.length; i++) {
      ctx.strokeText(arteryChars[i].ch, arteryChars[i].x, 10);
      ctx.fillText(arteryChars[i].ch, arteryChars[i].x, 10);
    }
    ctx.restore();
    // Thick charcoal outline
    ctx.strokeStyle = applyColor(ctrans, [62, 62, 74, 1]);
    ctx.fillStyle = applyColor(ctrans, [62, 62, 74, 1]);
    ctx.lineWidth = 165;
    for (var j = 0; j < arteryChars.length; j++) {
      ctx.strokeText(arteryChars[j].ch, arteryChars[j].x, 10);
      ctx.fillText(arteryChars[j].ch, arteryChars[j].x, 10);
    }
    ctx.restore();
  });
  wrap("shape308", function (_orig, ctx, ctrans) {
    ctx.save();
    ctx.font = "900 1140px " + FONT_BOLD;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = applyColor(ctrans, [219, 85, 102, 1]);
    for (var i = 0; i < arteryChars.length; i++) {
      ctx.fillText(arteryChars[i].ch, arteryChars[i].x, 10);
    }
    ctx.restore();
  });

  // ── Item 4: SICKNESS OF LOVE → 病名为爱 (Frames 943–1050, upright FONT_BOLD) ──
  wrap("shape315", function (orig, ctx, ctrans, frame, ratio, time) {
    if (!ZP || !ZP.shape315_heart) return orig(ctx, ctrans, frame, ratio, time);
    fillPathData(ctx, ctrans, ZP.shape315_heart, [162, 123, 166, 1]);
    ctx.save();
    ctx.font = "800 780px " + FONT_BOLD;
    ctx.fillStyle = applyColor(ctrans, [162, 123, 166, 1]);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("病名", 40, -290);
    ctx.fillText("为爱", 40,  510);
    ctx.restore();
  });

  // ── Item 6: ああああ → 啊啊啊啊 (Frames 1165–1287, FONT_POP manga SFX) ──
  wrap("shape346", function (_orig, ctx, ctrans) {
    var ahs = [
      { x: 48,   y: -135, size: 1760, rot: -0.06, lw: 165 },
      { x: 844,  y: 1680, size: 1210, rot:  0.04, lw: 125 },
      { x: 1624, y: 2733, size: 770,  rot: -0.04, lw: 90  },
      { x: 2317, y: 3340, size: 490,  rot:  0.05, lw: 62  }
    ];
    for (var i = 0; i < ahs.length; i++) {
      var a = ahs[i];
      ctx.save();
      ctx.translate(a.x, a.y);
      ctx.rotate(a.rot);
      ctx.font = "700 " + a.size + "px " + FONT_POP;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.strokeStyle = applyColor(ctrans, [118, 73, 73, 1]);
      ctx.lineWidth = a.lw;
      ctx.strokeText("啊", 0, 0);
      var grd = ctx.createLinearGradient(0, -a.size * 0.48, 0, a.size * 0.48);
      grd.addColorStop(0.0, applyColor(ctrans, [255, 255, 255, 1]));
      grd.addColorStop(1.0, applyColor(ctrans, [255, 158, 128, 1]));
      ctx.fillStyle = grd;
      ctx.fillText("啊", 0, 0);
      ctx.restore();
    }
  });

  // ── Item 7: Remilia holding newspaper (shape465, Frames 1936–2034) ──
  wrap("shape465", function (orig, ctx, ctrans, frame, ratio, time) {
    if (!ZP || !ZP.shape465) return orig(ctx, ctrans, frame, ratio, time);
    var d = ZP.shape465;
    fillPathData(ctx, ctrans, d.p1, [255, 255, 255, 1]);
    fillPathData(ctx, ctrans, d.p2, [255, 243, 225, 1]);
    fillPathData(ctx, ctrans, d.p3, [237, 184, 169, 1]);
    fillPathData(ctx, ctrans, d.p4, [202, 205, 208, 1]);
    strokePathData(ctx, ctrans, d.p5, [62, 62, 74, 1], 0.25);
    strokePathData(ctx, ctrans, d.p6, [56, 67, 84, 1], 0.25);

    fillPathData(ctx, ctrans, d.bannerLit, [62, 62, 74, 1]);
    fillPathData(ctx, ctrans, d.yukkuriLit, [56, 67, 84, 1]);
    fillPathData(ctx, ctrans, d.bannerShadow, [41, 43, 50, 1]);
    fillPathData(ctx, ctrans, d.yukkuriShadow, [41, 43, 50, 1]);
    strokePathData(ctx, ctrans, d.dividers, [56, 67, 84, 1], 0.25);
    fillPathData(ctx, ctrans, d.p11, [62, 62, 74, 1]);
    strokePathData(ctx, ctrans, d.p12, [62, 62, 74, 1], 0.25);

    var ang465 = 12.2 * Math.PI / 180;
    ctx.save();
    ctx.translate(1648, -5503);
    ctx.rotate(ang465);
    ctx.fillStyle = applyColor(ctrans, [62, 62, 74, 1]);
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    ctx.font = "700 350px " + FONT_BRUSH;
    ctx.fillText("文文新闻 5月号", -410, -90, 2150);
    ctx.font = "600 185px " + FONT_NEWSPAPER;
    ctx.textAlign = "right";
    ctx.fillText("2008年5月25日", 3150, -90, 1250);

    ctx.fillStyle = applyColor(ctrans, [255, 255, 255, 1]);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 385px " + FONT_BRUSH;
    ctx.fillText("博丽神社全员集合!!", 1360, 250, 3550);
    ctx.restore();

    ctx.save();
    ctx.translate(1820, -3150);
    ctx.rotate(ang465);
    ctx.font = "600 215px " + FONT_NEWSPAPER;
    ctx.fillStyle = applyColor(ctrans, [41, 43, 50, 1]);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("R.H小姐(17)", 0, 0, 1180);
    ctx.restore();

    var cols465 = [
      { text: "博丽神社例大祭",   x: 4370, y: -4240 },
      { text: "今年也要举办哦",   x: 4050, y: -4310 },
      { text: "不分种族",         x: 3730, y: -4380 },
      { text: "大家快集合！",     x: 3410, y: -4450 },
      { text: "请慢慢油库里吧！", x: 3090, y: -4520 }
    ];
    for (var ci = 0; ci < cols465.length; ci++) {
      drawNewspaperColumn(ctx, ctrans, cols465[ci].text, cols465[ci].x, cols465[ci].y, 240, 215, [62, 62, 74, 1], 0, FONT_NEWSPAPER);
    }
  });

  // ── Item 8: Close-up folded newspaper (shape473, Frames 2035–2265) ──
  wrap("shape473", function (orig, ctx, ctrans, frame, ratio, time) {
    if (!ZP || !ZP.shape473) return orig(ctx, ctrans, frame, ratio, time);
    var d = ZP.shape473;
    fillPathData(ctx, ctrans, d.shadow, [0, 0, 0, 0.2]);
    fillPathData(ctx, ctrans, d.border, [62, 62, 74, 1]);
    fillPathData(ctx, ctrans, d.paperTop, [236, 233, 230, 1]);
    fillPathData(ctx, ctrans, d.paperFold, [215, 209, 202, 1]);
    strokePathData(ctx, ctrans, d.outline, [62, 62, 74, 1], 0.25);
    fillPathData(ctx, ctrans, d.banner, [62, 62, 74, 1]);
    fillPathData(ctx, ctrans, d.yukkuri, [56, 67, 84, 1]);
    strokePathData(ctx, ctrans, d.dividers, [56, 67, 84, 1], 0.25);

    var ang473 = -29 * Math.PI / 180;
    ctx.save();
    ctx.translate(-520, -1080);
    ctx.rotate(ang473);
    ctx.fillStyle = applyColor(ctrans, [62, 62, 74, 1]);
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    ctx.font = "700 185px " + FONT_BRUSH;
    ctx.fillText("文文新闻 5月号", -875, -65, 920);
    ctx.font = "600 96px " + FONT_NEWSPAPER;
    ctx.textAlign = "right";
    ctx.fillText("2008年5月25日", 850, -68, 630);

    ctx.fillStyle = applyColor(ctrans, [255, 255, 255, 1]);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 205px " + FONT_BRUSH;
    ctx.fillText("博丽神社全员集合!!", -35, 115, 1720);
    ctx.restore();

    ctx.save();
    ctx.translate(-350, 170);
    ctx.rotate(ang473);
    ctx.font = "600 135px " + FONT_NEWSPAPER;
    ctx.fillStyle = applyColor(ctrans, [62, 62, 74, 1]);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("R.H小姐(17)", 0, 0, 740);
    ctx.restore();

    var cols473 = [
      { text: "博丽神社例大祭",   u: 0.87, startV: 0.08, stepV: 0.125 },
      { text: "今年也要举办哦",   u: 0.69, startV: 0.08, stepV: 0.125 },
      { text: "不分种族",         u: 0.51, startV: 0.08, stepV: 0.125 },
      { text: "大家快集合！",     u: 0.33, startV: 0.08, stepV: 0.125 },
      { text: "请慢慢油库里吧！", u: 0.15, startV: 0.08, stepV: 0.118 }
    ];
    function evalQuad(p0, p1, p2, t) {
      var mt = 1 - t;
      return [
        mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0],
        mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1]
      ];
    }
    ctx.save();
    ctx.font = "600 112px " + FONT_NEWSPAPER;
    ctx.fillStyle = applyColor(ctrans, [62, 62, 74, 1]);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (var k = 0; k < cols473.length; k++) {
      var col = cols473[k];
      var chars = Array.from(col.text);
      for (var j = 0; j < chars.length; j++) {
        var t = Math.min(0.95, col.startV + col.stepV * j);
        var L = t < 0.5
          ? evalQuad([-306, -848], [60, -700], [310, -240], t * 2)
          : evalQuad([310, -240], [305, 220], [360, 740], (t - 0.5) * 2);
        var R = t < 0.5
          ? evalQuad([373, -1252], [720, -1080], [920, -750], t * 2)
          : evalQuad([920, -750], [1080, -450], [1230, -130], (t - 0.5) * 2);
        var px = L[0] + (R[0] - L[0]) * col.u;
        var py = L[1] + (R[1] - L[1]) * col.u;
        var ang = Math.atan2(R[1] - L[1], R[0] - L[0]);
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(ang);
        ctx.fillText(chars[j], 0, 0);
        ctx.restore();
      }
    }
    ctx.restore();
  });

  // ── Item 9: Full front-page newspaper (shape526, Frames 2618–2795) ──
  wrap("shape526", function (orig, ctx, ctrans, frame, ratio, time) {
    if (!ZP || !ZP.shape526) return orig(ctx, ctrans, frame, ratio, time);
    var d = ZP.shape526;
    fillPathData(ctx, ctrans, d.date, [62, 62, 74, 1]);
    fillPathData(ctx, ctrans, d.yukkuri, [56, 67, 84, 1]);
    strokePathData(ctx, ctrans, d.dividers, [56, 67, 84, 1], 0.05);
    fillPathData(ctx, ctrans, d.banner, [62, 62, 74, 1]);

    drawTextAlongPoints(ctx, ctrans, "博丽神社全员集合!!", -733, -1763, -392, -1756, 35, [255, 255, 255, 1], 1.17 * Math.PI / 180, FONT_BRUSH, "700", 322);

    ctx.save();
    ctx.font = "600 17.5px " + FONT_NEWSPAPER;
    ctx.fillStyle = applyColor(ctrans, [56, 67, 84, 1]);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("R.H小姐(17)", -686, -1596, 102);
    ctx.restore();

    var cols526 = [
      { text: "博丽神社例大祭",   x: -502, y: -1711 },
      { text: "今年也要举办哦",   x: -526, y: -1711 },
      { text: "不分种族",         x: -550, y: -1711 },
      { text: "大家快集合！",     x: -574, y: -1711 },
      { text: "请慢慢油库里吧！", x: -598, y: -1711 }
    ];
    for (var n = 0; n < cols526.length; n++) {
      drawNewspaperColumn(ctx, ctrans, cols526[n].text, cols526[n].x, cols526[n].y, 20.5, 18, [56, 67, 84, 1], 0, FONT_NEWSPAPER);
    }
  });

  // ── Item 10: Outdoor clinic signboard (shape137, shape523, shape3, FONT_IMPACT) ──
  function drawCourtyardSignZh(ctx, ctrans) {
    ctx.save();
    ctx.transform(1, -0.5186, 0, 1, -3831, 663);

    var x = 2, y = -275, w = 1932, h = 1094, r = 108;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.clip();

    // 1. Top header: 永远亭 (keep ambulance & cross at u >= 1335 intact)
    ctx.fillStyle = applyColor(ctrans, [153, 158, 166, 1]);
    ctx.fillRect(4, -245, 705, 244);
    ctx.save();
    ctx.translate(335, -108);
    ctx.transform(1, 0, -0.16, 1, 0, 0);
    ctx.font = "800 205px " + FONT_BOLD;
    ctx.fillStyle = applyColor(ctrans, [56, 67, 84, 1]);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("永远亭", 0, 0, 620);
    ctx.restore();

    // 2. Dark navy stripe: 永琳诊疗所
    ctx.fillStyle = applyColor(ctrans, [56, 67, 84, 1]);
    ctx.fillRect(4, 3, 1928, 375);
    ctx.save();
    ctx.translate(975, 195);
    ctx.font = "900 325px " + FONT_BOLD;
    ctx.fillStyle = applyColor(ctrans, [224, 227, 235, 1]);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    var signChars = ["永", "琳", "诊", "疗", "所"];
    for (var si = 0; si < signChars.length; si++) {
      ctx.fillText(signChars[si], (si - 2) * 345, 0);
    }
    ctx.restore();

    // 3. Lower grey panel: 假日 (keep TEL & 平日 & times intact)
    ctx.fillStyle = applyColor(ctrans, [153, 158, 166, 1]);
    ctx.fillRect(10, 652, 185, 128);
    ctx.font = "700 112px " + FONT_BOLD;
    ctx.fillStyle = applyColor(ctrans, [74, 87, 111, 1]);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("假日", 18, 718, 168);

    ctx.restore();
  }

  wrap("shape137", function (orig, ctx, ctrans, frame, ratio, time) {
    orig(ctx, ctrans, frame, ratio, time);
    drawCourtyardSignZh(ctx, ctrans);
  });

  wrap("shape523", function (orig, ctx, ctrans, frame, ratio, time) {
    orig(ctx, ctrans, frame, ratio, time);
    drawCourtyardSignZh(ctx, ctrans);
  });

  // Preloader background signboard (Frame 1, straight-on)
  wrap("shape3", function (orig, ctx, ctrans, frame, ratio, time) {
    if (!ZP || !ZP.shape3) return orig(ctx, ctrans, frame, ratio, time);
    var d = ZP.shape3;
    ctx.save();
    strokePathData(ctx, ctrans, d.frame, [56, 67, 84, 1], 1.5);
    fillPathData(ctx, ctrans, d.ambulance, [56, 67, 84, 1]);
    fillPathData(ctx, ctrans, d.hours, [74, 87, 111, 1]);
    fillPathData(ctx, ctrans, d.moon, [56, 67, 84, 1]);

    // 1. Top header: 永远亭
    ctx.save();
    ctx.translate(-1790, -1180);
    ctx.transform(1, 0, -0.16, 1, 0, 0);
    ctx.font = "800 560px " + FONT_BOLD;
    ctx.fillStyle = applyColor(ctrans, [56, 67, 84, 1]);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("永远亭", 0, 0, 1860);
    ctx.restore();

    // 2. Dark navy stripe: 永琳诊疗所
    ctx.fillStyle = applyColor(ctrans, [56, 67, 84, 1]);
    ctx.fillRect(-2996, -801, 5993, 1120);
    ctx.save();
    ctx.translate(0, -230);
    ctx.font = "900 880px " + FONT_BOLD;
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    var pChars = ["永", "琳", "诊", "疗", "所"];
    for (var pi = 0; pi < pChars.length; pi++) {
      ctx.fillText(pChars[pi], (pi - 2) * 1080, 0);
    }
    ctx.restore();

    // 3. Lower panel: 假日
    ctx.font = "700 285px " + FONT_BOLD;
    ctx.fillStyle = applyColor(ctrans, [74, 87, 111, 1]);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("假日", -2780, 1375, 490);

    ctx.restore();
  });

  window.EirinClinicI18n = {
    getMode: getMode,
    setMode: setMode,
    overriddenCount: Object.keys(originals).length
  };
})();
