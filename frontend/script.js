async function fetchProjects() {

  try {

    const response =
      await fetch("http://localhost:5000/api/projects");

    const projects = await response.json();

    const projectList =
      document.getElementById("project-list");

    projectList.innerHTML = "";

    projects.forEach(project => {

      projectList.innerHTML += `

        <div class="project-card">

          <h3>${project.title}</h3>

          <p>${project.description}</p>

          <p>${project.technologies}</p>

          <a href="${project.github}" target="_blank">
            GitHub
          </a>

        </div>

      `;
    });

  } catch (error) {

    console.log("Error:", error);

  }

}

fetchProjects();