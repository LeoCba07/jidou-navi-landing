// Press something in the machine and it drops into the tray.
(function () {
    var tray = document.querySelector('.tray');
    var led = document.querySelector('.led');
    var items = Array.prototype.slice.call(document.querySelectorAll('.item'));
    var places = [40, 4, 74, 21, 57]; // left edge in the tray, in percent
    var count = 0;

    function drop(item) {
        var fallen = item.querySelector('img').cloneNode();
        fallen.alt = '';
        fallen.style.setProperty('--x', places[count++ % places.length] + '%');
        tray.appendChild(fallen);
        while (tray.children.length > places.length) tray.removeChild(tray.firstElementChild);
    }

    items.forEach(function (item) {
        item.addEventListener('click', function () {
            var pick = item.hasAttribute('data-any') ? items[Math.floor(Math.random() * (items.length - 1))] : item;
            drop(pick);
            led.removeAttribute('lang'); // it starts in Japanese
            led.textContent = pick.querySelector('span').textContent;
        });
    });

    // One falls by itself, to show that they do
    setTimeout(function () {
        if (!count) drop(items[2]);
    }, 1100);
})();
