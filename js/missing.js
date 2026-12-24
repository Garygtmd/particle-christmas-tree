(function () {
    var img = document.getElementById('guoguo');
    if (!img) return;

    var sit = 'cat-img/default.png';
    var blink = [
        ['cat-img/greet-start-low.png', 100],
        ['cat-img/greet-double-smalllift.png', 280],
        ['cat-img/greet-open-smalllift.png', 140],
        ['cat-img/greet-start-low.png', 180]
    ];

    blink.forEach(function (frame) {
        var preload = new Image();
        preload.src = frame[0];
    });

    function playBlink() {
        var i = 0;
        function next() {
            if (i >= blink.length) {
                img.src = sit;
                schedule();
                return;
            }
            img.src = blink[i][0];
            var wait = blink[i][1];
            i += 1;
            setTimeout(next, wait);
        }
        next();
    }

    function schedule() {
        var wait = 5000 + Math.floor(Math.random() * 3000);
        setTimeout(playBlink, wait);
    }

    schedule();
})();
