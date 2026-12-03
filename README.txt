LOCKIN — notifications iPhone (prototype Web Push)
1. Installer Node.js LTS et Git si nécessaire. Décompresser ce dossier.
2. Dans ce dossier, ouvrir un terminal et exécuter npm install puis npx web-push generate-vapid-keys.
3. Dans Netlify, ajouter les variables VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT (mailto:ton-adresse-email). Ne jamais publier la clé privée. Garder les mêmes clés lors des mises à jour.
4. Déployer via un dépôt Git connecté au site Netlify existant (pas un simple glisser-déposer). Le netlify.toml configure public/ et les fonctions. Vérifier la fonction dispatch planifiée chaque minute et les quotas de votre offre.
5. Ouvrir LOCKIN depuis son icône écran d’accueil, iOS 16.4+. Dans Timer, appuyer Activer / tester les notifications et autoriser. Vérifier la notification test. Démarrer un Pomodoro, verrouiller l’iPhone et vérifier la réception. Tester aussi pause/reprise et annulation.
Limites : connexion nécessaire, envoi à la minute (retard habituel jusqu’à une minute plus livraison), aucun délai garanti, pas de notification pour chrono libre. Si une annulation échoue hors ligne, l’ancienne notification peut partir. Prototype non testé sur Netlify/iPhone. Avant diffusion publique, ajouter quotas par utilisateur et protection anti-abus, améliorer gestion concurrente des jobs. Conserver même origine pour les données locales.
