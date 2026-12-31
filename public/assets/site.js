// AMS website – script dùng chung (không inline để áp dụng CSP chặt)
(function () {
  var hd = document.getElementById('hd');
  var mb = document.querySelector('#hd .mb');
  if (hd && mb) {
    mb.addEventListener('click', function () { hd.classList.toggle('o'); });
  }
  document.querySelectorAll('nav a').forEach(function (a) {
    a.addEventListener('click', function () { if (hd) hd.classList.remove('o'); });
  });
  // Form Liên hệ: mở ứng dụng email, không gửi dữ liệu lên máy chủ
  var cf = document.getElementById('cf');
  if (cf) {
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      location.href = 'mailto:info@ams.net.vn?subject=' + encodeURIComponent(f.s.value) +
        '&body=' + encodeURIComponent(f.m.value + '\n\n' + f.n.value + ' <' + f.e.value + '>');
    });
  }
})();
