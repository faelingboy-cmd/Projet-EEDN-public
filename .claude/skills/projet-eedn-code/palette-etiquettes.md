# Palette des étiquettes : Veille

Version 1 (4 décembre 2026). Décision du porteur (`../docs/decisions.md`, 4 décembre 2026) : chaque étiquette reçoit à sa création une couleur tirée au hasard dans cette palette de 50 couleurs uniques. Ajout du projet, absent de shadcn.

## Règles
- Badge d'étiquette sans bordure : fond de la couleur, texte de la même teinte en foncé (thème clair) ; fond foncé et texte clair (thème sombre).
- Tirage au hasard parmi les couleurs que l'utilisateur n'a pas encore utilisées ; quand les 50 ont servi, une couleur déjà prise est réutilisée (comportement à confirmer).
- Le nom de l'étiquette porte toujours le sens : la couleur aide à repérer, elle n'est jamais seule (RGAA, point 3). À 50 couleurs, deux teintes voisines restent difficiles à distinguer d'un coup d'œil.
- Teintes exclues : rouge, vert et bleu des alertes (erreur, succès, information), à moins de 14° de teinte oklch.

## Construction
25 teintes oklch réparties hors des zones exclues, chacune en deux niveaux :
- niveau 1 : fond L 0,95 C 0,045 ; texte L 0,42 C 0,11 ; sombre : fond L 0,33 C 0,07, texte L 0,91 C 0,06 ;
- niveau 2 : fond L 0,895 C 0,07 ; texte L 0,38 C 0,11 ; sombre : fond L 0,27 C 0,07, texte L 0,86 C 0,08.
Valeurs converties en hexadécimal (sRGB, chroma réduite si hors gamut). Contrastes calculés selon la formule WCAG le 4 décembre 2026 : de 7.08 à 7.71 en clair, de 9.26 à 10.01 en sombre (minimum RGAA : 4,5 pour 1). À vérifier sur les pages construites en semaine 6.

## Les 50 couleurs

