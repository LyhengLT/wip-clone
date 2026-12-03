export function renderSearch(posts) {
    var container = document.getElementById("search-container");
    var html = "";

    for (var i = 0; i < posts.length; i++) {
        var p = posts[i];

        var badgesHtml = "";
        for (var b = 0; b < p.badges.length; b++) {
            badgesHtml += '<span class="lh-avatar-tooltip-badge">' + p.badges[b] + '</span>';
        }

        var linksHtml = "";
        if (p.links && p.links.length > 0) {
            linksHtml += '<div class="lh-avatar-tooltip-links">';
            for (var l = 0; l < p.links.length; l++) {
                linksHtml += '<a href="#">' + p.links[l] + '</a>';
            }
            if (p.more) linksHtml += '<span class="lh-avatar-tooltip-more">' + p.more + '</span>';
            linksHtml += '</div>';
        }

        var proBadge = p.pro ? '<span class="lh-pro-badge">PRO</span>' : "";

        var mentionHtml = "";
        if (p.mention) {
            mentionHtml =
                '<span class="lh-mention-wrap">' +
                    '<a class="lh-mention" href="#">' + p.mention.tag + '</a>' +
                    '<span class="lh-mention-tooltip">' +
                        '<span class="lh-mention-tooltip-header">' +
                            '<img class="lh-mention-tooltip-logo" src="' + p.mention.logo + '" alt="">' +
                            '<button class="lh-mention-tooltip-follow">Follow</button>' +
                        '</span>' +
                        '<span class="lh-mention-tooltip-name">' + p.mention.name + '</span>' +
                        '<span class="lh-mention-tooltip-handle">' + p.mention.handle + '</span>' +
                        '<span class="lh-mention-tooltip-desc">' + p.mention.desc + '</span>' +
                    '</span>' +
                '</span>';
        }

        var repliesHtml = "";
        if (p.replies && p.replies.length > 0) {
            repliesHtml += '<div class="lh-reply-avatars">';
            for (var r = 0; r < p.replies.length; r++) {
                var rep = p.replies[r];
                var repBadges = "";
                for (var rb = 0; rb < rep.badges.length; rb++) {
                    repBadges += '<span class="lh-avatar-tooltip-badge">' + rep.badges[rb] + '</span>';
                }
                repliesHtml +=
                    '<a href="#" class="lh-reply-avatar-link">' +
                        '<img src="' + rep.avatar + '" alt="" class="lh-reply-avatar">' +
                        '<div class="lh-reply-avatar-tooltip">' +
                            '<div class="lh-avatar-tooltip-header">' +
                                '<img src="' + rep.avatar + '" alt="" class="lh-avatar-tooltip-img">' +
                                '<button class="lh-avatar-tooltip-follow">Follow</button>' +
                            '</div>' +
                            '<span class="lh-avatar-tooltip-name">' + rep.name + '</span>' +
                            '<span class="lh-avatar-tooltip-handle">' + rep.handle + '</span>' +
                            '<span class="lh-avatar-tooltip-bio">' + rep.bio + '</span>' +
                            '<div class="lh-avatar-tooltip-badges">' + repBadges + '</div>' +
                        '</div>' +
                    '</a>';
            }
            repliesHtml += '</div>';
        }

        var embedHtml = p.embed ? '<div class="lh-post-embed"><img src="' + p.embed + '" alt="" class="lh-embed-img"></div>' : '<div></div>';

        html +=
            '<div class="lh-post-card">' +
                '<button class="lh-menu-btn">' +
                    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor">' +
                        '<path d="M2 8a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM6.5 8a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM12.5 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"></path>' +
                    '</svg>' +
                '</button>' +
                '<div class="lh-post-header">' +
                    '<div class="lh-post-avatar-wrap">' +
                        '<img src="' + p.avatar + '" alt="avatar" class="lh-post-avatar">' +
                        '<div class="lh-avatar-tooltip">' +
                            '<div class="lh-avatar-tooltip-header">' +
                                '<img src="' + p.avatar + '" alt="" class="lh-avatar-tooltip-img">' +
                                '<button class="lh-avatar-tooltip-follow">Follow</button>' +
                            '</div>' +
                            '<span class="lh-avatar-tooltip-name">' + p.name + '</span>' +
                            '<span class="lh-avatar-tooltip-handle">' + p.handle + '</span>' +
                            '<span class="lh-avatar-tooltip-bio">' + p.bio + '</span>' +
                            linksHtml +
                            '<div class="lh-avatar-tooltip-badges">' + badgesHtml + '</div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="lh-post-user">' +
                        '<div class="lh-post-name-wrapper">' +
                            '<a href="#" class="lh-post-name">' + p.name + '</a>' +
                            proBadge +
                        '</div>' +
                        '<div class="lh-post-handle"><a href="#">' + p.handle + '</a></div>' +
                    '</div>' +
                    '<div class="lh-post-content">' +
                        '<span class="lh-post-check">' +
                            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clip-rule="evenodd"/></svg>' +
                        '</span>' +
                        '<span class="lh-post-text">' + p.text + mentionHtml + '</span>' +
                    '</div>' +
                    embedHtml +
                    '<div class="lh-post-footer">' +
                        '<label class="lh-like-btn">' +
                            '<input type="checkbox" class="lh-like-input">' +
                            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path d="m9.653 16.915-.005-.003-.019-.01a20.759 20.759 0 0 1-1.162-.682 22.045 22.045 0 0 1-2.582-1.9C4.045 12.733 2 10.352 2 7.5a4.5 4.5 0 0 1 8-2.828A4.5 4.5 0 0 1 18 7.5c0 2.852-2.044 5.233-3.885 6.82a22.049 22.049 0 0 1-3.744 2.582l-.019.01-.005.003h-.002a.739.739 0 0 1-.69.001l-.002-.001Z"></path></svg>' +
                            '<span class="lh-like-count">' + p.likes + '</span>' +
                        '</label>' +
                        repliesHtml +
                        '<button class="lh-reply-btn">Reply</button>' +
                        '<a href="#" class="lh-post-time">' + p.time + '</a>' +
                    '</div>' +
                '</div>' +
            '</div>';
    }

    container.innerHTML = html;
}

export function renderOperators(operators) {
    var container = document.getElementById("operators-container");
    var html = "";

    for (var i = 0; i < operators.length; i++) {
        var op = operators[i];
        html +=
            '<div class="lh-operator-item">' +
                '<code class="lh-operator-code">' + op.code + '</code>' +
                '<span class="lh-operator-desc">' + op.desc + '</span>' +
            '</div>';
    }

    container.innerHTML = html;
}