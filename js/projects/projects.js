export function renderProjects(projects) {
    var container = document.getElementById("projects-container");
    var html = "";

    for (var i = 0; i < projects.length; i++) {
        var p = projects[i];

        var logoHtml = p.logo.type === "img"
            ? '<img src="' + p.logo.src + '" alt="' + p.logo.alt + '" class="lh-project-logo">'
            : '<div class="lh-project-logo lh-project-logo--emoji">' + p.logo.value + '</div>';

        var launchHtml = p.footer.launch ? '<span class="lh-project-launch-badge">🚀 LAUNCH</span>' : "";
        var avatarHtml = p.footer.avatar ? '<img src="' + p.footer.avatar + '" alt="" class="lh-project-avatar">' : "";
        var emojiHtml  = p.footer.emoji  ? '<div class="lh-project lh-project-logo--emoiji">' + p.footer.emoji + '</div>' : "";

        html +=
            '<div class="lh-project-card lh-project-card--' + p.theme + '">' +
                '<a href="#" class="lh-project-body">' +
                    '<div class="lh-project-info">' +
                        '<span class="lh-project-title">' + p.title + '</span>' +
                        '<span class="lh-project-desc">' + p.desc + '</span>' +
                    '</div>' +
                    logoHtml +
                '</a>' +
                '<div class="lh-project-footer">' +
                    launchHtml +
                    avatarHtml +
                    emojiHtml +
                    '<a href="#" class="lh-project-handle">' + p.footer.handle + '</a>' +
                '</div>' +
            '</div>';
    }

    container.innerHTML = html;
}