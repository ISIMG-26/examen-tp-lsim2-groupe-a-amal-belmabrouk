<div class="container py-5">

<h2>Finaliser votre commande</h2>

<form method="POST" action="index.php?page=order&action=store">

<div class="mb-3">
<label>Nom complet</label>
<input type="text" name="fullname" class="form-control" required>
</div>

<div class="mb-3">
<label>Téléphone</label>
<input type="text" name="phone" class="form-control" required>
</div>

<div class="mb-3">
<label>Adresse</label>
<textarea name="address" class="form-control" required></textarea>
</div>

<h4>Total : <?php echo Cart::getTotal(); ?> DT</h4>

<button class="btn btn-success mt-3">
Confirmer la commande
</button>

</form>

</div>