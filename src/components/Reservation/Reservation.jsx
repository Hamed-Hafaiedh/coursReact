import { useState } from "react";
import styles from "./Reservation.module.css";
import { getDateMinimum, validateReservation } from "./reservationValidation";

const destinations = [
  { value: "santorin", label: "Santorin, Grèce", price: 1200 },
  { value: "bali", label: "Bali, Indonésie", price: 1800 },
  { value: "rome", label: "Rome, Italie", price: 950 },
];

const initialForm = {
  nom: "",
  email: "",
  telephone: "",
  destination: "",
  dateDepart: "",
  voyageurs: "1",
  nuits: "7",
  hebergement: "hotel",
  message: "",
};

function Reservation() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);
  const dateMinimum = getDateMinimum();

  function handleChange(event) {
    const { name, value } = event.currentTarget;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateReservation(form, dateMinimum);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setConfirmation({ ...form });
  }

  function handleReset() {
    setForm(initialForm);
    setErrors({});
    setConfirmation(null);
  }

  const selectedDestination = destinations.find(
    (destination) => destination.value === confirmation?.destination,
  );
  const formattedDate = confirmation
    ? new Intl.DateTimeFormat("fr-FR").format(
        new Date(`${confirmation.dateDepart}T00:00:00`),
      )
    : "";
  const total = selectedDestination
    ? selectedDestination.price * Number(confirmation.voyageurs)
    : 0;

  return (
    <section
      className={styles.container}
      id="reservation"
      aria-labelledby="reservation-title"
    >
      <h2 id="reservation-title">Réservez votre voyage</h2>
      <p className={styles.intro}>
        Choisissez votre destination et préparez votre prochain départ.
      </p>

      <form onSubmit={handleSubmit} onReset={handleReset} noValidate>
        <div>
          <label htmlFor="nom">Nom complet</label>
          <input
            id="nom"
            name="nom"
            type="text"
            required
            autoComplete="name"
            value={form.nom}
            onChange={handleChange}
            className={errors.nom ? styles.inputError : ""}
            aria-invalid={Boolean(errors.nom)}
            aria-describedby={errors.nom ? "nom-error" : undefined}
          />
          {errors.nom && <span id="nom-error" className={styles.errorMessage}>{errors.nom}</span>}
        </div>

        <div>
          <label htmlFor="email">Adresse e-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? styles.inputError : ""}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && <span id="email-error" className={styles.errorMessage}>{errors.email}</span>}
        </div>

        <div>
          <label htmlFor="telephone">Téléphone</label>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            required
            autoComplete="tel"
            value={form.telephone}
            onChange={handleChange}
            className={errors.telephone ? styles.inputError : ""}
            aria-invalid={Boolean(errors.telephone)}
            aria-describedby={errors.telephone ? "telephone-error" : undefined}
          />
          {errors.telephone && <span id="telephone-error" className={styles.errorMessage}>{errors.telephone}</span>}
        </div>

        <div>
          <label htmlFor="destination">Destination</label>
          <select
            id="destination"
            name="destination"
            value={form.destination}
            required
            onChange={handleChange}
            className={errors.destination ? styles.inputError : ""}
            aria-invalid={Boolean(errors.destination)}
            aria-describedby={errors.destination ? "destination-error" : undefined}
          >
            <option value="">Sélectionnez une destination</option>
            {destinations.map((destination) => (
              <option key={destination.value} value={destination.value}>
                {destination.label} — {destination.price} DT / personne
              </option>
            ))}
          </select>
          {errors.destination && <span id="destination-error" className={styles.errorMessage}>{errors.destination}</span>}
        </div>

        <div>
          <label htmlFor="dateDepart">Date de départ</label>
          <input
            id="dateDepart"
            name="dateDepart"
            type="date"
            min={dateMinimum}
            required
            value={form.dateDepart}
            onChange={handleChange}
            className={errors.dateDepart ? styles.inputError : ""}
            aria-invalid={Boolean(errors.dateDepart)}
            aria-describedby={errors.dateDepart ? "dateDepart-error" : undefined}
          />
          {errors.dateDepart && <span id="dateDepart-error" className={styles.errorMessage}>{errors.dateDepart}</span>}
        </div>

        <div>
          <label htmlFor="voyageurs">Nombre de voyageurs</label>
          <input
            id="voyageurs"
            name="voyageurs"
            type="number"
            min="1"
            max="10"
            step="1"
            required
            value={form.voyageurs}
            onChange={handleChange}
            className={errors.voyageurs ? styles.inputError : ""}
            aria-invalid={Boolean(errors.voyageurs)}
            aria-describedby={errors.voyageurs ? "voyageurs-error" : undefined}
          />
          {errors.voyageurs && <span id="voyageurs-error" className={styles.errorMessage}>{errors.voyageurs}</span>}
        </div>

        <div>
          <label htmlFor="nuits">Durée du séjour (nuits)</label>
          <input
            id="nuits"
            name="nuits"
            type="number"
            min="1"
            max="30"
            step="1"
            required
            value={form.nuits}
            onChange={handleChange}
            className={errors.nuits ? styles.inputError : ""}
            aria-invalid={Boolean(errors.nuits)}
            aria-describedby={errors.nuits ? "nuits-error" : undefined}
          />
          {errors.nuits && <span id="nuits-error" className={styles.errorMessage}>{errors.nuits}</span>}
        </div>

        <fieldset className={styles.radioFieldset}>
          <legend className={styles.fieldLabel}>Hébergement souhaité</legend>
          <div className={styles.radioGroup}>
            <label>
              <input
                type="radio"
                name="hebergement"
                value="hotel"
                checked={form.hebergement === "hotel"}
                onChange={handleChange}
              />
              Hôtel
            </label>
            <label>
              <input
                type="radio"
                name="hebergement"
                value="appartement"
                checked={form.hebergement === "appartement"}
                onChange={handleChange}
              />
              Appartement
            </label>
            <label>
              <input
                type="radio"
                name="hebergement"
                value="indifferent"
                checked={form.hebergement === "indifferent"}
                onChange={handleChange}
              />
              Sans préférence
            </label>
          </div>
        </fieldset>

        <div>
          <label htmlFor="message">Précisions (facultatif)</label>
          <textarea
            id="message"
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            placeholder="Indiquez vos demandes particulières..."
          />
        </div>

        <div className={styles.buttons}>
          <button className={styles.submitButton} type="submit">
            Envoyer ma demande
          </button>
          <button className={styles.resetButton} type="reset">
            Effacer le formulaire
          </button>
        </div>
      </form>

      {confirmation && selectedDestination && (
        <div className={styles.recap} aria-live="polite">
          <h3>Récapitulatif de votre demande</h3>
          <p><strong>Voyageur :</strong> {confirmation.nom.trim()}</p>
          <p><strong>Destination :</strong> {selectedDestination.label}</p>
          <p><strong>Départ :</strong> {formattedDate} · {confirmation.nuits} nuits</p>
          <p><strong>Voyageurs :</strong> {confirmation.voyageurs}</p>
          <p><strong>Hébergement :</strong> {confirmation.hebergement}</p>
          <p><strong>Estimation :</strong> {total} DT au total, selon le tarif indicatif par personne.</p>
        </div>
      )}

      {confirmation && (
        <div className={styles.overlay}>
          <div
            className={styles.popup}
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirmation-title"
          >
            <h3 id="confirmation-title">Demande préparée</h3>
            <p>
              Merci {confirmation.nom.trim()} ! Votre demande est enregistrée
              sur cette page. L’équipe vous contactera pour confirmer les
              disponibilités et le tarif final.
            </p>
            <button type="button" onClick={() => setConfirmation(null)}>
              Fermer
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Reservation;
