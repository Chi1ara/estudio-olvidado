/* ========================================
   THE FORGOTTEN MUSEUM
   MAIN GAME SYSTEM
======================================== */


/* ----------------------------------------
1. GAME DATA
---------------------------------------- */

const rooms = [
    {
        id: "libreria",
        number: "CUARTO 001",
        title: "LA BIBLIOTECA BOTÁNICA",
        description: "Entre libros antiguos y frascos curiosos, pequeñas maravillas esperan a ser descubiertas.",
        background: "fondos/biblioteca.png",
        hotspots: [
            { id: "frasco", image: "objetos/frasco.png", x: 43.6, y: 56.4, width: 3, label: "Una botella con estrellas, recuerdan a algo..." },
            { id: "flor-azul", image: "objetos/flor.png", x: 15, y: 89, width: 11, label: "Flores azules unicas..." },
            { id: "mariposa", image: "objetos/mariposa.png", x: 74, y: 33, width: 5, label: "Una mariposa colorida." }
        ]
    },
    {
        id: "taller",
        number: "CUARTO 002",
        title: "EL PEQUEÑO TALLER",
        description: "Un escritorio lleno de pensamientos inconclusos, cartas antiguas y cosas que vale la pena conservar.",
        background: "fondos/estudio.png",
        hotspots: [
            { id: "llave-oxidada", image: "objetos/llave.png", x: 56, y: 50, width: 5, label: "Una pequeña llave vieja." },
            { id: "pluma-dorada", image: "objetos/pluma.png", x: 20, y: 72.7, width: 8.5, label: "Una pluma dorada." },
            { id: "vela", image: "objetos/vela.png", x: 25, y: 56, width: 11, label: "Una vela que nunca se apaga." }
        ]
    },
    {
        id: "balcón",
        number: "CUARTO 003",
        title: "EL BALCÓN ESTRELLADO",
        description: "Un rincón tranquilo bajo el cielo nocturno, donde hasta las estrellas se sienten cerca.",
        background: "fondos/balcon.png",
        hotspots: [
            { id: "piedra-lunar", image: "objetos/meteorito.png", x: 63, y: 41, width: 8, label: "una piedra de la luna." },
            { id: "estrella-dorada", image: "objetos/estrella.png", x: 5, y: 25, width: 12, label: "Una estrella caida." },
            { id: "carta", image: "objetos/carta.png", x: 82, y: 61, width: 8, label: "Una carta sellada." }
        ]
    }
];


