
import style from "./Header.module.css"

function Header() {
    return (
    <header className={style.header}>
      <h1 style={{color:"black"}}>Travel agency</h1>
      <nav className={style.nav}>
        <a href="#accueil">Accueil</a>
        <a href="#destinations">Destinations</a>
        <a href="#reservation">Réservation</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

export default Header;