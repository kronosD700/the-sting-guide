# Komplizen

Komplizen werden im Laufe der Kapitel verfügbar und an den angegebenen Orten angeworben.
Die Prozentwerte geben die Fähigkeit beim Öffnen von **Schlössern**, **Safes** und beim
Ausschalten von **Alarmanlagen** an. **Tempo** ist die Laufgeschwindigkeit, **Traglast** die maximale Beute.
**Gewicht** ist das Körpergewicht. Es zählt zur Zuladung des Fluchtwagens (siehe [Fluchtwagen](#fluchtwagen)).
**Polizeiakten** gibt an, wie bekannt der Komplize bei der Polizei ist.

!!! warning "Verdacht: Polizeiakten ab 50 %"
    Bei etwa 50 % Polizeiakten flüchtet der Komplize vermutlich und ist danach nicht mehr verfügbar. Noch nicht überprüft.

!!! info "Kapitel-Angaben"
    Die Spalte **Kapitel** zeigt, ab wann ein Komplize da ist. Wer jemanden erst später findet, weiß nicht, ob er schon früher da war. Deshalb:

    - **1**: sicher ab Kapitel 1
    - **≤ 3**: spätestens ab Kapitel 3, früher wurde nicht nachgesehen
    - **≥ 3**: frühestens ab Kapitel 3, in Kapitel 2 sicher noch nicht da
    - **2–3**: in Kapitel 1 sicher noch nicht da, ab Kapitel 3 gesehen; kommt also in Kapitel 2 oder 3 dazu
    - **?**: noch offen, siehe [Noch keinem Kapitel zugeordnet](chapters.md#ohne-kapitel)

    Die Kapitel-Angaben sind eine Annahme (neue Komplizen mit jedem neuen Kapitel) und noch nicht im Spiel überprüft.

!!! note "Fehlt noch"
    Kann man alle Komplizen ansprechen, oder gibt es auch welche, mit denen man nicht reden kann?

## Beuteanteil

Vor dem Coup zeigt das Spiel bei Matt Tucker und jedem Komplizen, wie viel Prozent der Beute er bekommt.
Der Anteil ist kein fester Wert: Er hängt davon ab, wer sonst noch mitmacht. Alle Teams hier sind aus Kapitel 2.

| Team | Matt Tucker | Komplizen |
| --- | ---: | --- |
| Matt + Bingo | 64 % | Bingo 36 % |
| Matt + Elvira | 66 % | Elvira 34 % |
| Matt + Simon | 40 % | Simon 60 % |
| Matt + Nick | 34 % | Nick 66 % |
| Matt + Bingo + Bruno | 47 % | Bingo 26 %, Bruno 28 % |
| Matt + Nick + Matt Magoo | 23 % | Nick 46 %, Magoo 31 % |
| Matt + Bingo + Bruno + Elvira | 37 % | Bingo 21 %, Bruno 22 %, Elvira 20 % |

### Die Regel

Jeder bekommt **Anteil-Punkte**. Bei einem Komplizen ist das die **Summe seiner drei Fähigkeiten**
(Schloss + Safe + Alarm). Das gilt auch für Matt Tucker selbst: 25 + 3 + 2 = **30 Punkte** (Stand Kapitel 2,
siehe [Matt Tucker](matt-tucker.md)). Der Anteil ist die eigene Punktzahl geteilt durch die Summe aller Punkte im Team.

| | Matt Tucker | Elvira | Bingo | Bruno | Matt Magoo | Simon | Nick |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Schloss + Safe + Alarm | 30 | 16 | 17 | 18 | 41 | 46 | 60 |

Beispiel Matt + Nick: 30 / (30 + 60) = 33 % für Matt, 60 / 90 = 67 % für Nick, im Spiel 34 % und 66 %.
Die Regel trifft alle sieben Teams oben auf unter 1 %. Die größte Abweichung hat Matt + Bingo + Bruno: Das Spiel
zeigt 47 / 26 / 28 %, zusammen 101 %, rundet also nicht ganz sauber. Andere Werte wie Traglast, Tempo oder Polizeiakten
passen nicht (Simon hat 11 % Polizeiakten, will aber mehr als Bruno mit 32 %).

Daraus folgt:

- **Jeder Fähigkeitspunkt kostet gleich viel**, egal ob Schloss, Safe oder Alarm. Ein Komplize mit Fähigkeiten,
  die der Coup gar nicht braucht, kassiert trotzdem dafür.
- Jeder zusätzliche Komplize kostet **alle** anderen Anteile, auch den von Matt Tucker.
- Ein starker Komplize drückt Matt Tucker schnell unter ein Drittel: Mit Nick allein bleiben ihm 34 %.

### Verbesserte Fähigkeiten zählen mit

Das Spiel rechnet mit den **aktuellen** Fähigkeiten, nicht mit den Anfangswerten. Das zeigt dasselbe Team
Matt + Bingo zu drei Zeitpunkten (siehe [Matt Tucker](matt-tucker.md)):

| Zeitpunkt | Punkte Matt / Bingo | Nach der Regel | Im Spiel |
| --- | ---: | ---: | ---: |
| Spielbeginn | 10 / 17 | 37 % / 63 % | 37 % / 63 % |
| Nach der [Tankstelle](locations/gas-station.md#coup) (nur Bingo hat gelernt) | 10 / 20 | 33 % / 67 % | 33 % / 67 % |
| Kapitel 2 (nur Matt Tucker hat gelernt) | 30 / 17 | 64 % / 36 % | 64 % / 36 % |

Daraus folgt: **Wer besser wird, will mehr**, das gilt für Matt Tucker genauso wie für die Komplizen. Nach der
Tankstelle hatte Bingo Schloss +3 und verlangte 67 % statt 63 %.

## Lernen {#lernen}

Nach jedem Coup zeigt die **Erfolgsstatistik**, wie sich die Werte jedes Teammitglieds verändert haben.
Das gilt für Matt Tucker und für die Komplizen gleichermaßen, auch bei den Polizeiakten.

Matt Tucker hat bis Kapitel 2 allein Schloss +20 und Polizeiakten +9 gesammelt, Coup für Coup aufgeschlüsselt
unter [Matt Tucker](matt-tucker.md#verlauf).

**Tankstelle mit Bingo:** Bingo hat eine Tür und eine Kasse aufgebrochen, Matt Tucker hat nichts gemacht.
Danach hatte Bingo Schloss **+3** und Polizeiakten **+2**, Matt Tucker überall **+0**
(siehe [Tankstelle](locations/gas-station.md#coup)). Daraus folgt:

- **Wer nichts tut, lernt nichts**, bekommt aber auch keine Polizeiakten dazu.
- Eine **Kasse** zählt zu **Schloss**, nicht zu Safe.
- Die Tankstelle brachte allein (Matt Tucker) +4, mit Bingo als Einzigem, der aufbricht, +3.

!!! note "Fehlt noch: Wie viel lernt man wodurch?"
    - Wie viele Punkte bringt ein einzelner Aufbruch? Hängt der Zuwachs von der Zahl der Aufbrüche ab oder von der
      Größe des Coups (Kino +11)?
    - Macht es einen Unterschied, ob man eine Tür oder ein Fenster aufbricht?
    - Steigt bei einem Safe der Safe-Wert?
    - Wodurch steigen die Polizeiakten genau? Tankstelle und Tante Emma Laden brachten +2, das Kino +5.

## Fluchtwagen {#fluchtwagen}

Im selben Bildschirm zeigt der Fluchtwagen, wie viel Platz schon verbraucht ist. Das **Gewicht** zählt zur
Zuladung, vermutlich auch das von Matt Tucker (75 kg). Beim Snover Publicio Compact:

| Team | Gewicht mit Matt Tucker | Wagen |
| --- | ---: | --- |
| Matt + Elvira | 140 kg | passt |
| Matt + Nick | 148 kg | passt |
| Matt + Bingo | 150 kg | passt |
| Matt + Simon | 150 kg | passt |
| Matt + Nick + Matt Magoo | 211 kg | **Überladen!** |
| Matt + Bingo + Bruno | 245 kg | **Überladen!** |

Die Grenze liegt also zwischen 150 und 211 kg. In diesem Wagen ist neben Matt Tucker praktisch
nur Platz für **einen** Komplizen.

!!! note "Fehlt noch"
    Was passiert bei „Überladen!“? Kann man den Coup dann gar nicht starten? Zählt die Beute ebenfalls zur Zuladung?

## Die Besten je Disziplin

| Disziplin | Komplize | Wert |
| --- | --- | --- |
| Schloss | John Freitag | 92 % |
| Safe | Hob Fatface | 96 % |
| Alarm | Paul Pizzaface | 89 % |
| Traglast | Frank Stein | 85 kg |
| Tempo | Zack Bloodhound, Matt Magoo, John Goth, Carmen Sanders | 120 % |

## Alle Komplizen

| Name | Kapitel | Fundort | Traglast | Schloss | Safe | Alarm | Tempo | Gewicht | Polizeiakten |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Bingo Bulbhead | [1](chapters.md#kapitel-1) | Hinter dem [Kino](locations/cinema.md) | 25 kg | 12 % | 0 % | 5 % | 110 % | 75 kg | 7 % |
| Elvira Bun | [1](chapters.md#kapitel-1) | [Hafenkneipe](locations/harbour-bar.md) | 20 kg | 3 % | 13 % | 0 % | 105 % | 65 kg | 6 % |
| Bruno Jackson | [1](chapters.md#kapitel-1) | Innenhof des [Motels](locations/motel.md) | 20 kg | 0 % | 4 % | 14 % | 60 % | 95 kg | 32 % |
| Zack Bloodhound | [≤ 2](chapters.md#kapitel-2) | [Stege](locations/jetties.md) bei den Container-Kränen, südlich der Konservenfabrik | 15 kg | 21 % | 23 % | 20 % | 120 % | 65 kg | 11 % |
| Santa Claws | [≤ 2](chapters.md#kapitel-2) | Feld J5 der [Stadtkarte](map.md) | 40 kg | 30 % | 0 % | 0 % | 90 % | 105 kg | 16 % |
| Nick Dogface | [≤ 2](chapters.md#kapitel-2) | [Containergelände](locations/container-yard.md) an der Doppeltür, südlich der Konservenfabrik | 35 kg | 13 % | 26 % | 21 % | 100 % | 73 kg | 38 % |
| Phil Lake | [≤ 2](chapters.md#kapitel-2) | [Sammy's Pub](locations/sammys-pub.md) | 35 kg | 5 % | 35 % | 2 % | 95 % | 80 kg | 17 % |
| Matt Magoo | [≤ 2](chapters.md#kapitel-2) | [Old Brazil Bar](locations/old-brazil-bar.md) | 45 kg | 29 % | 3 % | 9 % | 120 % | 63 kg | 25 % |
| Sister Nancy | [≤ 2](chapters.md#kapitel-2) | Nördlich der [Tankstelle](locations/gas-station.md), eine Ebene tiefer unter den Hebebühnen für Autos | 20 kg | 19 % | 21 % | 23 % | 80 % | 55 kg | 11 % |
| Suzi Napkins | [≤ 2](chapters.md#kapitel-2) | Vor der [Westend Villa](locations/villa.md) | 48 kg | 5 % | 38 % | 5 % | 100 % | 60 kg | 24 % |
| Simon Trench | [≤ 2](chapters.md#kapitel-2) | Östlich von [Sammy's Pub](locations/sammys-pub.md), Feld D6 der [Stadtkarte](map.md) | 40 kg | 0 % | 8 % | 38 % | 70 % | 75 kg | 11 % |
| Bobby Beaver | [≤ 3](chapters.md#kapitel-3) | [Brazil Bar](locations/brazil-bar.md) | 25 kg | 15 % | 68 % | 26 % | 80 % | ? | ? |
| Eric Boredom | [≤ 3](chapters.md#kapitel-3) | [Brazil Bar](locations/brazil-bar.md) | 35 kg | 64 % | 23 % | 12 % | 100 % | ? | ? |
| Dan Dumbhole | [≤ 3](chapters.md#kapitel-3) | [Brazil Bar](locations/brazil-bar.md) | 20 kg | 35 % | 50 % | 33 % | 60 % | ? | ? |
| John Freitag | [≤ 3](chapters.md#kapitel-3) | Pavillon nördlich der [Westend Villa](locations/villa.md) | 30 kg | 92 % | 29 % | 45 % | 105 % | ? | ? |
| John Goth | [≤ 3](chapters.md#kapitel-3) | [Bully's Pub](locations/bullys-pub.md) | 45 kg | 26 % | 32 % | 71 % | 120 % | ? | ? |
| Harry Halfbacken | [≤ 3](chapters.md#kapitel-3) | [Sammy's Pub](locations/sammys-pub.md) | 30 kg | 15 % | 15 % | 13 % | 95 % | ? | ? |
| Carmen Sanders | [≤ 3](chapters.md#kapitel-3) | [Sammy's Pub](locations/sammys-pub.md) | 15 kg | 27 % | 25 % | 63 % | 120 % | ? | ? |
| David Shaggy | [≤ 3](chapters.md#kapitel-3) | [Old Brazil Bar](locations/old-brazil-bar.md) | 30 kg | 15 % | 14 % | 18 % | 110 % | ? | ? |
| Frank Stein | [≤ 3](chapters.md#kapitel-3) | Hinter dem [Gewächshaus](locations/greenhouse.md) | 85 kg | 75 % | 3 % | 2 % | 40 % | ? | ? |
| Winnie Wim | [≤ 3](chapters.md#kapitel-3) | Südlich der [Westend Villa](locations/villa.md), hinter dem Gehweg | 25 kg | 25 % | 20 % | 45 % | 115 % | ? | ? |
| Martin Bulldozer | [≤ 4](chapters.md#kapitel-4) | [Sammy's Pub](locations/sammys-pub.md) | 40 kg | 25 % | 28 % | 43 % | 90 % | ? | ? |
| Luigi Corleono[^1] | [≤ 4](chapters.md#kapitel-4) | [Sammy's Pub](locations/sammys-pub.md) | 30 kg | 65 % | 71 % | 20 % | 105 % | ? | ? |
| Hob Fatface | [≤ 4](chapters.md#kapitel-4) | [Sammy's Pub](locations/sammys-pub.md) | 40 kg | 63 % | 96 % | 20 % | 95 % | ? | ? |
| Greg Penhead | [≤ 4](chapters.md#kapitel-4) | [Sammy's Pub](locations/sammys-pub.md) | 35 kg | 25 % | 85 % | 20 % | 110 % | ? | ? |
| Gerald Piper | [≤ 4](chapters.md#kapitel-4) | [Zeppelin-Dock](locations/zeppelin-dock.md) (Kartenecke) | 35 kg | 25 % | 45 % | 63 % | 90 % | ? | ? |
| Paul Pizzaface | [≤ 4](chapters.md#kapitel-4) | [Brazil Bar](locations/brazil-bar.md) | 40 kg | 30 % | 38 % | 89 % | 85 % | ? | ? |

[^1]: Schreibweise unsicher.
