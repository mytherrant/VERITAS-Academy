/* Fichier GÉNÉRÉ par tools/build_apprendre_payant.cjs. Charge les leçons de la classe affichée. */
(function(){var D={"1re A":"9ea1eb14","2nde C":"326ac9c9","1re C":"f6d1e651","1re D":"e4b420ad","3e":"b1d664fd","Tle A":"0700dba4","Tle C":"77ea79b9","Tle D":"da508dc8"},q=new URLSearchParams(location.search),c=q.get("c"),i=q.get("id")||"",m=/^(3e|2nde-[ac]|1re-[acd]|tle-[acd])-/.exec(i);
if(m&&!c){c=m[1].replace(/^(2nde|1re|tle)-(.)/,function(x,a,b){return (a==="tle"?"Tle":a)+" "+b.toUpperCase()})}
if(!c){try{c=JSON.parse(localStorage.getItem("vrt_app_classe")||"null")}catch(e){}}
if(!c&&!i)c="3e";
if(c&&D[c])document.write('<script src="apercus-'+c.toLowerCase().replace(/\s+/g,"-")+'.js?v='+D[c]+'"><\/script>');})();
