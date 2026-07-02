// Configuration de la passerelle de communication Essamnova (Firebase/API)
const ESSAMNOVA_CONFIG = {
    projectId: "essamnova-app-2026",
    databaseURL: "https://essamnova-app-2026-default-rtdb.firebaseio.com",
    status: "CONNECTÉ",
    apiVersion: "v1.0.0"
};

console.log("Passerelle réseau Essamnova initialisée. Statut : " + ESSAMNOVA_CONFIG.status);
