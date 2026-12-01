// Exporta as logos AntroSujo como PNG transparente (cada prancheta) para a pasta do portfólio
#target illustrator
(function () {
  var home = Folder("~").fsName;
  var outRoot = new Folder("C:/Users/VIVOBOOK PRO/Documents/portfolioerica/home/images/antrosujo_logos");
  if (!outRoot.exists) outRoot.create();
  var log = [];
  var names = { "AntroSujo_Logos.ai": 1, "Logos_aberto.ai": 1 }; var seen=[];
  var roots = ["C:/Users/VIVOBOOK PRO", "D:/", "E:/"];
  var found = {};
  function walk(f, depth) {
    if (depth > 7) return;
    var items;
    try { items = f.getFiles(); } catch (e) { return; }
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (it instanceof Folder) {
        if (/node_modules|^AppData$|^\.|Auto-Save|Salvamento|rekordbox|VideoCopilot|Windows|Program Files/i.test(decodeURI(it.name))) continue;
        walk(it, depth + 1);
      } else {
        var n = decodeURI(it.name);
        if (/\.ai$/i.test(n) && /logo/i.test(n)) seen.push(it.fsName); if (names[n] && !found[n]) found[n] = it;
      }
    }
  }
  for (var r = 0; r < roots.length; r++) walk(new Folder(roots[r]), 0);

  for (var key in found) {
    var file = found[key];
    log.push("FOUND " + key + " -> " + file.fsName);
    var doc;
    try { doc = app.open(file); } catch (e) { log.push("  open fail " + e); continue; }
    var base = key.replace(/\.ai$/i, "").replace(/[^A-Za-z0-9_-]+/g, "_");
    var sub = new Folder(outRoot.fsName + "/" + base);
    if (!sub.exists) sub.create();
    for (var a = 0; a < doc.artboards.length; a++) {
      doc.artboards.setActiveArtboardIndex(a);
      var ab = doc.artboards[a];
      var r2 = ab.artboardRect;
      var w = r2[2] - r2[0];
      var scale = Math.min(800, Math.max(100, Math.round(2400 / w * 100)));
      var opts = new ExportOptionsPNG24();
      opts.artBoardClipping = true;
      opts.transparency = true;
      opts.antiAliasing = true;
      opts.horizontalScale = scale;
      opts.verticalScale = scale;
      var nm = ("0" + (a + 1)).slice(-2) + "_" + ab.name.replace(/[^A-Za-z0-9_-]+/g, "_");
      var outF = new File(sub.fsName + "/" + nm + ".png");
      try { doc.exportFile(outF, ExportType.PNG24, opts); log.push("  " + nm + " " + Math.round(w) + "pt x" + scale + "%"); }
      catch (e) { log.push("  export fail " + nm + " " + e); }
    }
  }
  var lf = new File(outRoot.fsName + "/_log2.txt");
  lf.encoding = "UTF-8"; lf.open("w"); lf.write((log.join("\n") || "nada encontrado") + "\n--- todos .ai com logo:\n" + seen.join("\n")); lf.close();
  alert("Exportação concluída:\n" + (log.join("\n").substr(0, 1500) || "nada encontrado"));
})();
