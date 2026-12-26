function envoyer() {
    var nom = document.getElementById("nom").value;
    var sujet = document.getElementById("sujet").value;
    var message = document.getElementById("message").value;

    if (nom != "" && sujet != "" && message != "") {
        alert("Merci " + nom + ", votre messagerie va s'ouvrir.");
    }
}
