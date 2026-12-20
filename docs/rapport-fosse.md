# Rapport : la fosse pédologique et l'analyse du sol

## La parcelle

- **Lieu** : Yamoussoukro, INP-HB Nord, Digital Farming School
- **Date** : 12 décembre 2026
- **Culture précédente** : manioc
- **Équipe** : A4B4

## Matériel utilisé

| Usage | Matériel |
|---|---|
| Dégager la végétation | machette |
| Creuser | pioche, picasse, daba, pelle |
| Évacuer la terre | seau |
| Observer et noter | code de couleurs Munsell, fiches de terrain |
| Mesurer | **À compléter** (mètre ruban, règle graduée…) |
| Se repérer | GPS Garmin |

## Réalisation de la fosse

**Dimensions** :

| Mesure | Valeur |
|---|---|
| Profondeur | 1,20 m |
| Longueur | 1 m |
| Largeur | 1 m |

**Volume de terre extrait : le calcul expliqué simplement**

Le volume d'une fosse en forme de boîte (un pavé) se calcule en multipliant ses trois dimensions, **toutes en mètres** :

```
Volume = longueur × largeur × profondeur
       = 1 m × 1 m × 1,20 m
       = 1,20 m³
```

## Description des horizons

Notre fosse présente **5 horizons** avec des transitions entre eux. Il n'y avait pas de litière sur notre profil. Les horizons ont été déterminés par l'observation (vue, toucher), puis la couleur a été notée avec le code Munsell.

| Horizon | Profondeur (cm) | Type | Couleur (Munsell) | Texture | Structure | Racines | Observations |
|---|---|---|---|---|---|---|---|
| 1 | 0 – 3 | Ap (matière organique précédente) | 10R 4/1 · gris rougeâtre foncé |
| 2 | 3 – 37/38 | A1 | 5YR 5/2 · gris rougeâtre |
| 3 | 37/38 – 61 | A/B (transition) | 10YR 5/6 · brun jaunâtre | Plus foncé que l'horizon 5 |
| 4 | 61 – 111 | B | 5YR 4/6 · rouge jaunâtre |
| 5 | 111 – 120 | B/C | 7.5YR 6/8 · jaune rougeâtre | Plus clair que l'horizon 3 |


### Comment l'outil raisonne

Pour chaque culture choisie, l'outil fait trois vérifications :

1. **pH** : le pH du sol est-il entre `phMin` et `phMax` ?
2. **Texture** : la texture du sol est-elle dans la liste `textures` de la culture ?
3. **Matière organique** : le taux est-il au moins égal à `matiereOrganiqueMin` ?

Puis, pour l'azote, le phosphore et le potassium :

```
à ajouter par hectare (kg/ha) = besoin de la culture − quantité dans le sol
(si le résultat est négatif ou nul : suffisant, on ajoute 0)
à ajouter pour la parcelle (kg) = à ajouter par hectare × surfaceHa
```

Exemple fictif avec une culture qui demande 100 kg N/ha, un sol qui en contient 45 et une parcelle de 2 ha : 100 − 45 = 55 kg N/ha à ajouter, soit 55 × 2 = 110 kg pour la parcelle.

## Sources

- Cours de pédologie et fiches de terrain de l'équipe A4B4 (12 décembre 2026)
- Code de couleurs Munsell
- Besoins des cultures : voir la section « Sources et crédits » de `documentation-technique.md`
