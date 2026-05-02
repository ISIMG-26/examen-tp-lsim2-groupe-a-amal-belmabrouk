<?php
session_start();

$page = isset($_GET['page']) ? $_GET['page'] : 'home';

switch($page){

    // ========================
    // HOME
    // ========================
    case 'home':
        require_once "app/controllers/HomeController.php";
        $controller = new HomeController();
        $controller->index();
        break;

    // ========================
    // PRODUCTS
    // ========================
    case 'products':
        require_once "app/controllers/ProductController.php";
        $controller = new ProductController();
        $controller->index();
        break;

    // ========================
    // CART NORMAL
    // ========================
    case 'cart':
        require_once "app/controllers/CartController.php";
        $controller = new CartController();

        if(isset($_GET['action']) && $_GET['action'] == 'add'){
            $controller->add();
        }
        elseif(isset($_GET['action']) && $_GET['action'] == 'delete'){
            $controller->delete();
        }
        else{
            $controller->index();
        }
        break;

    // ========================
    // ORDER
    // ========================
    case 'order':
        require_once "app/controllers/OrderController.php";
        $controller = new OrderController();

        if(isset($_GET['action']) && $_GET['action'] == 'store'){
            $controller->store();
        } else {
            $controller->checkout();
        }
        break;

    // ========================
    // LOGIN NORMAL
    // ========================
    case 'login':
        require_once "app/controllers/AuthController.php";
        $controller = new AuthController();

        if(isset($_GET['action']) && $_GET['action'] == 'check'){
            $controller->check();
        } else {
            $controller->login();
        }
        break;

    // ========================
    // LOGIN AJAX
    // ========================
    case 'login_ajax':
        require_once "app/controllers/AuthController.php";
        $controller = new AuthController();

        if(isset($_GET['action']) && $_GET['action'] == 'check'){
            $controller->checkAjax();
        }
        exit;

    // ========================
    // ADMIN
    // ========================
    case 'admin':
        require_once "app/controllers/AdminController.php";
        $controller = new AdminController();
        $controller->index();
        break;

    // ========================
    // PRODUCT ADMIN CRUD
    // ========================
    case 'product':
        require_once "app/controllers/AdminController.php";
        $controller = new AdminController();

        if(isset($_GET['action']) && $_GET['action']=='add'){
            $controller->add();
        }
        elseif(isset($_GET['action']) && $_GET['action']=='store'){
            $controller->store();
        }
        elseif(isset($_GET['action']) && $_GET['action']=='edit'){
            $controller->edit();
        }
        elseif(isset($_GET['action']) && $_GET['action']=='update'){
            $controller->update();
        }
        elseif(isset($_GET['action']) && $_GET['action']=='delete'){
            $controller->delete();
        }
        break;

    // ========================
    // CART AJAX (PROPRE)
    // ========================
    case 'cart_ajax':

        require_once "app/controllers/CartController.php";
        $controller = new CartController();

        if(isset($_GET['action']) && $_GET['action'] == 'add'){
            $controller->addAjax();
        }

        elseif(isset($_GET['action']) && $_GET['action'] == 'remove'){
            $controller->removeAjax();
        }

        exit;

    // ========================
    // DEFAULT
    // ========================
    default:
        echo "404 - Page not found";
}
?>