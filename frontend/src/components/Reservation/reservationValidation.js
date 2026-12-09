export function getDateMinimum() {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  return today.toISOString().slice(0, 10);
}

export function validateReservation(form, dateMinimum = getDateMinimum()) {
  const errors = {};
  const nombreVoyageurs = Number(form.voyageurs);
  const nombreNuits = Number(form.nuits);

  if (!form.nom.trim()) {
    errors.nom = "Veuillez saisir votre nom.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Veuillez saisir une adresse e-mail valide.";
  }
  if (form.telephone.replace(/\D/g, "").length < 8) {
    errors.telephone = "Veuillez saisir un numéro de téléphone valide.";
  }
  if (!form.destination) {
    errors.destination = "Veuillez choisir une destination.";
  }
  if (!form.dateDepart || form.dateDepart < dateMinimum) {
    errors.dateDepart = "Choisissez une date à partir d'aujourd'hui.";
  }
  if (!Number.isInteger(nombreVoyageurs) || nombreVoyageurs < 1 || nombreVoyageurs > 10) {
    errors.voyageurs = "Le nombre de voyageurs doit être compris entre 1 et 10.";
  }
  if (!Number.isInteger(nombreNuits) || nombreNuits < 1 || nombreNuits > 30) {
    errors.nuits = "La durée doit être comprise entre 1 et 30 nuits.";
  }

  return errors;
}
