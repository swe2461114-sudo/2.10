# Малчны хөтөч – Mongolian Herder's Livestock Guide (SPA)

Таван хошуу малын лавлах, үүлдрийн сан, сүргийн өвсний тооцоолуур. Vanilla JavaScript (ES modules) SPA.

## Хуудсууд
- **Тойм** – аймгийн tile-grid зураглал, аймаг дээр дарж холбогдох үүлдрийг сонгоно
- **Хайлт** – sidebar хайлт, шүүлт, зургийн modal (zoom, drag, fullscreen)
- **Тооцоолуур** – хонин толгой, өвлийн өвсний хэрэгцээ, нөөцийн хангамж
- **Эх сурвалж** – PDF гарын авлага (modal), албан ёсны сайтууд
- **Холбоо барих**, Footer, MN/EN хэл

## Ажиллуулах
```
npm run build:data     # breeds.json, зураг, images.json
node src/tools/generate-map-svg.mjs   # map.svg
cd src && python -m http.server 8000
```
(ES module тул file:// биш, local server-ээр нээнэ.)

## GitHub Pages
`docs/` хавтсыг copy хийж publish: Settings → Pages → master /docs
