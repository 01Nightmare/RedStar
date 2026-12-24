# RedStar Themes

[![Marketplace](https://img.shields.io/visual-studio-marketplace/v/01Nightmare.redstar-theme?label=Marketplace)](https://marketplace.visualstudio.com/items?itemName=01Nightmare.redstar-theme)
[![Installs](https://img.shields.io/visual-studio-marketplace/i/01Nightmare.redstar-theme)](https://marketplace.visualstudio.com/items?itemName=01Nightmare.redstar-theme)
[![License](https://img.shields.io/github/license/01Nightmare/RedStar)](LICENSE)

<img src="assets/redstart-marketplace-banner.png" alt="REDSTART Themes - constructivist color themes for VS Code" width="900">

RedStar Themes regroupe deux familles de themes pour Visual Studio Code :

- **Red Star** : une palette rouge, noire et or.
- **Marx** : une palette noir, blanc et rouge vif.

## Identite

- **Red Star** : nom officiel du theme et du package.
- **Redstart** : identite visuelle, logo et direction graphique.
- **Reddy** : mascotte, un rougequeue constructiviste.

### Apercu pixel art

<img src="assets/redstart-pixel-art.png" alt="Version pixel art de l'identite REDSTART" width="260">

## Themes disponibles

- **RedStar-Light** : interface claire, papier ivoire et accents rouges.
- **RedStar-Dark** : interface sombre, noir charbon et rouges profonds.
- **Marx-light** : interface claire, papier gris et rouge vif.
- **Marx-dark** : interface sombre, noir editorial et rouge vif.

## Apercus dans VS Code

| RedStar Dark | RedStar Light |
| --- | --- |
| <img src="assets/redstar-dark-screenshot.png" alt="RedStar Dark dans Visual Studio Code" width="420"> | <img src="assets/redstar-light-screenshot.png" alt="RedStar Light dans Visual Studio Code" width="420"> |

## Installation locale

### Tester avec F5

1. Ouvrir **le dossier `RedStar` lui-meme** dans Visual Studio Code.
2. Appuyer sur `F5` et choisir **Run RedStar Theme** si VS Code le demande.
3. Dans la fenetre **Extension Development Host**, ouvrir la palette de commandes.
4. Executer **Preferences: Color Theme**, puis choisir un theme RedStar ou Marx.

### Installer dans VS Code

Depuis un terminal situe dans ce dossier :

```powershell
npx @vscode/vsce package
code --install-extension .\redstar-theme-1.0.4.vsix
```

## Licence

Ce projet est distribue sous licence **MIT**. Vous pouvez l'utiliser, le modifier et le redistribuer en conservant l'avis de copyright et la licence.

Copyright (c) 2026 **01Nightmare**.

## Publication

Le package est publie sous le publisher Marketplace **01Nightmare**.
