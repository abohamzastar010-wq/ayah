(function(){
  var N = 19;
  for (var k = 1; k <= N; k++) document.write('<scr' + 'ipt src="q' + k + '.js"></scr' + 'ipt>');
  document.write('<scr' + 'ipt>(function(){var out=[],idx={};(window.QURAN_PARTS||[]).forEach(function(p){p.forEach(function(s){if(idx[s.n]){idx[s.n].ayat=idx[s.n].ayat.concat(s.ayat);}else{idx[s.n]=s;out.push(s);}});});out.sort(function(a,b){return a.n-b.n;});window.QURAN=out;})()</scr' + 'ipt>');
})();
