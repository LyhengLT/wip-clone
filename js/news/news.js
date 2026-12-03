export function renderNews(posts, containerId) {
    var container = document.getElementById(containerId || "news-container");
    var html = "";

    for (var i = 0; i < posts.length; i++) {
        var p = posts[i];

        // badges
        var badgesHtml = "";
        for (var b = 0; b < p.badges.length; b++) {
            badgesHtml += '<span class="lh-avatar-tooltip-badge">' + p.badges[b] + '</span>';
        }

        // tooltip links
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

        // replies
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
            repliesHtml += '<span class="lh-reply-count">' + p.replies.length + ' replies</span>';
            repliesHtml += '</div>';
        }

        // badge class
        var badgeClass = p.badge === "MILESTONE" ? "lh-milestone-badge" : "lh-trend-badge";

        var footerHtml = (p.readPost || repliesHtml)
            ? '<div class="lh-post-footer-row">' +
                (p.readPost ? '<a href="#" class="lh-read-post-btn">Read post</a>' : "") +
                repliesHtml +
              '</div>'
            : "";

        html +=
            '<div class="lh-post-card">' +
                '<div class="lh-menu-wrap">' +
                    '<button class="lh-menu-btn">' +
                        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor">' +
                            '<path d="M2 8a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM6.5 8a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM12.5 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"></path>' +
                        '</svg>' +
                    '</button>' +
                '</div>' +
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
                        '<div class="lh-post-title-row">' +
                            '<span class="' + badgeClass + '">' + p.badge + '</span>' +
                            '<a href="#" class="lh-post-title">' + p.title + '</a>' +
                        '</div>' +
                        '<p class="lh-post-body">' + p.body + '</p>' +
                    '</div>' +
                    footerHtml +
                '</div>' +
            '</div>';
    }

    container.innerHTML = html;
}

export function renderHelpful(items) {
    var container = document.getElementById("helpful-container");
    var html = "";

    for (var i = 0; i < items.length; i++) {
        var h = items[i];
        html +=
            '<div class="lh-helpful-item">' +
                '<div class="lh-helpful-bar-wrap">' +
                    '<div class="lh-helpful-bar" style="width: ' + h.width + '%;"></div>' +
                    '<div class="lh-helpful-overlay">' +
                        '<img src="' + h.avatar + '" alt="" class="lh-helpful-avatar">' +
                        '<a href="#" class="lh-helpful-name">' + h.name + '</a>' +
                        '<div class="lh-helpful-count">' + h.count + ' 👏</div>' +
                    '</div>' +
                '</div>' +
            '</div>';
    }

    container.innerHTML = html;
}

export function renderTopics(topics) {
    var container = document.getElementById("topics-container");
    var html = "";

    for (var i = 0; i < topics.length; i++) {
        html += '<a href="#" class="lh-topic-tag">' + topics[i] + '</a>';
    }

    container.innerHTML = html;
}