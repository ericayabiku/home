#target illustrator
(function(){
  var dst=new Folder("C:/Users/VIVOBOOK PRO/Documents/portfolioerica/home/images/antrosujo_logos/_fonts");
  if(!dst.exists) dst.create();
  var src=[Folder("C:/Users/VIVOBOOK PRO/AppData/Local/Microsoft/Windows/Fonts")];
  var n=0;
  var fs=src[0].getFiles();
  for(var j=0;j<fs.length;j++){ if(fs[j] instanceof File){ fs[j].copy(dst.fsName+"/"+decodeURI(fs[j].name)); n++; } }
  var extra=["C:/Windows/Fonts/PressStart2P-Regular.ttf","C:/Windows/Fonts/consolab.ttf"];
  for(var k=0;k<extra.length;k++){ var f=new File(extra[k]); if(f.exists){ f.copy(dst.fsName+"/"+f.name); n++; } }
  // Bebas Neue: procurar
  var all=Folder("C:/Windows/Fonts").getFiles("*ebas*");
  for(var b=0;b<all.length;b++){ all[b].copy(dst.fsName+"/"+all[b].name); n++; }
  alert("copiadas "+n);
})();
