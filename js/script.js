
const STORAGE_KEY = "chicagoCharacters";

const DEFAULT_CHARACTERS = [
    {
        id: "roxie",
        name: "Roxie Hart",
        actor: "Renée Zellweger",
        description: "Ambiciosa y decidida a alcanzar la fama.",
        image: "files/JAZZZ.jpg"
    },
    {
        id: "velma",
        name: "Velma Kelly",
        actor: "Catherine Zeta-Jones",
        description: "Una artista segura de sí misma que lucha por recuperar el protagonismo.",
        image: "files/Velma.jpg"
    },
    {
        id: "billy",
        name: "Billy Flynn",
        actor: "Richard Gere",
        description: "Un abogado carismático que domina los medios de comunicación.",
        image: "files/billy.jpg"
    }
];

function getCharacters() {
    const savedCharacters = localStorage.getItem(STORAGE_KEY);

  
    if (savedCharacters === null) {
        saveCharacters(DEFAULT_CHARACTERS);
        return DEFAULT_CHARACTERS;
    }


    try {
        const characters = JSON.parse(savedCharacters);

        if (Array.isArray(characters)) {
            return characters;
        }

        return DEFAULT_CHARACTERS;

    } catch (error) {
        console.error("Error reading saved characters:", error);
        return DEFAULT_CHARACTERS;
    }
}



function saveCharacters(characters) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(characters));
}



function setupMobileMenu() {
    const menuButton = document.getElementById("menu-toggle");
    const navigation = document.getElementById("main-nav");

  
    if (!menuButton || !navigation) {
        return;
    }

    menuButton.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("is-open");

        menuButton.setAttribute("aria-expanded", String(isOpen));

        if (isOpen) {
            menuButton.setAttribute("aria-label", "Cerrar menú");
            menuButton.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
        } else {
            menuButton.setAttribute("aria-label", "Abrir menú");
            menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        }
    });

    navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("is-open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Abrir menú");
            menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        });
    });
}

function createCharacterCard(character) {
    const article = document.createElement("article");
    article.className = "character-card";

    const image = document.createElement("img");
    image.src = character.image;
    image.alt = "Imagen de " + character.name;

    const content = document.createElement("div");
    content.className = "card-copy";

    const title = document.createElement("h3");
    title.textContent = character.name;

    const actor = document.createElement("p");
    actor.className = "actor-name";
    actor.textContent = character.actor;

    const description = document.createElement("p");
    description.textContent = character.description;

    content.appendChild(title);
    content.appendChild(actor);
    content.appendChild(description);

    article.appendChild(image);
    article.appendChild(content);

    return article;
}



function renderCharacters() {
    const characterList = document.getElementById("character-list");

    if (!characterList) {
        return;
    }

    const characters = getCharacters();

    characterList.replaceChildren();

   
    characters.forEach(function (character) {
        const card = createCharacterCard(character);
        characterList.appendChild(card);
    });
}


