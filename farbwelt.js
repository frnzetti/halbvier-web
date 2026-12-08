// The app hands over its Farbwelt after „#“ (datenschutz/#farbwelt=wiese), which no server sees.
// The page takes it on and passes it to the links to its other pages; nothing is stored or sent.
var farbwelt = /farbwelt=([a-z]+)/.exec(location.hash)
if (farbwelt) {
  document.documentElement.dataset.farbwelt = farbwelt[1]
  addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[href$="/"]').forEach(function (link) {
      if (!/:/.test(link.getAttribute('href'))) link.hash = 'farbwelt=' + farbwelt[1]
    })
  })
}
