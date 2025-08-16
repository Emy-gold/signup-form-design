document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();

    const prenom = document.getElementById("firstname").value.trim();
    const nom = document.getElementById("lastname").value.trim();
    const dateNaissance = document.getElementById("date_naissance").value.trim();
    const salaire = document.getElementById("salaire").value.trim();

    let messages = [];

    if (!/^[A-Za-zÀ-ÿ\- ]+$/.test(nom)) {
        messages.push("Votre nom doit contenir uniquement des lettres de l'alphabet :")
    }

    if (!/^[A-Za-zÀ-ÿ\- ]+$/.test(prenom)) {
        messages.push("Votre prenom doit contenir uniquement des lettres de l'alphabet :")
    }

    let age = null;
    const today = new Date();
    const birthDate = new Date(dateNaissance);

    if (isNaN(birthDate.getTime())) {
        messages.push("La date n'est pas valide");
    } else if (birthDate > today) {
        messages.push("La date ne doit pas être dans le future");
    } else {
        age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
    }

    const salaireNum = parseFloat(salaire);
    if (isNaN(salaireNum)) {
        messages.push("le salaire devrait être un nombre")
    } if (salaireNum < 3000 || salaireNum > 10000) {
        messages.push("Le salaire doit être entre 3000 et 10000");
    }


    const affichage = document.querySelector(".affichage");
    affichage.style.display = 'block';

    if (messages.length > 0) {
        affichage.innerHTML = `<p style="color:red">${messages.join("<br>")}</p>`;
    } else {
        affichage.innerHTML = `<p style="color:green">Votre age est : ${age} ans</p>`
    }
});