const artifacts = [
    {
        id: "frasco",
        name: "Recuerdos en estrellas",
        category: "Recuerdos efímero",
        description: "Un pequeño universo lleno de momentos que alguna vez parecieron cotidianos, pero que hoy significan mucho. Cada estrella guarda una sonrisa, una experiencia o un instante que merece ser recordado, porque incluso los momentos más pequeños pueden convertirse en grandes tesoros.",
        rarity: "Raro",
        image: "objetos/frasco.png",
        room: "libreria"
    },
    {
        id: "flor-azul",
        name: "Flor de cristal",
        category: "Flor",
        description: "Cada flor tiene su momento para florecer, al igual que cada persona tiene su propio ritmo. Nos recuerdan que la belleza también está en los cambios, en los comienzos y en aprender a disfrutar el presente.",
        rarity: "Inusual",
        image: "objetos/flor.png",
        room: "libreria"
    },
    {
        id: "mariposa",
        name: "Mariposa fragil",
        category: "Pequeño acompañante",
        description: "Un recordatorio de que crecer también significa transformarse. Cada etapa, por difícil que sea, nos permite dejar atrás lo que fuimos y descubrir en quién podemos convertirnos.",
        rarity: "Poco común",
        image: "objetos/mariposa.png",
        room: "libreria"
    },
    {
        id: "carta",
        name: "Carta sellada",
        category: "Recuerdo personal",
        description: "Hay sentimientos que encuentran su mejor forma de expresarse a través de las palabras. Una carta guarda pensamientos, emociones y mensajes que el tiempo no siempre consigue borrar.",
        rarity: "Raro",
        image: "objetos/carta.png",
        room: "balcón"
    },
    {
        id: "pluma-dorada",
        name: "Pluma anticuada",
        category: "Herramienta de escritura",
        description: "Cada trazo guarda una historia, así como cada día añade una página a nuestra propia vida. Nos recuerda que, aunque no podamos cambiar lo escrito, siempre podemos continuar la historia.",
        rarity: "Inusual",
        image: "objetos/pluma.png",
        room: "taller"
    },
    {
        id: "vela",
        name: "La vela silenciosa",
        category: "Un recuerdo de otro mundo",
        description: "Una luz pequeña capaz de acompañarnos en los momentos más inciertos. Nos enseña que incluso en los días difíciles podemos encontrar motivos para mantener viva nuestra esperanza.",
        rarity: "Común",
        image: "objetos/vela.png",
        room: "taller"
    },
    {
        id: "llave-oxidada",
        name: "llave ornamentada",
        category: "Decoración",
        description: "No todas las puertas se abren fácilmente, y no todas las llaves sirven para lo mismo. En la vida, cada experiencia nos acerca a nuevas oportunidades y descubrimientos.",
        rarity: "Impossible",
        image: "objetos/llave.png",
        room: "taller"
    },
    {
        id: "piedra-lunar",
        name: "Piedra lunar",
        category: "Recuerdo celestial",
        description: "Un visitante inesperado que deja una huella a su paso. Como los acontecimientos de la vida, llega sin avisar y puede cambiar nuestra forma de ver el mundo.",
        rarity: "Extraordinario",
        image: "objetos/meteorito.png",
        room: "balcón"
    },
    {
        id: "estrella-dorada",
        name: "Estrella resplandeciente",
        category: "Guía del nuevo mañana",
        description: "Una pequeña luz que permanece incluso en la oscuridad. Nos recuerda que siempre podemos encontrar esperanza, perseguir nuestros sueños y descubrir algo que nos motive a seguir adelante.",
        rarity: "Raro",
        image: "objetos/estrella.png",
        room: "balcón"
    }
];


/* ----------------------------------------
2. GAME STATE & EDICIÓN POR ARCHIVO / ENLACE
---------------------------------------- */

const params = new URLSearchParams(window.location.search);
const rawArchivo = (params.get("archivo") || "").trim().toLowerCase();
const rawEdition = (params.get("edicion") || "default").trim().toLowerCase();
const safeEdition = rawEdition.replace(/[^a-z0-9_-]/g, "") || "default";
const safeArchivo = rawArchivo
    .replace(/^(\.\.(\/|\\|$))+/, "")
    .replace(/^cartas\//i, "")
    .replace(/[^a-z0-9/_.-]/gi, "");

const normalizedArchivoBase = safeArchivo.replace(/\.json$/i, "");
const editionId = normalizedArchivoBase || safeEdition;
const STORAGE_KEY = `forgottenStudySave_${editionId}`;
const LETTER_POPUP_KEY = `forgottenStudyLetterPopupShown_${editionId}`;

let ACTIVE_EDITION = (window.EDITIONS && (window.EDITIONS[safeEdition] || window.EDITIONS[normalizedArchivoBase])) || null;
let currentRoom = 0;
let collectedArtifacts = [];
let selectedArtifact = null;

function escapeAttr(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

async function loadSelectedEdition() {
    if (!safeArchivo) return ACTIVE_EDITION;

    const fileName = safeArchivo.endsWith(".json") ? safeArchivo : `${safeArchivo}.json`;
    const url = `cartas/${fileName}`;

    try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data && typeof data === "object") {
            ACTIVE_EDITION = data;
        }
    } catch (err) {
        console.warn("No se pudo cargar el archivo de carta:", url, err);
    }

    return ACTIVE_EDITION;
}

