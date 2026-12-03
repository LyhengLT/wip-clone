// Get current page
const page = document.body.dataset.page;

// Main function
async function init() {

    console.log("Current page:", page);

    // Index page
    if (page === "index") {
        const [posts, projects, streaks] = await Promise.all([
            fetch("/wip-clone/data/index/posts.json").then(r => r.json()),
            fetch("/wip-clone/data/index/projects.json").then(r => r.json()),
            fetch("/wip-clone/data/index/streaks.json").then(r => r.json())
        ]);

        const { renderPosts } = await import("./index/posts.js");
        const { renderProjects } = await import("./index/projects.js");
        const { renderStreaks } = await import("./index/streaks.js");
        const { initEvents } = await import("./events.js");

        renderPosts(posts);
        renderProjects(projects);
        renderStreaks(streaks);
        initEvents();
    }

    // wbp page
    else if (page === "wbp") {
        const { initEvents } = await import("./events.js");
        initEvents();
    }

    // News page
    else if (page === "news") {
        const [news, helpful, topics] = await Promise.all([
            fetch("/wip-clone/data/news/news.json").then(r => r.json()),
            fetch("/wip-clone/data/news/helpful.json").then(r => r.json()),
            fetch("/wip-clone/data/news/topics.json").then(r => r.json())
        ]);

        const { renderNews, renderHelpful, renderTopics } = await import("./news/news.js");
        const { initEvents } = await import("./events.js");

        renderNews(news);
        renderHelpful(helpful);
        renderTopics(topics);
        initEvents();
    }

    // Unanswer page
    else if (page === "unanswer") {
        const [unanswer, helpful, topics] = await Promise.all([
            fetch("/wip-clone/data/unanswer/unanswer.json").then(r => r.json()),
            fetch("/wip-clone/data/news/helpful.json").then(r => r.json()),
            fetch("/wip-clone/data/news/topics.json").then(r => r.json())
        ]);

        const { renderNews, renderHelpful, renderTopics } = await import("./news/news.js");
        const { initEvents } = await import("./events.js");

        renderNews(unanswer, "unanswer-container");
        renderHelpful(helpful);
        renderTopics(topics);
        initEvents();
    }

    // Popular page
    else if (page === "popular") {
        const [popular, helpful, topics] = await Promise.all([
            fetch("/wip-clone/data/popular/popular.json").then(r => r.json()),
            fetch("/wip-clone/data/news/helpful.json").then(r => r.json()),
            fetch("/wip-clone/data/news/topics.json").then(r => r.json())
        ]);

        const { renderNews, renderHelpful, renderTopics } = await import("./news/news.js");
        const { initEvents } = await import("./events.js");

        renderNews(popular, "popular-container");
        renderHelpful(helpful);
        renderTopics(topics);
        initEvents();
    }

    // Upgarde page
    else if (page === "upgrade") {
        const [cards, members] = await Promise.all([
            fetch("/wip-clone/data/upgrade/upgrade.json").then(r => r.json()),
            fetch("/wip-clone/data/upgrade/members.json").then(r => r.json())
        ]);

        const { renderUpgrade, renderMembers } = await import("./upgrade/upgrade.js");
        const { initEvents } = await import("./events.js");

        renderUpgrade(cards);
        renderMembers(members);
        initEvents();
    }

    // More page
    else if (page === "more") {
        const { initEvents } = await import("./events.js");
        initEvents();
    }

    // Search page
    else if (page === "search") {
        const [posts, operators] = await Promise.all([
            fetch("/wip-clone/data/search/search.json").then(r => r.json()),
            fetch("/wip-clone/data/search/operators.json").then(r => r.json())
        ]);

        const { renderSearch, renderOperators } = await import("./search/search.js");
        const { initEvents } = await import("./events.js");

        renderSearch(posts);
        renderOperators(operators);
        initEvents();
    }

    // Projects page
    else if (page === "projects") {
        const [projects, operators] = await Promise.all([
            fetch("/wip-clone/data/projects/projects.json").then(r => r.json()),
            fetch("/wip-clone/data/search/operators.json").then(r => r.json())
        ]);

        const { renderProjects } = await import("./projects/projects.js");
        const { renderOperators } = await import("./search/search.js");
        const { initEvents } = await import("./events.js");

        renderProjects(projects);
        renderOperators(operators);
        initEvents();
    }

    // Users page
    else if (page === "users") {
        const operators = await fetch("/wip-clone/data/search/operators.json").then(r => r.json());
        const { renderOperators } = await import("./search/search.js");
        const { initEvents } = await import("./events.js");
        renderOperators(operators);
        initEvents();
    }

    // Post page
    else if (page === "post") {
        const [posts, operators] = await Promise.all([
            fetch("/wip-clone/data/post/post.json").then(r => r.json()),
            fetch("/wip-clone/data/search/operators.json").then(r => r.json())
        ]);

        const { renderNews } = await import("./news/news.js");
        const { renderOperators } = await import("./search/search.js");
        const { initEvents } = await import("./events.js");

        renderNews(posts, "post-container");
        renderOperators(operators);
        initEvents();
    }

    // Newest page
    else if (page === "newest") {
        const [groups, topics] = await Promise.all([
            fetch("/wip-clone/data/newest/newest.json").then(r => r.json()),
            fetch("/wip-clone/data/newest/topics.json").then(r => r.json())
        ]);

        const { renderNewest } = await import("./newest/newest.js");
        const { renderTopics } = await import("./news/news.js");
        const { initEvents } = await import("./events.js");

        renderNewest(groups);
        renderTopics(topics);
        initEvents();
    }

    // Active page
    else if (page === "active") {
        const [groups, topics] = await Promise.all([
            fetch("/wip-clone/data/newest/newest.json").then(r => r.json()),
            fetch("/wip-clone/data/newest/topics.json").then(r => r.json())
        ]);

        const { renderNewest } = await import("./newest/newest.js");
        const { renderTopics } = await import("./news/news.js");
        const { initEvents } = await import("./events.js");

        renderNewest(groups);
        renderTopics(topics);
        initEvents();
    }

    // Launched pages
    else if (page === "launched") {
        const [groups, topics] = await Promise.all([
            fetch("/wip-clone/data/launched/launched.json").then(r => r.json()),
            fetch("/wip-clone/data/newest/topics.json").then(r => r.json())
        ]);

        const { renderNewest } = await import("./newest/newest.js");
        const { renderTopics } = await import("./news/news.js");
        const { initEvents } = await import("./events.js");

        renderNewest(groups);
        renderTopics(topics);
        initEvents();
    }

    // Default
    else {
        console.warn("No matching page:", page);
    }
}

// Start app
init();