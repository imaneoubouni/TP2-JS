
  // récupérer l'écran
  const screen = document.querySelector(".screen");

  // récupérer tous les boutons
  const buttons = document.querySelectorAll(".calculator input");

  // ajouter un événement click à chaque bouton
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const value = btn.value; // valeur du bouton cliqué

      switch(value) {
        case "C": // bouton C : efface tout l'écran
          screen.textContent = "0";
          break;

        case "⌫": // bouton ⌫ : supprime le dernier caractère
          screen.textContent = screen.textContent.slice(0, -1) || "0";
          break;

        case "=": // bouton = : calcule l'expression affichée
          try {
            screen.textContent = eval(screen.textContent); 
          } catch {
            screen.textContent = "Erreur";
          }
          break;

        case "1/x": // bouton 1/x : calcule l'inverse du nombre affiché
          try {
            screen.textContent = 1 / parseFloat(screen.textContent);
          } catch {
            screen.textContent = "Erreur";
          }
          break;

        default: // tous les autres boutons (chiffres et opérateurs)
          if(screen.textContent === "0" && value !== ".") {
            screen.textContent = value; // remplacer 0 initial par chiffre
          } else {
            screen.textContent += value; // concaténer le chiffre ou opérateur
          }
      }
    });
  });
