// Fucntion to display newest project on the page
export function renderNewest(groups) {
    var container = document.getElementById("newest-container");
    var html = "";
    for (var i = 0; i < groups.length; i++) {
        var group = groups[i];
        html += '<div class="lh-date-divider">' + group.date + '</div>';
        for (var j = 0; j < group.cards.length; j++) {
            var p = group.cards[j];
            var logoHtml = p.logo.type === "img"
                ? '<img src="' + p.logo.src + '" alt="' + p.logo.alt + '" class="lh-project-logo">'
                : '<div class="lh-project-logo lh-project-logo--emoji">' + p.logo.value + '</div>';
            var launchHtml = p.footer.launch ? '<span class="lh-project-launch-badge">🚀 LAUNCH</span>' : "";
            var avatarHtml = p.footer.avatar ? '<img src="' + p.footer.avatar + '" alt="" class="lh-project-avatar">' : "";
            var emojiHtml = p.footer.emoji ? '<div class="lh-project lh-project-logo--emoiji">' + p.footer.emoji + '</div>' : "";
            html += '<div class="lh-project-card lh-project-card--' + p.theme + '">' +
                '<a href="#" class="lh-project-body">' +
                '<div class="lh-project-info">' +
                '<span class="lh-project-title">' + p.title + '</span>' +
                '<span class="lh-project-desc">' + p.desc + '</span>' +
                '</div>' +
                logoHtml +
                '</a>' +
                '<div class="lh-project-footer">' + launchHtml + avatarHtml + emojiHtml +
                '<a href="#" class="lh-project-handle">' + p.footer.handle + '</a>' +
                '</div>' +
                '</div>';
            if (j < group.cards.length - 1) html += '<div class="gap"></div>';
        }
    }
    container.innerHTML = html;
}