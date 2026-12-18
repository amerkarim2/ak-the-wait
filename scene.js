(function () {
  var W = 0, H = 0, SP = null, P = [], handA = 0;
  function init(S) {
    W = S.W; H = S.H; SP = AK.glow('rgba(208,196,255,1)', 30);
    P = [];
    for (var i = 0; i < 60; i++) P.push({ a: i / 60 * 6.2832, big: i % 5 === 0, ph: Math.random() * 6.3 });
  }
  function resize(w, h) { W = w; H = h; }
  function frame(c, S) {
    var t = S.t, p = S.p;
    var cx = W * .5, cy = H * .66, R = Math.min(W, H) * .24;
    var target = Math.PI * 2 * (p * .92);
    handA += (target - handA) * .04;
    c.globalCompositeOperation = 'lighter';
    for (var i = 0; i < P.length; i++) {
      var d = P[i];
      var rr = R * (d.big ? 1 : .94);
      var x = cx + Math.cos(d.a - Math.PI / 2) * rr, y = cy + Math.sin(d.a - Math.PI / 2) * rr;
      var passed = (d.a <= handA + .01) ? 1 : 0;
      c.globalAlpha = (d.big ? .5 : .28) + passed * .45 + .1 * Math.sin(t + d.ph);
      c.fillStyle = passed ? 'rgba(230,220,255,1)' : 'rgba(170,160,210,1)';
      var s = d.big ? 2.6 : 1.5;
      c.beginPath(); c.arc(x, y, s, 0, 6.2832); c.fill();
    }
    for (var k = 0; k < 26; k++) {
      var u = k / 26, rr2 = R * .08 + u * R * .82;
      var x2 = cx + Math.cos(handA - Math.PI / 2) * rr2, y2 = cy + Math.sin(handA - Math.PI / 2) * rr2;
      c.globalAlpha = .2 + u * .7;
      c.drawImage(SP, x2 - 12, y2 - 12, 24, 24);
    }
    c.globalAlpha = .9; c.fillStyle = '#efe8ff';
    c.beginPath(); c.arc(cx, cy, 2.2, 0, 6.2832); c.fill();
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  AK.start({ init: init, frame: frame, resize: resize });
  AK.sound('assets/amb.mp3');
})();