function applyEdition() {
    if (!ACTIVE_EDITION) return;

    try {
        const visitorEl = document.getElementById("visitor-name");
        if (visitorEl && ACTIVE_EDITION.visitorName) {
            visitorEl.textContent = ACTIVE_EDITION.visitorName;
        }

        const labelEl = document.querySelector("#vista-carta .carta-etiqueta");
        if (labelEl && ACTIVE_EDITION.letterLabel) {
            labelEl.textContent = ACTIVE_EDITION.letterLabel;
        }

        const titleEl = document.querySelector("#vista-carta .hoja-carta h2");
        if (titleEl && ACTIVE_EDITION.letterTitle) {
            titleEl.textContent = ACTIVE_EDITION.letterTitle;
        }

        const textEl = document.querySelector("#vista-carta .carta-texto");
        if (textEl && Array.isArray(ACTIVE_EDITION.letterParagraphs)) {
            const signature = ACTIVE_EDITION.letterSignature || "";
            textEl.innerHTML =
                ACTIVE_EDITION.letterParagraphs.map(p => `<p>${escapeAttr(p)}</p>`).join("") +
                (signature ? `<span class="firma">${escapeAttr(signature)}</span>` : "");
        }

        const nextPhotoBtn = document.getElementById("btn-siguiente-foto");
        if (nextPhotoBtn && ACTIVE_EDITION.nextPhotoLabel) {
            nextPhotoBtn.textContent = ACTIVE_EDITION.nextPhotoLabel;
        }

        const stackEl = document.getElementById("pila-fotos");
        if (stackEl && Array.isArray(ACTIVE_EDITION.photos) && ACTIVE_EDITION.photos.length) {
            stackEl.innerHTML = ACTIVE_EDITION.photos.map((photo, idx) => {
                const src = escapeAttr(photo.src);
                const caption = escapeAttr(photo.caption || "");
                const alt = escapeAttr(photo.caption || `Recuerdo ${idx + 1}`);
                return `
                    <div class="foto-card">
                        <img src="${src}" alt="${alt}" onerror="console.warn('No cargó foto:', this.src); this.closest('.foto-card')?.remove();">
                        <span>${caption}</span>
                    </div>
                `;
            }).join("");
        }
    } catch (err) {
        console.warn("No se pudo aplicar la edición:", err);
    }
}


/* ----------------------------------------
3. HTML ELEMENTS
---------------------------------------- */

const welcomeScreen = document.getElementById("welcome-screen");
const museumScreen = document.getElementById("museum-screen");
const enterButton = document.getElementById("enter-button");
const scene = document.getElementById("museum-scene");
const roomTitle = document.getElementById("room-title");
const roomNumber = document.getElementById("room-number");
const roomDescription = document.getElementById("room-description");
const roomIndicator = document.getElementById("room-indicator");
const hotspotsContainer = document.getElementById("scene-hotspots");
const previousButton = document.getElementById("previous-room");
const nextButton = document.getElementById("next-room");
const collectionCounter = document.getElementById("collection-counter");
const artifactModal = document.getElementById("artifact-modal");
const notification = document.getElementById("notification");


/* ----------------------------------------
4. SAVE AND LOAD
---------------------------------------- */

function loadProgress() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return [];

        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed)) return [];

        return parsed.filter(id =>
            artifacts.some(artifact => artifact.id === id)
        );
    } catch (error) {
        console.error("Could not load museum progress:", error);
        return [];
    }
}

function saveProgress() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(collectedArtifacts)
        );
    } catch (error) {
        console.warn("Could not save museum progress:", error);
    }
}


/* ----------------------------------------
5. ENTER THE MUSEUM
---------------------------------------- */

enterButton?.addEventListener("click", () => {
    welcomeScreen?.classList.add("hidden");
    museumScreen?.classList.remove("hidden");
    renderRoom();
});


/* ----------------------------------------
6. RENDER ROOMS
---------------------------------------- */

function renderRoom() {
    const room = rooms[currentRoom];
    if (!room || !scene) return;

    if (roomTitle) roomTitle.textContent = room.title;
    if (roomNumber) roomNumber.textContent = room.number;
    if (roomDescription) roomDescription.textContent = room.description;

    if (roomIndicator) {
        roomIndicator.textContent =
            `${String(currentRoom + 1).padStart(2, "0")} / ${String(rooms.length).padStart(2, "0")}`;
    }

    scene.style.backgroundImage = `url("${room.background}")`;
    scene.setAttribute("aria-label", room.title);

    renderHotspots();
    updateNavigation();
    updateProgress();
}


/* ----------------------------------------
7. RENDER INTERACTIVE OBJECTS
---------------------------------------- */

