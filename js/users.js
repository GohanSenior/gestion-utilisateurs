"use strict";

const URL = "http://fbrc.esy.es/DWWM22053/Api/api.php/users";

// const NOUVEL_UTILISATEUR = {
//     id: 21,
//     nom: "Doe",
//     prenom: "John",
//     email: "john.doe@example.com",
// };

// const UTILISATEUR_MIS_A_JOUR = {
//     id: 21,
//     nom: "Dupont",
//     prenom: "Jean",
//     email: "jean.dupont@example.com",
// };

// MES SÉLECTEURS -------------------------

let loadUsersBtn = document.getElementById("load-users-btn");
let usersListDiv = document.getElementById("users-list");
let errorMessageDiv = document.getElementById("error-message");
let usersCountH2 = document.getElementById("users-count");
let addUserId = document.getElementById("add-user-id");
let addUserNom = document.getElementById("add-user-nom");
let addUserPrenom = document.getElementById("add-user-prenom");
let addUserEmail = document.getElementById("add-user-email");
let addUserBtn = document.getElementById("add-user-btn");
let formMessageDiv = document.getElementById("form-message");
let errorFormMessageDiv = document.getElementById("error-form-message");
let deleteUserId = document.getElementById("delete-user-id");
let deleteUserBtn = document.getElementById("delete-user-btn");
let deleteFormMessageDiv = document.getElementById("delete-form-message");
let deleteErrorFormMessageDiv = document.getElementById("delete-error-form-message");
let updateUserId = document.getElementById("update-user-id");
let updateUserNom = document.getElementById("update-user-nom");
let updateUserPrenom = document.getElementById("update-user-prenom");
let updateUserEmail = document.getElementById("update-user-email");
let updateUserBtn = document.getElementById("update-user-btn");
let updateFormMessageDiv = document.getElementById("update-form-message");
let updateErrorFormMessageDiv = document.getElementById("update-error-form-message");

// MES ÉVÉNEMENTS -------------------------

// Charger la liste des utilisateurs au clic
if (loadUsersBtn) {
    loadUsersBtn.addEventListener("click", function () {
        usersListDiv.innerHTML = ""; // Vider la liste avant de recharger
        getListUsers(URL);
    });
}
// Ajouter un utilisateur au clic
if (addUserBtn) {
    addUserBtn.addEventListener("click", function (event) {
        event.preventDefault(); // Empêcher le rafraîchissement de la page
        // Vérifier que tous les champs sont remplis
        if (!addUserId.value || !addUserNom.value || !addUserPrenom.value || !addUserEmail.value) {
            errorFormMessageDiv.innerText = "Erreur : Tous les champs doivent être remplis.";
            return;
        }
        // Appeler la fonction pour ajouter l'utilisateur
        addUser(URL, {
            id: addUserId.value,
            nom: addUserNom.value,
            prenom: addUserPrenom.value,
            email: addUserEmail.value,
        });
        // Réinitialiser les champs du formulaire
        addUserId.value = "";
        addUserNom.value = "";
        addUserPrenom.value = "";
        addUserEmail.value = "";
    });
}
// Supprimer un utilisateur au clic
if (deleteUserBtn) {
    deleteUserBtn.addEventListener("click", function (event) {
        event.preventDefault();
        // Vérifier que le champ est rempli
        if (!deleteUserId.value) {
            deleteErrorFormMessageDiv.innerText = "Erreur : L'ID doit être renseigné.";
            return;
        }
        // Appeler la fonction pour supprimer l'utilisateur
        deleteUser(URL, deleteUserId.value);
        deleteUserId.value = ""; // Réinitialiser le champ
    });
}
// Mettre à jour un utilisateur au clic
if (updateUserBtn) {
    updateUserBtn.addEventListener("click", function (event) {
        event.preventDefault();
        // Vérifier que tous les champs sont remplis
        if (!updateUserId.value || !updateUserNom.value || !updateUserPrenom.value || !updateUserEmail.value) {
            updateErrorFormMessageDiv.innerText = "Erreur : Tous les champs doivent être remplis.";
            return;
        }
        // Appeler la fonction pour mettre à jour l'utilisateur
        updateUser(URL, {
            id: updateUserId.value,
            nom: updateUserNom.value,
            prenom: updateUserPrenom.value,
            email: updateUserEmail.value,
        });
        // Réinitialiser les champs du formulaire
        updateUserId.value = "";
        updateUserNom.value = "";
        updateUserPrenom.value = "";
        updateUserEmail.value = "";
    });
}
// Mettre à jour les messages de formulaire au focus
if (addUserId) {
    addUserId.addEventListener("focus", function () {
        formMessageDiv.innerText = "";
        errorFormMessageDiv.innerText = "";
    });
}
if (deleteUserId) {
    deleteUserId.addEventListener("focus", function () {
        deleteFormMessageDiv.innerText = "";
        deleteErrorFormMessageDiv.innerText = "";
    });
}
if (updateUserId) {
    updateUserId.addEventListener("focus", function () {
        updateFormMessageDiv.innerText = "";
        updateErrorFormMessageDiv.innerText = "";
    });
}