| # | Teinte (°) | Niveau | Fond clair | Texte clair | Contraste | Fond sombre | Texte sombre | Contraste |
|---|---|---|---|---|---|---|---|---|
| 1 | 0,0 | 1 | #FEE8EE | #7B2E4B | 7,71 | #522434 | #FFD4E0 | 9,48 |
| 2 | 39,1 | 1 | #FEE9E2 | #7D3319 | 7,61 | #532718 | #FFD7CA | 9,47 |
| 3 | 50,1 | 1 | #FEEADF | #7A3701 | 7,6 | #512910 | #FFD8C3 | 9,47 |
| 4 | 61,1 | 1 | #FFEADA | #723E03 | 7,5 | #4F2C07 | #FFD9BB | 9,37 |
| 5 | 72,2 | 1 | #FEEBD4 | #6B4400 | 7,36 | #4B2E01 | #FBDCB6 | 9,47 |
| 6 | 83,2 | 1 | #FDEDCD | #644801 | 7,36 | #463100 | #F5DFB5 | 9,47 |
| 7 | 94,2 | 1 | #F8EFCD | #5C4C00 | 7,32 | #403402 | #EEE1B5 | 9,4 |
| 8 | 105,2 | 1 | #F2F1CE | #544F02 | 7,31 | #3B3700 | #E7E4B6 | 9,33 |
| 9 | 116,3 | 1 | #ECF3D1 | #4B5300 | 7,22 | #343A07 | #DEE7BA | 9,26 |
| 10 | 127,3 | 1 | #E6F5D5 | #3D5701 | 7,18 | #2B3C10 | #D6E9BF | 9,26 |
| 11 | 166,4 | 1 | #D3F9E8 | #025C42 | 7,08 | #00402D | #BCEFD8 | 9,3 |
| 12 | 177,5 | 1 | #D0F9EE | #055A4D | 7,17 | #023F35 | #B7EFE1 | 9,32 |
| 13 | 188,5 | 1 | #CDF9F4 | #035955 | 7,2 | #023E3B | #B4EFE9 | 9,38 |
| 14 | 199,5 | 1 | #CCF8FA | #04585C | 7,19 | #003E40 | #B3EEF1 | 9,31 |
| 15 | 210,5 | 1 | #CEF7FF | #025763 | 7,22 | #023D45 | #B3EDF8 | 9,33 |
| 16 | 221,6 | 1 | #D8F4FE | #04566A | 7,19 | #013C4B | #B6EBFE | 9,32 |
| 17 | 232,6 | 1 | #DEF2FE | #015474 | 7,23 | #003B52 | #C0E8FF | 9,29 |
| 18 | 243,6 | 1 | #E1F1FE | #025180 | 7,31 | #0D3956 | #C8E6FE | 9,33 |
| 19 | 282,8 | 1 | #ECEDFE | #464386 | 7,52 | #313058 | #DCDEFF | 9,41 |
| 20 | 293,8 | 1 | #EFECFE | #513F82 | 7,59 | #382D56 | #E2DCFF | 9,49 |
| 21 | 304,8 | 1 | #F3EAFF | #5B3B7D | 7,62 | #3E2B52 | #E9D9FF | 9,47 |
| 22 | 315,8 | 1 | #F8E8FF | #643775 | 7,67 | #43294E | #F1D6FD | 9,47 |
| 23 | 326,9 | 1 | #FFE5FE | #6B346C | 7,67 | #482748 | #F8D4F7 | 9,49 |
| 24 | 337,9 | 1 | #FEE6F6 | #723262 | 7,61 | #4C2642 | #FDD3EF | 9,46 |
| 25 | 348,9 | 1 | #FFE7F2 | #773057 | 7,66 | #4F253B | #FED3E7 | 9,45 |
| 26 | 0,0 | 2 | #FECDDB | #6E2340 | 7,57 | #401525 | #FEBCCF | 9,84 |
| 27 | 39,1 | 2 | #FED1C1 | #71280C | 7,51 | #421809 | #FFC0AB | 9,79 |
| 28 | 50,1 | 2 | #FED2B9 | #6B2F00 | 7,45 | #401A01 | #FDC2A2 | 9,82 |
| 29 | 61,1 | 2 | #FED3AF | #633500 | 7,43 | #3C1E00 | #F8C69C | 9,83 |
| 30 | 72,2 | 2 | #FAD6AA | #5C3A02 | 7,41 | #372100 | #F2C997 | 9,84 |
| 31 | 83,2 | 2 | #F3D9A8 | #563E00 | 7,34 | #332401 | #EBCD95 | 9,83 |
| 32 | 94,2 | 2 | #EBDCA8 | #504100 | 7,31 | #2F2601 | #E2D195 | 9,86 |
| 33 | 105,2 | 2 | #E3E0AA | #494401 | 7,35 | #2B2801 | #D8D597 | 9,87 |
| 34 | 116,3 | 2 | #D9E3AE | #404802 | 7,25 | #252A00 | #CED89C | 9,88 |
| 35 | 127,3 | 2 | #D0E6B4 | #344B01 | 7,27 | #1D2C00 | #C3DBA3 | 9,9 |
| 36 | 166,4 | 2 | #B0ECD2 | #014F39 | 7,24 | #002F20 | #9EE2C5 | 9,9 |
| 37 | 177,5 | 2 | #AAECDC | #004E42 | 7,26 | #002E26 | #96E3D0 | 10,01 |
| 38 | 188,5 | 2 | #A6ECE5 | #004D49 | 7,3 | #012D2B | #92E2DB | 10,01 |
| 39 | 199,5 | 2 | #A5EBEE | #024C4F | 7,31 | #002D2F | #90E1E5 | 9,95 |
| 40 | 210,5 | 2 | #A6EAF6 | #054B55 | 7,33 | #012C33 | #91E0EE | 10,01 |
| 41 | 221,6 | 2 | #A9E8FE | #004A5D | 7,33 | #002C38 | #95DEF7 | 9,93 |
| 42 | 232,6 | 2 | #B5E4FE | #004965 | 7,24 | #022A3C | #9BDBFD | 9,97 |
| 43 | 243,6 | 2 | #BFE1FE | #02466F | 7,31 | #002944 | #A8D7FE | 9,86 |
| 44 | 282,8 | 2 | #D7D9FF | #3C377A | 7,56 | #222047 | #CACCFE | 9,94 |
| 45 | 293,8 | 2 | #DED6FF | #473376 | 7,57 | #291E45 | #D3C8FF | 9,87 |
| 46 | 304,8 | 2 | #E6D3FE | #503071 | 7,55 | #2E1C41 | #DDC4FC | 9,85 |
| 47 | 315,8 | 2 | #EFCFFC | #582C69 | 7,58 | #331A3D | #E6C2F5 | 9,88 |
| 48 | 326,9 | 2 | #F6CDF5 | #602960 | 7,55 | #381838 | #EEBFED | 9,82 |
| 49 | 337,9 | 2 | #FCCBED | #662656 | 7,54 | #3B1732 | #F4BDE3 | 9,77 |
| 50 | 348,9 | 2 | #FECCE3 | #6A244C | 7,6 | #3E162C | #FABCD9 | 9,78 |
