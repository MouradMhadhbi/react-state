// src/App.js
// ✅ Importation de React et Component
import React, { Component } from "react";
import "./App.css"; // styles optionnels

class App extends Component {
  constructor(props) {
    super(props);
    // ✅ Initialisation du state avec l'objet Personne, montre et elapsedTime
    this.state = {
      Personne: {
        fullName: "John Doe",
        bio: "Développeur full stack passionné par React et Node.js.",
        imgSrc: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
        profession: "Ingénieur logiciel",
      },
      montre: false,       // affichage du profil
      elapsedTime: 0,      // secondes écoulées depuis le montage
    };
    this.timer = null; // pour stocker l'interval
  }

  // ✅ Après le montage : démarrer le compteur
  componentDidMount() {
    // setInterval incrémente elapsedTime chaque seconde
    this.timer = setInterval(() => {
      this.setState((prev) => ({ elapsedTime: prev.elapsedTime + 1 }));
    }, 1000);
  }

  // ✅ Avant démontage : nettoyer l'interval pour éviter des fuites mémoire
  componentWillUnmount() {
    clearInterval(this.timer);
  }

  // ✅ Basculer l'affichage du profil et réinitialiser le compteur
  toggleShow = () => {
    this.setState((prev) => ({
      montre: !prev.montre,
      elapsedTime: 0, // on réinitialise le compteur à chaque toggle (consigne)
    }));
  };

  render() {
    const { Personne, montre, elapsedTime } = this.state;

    return (
      <div className="App">
        {/* Bouton pour afficher/masquer */}
        <button className="btn-toggle" onClick={this.toggleShow}>
          {montre ? "Masquer le Profil" : "Afficher le Profil"}
        </button>

        {/* Si montre est vrai, afficher le profil */}
        {montre && (
          <div className="profile-card">
            <img src={Personne.imgSrc} alt="profil" className="profile-img" />
            <h2>{Personne.fullName}</h2>
            <h4>{Personne.profession}</h4>
            <p>{Personne.bio}</p>
          </div>
        )}

        {/* Affichage du temps écoulé depuis le montage */}
        <p className="elapsed">Temps écoulé depuis le montage : {elapsedTime} s</p>
      </div>
    );
  }
}

export default App;
