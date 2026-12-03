export function renderProjects(projects) {
  var container = document.getElementById("projects-container");
  var html = "";

  for (var i = 0; i < projects.length; i++) {
    var p = projects[i];

    html +=
      '<a href="' + p.url + '" class="lh-project-item">' +
        '<img src="' + p.avatar + '" alt="project" class="lh-project-avatar">' +
        '<div class="lh-project-info">' +
          '<span class="lh-project-name">' + p.name + "</span>" +
          '<span class="lh-project-desc">' + p.desc + "</span>" +
        "</div>" +
      "</a>";
  }

  container.innerHTML = html;
}