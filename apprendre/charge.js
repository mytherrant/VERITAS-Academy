/* Fichier GÉNÉRÉ par tools/build_apprendre_payant.cjs. Charge les leçons de la classe affichée. */
(function(){var D={"1re A":"4cab03cd","2nde C":"326ac9c9","1re C":"89595756","1re D":"9b171143","3e":"9a6c3c1c","Tle A":"bf301030","Tle C":"a7fbf8bb","Tle D":"4173a5fe"},q=new URLSearchParams(location.search),c=q.get("c"),i=q.get("id")||"",m=/^(3e|2nde-[ac]|1re-[acd]|tle-[acd])-/.exec(i);
if(m&&!c){c=m[1].replace(/^(2nde|1re|tle)-(.)/,function(x,a,b){return (a==="tle"?"Tle":a)+" "+b.toUpperCase()})}
if(!c){try{c=JSON.parse(localStorage.getItem("vrt_app_classe")||"null")}catch(e){}}
if(!c&&!i)c="3e";
if(c&&D[c])document.write('<script src="apercus-'+c.toLowerCase().replace(/\s+/g,"-")+'.js?v='+D[c]+'"><\/script>');})();
