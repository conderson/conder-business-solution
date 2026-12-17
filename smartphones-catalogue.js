const iphoneModels = [
    "iPhone X",
    "iPhone XR",
    "iPhone XS",
    "iPhone XS Max",
    "iPhone 11",
    "iPhone 11 Pro",
    "iPhone 11 Pro Max",
    "iPhone SE (2e génération)",
    "iPhone 12 mini",
    "iPhone 12",
    "iPhone 12 Pro",
    "iPhone 12 Pro Max",
    "iPhone 13 mini",
    "iPhone 13",
    "iPhone 13 Pro",
    "iPhone 13 Pro Max",
    "iPhone SE (3e génération)",
    "iPhone 14",
    "iPhone 14 Plus",
    "iPhone 14 Pro",
    "iPhone 14 Pro Max",
    "iPhone 15",
    "iPhone 15 Plus",
    "iPhone 15 Pro",
    "iPhone 15 Pro Max",
    "iPhone 16e",
    "iPhone 16",
    "iPhone 16 Plus",
    "iPhone 16 Pro",
    "iPhone 16 Pro Max",
    "iPhone 17e",
    "iPhone 17",
    "iPhone 17 Air",
    "iPhone 17 Pro",
    "iPhone 17 Pro Max",
    "iPhone 18 Pro",
    "iPhone 18 Pro Max"
];

const samsungModels = [
    "Galaxy S26 Ultra",
    "Galaxy S26+",
    "Galaxy S26",
    "Galaxy S25 Ultra",
    "Galaxy S25+",
    "Galaxy S25",
    "Galaxy S24 Ultra",
    "Galaxy S24+",
    "Galaxy S24",
    "Galaxy S23 Ultra",
    "Galaxy A57 5G",
    "Galaxy A55 5G",
    "Galaxy A54 5G",
    "Galaxy A53 5G",
    "Galaxy A52 5G",
    "Galaxy A51",
    "Galaxy A50",
    "Galaxy A37 5G",
    "Galaxy A27 5G",
    "Galaxy A17 5G",
    "Galaxy Z Fold8 Ultra",
    "Galaxy Z Fold8",
    "Galaxy Z Fold7",
    "Galaxy Z Flip8",
    "Galaxy Z Flip7",
    "Galaxy Z Flip6",
    "Galaxy Note20 Ultra",
    "Galaxy Note20",
    "Galaxy Note10+",
    "Galaxy Note9"
];

const licensedPhotos = {
    "iPhone 13": {
        src: "images/real-photos/iphone-13-user.webp",
        alt: "Photo d’un iPhone 13, vu de face et de dos",
        credit: "Image fournie par CONDER BUSINESS SOLUTION"
    },
    "iPhone 13 Pro": {
        src: "images/real-photos/iphone-13-pro-user.webp",
        alt: "Photo d’un iPhone 13 Pro, vu de face et de dos",
        credit: "Image fournie par CONDER BUSINESS SOLUTION"
    },
    "iPhone 14 Pro Max": {
        src: "images/real-photos/iphone-14-pro-max.webp",
        alt: "Photo de l’iPhone 14 Pro Max, vu de face et de dos",
        credit: "Image fournie par CONDER BUSINESS SOLUTION"
    },
    "iPhone 15 Pro Max": {
        src: "images/real-photos/iphone-15-pro-max-user.jpg",
        alt: "Photo du dos d’un iPhone 15 Pro Max",
        credit: "Image fournie par CONDER BUSINESS SOLUTION"
    },
    "iPhone 15 Pro": {
        src: "images/real-photos/iphone-15-pro-user.webp",
        alt: "Photo d’un iPhone 15 Pro, vu de face et de dos",
        credit: "Image fournie par CONDER BUSINESS SOLUTION"
    },
    "iPhone 15": {
        src: "images/real-photos/iphone-15-user.webp",
        alt: "Photo d’un iPhone 15, vu de face et de dos",
        credit: "Image fournie par CONDER BUSINESS SOLUTION"
    },
    "iPhone 16": {
        src: "images/real-photos/iphone-16-user.webp",
        alt: "Photo d’un iPhone 16, vu de face et de dos",
        credit: "Image fournie par CONDER BUSINESS SOLUTION"
    },
    "Galaxy Note20 Ultra": {
        src: "images/real-photos/galaxy-note20-ultra-user.webp",
        alt: "Photo d’un Galaxy Note20 Ultra et de son stylet",
        credit: "Image fournie par CONDER BUSINESS SOLUTION"
    },
    "Galaxy S23 Ultra": {
        src: "images/real-photos/galaxy-s23-ultra.jpg",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S23_Ultra_2024.jpg",
        author: "Captainmorlypogi1959",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr"
    },
    "Galaxy S24 Ultra": {
        src: "images/real-photos/galaxy-s24-ultra.jpg",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S24_Ultra.jpg",
        author: "Vis M",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr"
    }
};

