function aff(id) {

    document.querySelectorAll("section").forEach(sec => {
        sec.style.display = "none";
    });

    let target = document.getElementById(id);

    if (target) {
        target.style.display = "block";
    }
}

document.addEventListener("DOMContentLoaded", function () {

    // ========================
    // SIDEBAR PANIER
    // ========================
    const cartIcon = document.getElementById("cart-icon");
    const cartSidebar = document.getElementById("cart-sidebar");
    const overlay = document.getElementById("overlay");
    const closeCart = document.getElementById("close-cart");

    if (cartIcon) {
        cartIcon.onclick = () => {
            cartSidebar.classList.add("active");
            overlay.classList.add("active");
        };
    }

    if (closeCart) {
        closeCart.onclick = () => {
            cartSidebar.classList.remove("active");
            overlay.classList.remove("active");
        };
    }

    if (overlay) {
        overlay.onclick = () => {
            cartSidebar.classList.remove("active");
            overlay.classList.remove("active");
        };
    }

    // ========================
    // VALIDATION LOGIN (JS)
    // ========================
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (e) {

            let email = document.getElementById("email").value.trim();
            let password = document.getElementById("password").value.trim();

            let emailError = document.getElementById("emailError");
            let passwordError = document.getElementById("passwordError");

            let valid = true;

            emailError.innerText = "";
            passwordError.innerText = "";

            if (email === "" || !email.includes("@")) {
                emailError.innerText = "Email invalide";
                valid = false;
            }

            if (password === "" || password.length < 4) {
                passwordError.innerText = "Mot de passe invalide";
                valid = false;
            }

            if (!valid) {
                e.preventDefault();
                return;
            }

            // ========================
            // AJAX LOGIN
            // ========================
            e.preventDefault();

            fetch("index.php?page=login_ajax&action=check", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: "email=" + email + "&password=" + password
            })

            .then(res => res.json())
            .then(data => {

                let msg = document.getElementById("loginMessage");

                if (data.success) {
                    msg.style.color = "green";
                    msg.innerText = data.message;

                    setTimeout(() => {
                        window.location.href = "index.php?page=home";
                    }, 1000);

                } else {
                    msg.style.color = "red";
                    msg.innerText = data.message;
                }

            });

        });
    }

    // ========================
    // RECHERCHE AJAX PRODUITS
    // ========================
    const input = document.getElementById("searchInput");

    if (input) {

        input.addEventListener("keyup", function () {

            let query = this.value.trim();

            fetch("app/api/search.php?q=" + encodeURIComponent(query))
                .then(res => res.json())
                .then(data => {

                    let container = document.getElementById("product-container");
                    container.innerHTML = "";

                    if (data.length === 0) {
                        container.innerHTML = "<p class='text-center'>Aucun produit trouvé</p>";
                        return;
                    }

                    data.forEach(p => {

                        container.innerHTML += `
                            <div class="col-md-4 product-card">

                                <div class="card h-100 shadow">

                                    <img src="public/images/${p.image}"
                                         class="card-img-top"
                                         style="height:300px; object-fit:cover;">

                                    <div class="card-body text-center">

                                        <h4>${p.name}</h4>
                                        <p>${p.description}</p>
                                        <h5 class="text-success">${p.price} DT</h5>

                                        <a href="#"
                                           class="btn btn-dark mt-2 add-to-cart"
                                           data-id="${p.id}">
                                           Ajouter au panier
                                        </a>

                                    </div>

                                </div>

                            </div>
                        `;
                    });

                    attachCartEvents();

                });

        });

    }

    // ========================
    // AJOUT PANIER AJAX
    // ========================
    function attachCartEvents() {

        document.querySelectorAll(".add-to-cart").forEach(btn => {

            btn.onclick = function (e) {

                e.preventDefault();

                let id = this.dataset.id;

                fetch("index.php?page=cart_ajax&action=add&id=" + id)
                .then(res => res.json())
                .then(data => {

                    if (data.success) {

                        let counter = document.querySelector(".cart-count");

                        if (counter) {
                            counter.innerText = data.count;
                        }

                        alert("Produit ajouté ✔");
                    }

                });

            };

        });
    }

    // ========================
    // SUPPRESSION PANIER AJAX
    // ========================
    function attachRemoveEvents() {

        document.querySelectorAll(".remove-item").forEach(btn => {

            btn.onclick = function (e) {

                e.preventDefault();

                let id = this.dataset.id;

                fetch("index.php?page=cart_ajax&action=remove&id=" + id)
                .then(res => res.json())
                .then(data => {

                    if (data.success) {

                        this.closest("tr").remove();

                        let counter = document.querySelector(".cart-count");

                        if (counter) {
                            counter.innerText = data.count;
                        }

                        alert("Produit supprimé ✔");
                    }

                });

            };

        });

    }

    // ACTIVER EVENTS
    attachCartEvents();
    attachRemoveEvents();

});