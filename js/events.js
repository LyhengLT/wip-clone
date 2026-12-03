export function initEvents() {

    var popUp = document.querySelector(".pop-up");
    var closeBtn = document.querySelector(".close-btn");

    function showPopup() {
        if (!popUp) return;
        popUp.style.display = "block";
    }

    function hidePopup() {
        if (!popUp) return;
        popUp.style.display = "none";
    }

    // Auto-show on page load only on pages that have a popup
    window.addEventListener("load", showPopup);

    // Close on X button
    if (closeBtn) {
        closeBtn.addEventListener("click", hidePopup);
    }

    // Close on clicking outside the pop-up container
    document.addEventListener("click", function (e) {
        if (!popUp) return;
        var isVisible = popUp.style.display === "block" || getComputedStyle(popUp).display === "block";
        if (!isVisible) return;
        if (!e.target.closest(".pop-up-container")) {
            hidePopup();
        }
    });

    // Nav active state (delegated)
    var cta = document.querySelector(".cta");
    if (cta) {
        cta.addEventListener("click", function (e) {
            var link = e.target.closest(".nav-item a");
            if (!link) return;

            var href = link.getAttribute("href");
            if (href === "#") e.preventDefault();

            document.querySelectorAll(".nav-item a").forEach(function (l) {
                l.removeAttribute("data-current-page");
            });
            link.setAttribute("data-current-page", "");
        });
    }

    // Menu btn toggle dropdown inside same .lh-menu-wrap
    document.addEventListener("click", function (e) {
        var btn = e.target.closest(".lh-menu-btn");

        if (btn) {
            var wrap = btn.closest(".lh-menu-wrap");
            var dropdown = wrap.querySelector(".lh-menu-dropdown");

            // Close all other open dropdowns first
            document.querySelectorAll(".lh-menu-dropdown").forEach(function (d) {
                if (d !== dropdown) d.style.display = "none";
            });

            // Toggle this one
            dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
            return;
        }

        // Click on a menu item close all dropdowns
        if (e.target.closest(".lh-menu-item")) {
            document.querySelectorAll(".lh-menu-dropdown").forEach(function (d) {
                d.style.display = "none";
            });
            return;
        }

        // Outside click close all dropdowns
        if (!e.target.closest(".lh-menu-wrap")) {
            document.querySelectorAll(".lh-menu-dropdown").forEach(function (d) {
                d.style.display = "none";
            });
        }
    });

    // Like button toggle (delegated)
    document.addEventListener("change", function (e) {
        if (e.target.classList.contains("lh-like-input")) {
            var countEl = e.target.closest(".lh-like-btn").querySelector(".lh-like-count");
            if (countEl) {
                countEl.classList.toggle("liked", e.target.checked);
            }
        }
    });

    // Reply button (delegated)
    document.addEventListener("click", function (e) {
        if (e.target.classList.contains("lh-reply-btn")) {
            console.log("Reply clicked on post");
        }
    });
}