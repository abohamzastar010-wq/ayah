window.QURAN_READY = new Promise(function(resolve){
  var names = ["q1.js", "q2.js", "q3.js", "q4.js", "q5.js", "q6.js", "q7.js", "q8.js", "q9.js", "q10.js", "q11.js", "q12.js", "q13.js", "q14b.js", "q15.js", "q16.js", "q17.js", "q18.js", "q19.js"];
  var left = names.length;
  function done(){ if (--left === 0) resolve(assemble()); }
  function assemble(){
    var out = [], idx = {};
    (window.QURAN_PARTS || []).forEach(function(p){
      p.forEach(function(s){
        if (idx[s.n]) { idx[s.n].ayat = idx[s.n].ayat.concat(s.ayat); }
        else { idx[s.n] = s; out.push(s); }
      });
    });
    out.sort(function(a, b){ return a.n - b.n; });
    window.QURAN = out;
    return out;
  }
  names.forEach(function(n){
    var el = document.createElement('script');
    el.src = n; el.async = true;
    el.onload = done;
    el.onerror = function(){ if (window.console) console.warn('missing ' + n); done(); };
    document.head.appendChild(el);
  });
});
