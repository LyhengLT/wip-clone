export function renderUpgrade(cards) {
    var container = document.getElementById("upgrade-container");
    var html = "";

    for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        html +=
            '<div class="upgrade-card">' +
                '<div>' +
                    '<div class="upgrade-card-title">' + c.icon + ' ' + c.title + '</div>' +
                    '<div class="upgrade-card-desc">' + c.desc + '</div>' +
                '</div>' +
            '</div>';
    }

    container.innerHTML = html;
}

export function renderMembers(members) {
    var container = document.getElementById("members-container");
    var html = "";

    for (var i = 0; i < members.length; i++) {
        html +=
            '<a href="#" class="pro-avatar-link">' +
                '<img src="' + members[i] + '" alt="" class="pro-avatar-img">' +
            '</a>';
    }

    container.innerHTML = html;
}