function renderHotspots() {
    if (!hotspotsContainer) return;
    hotspotsContainer.innerHTML = "";

    const room = rooms[currentRoom];
    if (!room) return;

    room.hotspots.forEach(hotspot => {
        const artifact = artifacts.find(item => item.id === hotspot.id);
        if (!artifact) return;

        const button = document.createElement("button");
        button.type = "button";
        button.className = "scene-object";
        button.style.left = `${hotspot.x}%`;
        button.style.top = `${hotspot.y}%`;
        button.style.width = `${hotspot.width}%`;
        button.setAttribute("aria-label", `Inspeccionar ${artifact.name}`);
        button.title = artifact.name;

        const image = document.createElement("img");
        image.src = hotspot.image;
        image.alt = artifact.name;
        image.draggable = false;
        button.appendChild(image);

        if (collectedArtifacts.includes(hotspot.id)) {
            button.classList.add("collected");
        }

        button.addEventListener("click", () => openArtifact(hotspot.id));
        hotspotsContainer.appendChild(button);
    });
}


/* ----------------------------------------
8. ARTIFACT INSPECTION
---------------------------------------- */

function openArtifact(artifactId) {
    const artifact = artifacts.find(item => item.id === artifactId);
    if (!artifact || !artifactModal) return;

    selectedArtifact = artifact;

    const categoryEl = document.getElementById("artifact-category");
    if (categoryEl) categoryEl.textContent = artifact.category;

    const artifactImage = document.getElementById("artifact-image");
    if (artifactImage) {
        artifactImage.innerHTML = "";
        const image = document.createElement("img");
        image.src = artifact.image;
        image.alt = artifact.name;
        artifactImage.appendChild(image);
    }

    const nameEl = document.getElementById("artifact-name");
    if (nameEl) nameEl.textContent = artifact.name;

    const descEl = document.getElementById("artifact-description");
    if (descEl) descEl.textContent = artifact.description;

    const rarityEl = document.getElementById("artifact-rarity");
    if (rarityEl) rarityEl.textContent = artifact.rarity;

    const collectButton = document.getElementById("collect-button");
    const alreadyCollected = collectedArtifacts.includes(artifact.id);

    if (collectButton) {
        collectButton.textContent = alreadyCollected
            ? "Ya conservado"
            : "Conservar este recuerdo";
        collectButton.disabled = alreadyCollected;
    }

    artifactModal.classList.remove("hidden");
}

document.getElementById("close-modal")
    ?.addEventListener("click", closeArtifact);

artifactModal?.addEventListener("click", event => {
    if (event.target === artifactModal) {
        closeArtifact();
    }
});

function closeArtifact() {
    artifactModal?.classList.add("hidden");
    selectedArtifact = null;
}


/* ----------------------------------------
9. COLLECT ARTIFACTS
---------------------------------------- */

document.getElementById("collect-button")
    ?.addEventListener("click", () => {
        if (!selectedArtifact) return;
        if (collectedArtifacts.includes(selectedArtifact.id)) return;

        const wasComplete = collectedArtifacts.length >= artifacts.length;
        const collectedName = selectedArtifact.name;
        collectedArtifacts.push(selectedArtifact.id);

        saveProgress();
        closeArtifact();
        renderRoom();
        renderInventory();
        renderCatalog();

        showNotification(`Nuevo descubrimiento: ${collectedName}`);
        checkLetterUnlock(wasComplete);
    });


/* ----------------------------------------
10. ROOM NAVIGATION
---------------------------------------- */

function changeRoom(direction) {
    const newRoom = currentRoom + direction;
    if (newRoom < 0 || newRoom >= rooms.length) return;

    currentRoom = newRoom;
    renderRoom();
}

previousButton?.addEventListener("click", () => changeRoom(-1));
nextButton?.addEventListener("click", () => changeRoom(1));

function updateNavigation() {
    if (previousButton) previousButton.disabled = currentRoom === 0;
    if (nextButton) nextButton.disabled = currentRoom === rooms.length - 1;
}


/* ----------------------------------------
11. PROGRESS
---------------------------------------- */

function updateProgress() {
    if (collectionCounter) {
        collectionCounter.textContent =
            `${collectedArtifacts.length} / ${artifacts.length}`;
    }

    const btnCarta = document.getElementById("btn-ir-carta");
    if (!btnCarta) return;

    const allCollected = collectedArtifacts.length >= artifacts.length;
    btnCarta.classList.toggle("hidden", !allCollected);
}


/* ----------------------------------------
12. INVENTORY
---------------------------------------- */

