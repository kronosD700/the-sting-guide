# Accomplices

Accomplices become available over the course of the chapters and are recruited at the locations listed.
The percentages are their skill at opening **locks** and **safes** and at disabling **alarms**.
**Speed** is walking speed, **capacity** the maximum loot they can carry.
**Weight** is body weight. It counts towards the getaway car's load (see [Getaway car](#fluchtwagen)).
**Police record** shows how well known the accomplice is to the police.

!!! warning "Suspicion: police record from 50 %"
    At around 50 % police record the accomplice probably flees and is no longer available. Not verified yet.

!!! info "Chapter column"
    The **Chapter** column shows from when an accomplice is present. If you only find someone later, you cannot tell whether they were there earlier. Therefore:

    - **1**: confirmed from chapter 1
    - **≤ 3**: present by chapter 3 at the latest, earlier chapters not checked
    - **≥ 3**: not before chapter 3, confirmed absent in chapter 2
    - **2–3**: confirmed absent in chapter 1, seen in chapter 3; so they join in chapter 2 or 3
    - **?**: still open, see [Not yet assigned to a chapter](chapters.md#ohne-kapitel)

    The chapter values are an assumption (new accomplices with each new chapter) and have not yet been verified in the game.

!!! note "Missing"
    Can every accomplice be talked to, or are there some you cannot talk to?

## Loot share {#beuteanteil}

Before a heist the game shows, for Matt Tucker and each accomplice, what percentage of the loot they get.
The share is not fixed: it depends on who else is on the team. All teams here are from chapter 2.

| Team | Matt Tucker | Accomplices |
| --- | ---: | --- |
| Matt + Bingo | 64 % | Bingo 36 % |
| Matt + Elvira | 66 % | Elvira 34 % |
| Matt + Simon | 40 % | Simon 60 % |
| Matt + Nick | 34 % | Nick 66 % |
| Matt + Bingo + Bruno | 47 % | Bingo 26 %, Bruno 28 % |
| Matt + Nick + Matt Magoo | 23 % | Nick 46 %, Magoo 31 % |
| Matt + Bingo + Bruno + Elvira | 37 % | Bingo 21 %, Bruno 22 %, Elvira 20 % |

### The rule {#die-regel}

Everyone gets **share points**. For an accomplice this is the **sum of their three skills**
(locks + safes + alarms). The same goes for Matt Tucker himself: 25 + 3 + 2 = **30 points** (as of chapter 2,
see [Matt Tucker](matt-tucker.md)). The share is your own points divided by the sum of all points on the team.

| | Matt Tucker | Elvira | Bingo | Bruno | Matt Magoo | Simon | Nick |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Locks + safes + alarms | 30 | 16 | 17 | 18 | 41 | 46 | 60 |

Example Matt + Nick: 30 / (30 + 60) = 33 % for Matt, 60 / 90 = 67 % for Nick; in game 34 % and 66 %.
The rule matches all seven teams above within 1 %. The largest deviation is Matt + Bingo + Bruno: the game
shows 47 / 26 / 28 %, which adds up to 101 %, so its rounding is not quite clean. Other values such as capacity, speed or police record
do not fit (Simon has an 11 % police record but wants more than Bruno with 32 %).

It follows that:

- **Every skill point costs the same**, whether locks, safes or alarms. An accomplice with skills the heist does
  not need still gets paid for them.
- Every additional accomplice reduces **everyone's** share, including Matt Tucker's.
- A strong accomplice quickly pushes Matt Tucker below a third: with Nick alone he keeps 34 %.

### Improved skills count {#verbesserte-fahigkeiten-zahlen-mit}

The game uses the **current** skills, not the starting values. The same team Matt + Bingo at three points in
time shows this (see [Matt Tucker](matt-tucker.md)):

| When | Points Matt / Bingo | By the rule | In game |
| --- | ---: | ---: | ---: |
| Start of game | 10 / 17 | 37 % / 63 % | 37 % / 63 % |
| After the [gas station](locations/gas-station.md#coup) (only Bingo learned) | 10 / 20 | 33 % / 67 % | 33 % / 67 % |
| Chapter 2 (only Matt Tucker learned) | 30 / 17 | 64 % / 36 % | 64 % / 36 % |

It follows that: **whoever gets better wants more**, for Matt Tucker as well as for the accomplices. After the
gas station Bingo had locks +3 and asked for 67 % instead of 63 %.

## Learning {#lernen}

After each heist the **success statistics** show how every team member's values changed.
This applies to Matt Tucker and the accomplices alike, including the police record.

Working alone, Matt Tucker gained locks +20 and police record +9 by chapter 2, broken down heist by heist
under [Matt Tucker](matt-tucker.md#verlauf).

**Gas station with Bingo:** Bingo broke open a door and a cash register, Matt Tucker did nothing.
Afterwards Bingo had locks **+3** and police record **+2**, Matt Tucker **+0** everywhere
(see [Gas station](locations/gas-station.md#coup)). It follows that:

- **Whoever does nothing learns nothing**, but also gets no additional police record.
- A **cash register** counts towards **locks**, not safes.
- The gas station gave +4 alone (Matt Tucker) and +3 with Bingo as the only one breaking things open.

!!! note "Missing: how much do you learn from what?"
    - How many points does a single break-in give? Does the increase depend on the number of break-ins or on the
      size of the heist (cinema +11)?
    - Does it make a difference whether you break open a door or a window?
    - Does a safe raise the safes value?
    - What exactly makes the police record go up? Gas station and corner shop gave +2, the cinema +5.

## Getaway car {#fluchtwagen}

The same screen shows how much room in the getaway car is used. **Weight** counts towards the load,
probably including Matt Tucker's (75 kg). For the Snover Publicio Compact:

| Team | Weight incl. Matt Tucker | Car |
| --- | ---: | --- |
| Matt + Elvira | 140 kg | fits |
| Matt + Nick | 148 kg | fits |
| Matt + Bingo | 150 kg | fits |
| Matt + Simon | 150 kg | fits |
| Matt + Nick + Matt Magoo | 211 kg | **Overloaded!** |
| Matt + Bingo + Bruno | 245 kg | **Overloaded!** |

So the limit is between 150 and 211 kg. Besides Matt Tucker this car practically only has room
for **one** accomplice.

!!! note "Missing"
    What happens when it says "Overloaded!"? Can the heist not be started at all? Does the loot count towards the load too?

## Best per discipline

| Discipline | Accomplice | Value |
| --- | --- | --- |
| Locks | John Freitag | 92 % |
| Safes | Hob Fatface | 96 % |
| Alarms | Paul Pizzaface | 89 % |
| Capacity | Frank Stein | 85 kg |
| Speed | Zack Bloodhound, Matt Magoo, John Goth, Carmen Sanders | 120 % |

## All accomplices

| Name | Chapter | Location | Capacity | Locks | Safes | Alarms | Speed | Weight | Police record |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Bingo Bulbhead | [1](chapters.md#kapitel-1) | Behind the [cinema](locations/cinema.md) | 25 kg | 12 % | 0 % | 5 % | 110 % | 75 kg | 7 % |
| Elvira Bun | [1](chapters.md#kapitel-1) | [Harbour bar](locations/harbour-bar.md) | 20 kg | 3 % | 13 % | 0 % | 105 % | 65 kg | 6 % |
| Bruno Jackson | [1](chapters.md#kapitel-1) | [Motel](locations/motel.md) courtyard | 20 kg | 0 % | 4 % | 14 % | 60 % | 95 kg | 32 % |
| Zack Bloodhound | [≤ 2](chapters.md#kapitel-2) | [Jetties](locations/jetties.md) by the container cranes, south of the cannery | 15 kg | 21 % | 23 % | 20 % | 120 % | 65 kg | 11 % |
| Santa Claws | [≤ 2](chapters.md#kapitel-2) | Cell J5 of the [city map](map.md) | 40 kg | 30 % | 0 % | 0 % | 90 % | 105 kg | 16 % |
| Nick Dogface | [≤ 2](chapters.md#kapitel-2) | [Container yard](locations/container-yard.md) by the double door, south of the cannery | 35 kg | 13 % | 26 % | 21 % | 100 % | 73 kg | 38 % |
| Phil Lake | [≤ 2](chapters.md#kapitel-2) | [Sammy's Pub](locations/sammys-pub.md) | 35 kg | 5 % | 35 % | 2 % | 95 % | 80 kg | 17 % |
| Matt Magoo | [≤ 2](chapters.md#kapitel-2) | [Old Brazil Bar](locations/old-brazil-bar.md) | 45 kg | 29 % | 3 % | 9 % | 120 % | 63 kg | 25 % |
| Sister Nancy | [≤ 2](chapters.md#kapitel-2) | North of the [gas station](locations/gas-station.md), one level down below the car lifts | 20 kg | 19 % | 21 % | 23 % | 80 % | 55 kg | 11 % |
| Suzi Napkins | [≤ 2](chapters.md#kapitel-2) | In front of the [Westend Villa](locations/villa.md) | 48 kg | 5 % | 38 % | 5 % | 100 % | 60 kg | 24 % |
| Simon Trench | [≤ 2](chapters.md#kapitel-2) | East of [Sammy's Pub](locations/sammys-pub.md), cell D6 of the [city map](map.md) | 40 kg | 0 % | 8 % | 38 % | 70 % | 75 kg | 11 % |
| Bobby Beaver | [≤ 3](chapters.md#kapitel-3) | [Brazil Bar](locations/brazil-bar.md) | 25 kg | 15 % | 68 % | 26 % | 80 % | ? | ? |
| Eric Boredom | [≤ 3](chapters.md#kapitel-3) | [Brazil Bar](locations/brazil-bar.md) | 35 kg | 64 % | 23 % | 12 % | 100 % | ? | ? |
| Dan Dumbhole | [≤ 3](chapters.md#kapitel-3) | [Brazil Bar](locations/brazil-bar.md) | 20 kg | 35 % | 50 % | 33 % | 60 % | ? | ? |
| John Freitag | [≤ 3](chapters.md#kapitel-3) | Pavilion north of the [Westend Villa](locations/villa.md) | 30 kg | 92 % | 29 % | 45 % | 105 % | ? | ? |
| John Goth | [≤ 3](chapters.md#kapitel-3) | [Bully's Pub](locations/bullys-pub.md) | 45 kg | 26 % | 32 % | 71 % | 120 % | ? | ? |
| Harry Halfbacken | [≤ 3](chapters.md#kapitel-3) | [Sammy's Pub](locations/sammys-pub.md) | 30 kg | 15 % | 15 % | 13 % | 95 % | ? | ? |
| Carmen Sanders | [≤ 3](chapters.md#kapitel-3) | [Sammy's Pub](locations/sammys-pub.md) | 15 kg | 27 % | 25 % | 63 % | 120 % | ? | ? |
| David Shaggy | [≤ 3](chapters.md#kapitel-3) | [Old Brazil Bar](locations/old-brazil-bar.md) | 30 kg | 15 % | 14 % | 18 % | 110 % | ? | ? |
| Frank Stein | [≤ 3](chapters.md#kapitel-3) | Behind the [greenhouse](locations/greenhouse.md) | 85 kg | 75 % | 3 % | 2 % | 40 % | ? | ? |
| Winnie Wim | [≤ 3](chapters.md#kapitel-3) | South of the [Westend Villa](locations/villa.md), behind the sidewalk | 25 kg | 25 % | 20 % | 45 % | 115 % | ? | ? |
| Martin Bulldozer | [≤ 4](chapters.md#kapitel-4) | [Sammy's Pub](locations/sammys-pub.md) | 40 kg | 25 % | 28 % | 43 % | 90 % | ? | ? |
| Luigi Corleono[^1] | [≤ 4](chapters.md#kapitel-4) | [Sammy's Pub](locations/sammys-pub.md) | 30 kg | 65 % | 71 % | 20 % | 105 % | ? | ? |
| Hob Fatface | [≤ 4](chapters.md#kapitel-4) | [Sammy's Pub](locations/sammys-pub.md) | 40 kg | 63 % | 96 % | 20 % | 95 % | ? | ? |
| Greg Penhead | [≤ 4](chapters.md#kapitel-4) | [Sammy's Pub](locations/sammys-pub.md) | 35 kg | 25 % | 85 % | 20 % | 110 % | ? | ? |
| Gerald Piper | [≤ 4](chapters.md#kapitel-4) | [Zeppelin dock](locations/zeppelin-dock.md) (map corner) | 35 kg | 25 % | 45 % | 63 % | 90 % | ? | ? |
| Paul Pizzaface | [≤ 4](chapters.md#kapitel-4) | [Brazil Bar](locations/brazil-bar.md) | 40 kg | 30 % | 38 % | 89 % | 85 % | ? | ? |

[^1]: Spelling uncertain.
