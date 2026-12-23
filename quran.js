(function(){
  var f = ["q1.js", "q2.js", "q3.js", "q4.js", "q5.js", "q6.js", "q7.js", "q8.js", "q9.js", "q10.js", "q11.js", "q12.js", "q13.js", "q14b.js", "q15.js", "q16.js", "q17.js", "q18.js", "q19.js"];
  for (var k = 0; k < f.length; k++) document.write('<scr' + 'ipt src="' + f[k] + '"></scr' + 'ipt>');
  document.write('<scr' + 'ipt>(function(){var out=[],idx={};(window.QURAN_PARTS||[]).forEach(function(p){p.forEach(function(s){if(idx[s.n]){idx[s.n].ayat=idx[s.n].ayat.concat(s.ayat);}else{idx[s.n]=s;out.push(s);}});});out.sort(function(a,b){return a.n-b.n;});window.QURAN=out;})()</scr' + 'ipt>');
})();