function renderInventory() {
    const container = document.getElementById("inventory-items");
    if (!container) return;

    container.innerHTML = "";

    if (collectedArtifacts.length === 0) {
        container.textContent = "Tu colección se encuentra vacía.";
        return;
    }

    collectedArtifacts.forEach(id => {
        const artifact = artifacts.find(item => item.id === id);
        if (!artifact) return;

        const card = document.createElement("button");
        card.type = "button";
        card.className = "inventory-card";

        const symbol = document.createElement("div");
        symbol.className = "item-icon";
        const image = document.createElement("img");
        image.src = artifact.image;
        image.alt = artifact.name;
        symbol.appendChild(image);

        const name = document.createElement("strong");
        name.textContent = artifact.name;

        const rarity = document.createElement("small");
        rarity.textContent = artifact.rarity;

        card.append(symbol, name, rarity);
        card.addEventListener("click", () => openArtifact(artifact.id));
        container.appendChild(card);
    });
}


/* ----------------------------------------
13. CATALOG
---------------------------------------- */

function renderCatalog() {
    const container = document.getElementById("catalog-items");
    if (!container) return;

    container.innerHTML = "";

    artifacts.forEach(artifact => {
        const discovered = collectedArtifacts.includes(artifact.id);

        const card = document.createElement("div");
        card.className = discovered
            ? "inventory-card"
            : "inventory-card locked";

        const symbol = document.createElement("div");
        symbol.className = "item-icon";

        if (discovered) {
            const image = document.createElement("img");
            image.src = artifact.image;
            image.alt = artifact.name;
            symbol.appendChild(image);
        } else {
            symbol.textContent = "?";
        }

        const name = document.createElement("strong");
        name.textContent = discovered ? artifact.name : "Objeto desconocido";

        const status = document.createElement("small");
        status.textContent = discovered ? "DESCUBIERTO" : "SIN DESCUBRIR";

        card.append(symbol, name, status);

        if (discovered) {
            card.addEventListener("click", () => openArtifact(artifact.id));
        }

        container.appendChild(card);
    });
}


/* ----------------------------------------
14. TOOL MENU
---------------------------------------- */

document.querySelectorAll(".tool-button")
    .forEach(button => {
        button.addEventListener("click", () => {
            const selectedPanel = button.dataset.panel;

            document.querySelectorAll(".tool-button")
                .forEach(item => item.classList.remove("active"));

            button.classList.add("active");

            document.querySelectorAll(".tool-panel")
                .forEach(panel => panel.classList.add("hidden"));

            const panel = document.getElementById(`${selectedPanel}-panel`);
            if (panel) panel.classList.remove("hidden");

            if (selectedPanel === "inventory") renderInventory();
            if (selectedPanel === "catalog") renderCatalog();
        });
    });


/* ----------------------------------------
15. NOTIFICATIONS
---------------------------------------- */

let notificationTimeout;

function showNotification(message) {
    if (!notification) return;

    notification.textContent = message;
    notification.classList.remove("hidden");

    clearTimeout(notificationTimeout);
    notificationTimeout = setTimeout(() => {
        notification.classList.add("hidden");
    }, 3000);
}


/* ----------------------------------------
16. ANIMATION TO CARD, TOAST Y REINICIO
---------------------------------------- */

let letterUnlockTimeout;
let tarjetasFotos = [];
let animandoFoto = false;
let touchStartX = 0;

function transicionarVista(mostrarCarta) {
    const overlay = document.getElementById("transicion-pagina");
    const vista = document.getElementById("vista-carta");
    const sobre = document.getElementById("sobre");

    if (!vista) return;

    const aplicarCambio = () => {
        if (mostrarCarta) {
            welcomeScreen?.classList.add("hidden");
            museumScreen?.classList.add("hidden");
            artifactModal?.classList.add("hidden");

            vista.classList.remove("hidden");
            window.scrollTo({ top: 0, behavior: "instant" });

            if (sobre) {
                sobre.classList.remove("abierto");
                setTimeout(() => sobre.classList.add("abierto"), 350);
            }
        } else {
            vista.classList.add("hidden");
            sobre?.classList.remove("abierto");

            museumScreen?.classList.remove("hidden");
            renderRoom();
            window.scrollTo({ top: 0, behavior: "instant" });
        }
    };

    if (!overlay) {
        aplicarCambio();
        return;
    }

    overlay.classList.add("activa");
    setTimeout(() => {
        aplicarCambio();
        overlay.classList.remove("activa");
    }, 550);
}