// MES FONCTIONS -------------------------

/**
 * Récupère la liste des utilisateurs
 * @param {string} url
 */
function getListUsers(url) {
    let requestOptions = {
        method: "GET", // par défaut
    };
    fetch(url, requestOptions)
        .then((response) => response.json())
        .then(function (data) {
            let userCount = data.users.records.length;

            // Afficher le nombre d'utilisateurs
            if (usersCountH2) {
                usersCountH2.innerText = `Nombre d'utilisateurs : ${userCount}`;
            }

            for (let i = 0; i < userCount; i++) {
                let user = data.users.records[i];
                let userDiv = document.createElement("div");
                userDiv.classList.add("user-card");
                userDiv.innerHTML = `<p>ID: ${user[0]}</p><h3>${user[2]} ${user[1]}</h3><p>Email: ${user[3]}</p>`;
                usersListDiv.appendChild(userDiv);
            }
        })
        .catch(function (error) {
            errorMessageDiv.innerText = "La requête GET a échoué : " + error;
        });
}

/**
 * Créer un nouvel utilisateur
 * @param {string} url
 * @param {Object} user
 *
 * @return {integer} numéro de l'utilisateur ou -1
 */
function addUser(url, user) {
    let requestOptions = {
        method: "POST",
        body: JSON.stringify(user),
    };
    fetch(url, requestOptions)
        .then((response) => response.text())
        .then((data) => {
            if (data !== user.id) {
                errorFormMessageDiv.innerText = "Erreur lors de l'ajout de l'utilisateur.";
            } else {
                formMessageDiv.innerText = "Utilisateur ajouté avec succès.";
            }
            return data;
        })
        .catch((error) => {
            errorFormMessageDiv.innerText = "La requête POST a échoué : " + error;
            return -1;
        });
}

/**
 * Supprimer un utilisateur
 * @param {string} url
 * @param {integer} id
 */
function deleteUser(url, id) {
    let requestOptions = {
        method: "DELETE",
    };
    fetch(url + "/" + id, requestOptions)
        .then((response) => response.text())
        .then((data) => {
            if (data !== "1") {
                deleteErrorFormMessageDiv.innerText = "Erreur lors de la suppression de l'utilisateur.";
            } else {
                deleteFormMessageDiv.innerText = "Utilisateur supprimé avec succès.";
            }
        })
        .catch((error) => {
            deleteErrorFormMessageDiv.innerText = "La requête DELETE a échoué : " + error;
        });
}

/**
 * Mettre à jour un utilisateur
 * @param {string} url
 * @param {Object} user
 */
function updateUser(url, user) {
    let requestOptions = {
        method: "PUT",
        body: JSON.stringify(user),
    };
    fetch(url + "/" + user.id, requestOptions)
        .then((response) => response.text())
        .then((data) => {
            if (data !== "1") {
                updateErrorFormMessageDiv.innerText = "Erreur lors de la mise à jour de l'utilisateur.";
            } else {
                updateFormMessageDiv.innerText = "Utilisateur mis à jour avec succès.";
            }
        })
        .catch((error) => {
            updateErrorFormMessageDiv.innerText = "La requête PUT a échoué : " + error;
        });
}
