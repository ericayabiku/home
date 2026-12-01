#target illustrator
(function(){
  var out=[];
  for (var i=0;i<app.textFonts.length;i++){var f=app.textFonts[i]; out.push(f.name+" | "+f.family+" | "+f.style);}
  out.push("--- user fonts dir");
  var dirs=[Folder("C:/Users/VIVOBOOK PRO/AppData/Local/Microsoft/Windows/Fonts"), Folder("C:/Windows/Fonts")];
  for (var d=0; d<dirs.length; d++){ var fs=dirs[d].getFiles(); if(!fs) continue; for (var j=0;j<fs.length;j++){ if(d==1 && !/press|consol|bebas|pixel|zero|squar|future|game|arcade|8bit|vcr|gang|bungee|kenney/i.test(fs[j].name)) continue; out.push(fs[j].fsName);} }
  var lf=new File("C:/Users/VIVOBOOK PRO/Documents/portfolioerica/home/images/antrosujo_logos/_fonts.txt");
  lf.encoding="UTF-8"; lf.open("w"); lf.write(out.join("\n")); lf.close();
  alert("fontes listadas: "+app.textFonts.length);
})();
