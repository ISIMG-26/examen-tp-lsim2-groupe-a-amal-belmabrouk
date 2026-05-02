                                   🛍️ La Maison de Melis - Projet E-commerce

 📌 Description
Ce projet est une application web e-commerce développée en PHP, MySQL, HTML, CSS et JavaScript.

Il permet de :
- Afficher des produits
- Ajouter des produits au panier
- Gérer le panier dynamiquement (AJAX)
- Rechercher des produits en temps réel
- Se connecter et s’inscrire
- Passer une commande

---

⚙️ Technologies utilisées
- PHP (MVC)
- MySQL
- HTML5 / CSS3
- Bootstrap 5
- JavaScript (DOM + AJAX)

---

 📁 Structure du projet
- app/ → Controllers, Models, Views
- public/ → CSS, JS, images
- config/ → database
- index.php → Routeur principal

maison-melis/
│── index.php
│── README.md
│
│── api/
│       ├── search.php
├── app/
│   ├── controllers/
│   │   ├── HomeController.php
│   │   ├── AdminController.php
│   │   ├── index.php
│   │   ├── OrderController.php
│   │   ├── ProductController.php
│   │   ├── CartController.php
│   │   └── AuthController.php
│   │
│   ├── models/
│   │   ├── Admin.php
│   │   ├── Product.php
│   │   ├── Cart.php
│   │   └── User.php
│   │
│   └── views/
│           ├── admin/  
│           │         └──  add_product.php
│           │              Dashboard.php
│           │              edit_product.php
│           │              login.php
│           │              products.php
│           │
│           ├── home/ 
│           │         └──   index.php
│           ├── orders/  
│           │         └── checkout.php
│           ├── layouts/
│           │         └── footer.php
│           │               header.php
│           ├── products/
│          │           └──index.php
│           ├── cart/
│           │          └──index.php
│           └── auth/
│                   └──login.php
│
└── public/
│    ├── css/style.css
│    ├── js/script.js
│    └── images/  : bracelet , chemise  , col , collier , hero 
│
│
└── config/ database
│
│
└──README.md
---

🧠 Fonctionnalités principales
✔ Recherche AJAX des produits  
✔ Ajout panier sans rechargement  
✔ Suppression panier AJAX  
✔ Authentification utilisateur  
✔ Gestion des produits (CRUD)  

---

👨‍💻 Auteurs
Amal Belmabrouk

---

🚀 Lancement du projet
1. Importer la base de données MySQL
2. Lancer XAMPP / WAMP
3. Accéder à :
     http://localhost/maison-melis/
     http://localhost/phpmyadmin/index.php?route=/database/structure&db=melis_shop