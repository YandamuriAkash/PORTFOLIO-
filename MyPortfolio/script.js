document.getElementById("year").textContent = new Date().getFullYear();
      document
        .getElementById("menu")
        .addEventListener("click", () =>
          document.getElementById("navlinks").classList.toggle("show"),
        );
      document
        .querySelectorAll("#navlinks a")
        .forEach((link) =>
          link.addEventListener("click", () =>
            document.getElementById("navlinks").classList.remove("show"),
          ),
        );