const phoneGrid = document.getElementById("smartphoneModelGrid");
const modelCount = document.getElementById("modelCount");
const filterButtons = document.querySelectorAll("[data-model-filter]");

if (!phoneGrid || !modelCount || filterButtons.length === 0) {
    throw new Error("Les éléments de la galerie de smartphones sont introuvables.");
}

const models = [
    ...iphoneModels.map(function (name) {
        return { name: name, brand: "apple" };
    }),
    ...samsungModels.map(function (name) {
        return { name: name, brand: "samsung" };
    })
];

function escapeXml(value) {
    return value.replace(/[<>&'"]/g, function (character) {
        const entities = {
            "<": "&lt;",
            ">": "&gt;",
            "&": "&amp;",
            "'": "&apos;",
            "\"": "&quot;"
        };
        return entities[character];
    });
}

function getFamily(model) {
    if (model.name.includes("Fold")) {
        return "fold";
    }

    if (model.name.includes("Flip")) {
        return "flip";
    }

    if (model.name.includes("Note")) {
        return "note";
    }

    if (model.name.includes(" A")) {
        return "a";
    }

    return model.brand === "apple" ? "iphone" : "galaxy";
}

function getCameraCount(model, family) {
    if (family === "flip") {
        return 2;
    }

    if (family === "fold" || family === "note" || family === "a") {
        return 3;
    }

    if (model.name.includes("Pro") || model.name.includes("Ultra")) {
        return family === "iphone" ? 3 : 4;
    }

    if (model.name.includes("SE") || model.name.includes("16e") || model.name.includes("17e")) {
        return 1;
    }

    return 2;
}

function createCameraMarkup(count, family) {
    let markup = "";

    for (let index = 0; index < count; index += 1) {
        const x = family === "iphone" ? 183 + (index % 2) * 25 : 180;
        const y = family === "iphone" ? 112 + Math.floor(index / 2) * 25 : 112 + index * 25;

        markup += `<circle cx="${x}" cy="${y}" r="8" fill="#07111f" stroke="#9eb1c8" stroke-width="2"/>`;
        markup += `<circle cx="${x}" cy="${y}" r="3" fill="#4fc6f3"/>`;
    }

    return markup;
}