function createAdminCard(character) {
    const article = document.createElement("article");
    article.className = "admin-character-card";

    const image = document.createElement("img");
    image.src = character.image;
    image.alt = "Imagen de " + character.name;

    const info = document.createElement("div");
    info.className = "admin-character-info";

    const title = document.createElement("h3");
    title.textContent = character.name;

    const actor = document.createElement("p");
    actor.textContent = character.actor;

    const description = document.createElement("p");
    description.textContent = character.description;

    const actions = document.createElement("div");
    actions.className = "admin-character-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Editar";
    editButton.className = "edit-button";

    editButton.addEventListener("click", function () {
        editCharacter(character.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Eliminar";
    deleteButton.className = "delete-button";

    deleteButton.addEventListener("click", function () {
        deleteCharacter(character.id);
    });

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    info.appendChild(title);
    info.appendChild(actor);
    info.appendChild(description);
    info.appendChild(actions);

    article.appendChild(image);
    article.appendChild(info);

    return article;
}

function renderAdminCharacters() {
    const adminList = document.getElementById("admin-character-list");

  
    if (!adminList) {
        return;
    }

    const characters = getCharacters();

    adminList.replaceChildren();

    if (characters.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "No hay personajes guardados.";

        adminList.appendChild(message);
        return;
    }

    characters.forEach(function (character) {
        const card = createAdminCard(character);
        adminList.appendChild(card);
    });
}


function showError(errorId, message) {
    const errorElement = document.getElementById(errorId);

    if (errorElement) {
        errorElement.textContent = message;
    }
}



function clearErrors() {
    showError("name-error", "");
    showError("actor-error", "");
    showError("description-error", "");
    showError("image-error", "");
}


function validateForm(name, actor, description, image) {
    let isValid = true;

    clearErrors();

    
    if (name.length < 2) {
        showError("name-error", "Escribe un nombre de al menos 2 caracteres.");
        isValid = false;
    }

    
    if (actor.length < 2) {
        showError("actor-error", "Escribe el nombre del actor o actriz.");
        isValid = false;
    }

  
    if (description.length < 10) {
        showError("description-error", "Escribe una descripción de al menos 10 caracteres.");
        isValid = false;
    }

   
    const validImage = /^files\/[a-zA-Z0-9._-]+\.(jpg|jpeg|png|webp)$/i;

    if (!validImage.test(image)) {
        showError("image-error", "Usa una imagen de la carpeta files, por ejemplo: files/Velma.jpg");
        isValid = false;
    }

    return isValid;
}


function resetCharacterForm() {
    const form = document.getElementById("character-form");

    if (!form) {
        return;
    }

    form.reset();

    document.getElementById("character-id").value = "";
    document.getElementById("form-title").textContent = "Añadir personaje";
    document.getElementById("save-button").textContent = "Guardar personaje";

    clearErrors();
}



function editCharacter(characterId) {
    const characters = getCharacters();

    const character = characters.find(function (item) {
        return item.id === characterId;
    });

    if (!character) {
        return;
    }

    document.getElementById("character-id").value = character.id;
    document.getElementById("character-name").value = character.name;
    document.getElementById("character-actor").value = character.actor;
    document.getElementById("character-description").value = character.description;
    document.getElementById("character-image").value = character.image;

    document.getElementById("form-title").textContent = "Editar personaje";
    document.getElementById("save-button").textContent = "Guardar cambios";

    clearErrors();

  
    document.getElementById("character-form").scrollIntoView({
        behavior: "smooth"
    });
}



function handleCharacterForm(event) {
    event.preventDefault();

    const id = document.getElementById("character-id").value;

    const name = document.getElementById("character-name").value.trim();
    const actor = document.getElementById("character-actor").value.trim();
    const description = document.getElementById("character-description").value.trim();
    const image = document.getElementById("character-image").value.trim();


    if (!validateForm(name, actor, description, image)) {
        return;
    }

    const characters = getCharacters();

    const characterData = {
        id: id || Date.now().toString(),
        name: name,
        actor: actor,
        description: description,
        image: image
    };

    if (id) {
        
        const index = characters.findIndex(function (character) {
            return character.id === id;
        });

        if (index !== -1) {
            characters[index] = characterData;
        }

    } else {
        
        characters.push(characterData);
    }

    saveCharacters(characters);
renderCharacters();
    renderAdminCharacters();
resetCharacterForm();
}

function deleteCharacter(characterId) {
    const confirmed = confirm("¿Seguro que quieres eliminar este personaje?");

    if (!confirmed) {
        return;
    }

    const characters = getCharacters();

    const updatedCharacters = characters.filter(function (character) {
        return character.id !== characterId;
    });

    saveCharacters(updatedCharacters);

   
    renderCharacters();
    renderAdminCharacters();


    const currentId = document.getElementById("character-id");

    if (currentId && currentId.value === characterId) {
        resetCharacterForm();
    }
}

document.addEventListener("DOMContentLoaded", function () {

    setupMobileMenu();

    renderCharacters();

    renderAdminCharacters();

   
    const characterForm = document.getElementById("character-form");

    if (characterForm) {
        characterForm.addEventListener("submit", handleCharacterForm);
    }

  
    const cancelButton = document.getElementById("cancel-button");

    if (cancelButton) {
        cancelButton.addEventListener("click", resetCharacterForm);
    }

});
let characters = [
    { name: "Personaje 1", votes: 5 },
    { name: "Personaje 2", votes: 3 },
    { name: "Personaje 3", votes: 8 },
    { name: "Personaje 4", votes: 2 },
];

function listenOnGoldButton() {
    const goldButton = document.getElementById("gold-button");
    goldButton.addEventListener("click", changeColorToGold);
}

function changeColorToGold() {
    console.log("Se pulsó el botón Dorado");

    const colorBox = document.getElementById("color-box");
    colorBox.style.backgroundColor = "#b39355";
}

function listenOnRedButton() {
    const redButton = document.getElementById("red-button");
    redButton.addEventListener("click", changeColorToRed);
}

function changeColorToRed() {
    console.log("Se pulsó el botón Rojo");

    const colorBox = document.getElementById("color-box");
    colorBox.style.backgroundColor = "#8f2933";
}

function listenOnBlackButton() {
    const blackButton = document.getElementById("black-button");
    blackButton.addEventListener("click", changeColorToBlack);
}

function changeColorToBlack() {
    console.log("Se pulsó el botón Negro");

    const colorBox = document.getElementById("color-box");
    colorBox.style.backgroundColor = "#292626";
}

function showCharacters() {
    const characterContainer = document.getElementById("phrase-list-container");

    let allCharacters = "";

    for (let i = 0; i < characters.length; i++) {
        allCharacters += `
            <div class="phrase-list-card">
                <h3>${characters[i].name}</h3>
                <p>${characters[i].votes} votos</p>
                <button onclick="addVote(${i})">Votar</button>
                <button onclick="removeVote(${i})">Quitar voto</button>
            </div>
        `;
    }

    characterContainer.innerHTML = allCharacters;
}

function addVote(id) {
    characters[id].votes++;
    showCharacters();
}

function removeVote(id) {
    if (characters[id].votes === 0) return;

    characters[id].votes--;
    showCharacters();
}

listenOnGoldButton();
listenOnRedButton();
listenOnBlackButton();

showCharacters();