# 🏝️ IMMO TRANSAC - Site Web Immobilier Premium

![IMMO TRANSAC](assets/images/hero.png)

## 📋 Description

Site web moderne et premium pour **l'Agence IMMO TRANSAC**, leader digital de l'immobilier à La Réunion. Une refonte totale avec une identité visuelle forte en **Bleu Marine & Jaune Or**, pensée pour offrir l'excellence immobilière.

## ✨ Caractéristiques

### 🎨 Design Premium
- **Palette de Couleurs** : Bleu Marine (#003B5C) & Jaune Or (#FFC72C)
- **Typographie** : Outfit (titres) & Inter (corps de texte)
- **Effets Visuels** : Glassmorphism, animations fluides, micro-interactions
- **Responsive Design** : Optimisé pour tous les appareils

### 🔍 Barre de Recherche Innovante
- Design horizontal épuré type "pilule"
- Filtres intégrés : Offre, Type, Ville, Budget, Surface
- Bouton de recherche circulaire minimaliste
- Adaptation mobile intelligente

### 📱 Fonctionnalités
- ✅ Estimation gratuite en ligne (3 clics)
- ✅ Galerie de biens immobiliers
- ✅ Section "À Propos" avec présentation de l'agence
- ✅ Reconnaissance TV (Passage sur TF1)
- ✅ Formulaire de contact
- ✅ Footer complet avec liens utiles
- ✅ Navigation sticky avec effet de scroll
- ✅ Animations au défilement (Scroll Reveal)

## 🚀 Technologies Utilisées

- **HTML5** - Structure sémantique optimisée SEO
- **CSS3** - Design system complet avec variables CSS
- **JavaScript (Vanilla)** - Interactions et animations
- **Lucide Icons** - Bibliothèque d'icônes moderne
- **Google Fonts** - Outfit & Inter

## 📁 Structure du Projet

```
IMMOTRANSAC/
│
├── index.html              # Page principale
├── README.md              # Documentation
│
├── assets/
│   ├── css/
│   │   └── style.css      # Styles principaux
│   │
│   ├── js/
│   │   └── main.js        # Scripts JavaScript
│   │
│   └── images/
│       ├── hero.png       # Image d'en-tête
│       ├── landscape.png  # Paysage de La Réunion
│       └── interior.png   # Intérieur moderne
```

## 🛠️ Installation & Utilisation

### Méthode simple (sans serveur)
```bash
# Cloner le dépôt
git clone https://github.com/grdndev/immotransak_website.git

# Ouvrir le fichier
cd immotransak_website
open index.html  # Mac
# ou
start index.html  # Windows
```

### Avec serveur local (recommandé)
```bash
# Cloner le dépôt
git clone https://github.com/grdndev/immotransak_website.git
cd immotransak_website

# Utiliser Python pour un serveur local
python3 -m http.server 8000

# Ou avec Node.js
npx http-server
```

Puis ouvrir : `http://localhost:8000`

## 🎯 Sections du Site

1. **Navigation** - Menu sticky avec effet vitré au scroll
2. **Hero** - Section d'accueil avec barre de recherche intégrée
3. **Services Rapides** - 3 cartes cliquables (Biens, Estimation, Blog)
4. **Biens à Vendre** - Galerie des dernières propriétés
5. **À Propos** - Histoire et expertise de l'agence
6. **Reconnaissance TF1** - Section de preuve sociale
7. **Pourquoi Nous Choisir** - Avantages clés
8. **Contact** - Formulaire et coordonnées
9. **Footer** - Navigation complète et informations légales

## 🎨 Palette de Couleurs

```css
--primary: #003B5C       /* Bleu Marine Profond */
--primary-light: #005a8b /* Bleu Clair */
--accent: #FFC72C        /* Jaune Or */
--accent-dark: #e5b327   /* Jaune Foncé */
--white: #ffffff         /* Blanc Pur */
--off-white: #f8f9fa     /* Blanc Cassé */
--text: #333333          /* Texte Principal */
--text-muted: #666666    /* Texte Secondaire */
```

## 📱 Responsive Breakpoints

- **Desktop** : > 968px
- **Tablet** : 576px - 968px
- **Mobile** : < 576px

## 🔧 Personnalisation

### Modifier les couleurs
Éditer les variables dans `assets/css/style.css` (lignes 3-17)

### Ajouter des biens immobiliers
Dupliquer les blocs `.listing-card` dans `index.html` (lignes 129-172)

### Modifier les villes de recherche
Éditer les options du select "Ville" dans `index.html` (lignes 70-78)

## 📞 Contact

**Agence IMMO TRANSAC**  
📍 344 avenue des Mascareignes, 97440 Saint-André  
📞 06 92 78 28 78

**Réseaux Sociaux**  
- 👥 Facebook : +40 000 abonnés  
- 📸 Instagram : +11 000 followers  
- 🎵 TikTok : +11 000 followers  
- 🎥 YouTube

## 📄 License

© 2026 Agence Immo Transac Réunion. Tous droits réservés.

## 👨‍💻 Développement

Site développé avec passion pour offrir l'excellence immobilière digitale à La Réunion.

---

**🎓 Depuis plus de 15 ans, vendeurs et acquéreurs réunionnais nous font confiance pour concrétiser leurs projets dans les meilleures conditions.**

⚜️ **Offrez-vous l'Excellence Immobilière à La Réunion avec l'Agence Immo Transac.**
