// script.js

// Attendre que le DOM soit complètement chargé
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Empêche le rechargement de la page

    // Récupérer les valeurs du formulaire
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validation simple (tu peux ajouter plus de règles si nécessaire)
    if (!name || !email || !subject || !message) {
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text: "Veuillez remplir tous les champs du formulaire.",
      });
      return;
    }

    // Ici, tu peux envoyer les données à un serveur via fetch/ajax si nécessaire
    // Exemple avec console.log pour le test
    console.log({ name, email, subject, message });

    // Affichage d'une alerte de succès avec SweetAlert2
    Swal.fire({
      icon: "success",
      title: "Message envoyé !",
      html: `<p>Merci <strong>${name}</strong>, votre message a bien été envoyé.</p>
             <p>Nous vous répondrons à <strong>${email}</strong>. Nous vous reprendrons aussitôt</p>`,
      confirmButtonText: "Fermer",
    });

    // Réinitialiser le formulaire
    form.reset();
  });
});