function showLetterUnlockToast(duration = 3200) {
    const toast = document.getElementById("letter-unlock-toast");
    if (!toast) return;

    clearTimeout(letterUnlockTimeout);
    toast.classList.remove("hidden");

    requestAnimationFrame(() => {
        toast.classList.add("visible");
    });

    letterUnlockTimeout = setTimeout(() => {
        toast.classList.remove("visible");
        setTimeout(() => {
            toast.classList.add("hidden");
        }, 350);
    }, duration);
}

function checkLetterUnlock(wasAlreadyComplete = false) {
    const isComplete = collectedArtifacts.length >= artifacts.length;
    if (!isComplete || wasAlreadyComplete) return;

    try {
        if (sessionStorage.getItem(LETTER_POPUP_KEY) === "1") return;
        sessionStorage.setItem(LETTER_POPUP_KEY, "1");
    } catch (_) {
        // Ignorar si sessionStorage no está disponible
    }

    setTimeout(() => showLetterUnlockToast(3200), 300);
}

function resetProgress() {
    try {
        localStorage.removeItem(STORAGE_KEY);
        sessionStorage.removeItem(LETTER_POPUP_KEY);
    } catch (_) {
        // Ignorar errores de storage
    }

    clearTimeout(letterUnlockTimeout);
    const toast = document.getElementById("letter-unlock-toast");
    toast?.classList.remove("visible");
    toast?.classList.add("hidden");

    collectedArtifacts = [];
    selectedArtifact = null;
    currentRoom = 0;

    document.getElementById("vista-carta")?.classList.add("hidden");
    document.getElementById("sobre")?.classList.remove("abierto");

    renderRoom();
    renderInventory();
    renderCatalog();
    updateProgress();
    showNotification("Partida reiniciada.");
}

function acomodarPilaFotos() {
    tarjetasFotos.forEach((card, i) => {
        card.classList.remove("pos-0", "pos-1", "pos-2", "saliendo");
        if (i === 0) card.classList.add("pos-0");
        else if (i === 1) card.classList.add("pos-1");
        else card.classList.add("pos-2");
    });
}

function siguienteFoto() {
    if (animandoFoto || tarjetasFotos.length < 2) return;
    animandoFoto = true;

    const primera = tarjetasFotos[0];
    primera.classList.add("saliendo");

    setTimeout(() => {
        tarjetasFotos.push(tarjetasFotos.shift());
        acomodarPilaFotos();
        animandoFoto = false;
    }, 450);
}

document.addEventListener("click", (event) => {
    if (event.target.closest("#btn-ir-carta")) {
        event.preventDefault();
        transicionarVista(true);
        return;
    }

    if (event.target.closest("#btn-volver")) {
        event.preventDefault();
        transicionarVista(false);
        return;
    }

    if (event.target.closest("#sobre")) {
        document.getElementById("sobre")?.classList.toggle("abierto");
        return;
    }

    if (event.target.closest("#btn-siguiente-foto, #pila-fotos")) {
        siguienteFoto();
        return;
    }

    if (event.target.closest("#reset-progress-button")) {
        if (confirm("¿Seguro que quieres reiniciar la partida y borrar los objetos encontrados?")) {
            resetProgress();
        }
    }
});

const pilaFotosEl = document.getElementById("pila-fotos");
pilaFotosEl?.addEventListener("touchstart", e => {
    touchStartX = e.changedTouches[0].clientX;
}, { passive: true });

pilaFotosEl?.addEventListener("touchend", e => {
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 40) siguienteFoto();
}, { passive: true });


/* ----------------------------------------
17. INITIALIZE
---------------------------------------- */

async function initGame() {
    await loadSelectedEdition();
    applyEdition();
    collectedArtifacts = loadProgress();
    tarjetasFotos = Array.from(document.querySelectorAll(".foto-card"));
    acomodarPilaFotos();
    updateProgress();

    console.log("The Forgotten Study is ready. Edition:", editionId);
    console.log("Collected artifacts:", collectedArtifacts);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGame);
} else {
    initGame();
}
