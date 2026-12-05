# Valenced Gradients

**[Download the all-in-one plugin ZIP](https://raw.githubusercontent.com/micdihishard/valenced-gradients/main/plugins/valenced-gradients.zip)** — one install adds both **Deepwater** (17 animated gradients) and **Color Deck** (the OG animated Blue, Green and Red plus 14 darker still gradients). Pick colors inside Valenced, not in a browser.

## Install on Android

1. Download the ZIP above. Leave it zipped; don't use GitHub's **Code → Download ZIP**.
2. In **Valenced → Plugins → Install from file**, select `valenced-gradients.zip` and enable **Valenced Gradients**. Allow the Themes dependencies if prompted. If you already have the standalone packs, disable them to avoid duplicate entries.
3. Open **Valenced → Themes → Background** and choose **From theme**.
4. Go to **Themes → Colors**, open **Deepwater** or **Color Deck**, and tap a palette. To switch later, just come back here.

**No Colors picker?** Enable the official **Themes** plugin (`valenced.settings.themes`). If every palette shows the same image, make sure **Background** is set to **From theme**, not **Custom image** or **None**.

## Install from the Valenced plugin repository instead

In Valenced's **Plugins** settings, add a repository and paste this URL:

```text
https://raw.githubusercontent.com/micdihishard/valenced-gradients/main/index.json
```

Install **Valenced Gradients** from the repository for both packs, then follow steps 3–4 above. This URL is a plugin repository, **not** a Legacy Themes import link.

## Optional Termux download command

```sh
curl -fL --create-dirs -o "$HOME/storage/shared/plugins/valenced-gradients.zip" \
  https://raw.githubusercontent.com/micdihishard/valenced-gradients/main/plugins/valenced-gradients.zip
```

This downloads the same ZIP to `/storage/emulated/0/plugins/` (Termux needs shared-storage access). Finish the install inside Valenced as described above.

![Original animated Deepwater Blue gradient](deepwater/assets/blue.gif)
