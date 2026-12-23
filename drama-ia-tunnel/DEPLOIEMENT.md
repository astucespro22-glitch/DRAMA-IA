# 🚀 Guide de déploiement en 5 minutes — GitHub Pages + Brevo + Chariow

## 1. Mettre le tunnel en ligne gratuitement sur GitHub Pages
1. Connectez-vous sur GitHub (`astucespro22-glitch`).
2. Créez un nouveau dépôt public nommé **`drama-ia-tunnel`**.
3. Cliquez sur **uploading an existing file** et glissez tout le contenu de ce dossier (`index.html`, `capture.html`, `merci-capture.html`, `vente.html`, `paiement.html`, `merci-achat.html`, `config.js`, `assets/`, `marketing/`).
4. Allez dans **Settings > Pages**, choisissez la branche **`main`**, dossier **`/ (root)`**, puis cliquez sur **Save**.
5. Votre tunnel est en ligne à l'adresse :
   `https://astucespro22-glitch.github.io/drama-ia-tunnel/`
   - Capture : `.../capture.html`
   - Merci capture : `.../merci-capture.html`
   - Page de vente : `.../vente.html`
   - Paiement : `.../paiement.html`
   - Merci achat : `.../merci-achat.html`

## 2. Finaliser la redirection automatique dans Brevo
1. Retournez dans **Brevo > Marketing > Formulaires > DRAMA IA**.
2. À l'étape **4 — Paramètres**, cochez **Page de confirmation après validation du formulaire**.
3. Collez : `https://astucespro22-glitch.github.io/drama-ia-tunnel/merci-capture.html`
4. Enregistrez. *(Même si l'utilisateur reste sur la page, `capture.html` redirige déjà automatiquement vers `merci-capture.html`.)*

## 3. Connecter la redirection après paiement dans Chariow (optionnel)
Si Chariow propose une URL de redirection après achat sur le produit **DRAMA IA**, renseignez :
`https://astucespro22-glitch.github.io/drama-ia-tunnel/merci-achat.html`

## 4. Activer vos Pixels pub (optionnel)
Ouvrez simplement `config.js` et renseignez `metaPixelId`, `tiktokPixelId` ou `ga4MeasurementId`. Toutes les pages déclencheront automatiquement `PageView`, `Lead`, `InitiateCheckout` et `Purchase`.

## 5. Sécurité reCAPTCHA
Votre clé de site reCAPTCHA est configurée pour le domaine **`astucespro22-glitch.github.io`**. Par précaution, comme la clé secrète a été partagée dans une conversation, vous pouvez la régénérer ultérieurement dans la console Google reCAPTCHA et la mettre à jour dans **Brevo**.
