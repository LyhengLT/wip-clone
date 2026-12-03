export function renderStreaks(streaks) {
    var container = document.getElementById("streaks-container");
    var html = "";

    for (var i = 0; i < streaks.length; i++) {
        var s = streaks[i];

        var proBadge = s.pro ? '<span class="lh-pro-badge">PRO</span>' : "";

        html +=
            '<div class="lh-streak-item">' +
                '<a href="#" class="lh-streak-link"></a>' +
                '<img src="' + s.avatar + '" class="lh-streak-avatar" alt="">' +
                '<div class="lh-streak-info">' +
                    '<span class="lh-streak-name">' + s.name + '</span>' +
                    proBadge +
                '</div>' +
                '<span class="lh-streak-count">' + s.count + '</span>' +
            '</div>';
    }

    container.innerHTML = html;
}