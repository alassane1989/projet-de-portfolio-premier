var nom = document.getElementById("nomInput");
var email = document.getElementById("emailInput");
var tel = document.getElementById("telInput");
var message = document.getElementById("messageTextaera");
function mailto(){
   if(nom.value.trim() === "" || email.value.trim() ==="" || tel.value.trim() ===""){
    alert("veuillez saisir tous les champs");
    return false;
 }else{
    alert("Les informations  sont envoyées");
    return true;
 }
}
function cvF(){
  var confirmed = confirm("Voulez-vous vraiment ouvrir WhatsApp ?");
  if (confirmed) {
    // numéro au format international sans +, ni espaces
    var phoneNumber = "22892104059";
    // message pré-rempli à encoder pour l'URL
    var message = encodeURIComponent("Bonjour, je vous contacte depuis votre site web !");
    // construction de l'URL WhatsApp avec message
    var url = "https://wa.me/" + phoneNumber + "?text=" + message;
    window.location.href = url;
  } 

}


