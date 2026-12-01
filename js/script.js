
document.addEventListener("DOMContentLoaded", function ()
{


    const loginForm = document.getElementById("loginForm");

    if (loginForm)
    {
        loginForm.addEventListener("submit", function (event)
        {
            event.preventDefault();

            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value;

            if (email === "" || password === "")
            {
                alert("Please fill in all login fields.");
                return;
            }

            alert("Login form validated! Account authentication is not connected yet.");
        });
    }


    const registerForm = document.getElementById("registerForm");

    if (registerForm)
    {
        registerForm.addEventListener("submit", function (event)
        {
            event.preventDefault();

            const name = document.getElementById("registerName").value.trim();
            const username = document.getElementById("registerUsername").value.trim();
            const email = document.getElementById("registerEmail").value.trim();
            const password = document.getElementById("registerPassword").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            if (!name || !username || !email || !password || !confirmPassword)
            {
                alert("Please complete all registration fields.");
                return;
            }

            if (username.length < 3)
            {
                alert("Username must contain at least 3 characters.");
                return;
            }

            if (password.length < 8)
            {
                alert("Password must contain at least 8 characters.");
                return;
            }

            if (password !== confirmPassword)
            {
                alert("Passwords do not match!");
                return;
            }

            alert("Registration form validated! Account creation is not connected yet.");
        });
    }


    const authorForm = document.getElementById("authorForm");

    if (authorForm)
    {
        authorForm.addEventListener("submit", function (event)
        {
            event.preventDefault();

            const name = document.getElementById("authorName").value.trim();
            const email = document.getElementById("authorEmail").value.trim();
            const penName = document.getElementById("penName").value.trim();
            const genre = document.getElementById("authorGenre").value;
            const biography = document.getElementById("authorBio").value.trim();
            const storyTitle = document.getElementById("storyTitle").value.trim();
            const storyDescription = document.getElementById("storyDescription").value.trim();
            const agreement = document.getElementById("authorAgreement").checked;
            const message = document.getElementById("authorMessage");

            if (!name || !email || !penName || !genre ||
                !biography || !storyTitle || !storyDescription)
            {
                message.textContent = "Please complete all required fields.";
                return;
            }

            if (penName.length < 3)
            {
                message.textContent = "Pen name must contain at least 3 characters.";
                return;
            }

            if (biography.length < 20)
            {
                message.textContent = "Your biography must contain at least 20 characters.";
                return;
            }

            if (storyDescription.length < 30)
            {
                message.textContent = "Your story description must contain at least 30 characters.";
                return;
            }

            if (!agreement)
            {
                message.textContent = "Please accept the author agreement.";
                return;
            }

            message.textContent =
                "Your application form is valid! Online submission is not connected yet.";
        });
    }

});


// Prototype membership only. Not a payment or security system.
document.addEventListener("DOMContentLoaded", function () {
    const activate = document.getElementById("activateMembership");
    const reset = document.getElementById("resetMembership");
    const status = document.getElementById("membershipStatus");
    const notice = document.getElementById("membershipNotice");
    if (!activate || !reset || !status) return;
    const update = () => {
        const active = localStorage.getItem("astereads_demo_membership") === "active";
        status.textContent = active ? "Demo membership active. You can now open novels in this browser." : "No active demo membership.";
        activate.disabled = active;
    };
    if (new URLSearchParams(location.search).has("locked")) {
        notice.textContent = "A membership is required before opening a novel.";
    }
    activate.addEventListener("click", () => {
        localStorage.setItem("astereads_demo_membership", "active");
        update();
    });
    reset.addEventListener("click", () => {
        localStorage.removeItem("astereads_demo_membership");
        update();
    });
    update();
});


// Demo-only navigation gate for all three novels.
document.addEventListener("DOMContentLoaded", function () {
    const novelFiles = new Set(["novel1.html", "novel2.html", "novel3.html"]);
    document.addEventListener("click", function (event) {
        const link = event.target.closest("a[href]");
        if (!link) return;
        const filename = new URL(link.href, location.href).pathname.split("/").pop().toLowerCase();
        if (novelFiles.has(filename) && localStorage.getItem("astereads_demo_membership") !== "active") {
            event.preventDefault();
            location.href = "membership.html?locked=1";
        }
    });
});