function createPhoneArtwork(model, index) {
    const family = getFamily(model);
    const isApple = model.brand === "apple";
    const isFoldable = family === "fold" || family === "flip";
    const cameraCount = getCameraCount(model, family);
    const colors = isApple
        ? ["#b6c4d5", "#d0b998", "#263348", "#7d95ae", "#d4d8df", "#416b8a"]
        : ["#28364a", "#6984a6", "#9d83aa", "#428e8e", "#c5ced8", "#324e72"];
    const frameColor = colors[index % colors.length];
    const backgroundId = `phone-bg-${index}`;
    const screenId = `phone-screen-${index}`;
    const title = escapeXml(model.name);
    const brandLabel = isApple ? "IPHONE" : "SAMSUNG GALAXY";
    const cameraMarkup = createCameraMarkup(cameraCount, family);
    const backDevice = family === "fold"
        ? `<g transform="rotate(-8 260 275)">
            <rect x="134" y="130" width="226" height="255" rx="27" fill="${frameColor}" stroke="#d4deeb" stroke-width="5"/>
            <rect x="146" y="142" width="202" height="230" rx="18" fill="#111c30"/>
            <path d="M247 145v224" stroke="#637994" stroke-width="3" opacity=".8"/>
            <rect x="156" y="153" width="44" height="63" rx="12" fill="#1d2b40"/>
            ${cameraMarkup}
            <path d="M275 235h50m-50 13h38m-38 13h45" stroke="#6386a5" stroke-width="4" stroke-linecap="round"/>
        </g>`
        : family === "flip"
            ? `<g transform="rotate(-8 260 275)">
                <rect x="169" y="111" width="150" height="286" rx="27" fill="${frameColor}" stroke="#d4deeb" stroke-width="5"/>
                <rect x="181" y="123" width="126" height="126" rx="18" fill="#15243a"/>
                <rect x="181" y="260" width="126" height="124" rx="18" fill="url(#${screenId})"/>
                <path d="M177 255h134" stroke="#8ca0b8" stroke-width="7"/>
                <rect x="185" y="134" width="54" height="65" rx="12" fill="#24344a"/>
                ${cameraMarkup}
            </g>`
            : `<g transform="rotate(-8 250 270)">
                <rect x="150" y="91" width="190" height="337" rx="29" fill="${frameColor}" stroke="#d4deeb" stroke-width="5"/>
                <rect x="160" y="101" width="170" height="317" rx="23" fill="${isApple ? "#d6dbe2" : "#182337"}"/>
                <rect x="169" y="109" width="152" height="301" rx="19" fill="${frameColor}"/>
                <rect x="176" y="116" width="65" height="85" rx="15" fill="${isApple ? "#aebac7" : "#26364d"}"/>
                ${cameraMarkup}
                <path d="M263 124v278" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>
            </g>`;
    const frontCutout = isApple
        ? `<rect x="429" y="104" width="68" height="17" rx="9" fill="#101725"/>`
        : `<circle cx="463" cy="111" r="7" fill="#0b1321" stroke="#667b95" stroke-width="2"/>`;
    const foldSeam = isFoldable
        ? `<path d="M450 119v282" stroke="#c3d1e0" stroke-opacity=".36" stroke-width="3"/>`
        : "";
    const deviceTag = family === "fold" ? "ÉCRAN PLIABLE" : family === "flip" ? "FORMAT PLIANT" : isApple ? "DESIGN IPHONE" : "SÉRIE GALAXY";

    return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="750" viewBox="0 0 720 500" role="img" aria-labelledby="title-${index} desc-${index}">
        <title id="title-${index}">${title} — illustration indicative</title>
        <desc id="desc-${index}">Illustration vectorielle haute résolution d'un téléphone ${title}, non contractuelle.</desc>
        <defs>
            <linearGradient id="${backgroundId}" x2="1" y2="1"><stop stop-color="#102b4c"/><stop offset="1" stop-color="#07152a"/></linearGradient>
            <linearGradient id="${screenId}" x2="1" y2="1"><stop stop-color="#11a8e8"/><stop offset=".52" stop-color="#3e5da1"/><stop offset="1" stop-color="#d5aa6b"/></linearGradient>
            <filter id="shadow-${index}" x="-.3" y="-.3" width="1.7" height="1.8"><feGaussianBlur stdDeviation="13"/></filter>
        </defs>
        <rect width="720" height="500" fill="url(#${backgroundId})"/>
        <circle cx="550" cy="225" r="210" fill="#1388cf" opacity=".13"/>
        <path d="M0 390q186-63 350 10t370-12v112H0z" fill="#061326" opacity=".62"/>
        <ellipse cx="371" cy="419" rx="225" ry="27" fill="#000" opacity=".42" filter="url(#shadow-${index})"/>
        <text x="34" y="42" fill="#9bdfff" font-family="Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="3">${brandLabel}</text>
        <text x="34" y="77" fill="#fff" font-family="Arial,sans-serif" font-size="22" font-weight="700">${title}</text>
        <text x="686" y="462" fill="#f3c95e" font-family="Arial,sans-serif" font-size="11" font-weight="700" text-anchor="end" letter-spacing="2">${deviceTag}</text>
        ${backDevice}
        <g transform="rotate(5 480 270)">
            <rect x="390" y="89" width="174" height="333" rx="30" fill="#dbe4ed" stroke="#f4f7fb" stroke-width="4"/>
            <rect x="399" y="98" width="156" height="315" rx="24" fill="#101827"/>
            <rect x="406" y="105" width="142" height="301" rx="19" fill="url(#${screenId})"/>
            <path d="M406 276q68-100 142-32v162H406z" fill="#f3d09a" opacity=".45"/>
            <path d="M406 323q72-78 142-31v114H406z" fill="#122245" opacity=".55"/>
            ${foldSeam}
            ${frontCutout}
            <path d="M433 365h88m-88 12h60" stroke="#fff" stroke-opacity=".4" stroke-width="4" stroke-linecap="round"/>
        </g>
    </svg>`;
}

function createModelCard(model, index) {
    const card = document.createElement("article");
    card.className = "phone-model-card";
    card.dataset.brand = model.brand;

    const photo = licensedPhotos[model.name];
    let visual;

    if (photo) {
        visual = document.createElement("img");
        visual.className = "phone-model-art";
        visual.src = photo.src;
        visual.alt = photo.alt || `Photographie réelle du modèle ${model.name}`;
        visual.width = 1080;
        visual.height = 750;
        visual.loading = "lazy";
        visual.decoding = "async";
    } else {
        visual = document.createElement("div");
        visual.className = "phone-model-art-placeholder";
        visual.setAttribute("aria-hidden", "true");
    }

    const information = document.createElement("div");
    information.className = "phone-model-info";

    const brand = document.createElement("p");
    brand.className = "phone-model-brand";
    brand.textContent = model.brand === "apple" ? "Apple · iPhone" : "Samsung · Galaxy";

    const name = document.createElement("h4");
    name.textContent = model.name;

    const note = document.createElement("p");
    note.className = "phone-model-note";
    note.textContent = photo
        ? "Photo réelle · disponibilité à confirmer"
        : "Photo réelle non disponible actuellement";

    const orderLink = document.createElement("a");
    orderLink.className = "phone-model-order";
    orderLink.href = `https://wa.me/22607572037?text=${encodeURIComponent(`Bonjour, votre modèle ${model.name} est-il disponible ?`)}`;
    orderLink.target = "_blank";
    orderLink.rel = "noopener noreferrer";
    orderLink.textContent = "Demander sur WhatsApp →";
    orderLink.setAttribute("aria-label", `Demander la disponibilité du ${model.name} sur WhatsApp`);

    const informationElements = [brand, name, note];

    if (photo) {
        const credit = document.createElement("p");
        credit.className = "phone-photo-credit";

        if (photo.credit) {
            credit.textContent = photo.credit;
        } else {
            const sourceLink = document.createElement("a");
            sourceLink.href = photo.sourceUrl;
            sourceLink.target = "_blank";
            sourceLink.rel = "noopener noreferrer";
            sourceLink.textContent = photo.author;

            const licenseLink = document.createElement("a");
            licenseLink.href = photo.licenseUrl;
            licenseLink.target = "_blank";
            licenseLink.rel = "noopener noreferrer";
            licenseLink.textContent = photo.license;

            credit.append(
                document.createTextNode("Photo redimensionnée sans recadrage : "),
                sourceLink,
                document.createTextNode(" · "),
                licenseLink
            );
        }
        informationElements.push(credit);
    }

    informationElements.push(orderLink);
    information.append(...informationElements);
    card.append(visual, information);
    return card;
}

const modelCards = models.map(createModelCard);
phoneGrid.append(...modelCards);

function setModelFilter(filter) {
    let visibleCount = 0;

    modelCards.forEach(function (card) {
        const isVisible = filter === "all" || card.dataset.brand === filter;
        card.hidden = !isVisible;

        if (isVisible) {
            visibleCount += 1;
        }
    });

    filterButtons.forEach(function (button) {
        const isActive = button.dataset.modelFilter === filter;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    const brandLabel = filter === "apple" ? "modèles iPhone" : filter === "samsung" ? "modèles Samsung" : "modèles";
    modelCount.textContent = `${visibleCount} ${brandLabel} présentés · disponibilité à confirmer sur WhatsApp.`;
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        setModelFilter(button.dataset.modelFilter);
    });
});

setModelFilter("all");
