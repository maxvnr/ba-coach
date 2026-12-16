# BA Coach — alle vragen

194 vragen: 37 officiële Wooclap-vragen en 157 nieuwe vragen uit de slides en papers. Gegenereerd door `scripts/build_questions.py`; de rekenvragen zijn gecontroleerd met `verify_math.py`.


## Wooclap — de 37 officiële oefenvragen


### wooclap-q01 · Data exploration *(1 antwoord)*

In what situations is it more informative to report the median than the mean? Why?


- ▫️ **A.** The median is more informative if the data is normally distributed.  
  *Fout: bij een normale verdeling zijn mean en median vrijwel gelijk, dus de mediaan voegt dan niets toe.*
- ✅ **B.** The median is more informative to report if there are outliers in the data, specifically if outliers only occur on one side of the distribution.  
  *Goed: uitschieters aan één kant trekken het gemiddelde mee, terwijl de mediaan op zijn plek blijft.*
- ▫️ **C.** The median is more informative if there are no outliers present in the data.  
  *Fout: zonder uitschieters zijn mean en median ongeveer gelijk; dan is de mediaan niet extra informatief.*
- ▫️ **D.** The median is usually not more informative than the mean.  
  *Fout: bij scheve data met uitschieters is de mediaan juist wél informatiever.*

**Antwoord:** B

**Uitleg:** De mediaan is ongevoelig voor uitschieters: één extreem hoge waarde trekt het gemiddelde mee, maar verschuift de middelste waarde nauwelijks. Bij een scheve verdeling (uitschieters aan één kant, zoals inkomens) geeft de mediaan daarom een eerlijker beeld van een 'typische' waarde. Bij een normale verdeling zonder uitschieters liggen mean en median vrijwel gelijk, dus dan is de mediaan niet informatiever.

**Simpel gezegd:** Tien mensen in een café verdienen €3.000; dan loopt een miljardair binnen. Het gemiddelde inkomen schiet naar miljoenen, de mediaan blijft €3.000. Ezelsbruggetje: de mediaan 'staat in het midden van de rij' en trekt zich niets aan van één reus achteraan.

*Bron: L01 slide 35*


### wooclap-q02 · Visualisatie-valkuilen *(meerdere antwoorden mogelijk)*

What is wrong in this visualisation?


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 300" width="100%" style="max-width:560px" role="img" aria-label="Bar chart with Year 1 to Year 5 and a much taller TOTAL bar, no y-axis labels" font-family="system-ui, sans-serif"><line x1="10" x2="550" y1="250.0" y2="250.0" stroke="#a1a1a6" stroke-dasharray="2 4" stroke-width="1"/><line x1="10" x2="550" y1="217.1" y2="217.1" stroke="#a1a1a6" stroke-dasharray="2 4" stroke-width="1"/><line x1="10" x2="550" y1="184.3" y2="184.3" stroke="#a1a1a6" stroke-dasharray="2 4" stroke-width="1"/><line x1="10" x2="550" y1="151.4" y2="151.4" stroke="#a1a1a6" stroke-dasharray="2 4" stroke-width="1"/><line x1="10" x2="550" y1="118.6" y2="118.6" stroke="#a1a1a6" stroke-dasharray="2 4" stroke-width="1"/><line x1="10" x2="550" y1="85.7" y2="85.7" stroke="#a1a1a6" stroke-dasharray="2 4" stroke-width="1"/><line x1="10" x2="550" y1="52.9" y2="52.9" stroke="#a1a1a6" stroke-dasharray="2 4" stroke-width="1"/><rect x="22" y="171.1" width="62" height="78.9" fill="#30b0ff"/><text x="53.0" y="189.1" text-anchor="middle" font-size="14" font-weight="700" fill="#111">$120m</text><text x="53.0" y="274" text-anchor="middle" font-size="13" font-weight="700" fill="#f5f5f7">YEAR 1</text><rect x="112" y="184.3" width="62" height="65.7" fill="#30b0ff"/><text x="143.0" y="202.3" text-anchor="middle" font-size="14" font-weight="700" fill="#111">$100m</text><text x="143.0" y="274" text-anchor="middle" font-size="13" font-weight="700" fill="#f5f5f7">YEAR 2</text><rect x="202" y="210.6" width="62" height="39.4" fill="#30b0ff"/><text x="233.0" y="228.6" text-anchor="middle" font-size="14" font-weight="700" fill="#111">$60m</text><text x="233.0" y="274" text-anchor="middle" font-size="13" font-weight="700" fill="#f5f5f7">YEAR 3</text><rect x="292" y="227.0" width="62" height="23.0" fill="#30b0ff"/><text x="323.0" y="221.0" text-anchor="middle" font-size="14" font-weight="700" fill="#f5f5f7">$35m</text><text x="323.0" y="274" text-anchor="middle" font-size="13" font-weight="700" fill="#f5f5f7">YEAR 4</text><rect x="382" y="243.4" width="62" height="6.6" fill="#30b0ff"/><text x="413.0" y="237.4" text-anchor="middle" font-size="14" font-weight="700" fill="#f5f5f7">$10m</text><text x="413.0" y="274" text-anchor="middle" font-size="13" font-weight="700" fill="#f5f5f7">YEAR 5</text><rect x="472" y="36.4" width="62" height="213.6" fill="#30b0ff"/><text x="503.0" y="54.4" text-anchor="middle" font-size="14" font-weight="700" fill="#111">$325m</text><text x="503.0" y="274" text-anchor="middle" font-size="13" font-weight="700" fill="#f5f5f7">TOTAL</text><line x1="10" x2="550" y1="250" y2="250" stroke="#a1a1a6" stroke-width="1.5"/></svg>


- ✅ **A.** It is misleading as the total is shown as another bar, where you would expect the next year to be.  
  *Goed: de TOTAL-staaf staat waar je 'jaar 6' verwacht en laat de jaarwaarden klein lijken.*
- ▫️ **B.** The growth of the company seems to increase every year but this is false since the chart shows a cumulative growth.  
  *Fout: de jaarstaven zijn niet cumulatief en ze dalen juist (120 → 10).*
- ▫️ **C.** The total value of the last bar seems to be incorrect.  
  *Fout: 120 + 100 + 60 + 35 + 10 = 325, dus het totaal klopt.*
- ✅ **D.** There are no y-axis labels  
  *Goed: er staan geen labels of schaalwaarden op de y-as.*

**Antwoord:** A, D

**Uitleg:** De TOTAL-staaf staat op dezelfde as als de jaren, waardoor je hem leest als 'jaar 6' en de jaarlijkse waarden erbij in het niet vallen; dat is misleidend ('parts and sums'). Daarnaast heeft de y-as geen labels. De jaren zijn gewone, niet-cumulatieve waarden die juist dalen (120 → 10), en het totaal klopt: 120 + 100 + 60 + 35 + 10 = 325.

**Simpel gezegd:** Stel dat je je weekuitgaven per dag in een grafiek zet en daarnaast een staaf 'hele week'. Die laatste staaf is zo hoog dat alle dagen piepklein lijken, terwijl hij iets totaal anders meet. Totalen horen in een apart getal of een aparte grafiek.

*Bron: L02 slide 52 (Parts and sums)*


### wooclap-q03 · Confusion matrix *(rekenvraag)*

What is the recall of the Cat class

| | Truth: Cat | Truth: Dog |
|---|---|---|
| **Assigned: Cat** | 10 | 10 |
| **Assigned: Dog** | 20 | 40 |


- ▫️ **A.** 0  
  *Fout: recall 0 zou betekenen dat geen enkele echte kat als kat is herkend, maar dat gebeurde 10 keer.*
- ✅ **B.** 1/3  
  *Goed: 10 van de 30 echte katten (kolom 'Truth: Cat') zijn gevonden, dus recall = 1/3.*
- ▫️ **C.** 1/2  
  *Fout: 1/2 is 10 van de 20 kat-voorspellingen (de rij), dat is de precision.*
- ▫️ **D.** 1  
  *Fout: recall 1 zou betekenen dat geen enkele kat als hond is geclassificeerd, maar dat gebeurde 20 keer.*

**Antwoord:** B

**Uitleg:** Recall kijkt naar de kolom van de echte klasse: er zijn 10 + 20 = 30 echte katten, en daarvan zijn er 10 ook als kat herkend. Dus recall = 10/30 = 1/3. 1/2 krijg je als je per ongeluk de rij 'Assigned: Cat' neemt (10 van de 20 kat-voorspellingen klopt): dat is de precision. Let op de oriëntatie: rijen zijn hier 'Assigned', kolommen 'Truth'.

**Simpel gezegd:** Denk aan een zoekhond die katten moet vinden: recall is 'hoeveel van alle katten in het huis heb je gevonden?'. Er waren er 30, hij vond er 10, dus een derde. Ezelsbruggetje: Recall = Real (kolom van de echte klasse).

**Berekening:**

- TP (assigned Cat, truth Cat) = 10
- FN (assigned Dog, truth Cat) = 20
- Recall = 10 / (10 + 20) = **1/3**
- Ter vergelijking: precision = 10 / (10 + 10) = 1/2 (de rij)

*Bron: L03 slide 29–33*


### wooclap-q04 · Confusion matrix *(rekenvraag)*

Given the following confusion matrix, what is the Precision for label 1?

| | Expected 1 | Expected 2 | Expected 3 | Expected 4 |
|---|---|---|---|---|
| **Predicted 1** | 52 | 3 | 7 | 2 |
| **Predicted 2** | 2 | 28 | 2 | 0 |
| **Predicted 3** | 5 | 2 | 25 | 12 |
| **Predicted 4** | 1 | 1 | 9 | 40 |


- ▫️ **A.** Precision = TP / (TP + FP) = 181 / (181 + (3+7+2)) = 0.9378  
  *Fout: 181 hoort niet bij label 1; de TP van label 1 is 52.*
- ▫️ **B.** Precision = TP / (TP + FN) = 52 / (52 + (2+5+1)) = 0.866  
  *Fout: dit is TP/(TP+FN), de recall (kolom), niet de precision.*
- ✅ **C.** Precision = TP / (TP + FP) = 52 / (52 + (3+7+2)) = 0.8125  
  *Goed: rij 'Predicted 1' geeft 52 goed van 64 voorspellingen, dus 0.8125.*
- ▫️ **D.** Precision = TP / (TP + FN) = 52 / (52 + (3+7+2)) = 0.8125  
  *Fout: het getal klopt, maar precision is TP/(TP+FP), niet TP/(TP+FN).*

**Antwoord:** C

**Uitleg:** Precision voor label 1 kijkt naar de rij 'Predicted 1': van alle 64 keer dat het model label 1 voorspelde, waren er 52 goed. Dus TP / (TP + FP) = 52 / (52 + 3 + 7 + 2) = 0.8125. Optie D geeft hetzelfde getal, maar met de formule van recall (TP + FN), dus die klopt niet; optie B is de recall (de kolom), en optie A gebruikt een getal dat niet bij label 1 hoort (181) als TP.

**Simpel gezegd:** Precision is 'als het alarm afgaat, hoe vaak klopt het dan?'. Het model riep 64 keer 'label 1' en had 52 keer gelijk. Ezelsbruggetje: Precision = Predicted (rij van wat het model zei).

**Berekening:**

- TP = 52
- FP = 3 + 7 + 2 = 12 (rij Predicted 1)
- Precision = 52 / 64 = **0.8125**
- De formule moet TP / (TP + **FP**) zijn: optie D heeft het goede getal met de verkeerde formule

*Bron: L03 slide 29, L04 slide 12–13*


### wooclap-q05 · Confusion matrix *(rekenvraag)*

Given the following confusion matrix, what is the Recall for label 1?

| | Expected 1 | Expected 2 | Expected 3 | Expected 4 |
|---|---|---|---|---|
| **Predicted 1** | 52 | 3 | 7 | 2 |
| **Predicted 2** | 2 | 28 | 2 | 0 |
| **Predicted 3** | 5 | 2 | 25 | 12 |
| **Predicted 4** | 1 | 1 | 9 | 40 |


- ▫️ **A.** Recall = TP / (TP + FP) = 181 / (181 + (3+7+2)) = 0.9378  
  *Fout: 181 hoort niet bij label 1 en de formule is die van precision.*
- ✅ **B.** Recall = TP / (TP + FN) = 52 / (52 + (2+5+1)) = 0.866  
  *Goed: van de 60 echte items met label 1 zijn er 52 gevonden, dus ≈ 0.866.*
- ▫️ **C.** Recall = TP / (TP + FP) = 52 / (52 + (3+7+2)) = 0.8125  
  *Fout: dit is TP/(TP+FP), de precision (rij), al staat er 'Recall' voor.*
- ▫️ **D.** Recall = TP / (TP + FN) = 52 / (52 + (3+7+2)) = 0.8125  
  *Fout: de formule klopt, maar 3+7+2 zijn de FP's uit de rij; de FN's staan in de kolom (2+5+1).*

**Antwoord:** B

**Uitleg:** Recall voor label 1 kijkt naar de kolom 'Expected 1': van de 60 items die echt label 1 hebben, heeft het model er 52 gevonden. Dus TP / (TP + FN) = 52 / (52 + 2 + 5 + 1) ≈ 0.866. Optie D noemt de goede formule maar vult de rij in (3+7+2), en optie C is gewoon de precision.

**Simpel gezegd:** Recall is 'van alle echte gevallen, hoeveel heb je er gevangen?'. Een visnet dat 52 van de 60 vissen vangt heeft recall 0.87, los van hoeveel rommel er nog meer in het net zit.

**Berekening:**

- TP = 52
- FN = 2 + 5 + 1 = 8 (kolom Expected 1)
- Recall = 52 / 60 ≈ **0.867**

*Bron: L03 slide 29*


### wooclap-q06 · Dataverzameling *(1 antwoord)*

What is not an advantage of using benchmark data for training and evaluating machine learning methods?


- ▫️ **A.** Large  
  *Fout: benchmarkdatasets zoals ImageNet zijn juist groot.*
- ▫️ **B.** Reusable  
  *Fout: herbruikbaarheid is een voordeel; iedereen kan dezelfde data opnieuw gebruiken.*
- ✅ **C.** Available for every task  
  *Goed: dit is géén voordeel, want voor veel specifieke taken bestaat er geen benchmark.*
- ▫️ **D.** Allows you to compare results to others  
  *Fout: vergelijken met anderen is precies wat benchmarks mogelijk maken.*

**Antwoord:** C

**Uitleg:** Benchmarkdata (zoals ImageNet, Kaggle of OpenML) zijn groot, herbruikbaar, goed gedefinieerd en laten je resultaten vergelijken met anderen. Het nadeel uit de slides is juist dat er niet voor elke specifieke taak een benchmark bestaat; voor een nieuw bedrijfsprobleem moet je vaak zelf data labelen.

**Simpel gezegd:** Een benchmark is als een gestandaardiseerd examen: iedereen maakt dezelfde toets, dus je kunt scores vergelijken. Maar voor het specifieke probleem van jouw bedrijf (bijvoorbeeld klachten over jouw product) bestaat zo'n examen meestal niet.

*Bron: L03 slide 57*


### wooclap-q07 · Datatypes *(meerdere antwoorden mogelijk)*

What are examples of unstructured data?


- ▫️ **A.** CSV files  
  *Fout: CSV is volgens de slides semi-gestructureerd (vaste kolommen, maar geen database).*
- ✅ **B.** PDF files  
  *Goed: een PDF bevat vrije tekst, dus ongestructureerde data.*
- ▫️ **C.** A MySQL database  
  *Fout: een MySQL-database is het schoolvoorbeeld van gestructureerde data.*
- ✅ **D.** X-Ray images  
  *Goed: röntgenfoto's zijn beelddata, dus ongestructureerd.*
- ✅ **E.** Sensor data  
  *Goed: sensordata zijn tijdreeksen en vallen in de slides onder ongestructureerd.*

**Antwoord:** B, D, E

**Uitleg:** Volgens de slides is gestructureerde data een database met tabellen en relaties (SQL, dus MySQL), en zijn CSV, JSON en XML semi-gestructureerd. Ongestructureerd is 'al het andere': tekst (zoals PDF's), beelden (röntgenfoto's), geluid en tijdreeksen/sensordata.

**Simpel gezegd:** Gestructureerd is een Excel-achtige tabel met vaste kolommen en relaties, zoals een klantendatabase. Ongestructureerd is alles wat je eerst moet 'vertalen' naar getallen: een e-mail, een foto, een spraakbericht of het trillingssignaal van een brug.

*Bron: L01 slide 24–29*


### wooclap-q38 · Tekst preprocessing *(1 antwoord)*

Is text data typically high-dimensional or low-dimensional? Why?


- ▫️ **A.** High-dimensional, because a given document contains only a small portion of all the terms.  
  *Fout: dat een document weinig woorden bevat verklaart dat de matrix sparse is, niet waarom er zoveel dimensies zijn.*
- ▫️ **B.** Low-dimensional, because each term from the collection becomes a feature.  
  *Fout: als elk woord een feature wordt, krijg je juist heel veel dimensies.*
- ✅ **C.** High-dimensional, because each term from the collection becomes a feature.  
  *Goed: elk woord uit de collectie wordt een feature, dus tienduizenden dimensies.*
- ▫️ **D.** Low-dimensional, because a given document contains only a small portion of all the terms.  
  *Fout: tekstdata is hoog-dimensionaal; 'weinig woorden per document' gaat over sparsity.*

**Antwoord:** C

**Uitleg:** In een bag-of-words of TF-IDF-representatie wordt elk woord uit de hele collectie een eigen feature, dus je krijgt tienduizenden dimensies: hoog-dimensionaal. Dat één document maar een klein deel van alle woorden bevat, is de reden dat de matrix sparse is, niet de reden dat hij hoog-dimensionaal is.

**Simpel gezegd:** Stel je een spreadsheet voor met een kolom voor elk woord uit het woordenboek: 50.000 kolommen. Een tweet vult er maar 15 van, de rest is 0. Veel kolommen = hoog-dimensionaal, bijna alles 0 = sparse.

*Bron: L05 slide (text preprocessing, sparse matrices)*


### wooclap-q08 · Feature normalisatie *(meerdere antwoorden mogelijk)*

What are feature normalisation techniques? (multiple answers)


- ✅ **A.** Scaling  
  *Goed: scaling (min-max) zet een feature om naar het bereik [0, 1].*
- ▫️ **B.** t-SNE  
  *Fout: t-SNE is een niet-lineaire dimensiereductie voor visualisatie.*
- ✅ **C.** Standardization  
  *Goed: standardization zet een feature om naar gemiddelde 0 en standaarddeviatie 1.*
- ▫️ **D.** Linear Discriminant Analysis  
  *Fout: LDA is een supervised dimensiereductietechniek.*
- ▫️ **E.** All of the above  
  *Fout: t-SNE en LDA horen er niet bij, dus 'All of the above' klopt niet.*

**Antwoord:** A, C

**Uitleg:** Feature-normalisatie brengt features naar een vergelijkbare schaal: scaling (min-max naar [0, 1]) en standardization (z-score: gemiddelde 0, standaarddeviatie 1). t-SNE en LDA zijn dimensiereductietechnieken die nieuwe dimensies maken in plaats van bestaande features te herschalen, dus ook 'All of the above' is fout.

**Simpel gezegd:** Normaliseren is alle features in dezelfde 'munteenheid' zetten. Huisoppervlak in m² (50–300) en aantal badkamers (1–3) kun je anders niet eerlijk vergelijken; na scaling liggen beide tussen 0 en 1.

*Bron: L05 slide 49–50*


### wooclap-q09 · Visualisatie *(1 antwoord)*

What do we see in the following image?


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 360" width="100%" style="max-width:520px" role="img" aria-label="Four scatter plots with very different point patterns but the same regression line y = 3 + 0.5x" font-family="system-ui, sans-serif"><rect x="0" y="0" width="250" height="170" fill="none" stroke="#a1a1a6" stroke-opacity="0.4" rx="8"/><text x="10" y="18" font-size="13" fill="#a1a1a6">I</text><line x1="35.2" y1="120.6" x2="220.4" y2="36.7" stroke="#0a84ff" stroke-width="1.5"/><circle cx="113.8" cy="84.6" r="3.5" fill="#ff9f0a"/><circle cx="91.3" cy="95.7" r="3.5" fill="#ff9f0a"/><circle cx="147.4" cy="89.3" r="3.5" fill="#ff9f0a"/><circle cx="102.6" cy="76.8" r="3.5" fill="#ff9f0a"/><circle cx="125.0" cy="81.6" r="3.5" fill="#ff9f0a"/><circle cx="158.7" cy="65.1" r="3.5" fill="#ff9f0a"/><circle cx="68.9" cy="92.7" r="3.5" fill="#ff9f0a"/><circle cx="46.4" cy="123.0" r="3.5" fill="#ff9f0a"/><circle cx="136.2" cy="56.1" r="3.5" fill="#ff9f0a"/><circle cx="80.1" cy="117.3" r="3.5" fill="#ff9f0a"/><circle cx="57.7" cy="108.6" r="3.5" fill="#ff9f0a"/><rect x="270" y="0" width="250" height="170" fill="none" stroke="#a1a1a6" stroke-opacity="0.4" rx="8"/><text x="280" y="18" font-size="13" fill="#a1a1a6">II</text><line x1="305.2" y1="120.6" x2="490.4" y2="36.7" stroke="#0a84ff" stroke-width="1.5"/><circle cx="383.8" cy="73.4" r="3.5" fill="#ff9f0a"/><circle cx="361.3" cy="83.6" r="3.5" fill="#ff9f0a"/><circle cx="417.4" cy="77.5" r="3.5" fill="#ff9f0a"/><circle cx="372.6" cy="77.2" r="3.5" fill="#ff9f0a"/><circle cx="395.0" cy="72.2" r="3.5" fill="#ff9f0a"/><circle cx="428.7" cy="84.0" r="3.5" fill="#ff9f0a"/><circle cx="338.9" cy="104.0" r="3.5" fill="#ff9f0a"/><circle cx="316.4" cy="134.8" r="3.5" fill="#ff9f0a"/><circle cx="406.2" cy="73.5" r="3.5" fill="#ff9f0a"/><circle cx="350.1" cy="92.5" r="3.5" fill="#ff9f0a"/><circle cx="327.7" cy="118.1" r="3.5" fill="#ff9f0a"/><rect x="0" y="190" width="250" height="170" fill="none" stroke="#a1a1a6" stroke-opacity="0.4" rx="8"/><text x="10" y="208" font-size="13" fill="#a1a1a6">III</text><line x1="35.2" y1="310.6" x2="220.4" y2="226.7" stroke="#0a84ff" stroke-width="1.5"/><circle cx="113.8" cy="280.5" r="3.5" fill="#ff9f0a"/><circle cx="91.3" cy="287.5" r="3.5" fill="#ff9f0a"/><circle cx="147.4" cy="226.8" r="3.5" fill="#ff9f0a"/><circle cx="102.6" cy="284.0" r="3.5" fill="#ff9f0a"/><circle cx="125.0" cy="276.9" r="3.5" fill="#ff9f0a"/><circle cx="158.7" cy="266.5" r="3.5" fill="#ff9f0a"/><circle cx="68.9" cy="294.5" r="3.5" fill="#ff9f0a"/><circle cx="46.4" cy="301.5" r="3.5" fill="#ff9f0a"/><circle cx="136.2" cy="273.5" r="3.5" fill="#ff9f0a"/><circle cx="80.1" cy="291.1" r="3.5" fill="#ff9f0a"/><circle cx="57.7" cy="298.1" r="3.5" fill="#ff9f0a"/><rect x="270" y="190" width="250" height="170" fill="none" stroke="#a1a1a6" stroke-opacity="0.4" rx="8"/><text x="280" y="208" font-size="13" fill="#a1a1a6">IV</text><line x1="305.2" y1="310.6" x2="490.4" y2="226.7" stroke="#0a84ff" stroke-width="1.5"/><circle cx="361.3" cy="289.4" r="3.5" fill="#ff9f0a"/><circle cx="361.3" cy="297.8" r="3.5" fill="#ff9f0a"/><circle cx="361.3" cy="277.9" r="3.5" fill="#ff9f0a"/><circle cx="361.3" cy="266.5" r="3.5" fill="#ff9f0a"/><circle cx="361.3" cy="270.2" r="3.5" fill="#ff9f0a"/><circle cx="361.3" cy="284.8" r="3.5" fill="#ff9f0a"/><circle cx="361.3" cy="303.0" r="3.5" fill="#ff9f0a"/><circle cx="484.8" cy="229.2" r="3.5" fill="#ff9f0a"/><circle cx="361.3" cy="299.8" r="3.5" fill="#ff9f0a"/><circle cx="361.3" cy="275.9" r="3.5" fill="#ff9f0a"/><circle cx="361.3" cy="286.3" r="3.5" fill="#ff9f0a"/></svg>


- ▫️ **A.** The Simpsons Paradox  
  *Fout: bij Simpson's paradox draait een trend om als je groepen samenvoegt; dat zie je hier niet.*
- ✅ **B.** Anscombe's quartet  
  *Goed: vier datasets met dezelfde statistieken en regressielijn maar een totaal ander beeld.*
- ▫️ **C.** Different Visualisation techniques  
  *Fout: het zijn vier keer dezelfde techniek (scatterplot), alleen met andere data.*
- ▫️ **D.** An example of PCA  
  *Fout: PCA zou nieuwe assen tonen; hier zie je gewone x-y-scatterplots.*

**Antwoord:** B

**Uitleg:** Anscombe's quartet bestaat uit vier datasets met (bijna) hetzelfde gemiddelde, dezelfde variantie, correlatie (0.816) en regressielijn (y = 3 + 0.5x), maar ze zien er totaal anders uit. De les: visualiseer altijd je data in plaats van alleen samenvattende statistieken te vertrouwen. Simpson's paradox gaat over een trend die omdraait als je groepen samenvoegt; dat zie je hier niet.

**Simpel gezegd:** Vier klassen halen allemaal precies een 7 gemiddeld, maar in de ene klas heeft iedereen een 7 en in de andere de helft een 4 en de helft een 10. Dezelfde samenvatting, totaal andere werkelijkheid: kijk dus altijd naar de grafiek.

*Bron: L01 slide 59–60*


### wooclap-q10 · Visualisatiemetaforen *(meerdere antwoorden mogelijk)*

Which of the following are visualisation metaphors?


- ✅ **A.** Happy is up  
  *Goed: 'Happy is up' is een metafoor (een stijgende lijn voelt positief).*
- ▫️ **B.** Bar charts  
  *Fout: een bar chart is een grafiektype, geen metafoor.*
- ▫️ **C.** 3d pie charts  
  *Fout: een 3D-taartdiagram is een (slecht) grafiektype, geen metafoor.*
- ✅ **D.** Categories are containers  
  *Goed: 'Categories are containers' is een metafoor (groepen tekenen als vakjes of omkaderingen).*
- ✅ **E.** Control is up  
  *Goed: 'Control is up' is een metafoor (wie bovenaan staat, heeft de leiding).*

**Antwoord:** A, D, E

**Uitleg:** Visualisatiemetaforen (Cruz 2016) koppelen een visuele eigenschap aan een betekenis: Important is Big, Happy is Up, More is Up, Categories are Containers, Organization is Physical Structure, Similarity is Closeness en Control is Up. Bar charts en 3D-taartdiagrammen zijn grafiektypes, geen metaforen.

**Simpel gezegd:** Denk aan een organogram: de baas staat bovenaan (Control is Up) en afdelingen zijn vakjes (Categories are Containers). Je begrijpt het zonder uitleg, omdat het aansluit bij hoe we over de wereld denken.

*Bron: L01 slide 66*


### wooclap-q11 · KPI's & dashboards *(1 antwoord)*

What is a KPI?


- ▫️ **A.** A measure to validate the performance of a clustering algorithm.  
  *Fout: clustering evalueer je met maten zoals de Variance Ratio Criterion, niet met KPI's.*
- ▫️ **B.** A technique for dimensionality reduction.  
  *Fout: dimensiereductie (zoals PCA) heeft niets met KPI's te maken.*
- ▫️ **C.** A technique to train a regression model.  
  *Fout: een KPI is geen trainingstechniek voor modellen.*
- ✅ **D.** A measure to analyse the performance of (part of) an organisation.  
  *Goed: een KPI meet de prestaties van (een deel van) een organisatie.*

**Antwoord:** D

**Uitleg:** Een KPI (Key Performance Indicator) is een maat om de prestaties van (een deel van) een organisatie te analyseren: strategische doelen worden vertaald naar meetbare variabelen, idealiter SMART. De andere opties beschrijven ML-technieken (clustering-evaluatie, dimensiereductie, regressie).

**Simpel gezegd:** Een KPI is een dashboardmeter voor het bedrijf, zoals 'gemiddelde wachttijd aan de klantenservice' of 'omzet per maand'. Ezelsbruggetje: KPI = de 'cijferlijst' van een afdeling.

*Bron: L01 slide 70*


### wooclap-q39 · Feature normalisatie *(1 antwoord)*

Why is normalization/standardization of the values necessary before training a multiple linear regression model?


- ▫️ **A.** To limit the bias of the model.  
  *Fout: normaliseren verandert niets aan de bias van het model.*
- ▫️ **B.** To prevent overfitting.  
  *Fout: overfitting voorkom je met regularisatie of meer data, niet met normaliseren.*
- ✅ **C.** In order to give each feature the same importance before training the model.  
  *Goed: op dezelfde schaal telt elke feature vooraf even zwaar mee.*
- ▫️ **D.** In order to use each feature in the regression model.  
  *Fout: je kunt elke feature ook zonder normaliseren gebruiken, alleen weegt hij dan oneerlijk.*

**Antwoord:** C

**Uitleg:** Features met grote getallen (zoals inkomen in euro's) zouden anders zwaarder lijken te wegen dan features met kleine getallen (zoals leeftijd). Door te normaliseren of te standaardiseren starten alle features op dezelfde schaal en krijgen ze vooraf hetzelfde gewicht. Het voorkomt geen overfitting en is niet nodig om een feature überhaupt te kunnen gebruiken.

**Simpel gezegd:** Vergelijk huizen op 'prijs in euro's' (300.000) en 'aantal kamers' (4). Zonder schaling lijkt de prijs duizenden keren belangrijker, puur omdat het getal groter is. Normaliseren zet beide op dezelfde meetlat.

*Bron: L05 slide 49–50 (feature normalization)*


### wooclap-q12 · Taakdefinitie *(1 antwoord)*

What kind of task is the prediction of hand-written digits?


- ▫️ **A.** A binary classification task  
  *Fout: binary heeft maar twee klassen, hier zijn het er tien.*
- ✅ **B.** A multi-class classification task  
  *Goed: precies één label per cijfer uit tien klassen (0–9), dus multi-class.*
- ▫️ **C.** A multi-label classification task  
  *Fout: multi-label betekent meerdere labels per afbeelding, maar elk cijfer heeft er precies één.*
- ▫️ **D.** A regression task  
  *Fout: het label is een categorie, geen continu getal.*

**Antwoord:** B

**Uitleg:** Elk handgeschreven cijfer krijgt precies één label uit tien klassen (0–9), dus het is multi-class classificatie. Multi-label zou betekenen dat één afbeelding meerdere labels tegelijk kan hebben, binary heeft maar twee klassen, en regressie voorspelt een continu getal.

**Simpel gezegd:** Een postsorteermachine leest een handgeschreven cijfer en moet het in één van tien bakjes (0–9) leggen. Eén bakje per brief = multi-class. Zou een brief in meerdere bakjes tegelijk mogen, dan was het multi-label.

*Bron: L02 slide 72–75*


### wooclap-q40 · Model learning *(1 antwoord)*

Which of the following is an example-based model?


- ✅ **A.** KNN  
  *Goed: kNN bewaart de voorbeelden en vergelijkt pas bij het voorspellen.*
- ▫️ **B.** PCA  
  *Fout: PCA is dimensiereductie, geen model om mee te voorspellen.*
- ▫️ **C.** Random Forest  
  *Fout: een Random Forest leert vooraf een ensemble van bomen.*
- ▫️ **D.** SVM  
  *Fout: een SVM leert vooraf een hyperplane, dus model-based.*

**Antwoord:** A

**Uitleg:** kNN is example-based: het bewaart de trainingsvoorbeelden en kijkt pas bij het voorspellen welke buren het dichtst bij liggen. Random Forest en SVM leren vooraf een model uit de data (bomen of een hyperplane), dus die zijn model-based, en PCA is dimensiereductie, geen model om mee te voorspellen.

**Simpel gezegd:** Example-based is als een nieuwe collega die bij elke vraag in het archief zoekt naar het meest vergelijkbare oude geval. Model-based is een collega die vooraf vuistregels heeft geleerd en het archief niet meer nodig heeft.

*Bron: L02 slide 77–80*


### wooclap-q13 · Missing data *(1 antwoord)*

What does MCAR mean?


- ▫️ **A.** That a value is missing not completely at random.  
  *Fout: dit is het tegenovergestelde van MCAR (Completely At Random).*
- ✅ **B.** That the probability that a value is missing is not dependent on the actual (missing) values.  
  *Goed: bij MCAR hangt de kans op ontbreken niet af van de ontbrekende waarde zelf (of van iets anders).*
- ▫️ **C.** It is a measure to calculate the mean correct aggregated rank.  
  *Fout: verzonnen; de rankingmaat uit het vak heet MRR (Mean Reciprocal Rank).*
- ▫️ **D.** It is one of the latest electric consumer vehicles.  
  *Fout: een grapje; MCAR is geen auto.*

**Antwoord:** B

**Uitleg:** MCAR (Missing Completely At Random) betekent dat de kans dat een waarde ontbreekt nergens van afhangt: niet van andere variabelen en niet van de ontbrekende waarde zelf, zoals bij een muntworp. Optie A beschrijft juist het tegenovergestelde, en de laatste twee opties zijn verzonnen afkortingen.

**Simpel gezegd:** MCAR is alsof de koffie omvalt over willekeurige vakjes van een enquêteformulier. Welke vakjes nat worden heeft niets met de antwoorden te maken, dus het ontbreken is pure pech.

*Bron: L03 slide 5–8*


### wooclap-q41 · Missing data *(meerdere antwoorden mogelijk)*

Which of the below are methods to deal with missing values?


- ✅ **A.** Missing Indicator Variable  
  *Goed: een extra 0/1-kolom 'was missend' is een methode uit de slides.*
- ✅ **B.** Regression Imputation  
  *Goed: regressie-imputatie voorspelt de ontbrekende waarde uit de andere features.*
- ▫️ **C.** Principle Component Replacement  
  *Fout: 'Principle Component Replacement' is geen bestaande methode.*
- ✅ **D.** Complete Case Analysis  
  *Goed: Complete Case Analysis laat de onvolledige rijen weg.*
- ▫️ **E.** Random Forest  
  *Fout: Random Forest is een voorspelmodel, geen methode om met missende waarden om te gaan.*

**Antwoord:** A, B, D

**Uitleg:** De slides noemen onder meer Complete Case Analysis (rijen met ontbrekende waarden weglaten), een Missing Indicator Variable (een extra 0/1-kolom 'was missend') en regressie-imputatie (de ontbrekende waarde voorspellen uit de andere features). 'Principle Component Replacement' bestaat niet. Random Forest is een voorspelmodel: je kunt het gebruiken binnen model-gebaseerde imputatie, maar op zich is het geen methode om met missende waarden om te gaan.

**Simpel gezegd:** Een enquête waarin mensen hun leeftijd niet invulden: je kunt die mensen weglaten (CCA), noteren dát ze het niet invulden (indicator), of hun leeftijd schatten uit hun andere antwoorden (regressie-imputatie).

*Bron: L03 slide 10–18 (missing data)*


### wooclap-q14 · XAI *(1 antwoord)*

What distinguishes a global explanation method from a local explanation method in XAI?


- ✅ **A.** Global methods provide insights into overall model behavior, whereas local methods explain specific predictions.  
  *Goed: globaal = gedrag van het hele model, lokaal = uitleg van één voorspelling.*
- ▫️ **B.** Local methods are typically faster to compute than global methods.  
  *Fout: snelheid is niet het onderscheid; dat hangt af van de methode.*
- ▫️ **C.** Global methods can only be applied to linear models, while local methods work with any model.  
  *Fout: globale methoden zoals SHAP (gemiddeld) werken op elk model, niet alleen op lineaire.*
- ▫️ **D.** Local methods offer explanations that are universally applicable across all instances.  
  *Fout: een uitleg die voor alle instanties geldt, is juist globaal.*

**Antwoord:** A

**Uitleg:** Globale XAI-methoden verklaren het gedrag van het hele model (bijvoorbeeld welke features gemiddeld het belangrijkst zijn), lokale methoden zoals LIME verklaren één specifieke voorspelling. Snelheid is niet het onderscheid, globale methoden werken niet alleen op lineaire modellen, en optie D beschrijft juist een globale uitleg.

**Simpel gezegd:** Globaal: 'Bij deze bank telt inkomen gemiddeld het zwaarst mee bij leningen.' Lokaal: 'Jóuw lening werd afgewezen vooral door je korte arbeidscontract.' Het ene gaat over het model, het andere over jou.

*Bron: L04 slide 32*


### wooclap-q42 · Dataverzameling *(1 antwoord)*

What are some common issues associated with using surveys for data collection in market research?


- ▫️ **A.** They provide highly accurate predictions  
  *Fout: enquêtes meten meningen en gedrag; ze geven geen 'zeer accurate voorspellingen'.*
- ▫️ **B.** They are costly and time-consuming to administer  
  *Fout: enquêtes zijn juist een relatief goedkope manier om veel mensen te bereiken.*
- ▫️ **C.** They can be easily manipulated to give biased results  
  *Fout: sturende vragen zijn een vorm van response bias, maar 'makkelijk te manipuleren' is niet het typische probleem.*
- ✅ **D.** They may suffer from low response rates and response biases  
  *Goed: lage respons en response bias zijn de klassieke problemen van enquêtes.*

**Antwoord:** D

**Uitleg:** Het bekende probleem van enquêtes is dat lang niet iedereen reageert (lage respons) en dat de mensen die wel reageren of de manier van vragen het antwoord kleuren (response bias). Enquêtes geven geen 'zeer accurate voorspellingen', en ze zijn juist relatief goedkoop. Dat de vraagstelling resultaten kan sturen valt onder response bias, maar 'makkelijk te manipuleren' is niet het typische probleem.

**Simpel gezegd:** Een supermarkt mailt een tevredenheidsenquête. Vooral klanten die heel blij of heel boos zijn vullen hem in, en de rest negeert hem. De uitkomst zegt dan vooral iets over die twee groepen.

*Bron: L03 (data collection); Utts (2003) over survey bias*


### wooclap-q15 · Evaluatie regressie *(1 antwoord)*

Which of the following measures is NOT commonly used to evaluate regression models?


- ▫️ **A.** R² (R-squared)  
  *Fout: R² is een standaardmaat voor hoe goed een regressiemodel de variantie verklaart.*
- ▫️ **B.** RMSE (Root Mean Square Error)  
  *Fout: RMSE is juist een standaard regressiemaat (wortel van de gemiddelde gekwadrateerde fout).*
- ✅ **C.** Precision  
  *Goed: precision is een classificatiemaat en past niet bij continue voorspellingen.*
- ▫️ **D.** MAE (Mean Absolute Error)  
  *Fout: MAE (gemiddelde absolute fout) is een standaard regressiemaat.*

**Antwoord:** C

**Uitleg:** Precision is een classificatiemaat (TP / (TP + FP)) en zegt niets over hoe ver een voorspeld getal van de echte waarde ligt. R², RMSE en MAE meten allemaal de 'goodness of fit' van een regressiemodel op basis van de voorspelfout.

**Simpel gezegd:** Bij een huisprijsvoorspelling vraag je 'hoeveel euro zat ik ernaast?' (MAE, RMSE), niet 'hoeveel van mijn alarmen waren terecht?' (precision). Regressie = afstand tot het echte getal.

*Bron: L03 slide 37–39*


### wooclap-q43 · Ethiek & FACT *(1 antwoord)*

What is essential to ensure fairness in machine learning models?


- ▫️ **A.** The model should prioritize accuracy over all other metrics.  
  *Fout: alleen op accuracy sturen kan een kleine groep juist benadelen.*
- ▫️ **B.** The model must use the same number of features for each class.  
  *Fout: het aantal features per klasse heeft niets met eerlijkheid te maken.*
- ✅ **C.** The model should avoid biases and perform equally well across different demographic groups.  
  *Goed: geen bias, en even goed presteren voor verschillende groepen.*
- ▫️ **D.** The model should incorporate as many features as possible to avoid underfitting.  
  *Fout: meer features voorkomt underfitting, maar maakt een model niet eerlijker.*

**Antwoord:** C

**Uitleg:** Fairness (de F van FACT) betekent dat een model geen groepen benadeelt: het moet vrij zijn van bias en voor verschillende demografische groepen even goed werken. Alleen op accuracy sturen kan juist een minderheidsgroep benadelen, en het aantal features per klasse of zoveel mogelijk features hebben niets met eerlijkheid te maken.

**Simpel gezegd:** Een sollicitatiemodel dat voor mannen 90% goed zit en voor vrouwen 60% is oneerlijk, ook al is de gemiddelde accuracy hoog. Fairness = voor iedere groep even betrouwbaar.

*Bron: L04 slide (FACT: fairness)*


### wooclap-q44 · Ethiek & FACT *(1 antwoord)*

How can accountability be ensured in deploying machine learning models?


- ▫️ **A.** By using complex model architectures to enhance performance.  
  *Fout: een complexer model is juist moeilijker te verantwoorden.*
- ✅ **B.** By documenting the decision-making process and maintaining logs of model predictions.  
  *Goed: documentatie en logs maken achteraf na te gaan wie wat besliste en waarom.*
- ▫️ **C.** By maximizing the deployment speed of machine learning models.  
  *Fout: snelheid van uitrollen zegt niets over verantwoording.*
- ▫️ **D.** By deploying models without human oversight.  
  *Fout: zonder menselijk toezicht is er juist niemand verantwoordelijk.*

**Antwoord:** B

**Uitleg:** Accountability betekent dat je achteraf kunt nagaan wie wat besloot en waarom. Daarvoor documenteer je hoe het model tot beslissingen komt en log je de voorspellingen. Complexere modellen of sneller uitrollen helpen daar niet bij, en zonder menselijk toezicht is er juist niemand verantwoordelijk.

**Simpel gezegd:** Net als een zwarte doos in een vliegtuig: als er iets misgaat, wil je kunnen terugkijken wat er gebeurde. Logs en documentatie zijn de zwarte doos van een ML-model.

*Bron: L04 slide (ethics, FACT)*


### wooclap-q16 · Ethiek & FACT *(1 antwoord)*

Which approach enhances the transparency of a machine learning model?


- ▫️ **A.** Using black-box models that are highly accurate.  
  *Fout: een black box is per definitie niet transparant, hoe accuraat ook.*
- ✅ **B.** Providing comprehensive documentation on how the model processes inputs to generate outputs.  
  *Goed: documenteren hoe input tot output leidt, maakt het model transparanter.*
- ▫️ **C.** Deploying models as quickly as possible to end-users.  
  *Fout: snel uitrollen zegt niets over transparantie en kan het zelfs verminderen.*
- ▫️ **D.** Prioritizing model complexity over understandability.  
  *Fout: complexiteit boven begrijpelijkheid maakt een model juist minder transparant.*

**Antwoord:** B

**Uitleg:** Transparantie (de T van FACT) betekent dat duidelijk is hoe het model van input naar output komt en hoe data worden gebruikt; documentatie draagt daar direct aan bij. Black-box modellen, snelle deployment en complexiteit boven begrijpelijkheid maken een model juist minder transparant.

**Simpel gezegd:** Transparantie is als een bijsluiter bij een medicijn: je ziet wat erin zit en hoe het werkt. Een model zonder documentatie is een pil zonder bijsluiter.

*Bron: L04 slide 48–52*


### wooclap-q19 · XAI *(meerdere antwoorden mogelijk)*

Select which of the below are XAI methods


- ▫️ **A.** PCA  
  *Fout: PCA is dimensiereductie, geen uitlegmethode.*
- ✅ **B.** SHAP  
  *Goed: SHAP is een model-agnostische XAI-methode (lokaal én globaal).*
- ▫️ **C.** MCAR  
  *Fout: MCAR is een type missing data.*
- ✅ **D.** Random Forest Feature Importances  
  *Goed: Random Forest feature importances zijn een globale, model-intrinsieke uitleg.*
- ✅ **E.** LIME  
  *Goed: LIME is een lokale, model-agnostische XAI-methode.*
- ▫️ **F.** Gaussian Process Regression  
  *Fout: Gaussian Process Regression is een voorspelmodel.*
- ▫️ **G.** SVM  
  *Fout: een SVM is een classificatiemodel, geen uitlegmethode.*

**Antwoord:** B, D, E

**Uitleg:** SHAP en LIME zijn model-agnostische XAI-methoden, en de feature importances van een Random Forest zijn een globale, model-intrinsieke uitleg. PCA is dimensiereductie, MCAR een type missing data, en Gaussian Process Regression en SVM zijn voorspelmodellen, geen uitlegmethoden.

**Simpel gezegd:** XAI-methoden beantwoorden 'waarom zei het model dit?'. SHAP, LIME en feature importances geven dat antwoord; PCA, SVM en GPR zijn gereedschap om data te verwerken of te voorspellen, en MCAR gaat over missende data.

*Bron: L04 slide 32–42*


### wooclap-q17 · Taakdefinitie *(1 antwoord)*

What kind of task is the prediction of Spam versus No-Spam messages?


- ▫️ **A.** Binary Regression  
  *Fout: 'binary regression' is geen taaktype; spam is een categorie, geen getal.*
- ▫️ **B.** Multi-label classification  
  *Fout: multi-label betekent meerdere labels per bericht.*
- ✅ **C.** Binary Classification  
  *Goed: twee klassen en precies één per bericht: binary classification.*
- ▫️ **D.** Multi-class classification  
  *Fout: multi-class heeft meer dan twee klassen.*
- ▫️ **E.** Regression  
  *Fout: regressie voorspelt een continu getal.*
- ▫️ **F.** Ranking  
  *Fout: ranking sorteert items; hier krijgt elk bericht een label.*

**Antwoord:** C

**Uitleg:** Spam versus geen spam heeft precies twee klassen en elk bericht krijgt er één van: binary classification. 'Binary regression' is geen taaktype, en multi-label of multi-class veronderstellen meerdere labels per item of meer dan twee klassen.

**Simpel gezegd:** Een spamfilter is een portier met twee deuren: 'inbox' of 'spambox'. Elke mail gaat door precies één deur, dus binary classification.

*Bron: L02 slide 72–73*


### wooclap-q21 · Model learning *(1 antwoord)*

Which of the below is an Example-based method for classification?


- ▫️ **A.** SVM  
  *Fout: een SVM leert een model (het hyperplane), dus model-based.*
- ▫️ **B.** Decision Trees  
  *Fout: een beslisboom leert regels uit de data, dus model-based.*
- ✅ **C.** kNN  
  *Goed: kNN bewaart de voorbeelden en vergelijkt pas bij het voorspellen.*
- ▫️ **D.** Random Forest  
  *Fout: een Random Forest leert een ensemble van bomen.*
- ▫️ **E.** ANN  
  *Fout: een neuraal netwerk leert gewichten, dus model-based.*
- ▫️ **F.** PCA  
  *Fout: PCA is dimensiereductie, geen classificatiemethode.*

**Antwoord:** C

**Uitleg:** kNN is example-based: het leert geen model, maar bewaart alle trainingsvoorbeelden en classificeert een nieuw punt via de meerderheidsklasse van de k dichtstbijzijnde buren. SVM, beslisbomen, Random Forest en neurale netwerken (ANN) leren vooraf een model uit de data; PCA is helemaal geen classificatiemethode.

**Simpel gezegd:** kNN werkt zoals wanneer je een nieuwe buurt inschat: 'de drie dichtstbijzijnde huizen zijn duur, dus dit huis ook'. Je onthoudt alle voorbeelden in plaats van een regel te leren.

*Bron: L02 slide 77–80*


### wooclap-q22 · Model learning *(meerdere antwoorden mogelijk)*

Which of the below are methods that assume the contiguity hypothesis? (Select all that apply)


- ✅ **A.** kNN  
  *Goed: kNN gebruikt afstanden in de vectorruimte; nabij = vergelijkbaar.*
- ▫️ **B.** Random Forests  
  *Fout: Random Forests splitsen op drempels per feature, zonder afstanden.*
- ✅ **C.** SVM  
  *Goed: een SVM is een vectorruimtemodel dat aaneengesloten klassegebieden scheidt.*
- ▫️ **D.** Decision Trees  
  *Fout: beslisbomen splitsen op losse feature-drempels, niet op nabijheid.*
- ✅ **E.** ANN  
  *Goed: een neuraal netwerk trekt grenzen in de vectorruimte en rekent op aaneengesloten klassegebieden.*
- ✅ **F.** Logistic Regression  
  *Goed: logistische regressie trekt een lineaire grens in de vectorruimte tussen twee aaneengesloten gebieden.*

**Antwoord:** A, C, E, F

**Uitleg:** De contiguity hypothesis zegt dat punten van dezelfde klasse een aaneengesloten gebied vormen in de vectorruimte en dat nabijheid gelijkenis betekent. kNN (buren op afstand), SVM, logistische regressie en neurale netwerken (ANN) werken allemaal in die vectorruimte: ze trekken grenzen tussen aaneengesloten gebieden of kijken naar wie dichtbij ligt, en rekenen er dus op dat zulke gebieden bestaan. Beslisbomen en Random Forests splitsen op losse drempels per feature en hebben die aanname niet nodig. (Wooclap keurt precies deze vier goed.)

**Simpel gezegd:** De contiguity hypothesis is 'soort zoekt soort': katten liggen in de feature-ruimte in één gebied bij elkaar, honden in een ander. Alles wat grenzen trekt of buren zoekt in die ruimte (kNN, SVM, logistische regressie, ANN) rekent daarop; bomen splitsen gewoon per feature.

*Bron: L02 slide 78–81*


### wooclap-q45 · Visualisatie *(1 antwoord)*

What is Anscombe's quartet, and why is it important?


- ▫️ **A.** four different visualisation techniques on the same data to show how different ways of visualizing communicates different messages.  
  *Fout: het zijn vier verschillende datasets, niet vier technieken op dezelfde data.*
- ✅ **B.** four different datasets visualized the same way to show that while their statistical properties are identical, they are actually very different.  
  *Goed: vier datasets met dezelfde statistieken die er op dezelfde soort plot totaal anders uitzien.*
- ▫️ **C.** four different datasets visualized in different ways to show that while their statistical properties are identical, by visualizing them differently, they look very different.  
  *Fout: ze zijn juist alle vier op dezelfde manier getekend.*
- ▫️ **D.** four different groups in a dataset where each group shows a different trend than the complete data combined.  
  *Fout: een trend die omdraait per groep is Simpson's paradox.*

**Antwoord:** B

**Uitleg:** Anscombe's quartet bestaat uit vier datasets met (bijna) hetzelfde gemiddelde, dezelfde variantie, correlatie en regressielijn, die alle vier op dezelfde manier als scatterplot zijn getekend. Pas in de grafiek zie je dat ze totaal verschillen: daarom moet je data altijd visualiseren en niet alleen samenvatten. De laatste optie beschrijft Simpson's paradox.

**Simpel gezegd:** Vier klassen hebben precies hetzelfde gemiddelde cijfer. Pas als je de cijfers per leerling tekent, zie je dat de ene klas netjes verdeeld is en de andere bestaat uit enen en tienen. Kijk dus altijd naar de grafiek.

*Bron: L01 slide 59–60*


### wooclap-q24 · Onderzoeksparadigma's *(meerdere antwoorden mogelijk)*

Which of the below is a research paradigm? Select all that apply.


- ✅ **A.** Data-driven research  
  *Goed: data-driven is een van de twee paradigma's (begin bij de data).*
- ▫️ **B.** Machine Learning-driven research  
  *Fout: 'ML-driven research' is geen paradigma uit het vak.*
- ✅ **C.** Question-driven research  
  *Goed: question-driven is het andere paradigma (begin bij een hypothese).*
- ▫️ **D.** Curiosity-driven research  
  *Fout: 'curiosity-driven research' wordt in het vak niet als paradigma genoemd.*

**Antwoord:** A, C

**Uitleg:** De slides noemen twee onderzoeksparadigma's: question-driven (eerst hypothese, dan data verzamelen en toetsen) en data-driven (eerst data verkennen, dan de onderzoeksvraag formuleren). 'Machine learning-driven' en 'curiosity-driven' zijn geen paradigma's uit het vak.

**Simpel gezegd:** Question-driven is een detective met een verdachte die bewijs zoekt. Data-driven is een detective die eerst alle camerabeelden bekijkt en dan pas ziet wie verdacht is.

*Bron: L01 slide 9–11*


### wooclap-q46 · Datatypes *(1 antwoord)*

What kind of data is time-series data?


- ▫️ **A.** Structured  
  *Fout: structured data zijn tabellen met relaties in een database (SQL).*
- ▫️ **B.** Semi-structured  
  *Fout: semi-structured zijn formaten zoals JSON, XML, CSV en NoSQL.*
- ✅ **C.** Unstructured  
  *Goed: de slides noemen tijdreeksen (sensordata) als unstructured data.*

**Antwoord:** C

**Uitleg:** Volgens de slides is ongestructureerde data 'al het andere' naast databases en semi-gestructureerde formaten, met als voorbeelden beeld, tekst, geluid en tijdreeksen (sensordata). Een tijdreeks is een lange stroom metingen zonder vaste tabelstructuur met relaties, dus geen structured data.

**Simpel gezegd:** Een hartslagmeter spuugt elke seconde een getal uit: een eindeloze stroom zonder kolommen of relaties. Net als beeld en geluid valt dat onder unstructured.

*Bron: L01 slide 26*


### wooclap-q47 · Datatypes *(1 antwoord)*

What kind of data is inside a NoSQL database?


- ▫️ **A.** Structured  
  *Fout: structured is een relationele database met een vast schema, zoals MySQL.*
- ✅ **B.** Semi-structured  
  *Goed: NoSQL (zoals ElasticSearch) staat in de slides bij semi-structured data.*
- ▫️ **C.** Unstructured  
  *Fout: unstructured is bijvoorbeeld beeld, tekst of geluid.*

**Antwoord:** B

**Uitleg:** De slides noemen NoSQL (zoals ElasticSearch), XML, JSON en CSV als semi-gestructureerde data: er zit wel structuur in (velden, sleutels), maar geen vast schema met tabellen en relaties zoals in SQL. Structured is een relationele database zoals MySQL; unstructured is bijvoorbeeld beeld, tekst of geluid.

**Simpel gezegd:** Een NoSQL-database is als een map met JSON-bestanden: elk document heeft velden, maar niet elk document hoeft dezelfde velden te hebben. Wel structuur, geen vast schema = semi-structured.

*Bron: L01 slide 25*


### wooclap-q26 · Data exploration *(1 antwoord)*

What kind of visualization technique can help in finding outliers?


- ▫️ **A.** Histograms  
  *Fout: een histogram toont de vorm, maar losse uitschieters vallen weg in een bin met weinig hoogte.*
- ▫️ **B.** Line plots  
  *Fout: lijnplots tonen verloop in de tijd, niet speciaal uitschieters.*
- ✅ **C.** Boxplots  
  *Goed: een boxplot tekent uitschieters als losse punten buiten de whiskers.*
- ▫️ **D.** Pie charts  
  *Fout: een taartdiagram toont aandelen, geen uitschieters.*

**Antwoord:** C

**Uitleg:** Een boxplot tekent uitschieters expliciet als losse punten buiten de whiskers (meestal 1.5 × IQR), dus daar zie je ze direct. Een histogram toont vooral de vorm van de verdeling en maakt enkele extreme waarden slecht zichtbaar; lijn- en taartdiagrammen zijn er niet voor bedoeld.

**Simpel gezegd:** Een boxplot is als een klassenfoto waar de 'gewone' leerlingen in het blok staan en de uitzonderingen als losse stipjes ernaast. Die stipjes zijn je outliers.

*Bron: L01 slide 36–37*


### wooclap-q48 · Procesmodellen *(meerdere antwoorden mogelijk)*

What are formal methods to define Business Process Models (Select all that apply)


- ▫️ **A.** Petri Dishes  
  *Fout: Petri dishes zijn kweekschaaltjes uit de biologie.*
- ✅ **B.** Petri Nets  
  *Goed: Petri nets zijn een formele taal om processen te modelleren.*
- ▫️ **C.** Social Networks  
  *Fout: een sociaal netwerk beschrijft relaties tussen mensen, geen procesverloop.*
- ✅ **D.** BMPN  
  *Goed: BPMN (hier gespeld als 'BMPN') is de standaardnotatie voor bedrijfsprocessen.*
- ▫️ **E.** Graphs  
  *Fout: een gewone graaf heeft geen vaste semantiek voor processen.*
- ▫️ **F.** Business Graph Notation  
  *Fout: 'Business Graph Notation' bestaat niet.*

**Antwoord:** B, D

**Uitleg:** De slides noemen twee formele talen om bedrijfsprocessen vast te leggen: Petri nets en BPMN (Business Process Model and Notation, in Wooclap gespeld als 'BMPN'). Petri dishes zijn kweekschaaltjes uit de biologie, social networks en 'gewone' graphs zijn geen procesmodelleertalen, en 'Business Graph Notation' bestaat niet.

**Simpel gezegd:** Ezelsbruggetje: de twee formele procestalen uit het college zijn 'PN en BPMN': Petri Nets voor de wiskunde, BPMN voor de praktijk.

*Bron: L06 slide 11 en 27*


### wooclap-q49 · Petri nets *(1 antwoord)*

In a Petri net diagram, what do places (circles) primarily represent?


- ▫️ **A.** Active elements or events that occur.  
  *Fout: actieve elementen of gebeurtenissen zijn transitions (vierkantjes).*
- ▫️ **B.** The causal relation between activities.  
  *Fout: de causale relaties leggen de arcs (pijlen) vast.*
- ✅ **C.** Passive elements that can hold tokens, such as states, buffers, or conditions.  
  *Goed: places zijn passief, bevatten tokens en stellen toestanden of voorwaarden voor.*
- ▫️ **D.** The flow of control, enabling the firing of the next activity.  
  *Fout: de flow ontstaat door transitions die vuren, niet door places.*

**Antwoord:** C

**Uitleg:** Places zijn de passieve elementen van een Petri net: ze bevatten tokens en stellen toestanden, buffers of voorwaarden voor. De actieve elementen (gebeurtenissen of activiteiten) zijn de transitions (vierkantjes), en de pijlen (arcs) leggen de causale relaties vast.

**Simpel gezegd:** Een place is als een parkeerplaats: auto's (tokens) staan er stil te wachten. Een transition is de slagboom die opengaat en ze doorlaat.

*Bron: L06 slide (Petri net elements)*


### wooclap-q28 · Petri nets *(1 antwoord)*

In a Petri net diagram, what do transitions (squares) primarily represent?


- ✅ **A.** Active elements or events that occur.  
  *Goed: transities zijn de actieve elementen: gebeurtenissen of activiteiten.*
- ▫️ **B.** The causal relation between activities.  
  *Fout: de causale relatie wordt weergegeven door de arcs (pijlen).*
- ▫️ **C.** Passive elements that can hold tokens, such as states, buffers, or conditions.  
  *Fout: dit beschrijft places (cirkels), de passieve elementen.*
- ▫️ **D.** The flow of control, enabling the firing of the next activity.  
  *Fout: de controlestroom ontstaat door tokens die over arcs bewegen, niet door de transitie zelf.*

**Antwoord:** A

**Uitleg:** Transities (rechthoeken) zijn de actieve elementen: gebeurtenissen, transformaties of transport die plaatsvinden. Places (cirkels) zijn de passieve elementen die tokens bevatten (toestanden, buffers, condities), en arcs (pijlen) geven de causale relatie aan.

**Simpel gezegd:** In een restaurant zijn de tafels en de keukenbalie de places (waar dingen liggen of wachten) en zijn 'koken', 'opdienen' en 'afrekenen' de transities (wat er gebeurt). Rechthoek = actie.

*Bron: L06 slide 55–58*


### wooclap-q50 · BPMN *(1 antwoord)*

In the context of a BPMN process model, what does an AND-split gateway (a diamond with a plus sign) signify?


- ▫️ **A.** A conditional split where exactly one of the outgoing paths will be followed.  
  *Fout: precies één pad kiezen is een XOR-split (ruit met een kruis).*
- ▫️ **B.** The merging of two or more parallel branches into one subsequent activity.  
  *Fout: parallelle takken samenvoegen is een AND-join, geen split.*
- ▫️ **C.** The looping structure allowing an activity to be repeated multiple times.  
  *Fout: een lus is geen gateway-split.*
- ✅ **D.** The creation of parallel paths, where all outgoing flows are activated simultaneously.  
  *Goed: een AND-split activeert alle uitgaande paden tegelijk.*

**Antwoord:** D

**Uitleg:** Een AND-split (ruit met een plus) start parallelle paden: alle uitgaande takken worden tegelijk geactiveerd, net als een transitie in een Petri net die tokens naar meerdere places stuurt. Precies één pad kiezen is een XOR-split (ruit met een kruis), het samenvoegen van parallelle takken is een AND-join, en een lus is geen split.

**Simpel gezegd:** Een AND-split is als 'iedereen aan de slag': na de bestelling gaat het magazijn inpakken én de boekhouding factureren, tegelijk. Bij een XOR-split kies je één weg.

*Bron: L06 slide (BPMN gateways)*


### wooclap-q30 · Process discovery kwaliteit *(1 antwoord)*

In process discovery, which requirement relates to preventing underfitting by ensuring the discovered model does not allow for a significant amount of behavior completely unrelated to what was seen in the event log?


- ▫️ **A.** Fitness  
  *Fout: fitness gaat over het kunnen afspelen van het gedrag in de log.*
- ▫️ **B.** Simplicity  
  *Fout: simplicity gaat over een zo eenvoudig mogelijk model.*
- ▫️ **C.** Generalization  
  *Fout: generalization gaat over overfitting voorkomen, niet underfitting.*
- ✅ **D.** Precision  
  *Goed: precision verbiedt gedrag dat niets met de log te maken heeft, tegen underfitting.*

**Antwoord:** D

**Uitleg:** Precision eist dat het model geen gedrag toestaat dat niets te maken heeft met de log; zo voorkom je underfitting (denk aan het flower model). Fitness gaat over het kunnen afspelen van de log, generalization over het voorkomen van overfitting, en simplicity over een zo eenvoudig mogelijk model.

**Simpel gezegd:** Een routebeschrijving 'je mag elke straat in elke volgorde nemen' brengt je altijd aan (perfecte fitness), maar is waardeloos: veel te weinig precisie. Precision zegt: sta alleen toe wat lijkt op wat er echt gebeurt.

*Bron: L07 slide 58*


## L01–L02 · Visual Analytics & Model Learning 1


### extra-visualisatie-valkuilen-01 · Visualisatie-valkuilen *(1 antwoord)*

What can you see in this visualization?


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 220" width="100%" style="max-width:460px" role="img" aria-label="Four horizontal bars labelled No data, Some data, Most data, All data, with no axis or numbers" font-family="system-ui, sans-serif"><text x="10" y="24" font-size="16" font-weight="600" fill="#f5f5f7">We use data to inform decision-making</text><text x="10" y="70" font-size="13" fill="#a1a1a6">No data</text><rect x="100" y="50" width="40" height="28" rx="4" fill="#30b0ff"/><text x="10" y="112" font-size="13" fill="#a1a1a6">Some data</text><rect x="100" y="92" width="150" height="28" rx="4" fill="#30b0ff"/><text x="10" y="154" font-size="13" fill="#a1a1a6">Most data</text><rect x="100" y="134" width="260" height="28" rx="4" fill="#30b0ff"/><text x="10" y="196" font-size="13" fill="#a1a1a6">All data</text><rect x="100" y="176" width="330" height="28" rx="4" fill="#30b0ff"/></svg>


- ▫️ **A.** It shows how much data different groups use  
  *Fout: er staan geen getallen bij, dus de grafiek toont niet hoeveel data groepen gebruiken.*
- ▫️ **B.** There is nothing wrong in this visualization  
  *Fout: de grafiek suggereert getallen die er niet zijn, dat is misleidend.*
- ✅ **C.** It is misleading as there is no y-axis and the bars are purely illustrative, not corresponding to numbers  
  *Goed: geen as en geen getallen, dus de balklengtes zijn puur illustratief en suggereren een kwantiteit.*
- ▫️ **D.** It is misleading as the bars do not start at zero  
  *Fout: er is helemaal geen as, dus 'niet bij nul beginnen' is niet het probleem.*

**Antwoord:** C

**Uitleg:** De balken 'No data' tot 'All data' hebben geen as en geen getallen: de lengtes zijn puur illustratief en suggereren een kwantitatieve vergelijking die er niet is. Optie D gaat niet op, want er is helemaal geen as die ergens zou moeten beginnen.

**Simpel gezegd:** Het is alsof iemand met handgebaren laat zien 'zóveel, zóveel en zóóóveel', maar nooit een getal noemt. Het lijkt een meting, maar het is decoratie.

*Bron: L02 slide 36–45*


### extra-regressie-01 · Regressie *(1 antwoord)*

What is a correct assumption underlying the usage of a Linear Regression model?


- ▫️ **A.** Y must be a discrete value  
  *Fout: bij regressie is Y continu; een discrete Y vraagt om classificatie.*
- ▫️ **B.** The errors are correlated  
  *Fout: de fouten moeten juist onafhankelijk (ongecorreleerd) zijn.*
- ▫️ **C.** There is a non-linear relationship between X and Y  
  *Fout: bij een niet-lineair verband past een rechte lijn slecht.*
- ✅ **D.** There is a linear relationship between X and Y  
  *Goed: lineaire regressie veronderstelt een lineair verband tussen X en Y.*

**Antwoord:** D

**Uitleg:** Lineaire regressie (Y = βX + b) neemt aan dat er een lineair verband is tussen X en Y, met onafhankelijke (ongecorreleerde) fouten. Een niet-lineair verband of gecorreleerde fouten schenden juist die aannames, en Y is bij regressie continu, niet discreet.

**Simpel gezegd:** Hoe meer m², hoe hoger de huisprijs, ongeveer langs een rechte lijn: dat is lineair. Voor iets als 'groei die eerst snel en dan steeds langzamer gaat' is een rechte lijn de verkeerde vorm.

*Bron: L01 slide 39–40*


### extra-onderzoeksparadigmas-01 · Onderzoeksparadigma's *(1 antwoord)*

What is a good example of Data-driven research?


- ▫️ **A.** Interviewing domain experts to understand the root causes of supply chain delays.  
  *Fout: interviews met experts zijn kwalitatief onderzoek, geen data-driven analyse.*
- ▫️ **B.** Conducting an A/B test to measure the impact of a new website layout on conversion rates.  
  *Fout: een A/B-test toetst een vooraf gestelde vraag, dus question-driven.*
- ▫️ **C.** Formulating a specific hypothesis about customer churn and collecting survey data to test it.  
  *Fout: eerst een hypothese en dan data verzamelen is question-driven.*
- ✅ **D.** Exploring a large dataset of e-commerce transactions to discover unexpected purchasing patterns without a predefined hypothesis.  
  *Goed: patronen ontdekken in bestaande data zonder vooraf gestelde hypothese is data-driven.*

**Antwoord:** D

**Uitleg:** Data-driven onderzoek begint bij de data: je verkent een grote dataset en ontdekt patronen zonder vooraf opgestelde hypothese. Een hypothese toetsen met een survey of A/B-test is question-driven, en interviews met experts zijn kwalitatief onderzoek.

**Simpel gezegd:** Albert Heijn kijkt in de kassadata en ontdekt dat chips en bier vaak samen worden gekocht, zonder dat iemand dat had bedacht. Dat is data-driven: de data brengen de vraag.

*Bron: L01 slide 10–11*


### extra-dendrogram-01 · Visualisatie *(1 antwoord)*

What does a dendrogram show?


- ▫️ **A.** The correlation between multiple variables in a matrix.  
  *Fout: correlaties toon je met een correlatiematrix of heatmap.*
- ▫️ **B.** The decision boundaries of a classification algorithm.  
  *Fout: beslisgrenzen teken je in een scatterplot van de feature-ruimte.*
- ▫️ **C.** The distribution of a single continuous variable.  
  *Fout: de verdeling van één variabele toon je met een histogram of boxplot.*
- ✅ **D.** The hierarchical relationship and arrangement of clusters produced by hierarchical clustering.  
  *Goed: een dendrogram toont hoe hiërarchische clustering clusters stap voor stap samenvoegt.*

**Antwoord:** D

**Uitleg:** Een dendrogram is de boomstructuur van hiërarchische clustering: het laat zien welke clusters in welke volgorde en op welke afstand worden samengevoegd. De verdeling van één variabele zie je in een histogram, correlaties in een heatmap, en beslisgrenzen in een scatterplot van de feature-ruimte.

**Simpel gezegd:** Een dendrogram is een stamboom voor data: onderaan staan losse punten, en hoe hoger je komt, hoe meer 'families' samensmelten tot grotere groepen.

*Bron: L02 (visualisatietypes)*


### l02-visualisatie-valkuilen-01 · Visualisatie-valkuilen *(1 antwoord)*

A news site shows this bar chart of customer satisfaction for two stores (Store A: 34, Store B: 36). What is the main problem?


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260" width="100%" style="max-width:360px" role="img" aria-label="Bar chart: Store A 34 and Store B 36, y-axis starting at 33" font-family="system-ui, sans-serif"><line x1="60" x2="340" y1="230.0" y2="230.0" stroke="#a1a1a6" stroke-opacity="0.35"/><text x="50" y="234.0" text-anchor="end" font-size="12" fill="#a1a1a6">33</text><line x1="60" x2="340" y1="172.9" y2="172.9" stroke="#a1a1a6" stroke-opacity="0.35"/><text x="50" y="176.9" text-anchor="end" font-size="12" fill="#a1a1a6">34</text><line x1="60" x2="340" y1="115.7" y2="115.7" stroke="#a1a1a6" stroke-opacity="0.35"/><text x="50" y="119.7" text-anchor="end" font-size="12" fill="#a1a1a6">35</text><line x1="60" x2="340" y1="58.6" y2="58.6" stroke="#a1a1a6" stroke-opacity="0.35"/><text x="50" y="62.6" text-anchor="end" font-size="12" fill="#a1a1a6">36</text><rect x="100" y="172.9" width="80" height="57.1" fill="#30b0ff"/><text x="140" y="250" text-anchor="middle" font-size="13" fill="#f5f5f7">Store A</text><rect x="220" y="58.6" width="80" height="171.4" fill="#30b0ff"/><text x="260" y="250" text-anchor="middle" font-size="13" fill="#f5f5f7">Store B</text><line x1="60" x2="340" y1="230" y2="230" stroke="#a1a1a6"/><text x="200" y="20" text-anchor="middle" font-size="13" fill="#f5f5f7">Customer satisfaction score</text></svg>


- ▫️ **A.** Nothing is wrong: the axis is zoomed in to show the difference clearly.  
  *Fout: bij staven moet de lengte evenredig zijn met de waarde, dus inzoomen is misleidend.*
- ▫️ **B.** The bars should be sorted from high to low.  
  *Fout: sorteren verandert niets aan de afgekapte as.*
- ▫️ **C.** It should have been a pie chart, because there are only two categories.  
  *Fout: een taartdiagram is slechter leesbaar en lost de vertekening niet op.*
- ✅ **D.** The y-axis does not start at zero, so a difference of about 6% looks like a threefold difference.  
  *Goed: de as begint bij 33, waardoor een klein verschil enorm lijkt.*

**Antwoord:** D

**Uitleg:** Bij een staafdiagram moet de lengte van de staaf evenredig zijn met de waarde. Door de y-as bij 33 te laten beginnen lijkt Store B (36) drie keer zo hoog als Store A (34), terwijl het verschil maar ongeveer 6% is. Een taartdiagram lost dat niet op en is zelfs slechter leesbaar, en sorteren verandert niets aan de vertekening.

**Simpel gezegd:** Twee mensen van 1,78 m en 1,80 m. Als je de meetlat bij 1,77 m laat beginnen, lijkt de tweede drie keer zo lang. Staven moeten bij nul beginnen.

*Bron: L02 slide 45–47 (Axis ranges)*


### l02-visualisatie-valkuilen-02 · Visualisatie-valkuilen *(rekenvraag)*

An infographic compares oil production: country X produces twice as much as country Y. The designer draws X's barrel icon twice as tall AND twice as wide as Y's. By what factor is the visual area of X's icon larger than Y's?


- ▫️ **A.** 8×  
  *Fout: 8× krijg je pas bij een 3D-icoon (volume), niet bij 2D.*
- ✅ **B.** 4×  
  *Goed: hoogte ×2 en breedte ×2 geeft oppervlakte ×4.*
- ▫️ **C.** 2×  
  *Fout: 2× klopt alleen als je maar één dimensie (de hoogte) schaalt.*
- ▫️ **D.** √2 ≈ 1.41×  
  *Fout: √2 zou kloppen als je de oppervlakte (niet de zijden) had verdubbeld.*

**Antwoord:** B

**Uitleg:** Mensen lezen de grootte van een icoon af aan de oppervlakte, niet aan de hoogte. Als je een 2D-icoon in beide richtingen schaalt, groeit de oppervlakte kwadratisch: een waarde die 2× zo groot is, ziet eruit als 4×. Tufte: de weergave moet direct evenredig zijn met de gemeten getallen, dus schaal alleen de lengte (een gewone staaf). Een 3D-icoon (volume) zou het zelfs tot 8× opblazen.

**Simpel gezegd:** Een pizza met twee keer zo grote diameter heeft vier keer zoveel pizza. Zo werkt het ook met iconen: twee keer zo hoog én breed is vier keer zoveel 'inkt'.

**Berekening:**

- Hoogte ×2 en breedte ×2
- Oppervlakte ×2 · 2 = **4×**
- De data zeggen ×2, het oog ziet ×4: het verschil wordt 2× overdreven.

*Bron: L02 slide 45, 53–56 (2D bars and icons)*


### l02-visualisatie-valkuilen-03 · Visualisatie-valkuilen *(meerdere antwoorden mogelijk)*

Which of the following design choices are misleading or make a chart hard to read correctly? (Select all that apply)


- ▫️ **A.** Using the viridis colour map so that colour-blind readers can read the chart.  
  *Fout: viridis is een aanbevolen, kleurenblind-vriendelijke kleurenschaal.*
- ✅ **B.** A rainbow colour scale for an ordered variable such as temperature.  
  *Goed: een regenboog heeft geen logische volgorde en is lastig voor kleurenblinden.*
- ▫️ **C.** A bar chart whose y-axis starts at zero.  
  *Fout: een y-as vanaf nul is juist de correcte keuze bij staven.*
- ✅ **D.** A choropleth map of election results per county, where large but sparsely populated counties dominate the picture.  
  *Goed: grote, dunbevolkte regio's domineren het kaartbeeld terwijl er weinig mensen wonen.*
- ✅ **E.** A 3D pie chart, where slices at the front look bigger than equally large slices at the back.  
  *Goed: perspectief laat voorste taartpunten groter lijken dan ze zijn.*

**Antwoord:** B, D, E

**Uitleg:** Een 3D-taart vervormt hoeken en oppervlaktes door het perspectief; een regenboogschaal heeft geen natuurlijke volgorde, laat sommige kleuren (geel) eruit springen en is lastig voor kleurenblinden; en bij een choropleth bepaalt de oppervlakte van een regio hoeveel kleur je ziet, niet het aantal mensen (alternatief: cartogram of graduated symbol map). Een y-as vanaf nul is juist correct, en viridis is een aanbevolen, kleurenblind-vriendelijke kleurenschaal.

**Simpel gezegd:** Op een verkiezingskaart van de VS lijkt het hele land rood, omdat lege staten als Wyoming veel oppervlakte hebben. Maar er wonen meer mensen in een paar kleine, blauwe stedelijke gebieden. Oppervlakte is geen aantal mensen.

*Bron: L02 slide 29, 34, 48–51, 57–58, 63–64*


### l01-simpsons-paradox-01 · Simpson's paradox *(rekenvraag)*

A hospital compares two treatments for kidney stones (successes / patients). Which conclusion is correct?

| | Small stones | Large stones | All patients |
|---|---|---|---|
| **Treatment A** | 81 / 87 | 192 / 263 | 273 / 350 |
| **Treatment B** | 234 / 270 | 55 / 80 | 289 / 350 |


- ▫️ **A.** A has the higher success rate in both groups and also overall.  
  *Fout: in totaal scoort B hoger (83% vs. 78%).*
- ▫️ **B.** B has the higher success rate in both groups and overall, so B is simply the better treatment.  
  *Fout: B is in geen van beide subgroepen beter (87% < 93%, 69% < 73%).*
- ▫️ **C.** B is better in both groups, but A is better overall.  
  *Fout: het is precies andersom: A wint in de groepen, B in totaal.*
- ✅ **D.** A has the higher success rate for small and for large stones, but B has the higher rate overall: this is Simpson's paradox.  
  *Goed: A wint in beide subgroepen, B wint in totaal; dat is Simpson's paradox.*

**Antwoord:** D

**Uitleg:** Binnen elke subgroep scoort A beter (93% vs 87% bij kleine en 73% vs 69% bij grote stenen), maar opgeteld scoort B beter (83% vs 78%). Dat komt doordat A vooral de moeilijke gevallen (grote stenen) kreeg: de steengrootte is een confounder. Dit is Simpson's paradox: een trend kan omdraaien als je groepen samenvoegt, dus kijk altijd ook naar subgroepen.

**Simpel gezegd:** Een topchirurg krijgt de zwaarste patiënten en heeft daardoor gemiddeld meer sterfgevallen dan een beginner met lichte gevallen, terwijl hij per type operatie beter is. Vergelijk dus binnen groepen.

**Berekening:**

| | Small | Large | All |
|---|---|---|---|
| A | 81/87 = 93.1% | 192/263 = 73.0% | 273/350 = 78.0% |
| B | 234/270 = 86.7% | 55/80 = 68.8% | 289/350 = 82.6% |

A wint in beide groepen, B wint in totaal → **Simpson's paradox**.

*Bron: L01 slide 61*


### l02-grafiekkeuze-01 · Grafiekkeuze *(meerdere antwoorden mogelijk)*

Which pairings of analysis goal and chart type are appropriate? (Select all that apply)


- ▫️ **A.** Precisely compare 12 product categories with similar market shares → pie chart  
  *Fout: met 12 vergelijkbare stukken zijn hoeken niet te vergelijken; gebruik een barplot.*
- ✅ **B.** Show how website visitors flow from landing page to product page to checkout, with widths proportional to visitor numbers → Sankey diagram  
  *Goed: een Sankey toont stromen tussen stappen met breedte als hoeveelheid.*
- ✅ **C.** Show disk usage per folder and sub-folder as part of the whole → treemap  
  *Goed: een treemap toont hiërarchisch deel-van-geheel als geneste rechthoeken.*
- ✅ **D.** Show migration flows in both directions between 8 countries → chord diagram  
  *Goed: een chord diagram toont stromen tussen meerdere entiteiten in beide richtingen.*
- ▫️ **E.** Show the absolute number of flu cases per municipality, without correcting for population → choropleth map  
  *Fout: absolute aantallen op een choropleth tonen vooral bevolkingsdichtheid; normaliseer per inwoner.*
- ✅ **F.** Compare the full shape of salary distributions (one has two peaks) across 4 departments → violin plot  
  *Goed: een violin plot toont de volledige vorm van een verdeling, ook twee pieken.*

**Antwoord:** B, C, D, F

**Uitleg:** Een violin plot toont de hele vorm van een verdeling (een boxplot verbergt twee pieken), een Sankey toont stromen tussen stappen met de breedte als hoeveelheid, een treemap toont hiërarchische deel-van-geheel data als geneste rechthoeken, en een chord diagram toont stromen tussen entiteiten. Mensen lezen hoeken slecht, dus voor 12 vergelijkbare categorieën is een barplot beter dan een pie chart. Een choropleth met absolute aantallen laat vooral zien waar veel mensen wonen, en grote regio's domineren; normaliseer per inwoner.

**Simpel gezegd:** Kies de grafiek bij de vraag: 'hoe ziet de verdeling eruit?' → violin/boxplot; 'waar stroomt het heen?' → Sankey/chord; 'wat is het deel van het geheel?' → treemap; 'hoe zit het per regio?' → choropleth met per-inwonercijfers.

*Bron: L02 slide 10–33*


### l01-kpis-dashboards-01 · KPI's & dashboards *(1 antwoord)*

Which KPI is formulated according to SMART (Specific, Measurable, Acceptable, Realistic, Time-sensitive)?


- ▫️ **A.** Improve customer happiness.  
  *Fout: niet specifiek, niet meetbaar en zonder deadline.*
- ▫️ **B.** Answer as many support calls as possible.  
  *Fout: geen concrete streefwaarde en geen deadline.*
- ▫️ **C.** Become the best company in the world in customer support.  
  *Fout: niet meetbaar en niet realistisch.*
- ✅ **D.** Reduce the average helpdesk response time from 8 to 4 hours before 1 July 2027.  
  *Goed: specifiek, meetbaar (uren), realistisch en met een deadline.*

**Antwoord:** D

**Uitleg:** Optie D is specifiek (helpdesk-responstijd), meetbaar (uren), acceptabel en realistisch (halveren) en tijdgebonden (vóór 1 juli 2027). De andere opties missen een meetbare streefwaarde en een deadline, en 'de beste ter wereld' is niet realistisch. Let op: in de slides staat de A voor Acceptable.

**Simpel gezegd:** 'Ik wil fitter worden' is geen SMART-doel; 'ik wil op 1 maart 5 km hardlopen binnen 30 minuten' wel. Een KPI werkt hetzelfde: getal, eenheid en datum.

*Bron: L01 slide 70–71*


### l02-knn-01 · kNN *(rekenvraag)*

A new customer must be classified as 'churn' or 'stay'. Its 5 nearest training points are: d = 1.0 churn, d = 1.5 stay, d = 2.0 stay, d = 2.5 churn, d = 3.0 churn. What does 3-NN predict, and what kind of method is kNN?


- ▫️ **A.** churn; kNN is example-based: it stores the training examples and learns no model  
  *Fout: met k = 3 wint 'stay', ook al is de allerdichtste buur 'churn'.*
- ▫️ **B.** stay; kNN is model-based, just like an SVM  
  *Fout: de voorspelling klopt, maar kNN is niet model-based.*
- ▫️ **C.** churn; kNN is model-based: it learns a decision function during training  
  *Fout: 3-NN geeft 'stay', en kNN leert geen model.*
- ✅ **D.** stay; kNN is example-based: it stores the training examples and learns no model  
  *Goed: 2 van de 3 dichtstbijzijnde buren zijn 'stay', en kNN is example-based.*

**Antwoord:** D

**Uitleg:** kNN neemt de meerderheidsklasse van de k dichtstbijzijnde buren; bij k = 3 zijn dat churn, stay en stay, dus 'stay'. kNN is example-based: het bewaart alle voorbeelden en rekent pas bij het voorspellen, terwijl model-based methoden zoals SVM vooraf een model leren. De keuze van k kan de voorspelling omdraaien: met k = 1 of k = 5 wordt het 'churn'.

**Simpel gezegd:** Je verhuist en vraagt de drie dichtstbijzijnde buren of ze hun energiecontract opzeggen. Twee zeggen 'nee', dus je gokt dat jij ook blijft. Met meer buren (k = 5) kan de uitkomst omslaan.

**Berekening:**

- 3 dichtstbijzijnde: 1.0 churn, 1.5 stay, 2.0 stay
- Stemmen: stay 2, churn 1 → **stay**
- (k = 1 → churn; k = 5 → 3× churn, 2× stay → churn)

*Bron: L02 slide 79–80*


### l02-svm-01 · SVM *(meerdere antwoorden mogelijk)*

Which statements about Support Vector Machines are correct? (Select all that apply)


- ▫️ **A.** An SVM is example-based: it stores all training points and lets the nearest ones vote.  
  *Fout: dit beschrijft kNN, niet SVM.*
- ✅ **B.** The SVM chooses the separating boundary with the largest possible margin to the nearest points of each class.  
  *Goed: een SVM maximaliseert de marge tot de dichtstbijzijnde punten (support vectors).*
- ✅ **C.** With 3 features, the separating hyperplane is a 2-dimensional plane.  
  *Goed: in n dimensies is het hyperplane n − 1-dimensionaal, dus 2D bij 3 features.*
- ▫️ **D.** An SVM can only be used when the data is linearly separable in the original feature space.  
  *Fout: dankzij de kernel trick kan een SVM ook niet-lineaire grenzen leren.*
- ✅ **E.** When data is not linearly separable, the kernel trick maps the data to a higher-dimensional space where a linear separation is possible.  
  *Goed: de kernel trick maakt niet-lineair scheidbare data lineair scheidbaar in een hogere dimensie.*

**Antwoord:** B, C, E

**Uitleg:** Een SVM is een vectorruimtemodel dat het hyperplane met de grootste marge zoekt; in een n-dimensionale ruimte heeft dat hyperplane n − 1 dimensies (3 features → een 2D-vlak). Met de kernel trick (bijvoorbeeld een extra dimensie z = x² + y²) kan een SVM ook niet-lineair scheidbare data aan, dus D is fout. A beschrijft kNN, niet SVM.

**Simpel gezegd:** Een SVM legt de breedst mogelijke 'straat' tussen twee groepen huizen. Kan dat niet met een rechte straat, dan til je de huizen in een extra dimensie op (kernel trick) zodat een plat vlak ze wél scheidt.

*Bron: L02 slide 81–84*


### l02-svm-02 · SVM *(rekenvraag)*

Class A points lie inside a circle around the origin, class B points outside it. Using the kernel trick from the lecture, an extra dimension z = x² + y² is added and the SVM learns the boundary z = 9. How is the point (2, 2) classified?


- ▫️ **A.** z = 8 < 9 → class B  
  *Fout: z = 8 < 9 ligt binnen de cirkel, en binnen is klasse A, niet B.*
- ▫️ **B.** z = 16 > 9 → class B  
  *Fout: (2 + 2)² = 16 kwadrateert de som in plaats van de losse termen.*
- ▫️ **C.** z = 4 < 9 → class A  
  *Fout: z = 4 vergeet dat je beide coördinaten moet kwadrateren en optellen.*
- ✅ **D.** z = 8 < 9 → class A (inside the circle x² + y² = 9)  
  *Goed: z = 4 + 4 = 8, en 8 < 9 betekent binnen de cirkel, dus klasse A.*

**Antwoord:** D

**Uitleg:** Door z = x² + y² toe te voegen worden punten dicht bij de oorsprong 'laag' en punten ver weg 'hoog', zodat het vlak z = k de klassen lineair scheidt. Terug in de originele ruimte is die grens de cirkel x² + y² = k (hier straal 3). Optie C vergeet te kwadrateren en optie B kwadrateert de som (2 + 2)² in plaats van de losse termen.

**Simpel gezegd:** Denk aan een dartbord: z = x² + y² is de 'afstand tot de roos' in het kwadraat. Alles met z onder 9 ligt binnen de ring met straal 3, dus in de roos (klasse A).

**Berekening:**

- z = 2² + 2² = 4 + 4 = 8
- 8 < 9 → binnen de cirkel x² + y² = 9 → **klasse A**

*Bron: L02 slide 82–84*


### l01-neurale-netwerken-01 · Neurale netwerken *(rekenvraag)*

A single neural unit has input x = (1, 2), weights w = (0.5, −1) and bias b = 1. What is z, and what is the output with a ReLU and with a sigmoid activation?


- ✅ **A.** z = −0.5; ReLU = 0; sigmoid ≈ 0.38  
  *Goed: z = −0.5, ReLU zet dat op 0 en de sigmoid geeft ongeveer 0.38.*
- ▫️ **B.** z = 0.5; ReLU = 0.5; sigmoid ≈ 0.62  
  *Fout: het teken van z is verkeerd; 0.5 − 2 + 1 = −0.5.*
- ▫️ **C.** z = −0.5; ReLU = −0.5; sigmoid ≈ 0.38  
  *Fout: ReLU laat geen negatieve waarden door; max(−0.5, 0) = 0.*
- ▫️ **D.** z = −1.5; ReLU = 0; sigmoid ≈ 0.18  
  *Fout: z = −1.5 vergeet de bias b = 1.*

**Antwoord:** A

**Uitleg:** Een neuron berekent eerst de gewogen som plus bias, z = w·x + b, en past daarna een niet-lineaire activatiefunctie toe. ReLU zet negatieve waarden op 0 (max(z, 0)); de sigmoid perst elke z tussen 0 en 1, met 0.5 precies bij z = 0 (de beslisgrens van logistische regressie). Optie C vergeet de ReLU toe te passen en optie D vergeet de bias.

**Simpel gezegd:** Een neuron is een stemmachine: inputs × gewichten optellen, plus een 'startbonus' (bias). ReLU is een poortwachter die alleen positieve stemmen doorlaat; de sigmoid zet de score om in een kans tussen 0 en 1.

**Berekening:**

- z = 0.5·1 + (−1)·2 + 1 = 0.5 − 2 + 1 = **−0.5**
- ReLU = max(−0.5, 0) = **0**
- σ(−0.5) = 1 / (1 + e^0.5) = 1 / (1 + 1.649) ≈ **0.38**

*Bron: L01 slide 41–42, L02 slide 86–87*


### l02-neurale-netwerken-01 · Neurale netwerken *(rekenvraag)*

The XOR network from the lecture uses ReLU units: h₁ = ReLU(x₁ + x₂ + 0), h₂ = ReLU(x₁ + x₂ − 1), and output y = 1·h₁ − 2·h₂ + 0. What are the hidden vector h and the output y for the input [1, 1], and why is the hidden layer needed?


- ✅ **A.** h = [2, 1], y = 0. The hidden layer maps [0, 1] and [1, 0] to the same point, which makes XOR linearly separable.  
  *Goed: h = [2, 1] en y = 2 − 2 = 0, en de verborgen laag maakt XOR lineair scheidbaar.*
- ▫️ **B.** h = [2, 1], y = 1. XOR of [1, 1] is true.  
  *Fout: XOR van [1, 1] is juist 0 (niet beide tegelijk).*
- ▫️ **C.** h = [1, 0], y = 1. The hidden layer copies the input.  
  *Fout: h = [1, 0] hoort bij de inputs [0, 1] en [1, 0], niet bij [1, 1].*
- ▫️ **D.** h = [2, 0], y = 2. ReLU sets h₂ to zero.  
  *Fout: ReLU(1 + 1 − 1) = 1, dus h₂ is niet 0.*

**Antwoord:** A

**Uitleg:** XOR is niet lineair scheidbaar: geen rechte lijn scheidt [0,1] en [1,0] (output 1) van [0,0] en [1,1] (output 0), dus één neuron kan het niet. De verborgen laag maakt een nieuwe representatie waarin [0,1] en [1,0] allebei op [1,0] vallen, waarna de output-unit wél lineair kan scheiden. Voor [1,1] geeft dat h = [2,1] en y = 2 − 2 = 0, precies XOR.

**Simpel gezegd:** XOR is 'óf koffie óf thee, maar niet allebei'. Eén rechte lijn kan dat niet scheiden. De verborgen laag maakt eerst nieuwe kenmerken ('minstens één drankje', 'allebei') waarna een simpele regel wél werkt.

**Berekening:**

- h₁ = ReLU(1 + 1 + 0) = 2
- h₂ = ReLU(1 + 1 − 1) = 1
- y = 1·2 − 2·1 + 0 = **0**
- Ter controle: [0,0] → h=[0,0], y=0; [0,1] en [1,0] → h=[1,0], y=1.

*Bron: L02 slide 88–92*


### l02-neurale-netwerken-02 · Neurale netwerken *(rekenvraag)*

The output layer of a 3-class network produces the scores z = [3, 1, 0]. What is the softmax probability of the first class?


- ▫️ **A.** 3  
  *Fout: 3 is de ruwe score, geen kans (kansen liggen tussen 0 en 1).*
- ✅ **B.** ≈ 0.844  
  *Goed: e³ / (e³ + e¹ + e⁰) ≈ 20.09 / 23.80 ≈ 0.844.*
- ▫️ **C.** ≈ 0.333  
  *Fout: 1/3 zou gelden als alle scores gelijk waren.*
- ▫️ **D.** 0.75  
  *Fout: 3 / (3 + 1 + 0) normaliseert zonder exponent; dat is geen softmax.*

**Antwoord:** B

**Uitleg:** Softmax zet de ruwe output-scores om in een kansverdeling: exponentieer elke score en deel door de som van alle exponenten. Omdat de e-macht grote scores extra versterkt, krijgt klasse 1 ≈ 0.844 en niet 3/(3 + 1 + 0) = 0.75. Alle kansen samen zijn altijd 1.

**Simpel gezegd:** Softmax is een talentenjacht waarbij de jury elke score 'opblaast' met e^x en daarna het percentage van de totale stemmen uitrekent. De favoriet krijgt een veel groter deel dan zijn ruwe score doet vermoeden.

**Berekening:**

- e³ ≈ 20.09, e¹ ≈ 2.72, e⁰ = 1
- Som ≈ 23.80
- softmax₁ = 20.09 / 23.80 ≈ **0.844** (de andere twee: 0.114 en 0.042)

*Bron: L02 slide 94*


### l02-neurale-netwerken-03 · Neurale netwerken *(1 antwoord)*

How is a feedforward neural network trained in a supervised setting?


- ▫️ **A.** The softmax function is the loss function, and gradient descent only updates the output layer.  
  *Fout: softmax is de output-functie, niet de loss, en alle lagen worden bijgewerkt.*
- ▫️ **B.** The network passes outputs back to earlier layers (cycles), which is what 'feedforward' means.  
  *Fout: feedforward betekent juist géén cycli.*
- ▫️ **C.** The weights are always set by hand, as in the XOR example, and backpropagation is only used to make predictions.  
  *Fout: alleen in het XOR-voorbeeld zijn de gewichten met de hand gekozen; normaal worden ze geleerd.*
- ✅ **D.** A cross-entropy loss measures the distance between ŷ and y; gradient descent minimises it, and backpropagation computes the weight updates for all layers, even though the loss is only computed at the output.  
  *Goed: loss (cross-entropy) meet de fout, gradient descent verkleint hem en backpropagation verdeelt de updates over alle lagen.*

**Antwoord:** D

**Uitleg:** Training zoekt gewichten W en biases b die ŷ zo dicht mogelijk bij de echte y brengen: cross-entropy loss meet het verschil, gradient descent minimaliseert die loss, en backpropagation verdeelt de fout efficiënt terug over alle lagen. In de XOR-slide waren de gewichten met de hand gekozen, maar normaal worden ze geleerd. 'Feedforward' betekent juist géén cycli, en softmax is de output-functie, niet de loss.

**Simpel gezegd:** Trainen is als darten met feedback: je gooit (voorspelling), ziet hoe ver je ernaast zat (loss), en past je worp aan (gradient descent). Backpropagation vertelt elke spier in je arm hoeveel hij moet bijsturen.

*Bron: L02 slide 93–97*


### l01-data-science-stappen-01 · Data science stappen *(1 antwoord)*

What is the correct order of the six steps to set up and execute an experiment in data science, according to the lecture?


- ▫️ **A.** Data sampling → model learning → task definition → evaluation → pre-processing → data exploration  
  *Fout: evaluatie is de laatste stap, en de taakdefinitie komt eerst.*
- ✅ **B.** Task definition → data sampling (and labelling) → data exploration → pre-processing (and feature extraction) → model learning → evaluation  
  *Goed: dit is precies de volgorde van de slides: definiëren, verzamelen, verkennen, voorbewerken, leren, evalueren.*
- ▫️ **C.** Data exploration → task definition → model learning → pre-processing → data sampling → evaluation  
  *Fout: je kunt de data niet zinvol verkennen of modelleren zonder eerst de taak te definiëren.*
- ▫️ **D.** Model learning → evaluation → task definition → data sampling → data exploration → pre-processing  
  *Fout: model learning komt pas na preprocessing, niet aan het begin.*

**Antwoord:** B

**Uitleg:** Je begint altijd met een heldere taakdefinitie (onderzoeksvraag, supervised of niet, type taak, data en labels). Daarna verzamel en label je data, verken je die, maak je er features van, train je modellen en evalueer je ze. Wie eerst modellen traint of pas aan het eind de taak definieert, weet niet wat hij eigenlijk meet.

**Simpel gezegd:** Denk aan koken: eerst bepaal je wat je maakt (taak), dan haal je boodschappen (data), bekijk je wat je hebt (exploratie), snijd je alles (preprocessing), kook je (model) en proef je (evaluatie).

*Bron: L01 slide 17*


### l01-data-challenges-01 · Data challenges *(meerdere antwoorden mogelijk)*

Which of the following are data challenges mentioned in the lecture? (Select all that apply)


- ▫️ **A.** Data that is always linearly separable  
  *Fout: lineair scheidbare data zou juist makkelijk zijn en is geen uitdaging.*
- ▫️ **B.** Too many evaluation metrics to choose from  
  *Fout: het aantal evaluatiematen is geen data-uitdaging uit de slides.*
- ✅ **C.** Heterogeneous data or features (numbers, images and text together)  
  *Goed: heterogene features zoals getallen, beelden en tekst samen zijn een uitdaging.*
- ✅ **D.** Small data, e.g. when you focus on one rare diagnosis  
  *Goed: small data ontstaat als je inzoomt op één diagnose of één type gebeurtenis.*
- ✅ **E.** Class imbalance  
  *Goed: class imbalance staat in de lijst; diagnosecodes hebben een scheve verdeling.*
- ✅ **F.** Noisy data (scans, typos, abbreviations, missing codes)  
  *Goed: noisy data (scans, typfouten, afkortingen) is de eerste uitdaging op de slide.*

**Antwoord:** C, D, E, F

**Uitleg:** De slides noemen als uitdagingen: noisy data, large data, small data, een groot of onbekend aantal klassen, class imbalance, heterogene data/features en een nieuw domein (waarvoor je domeinexperts nodig hebt). Het voorbeeld is elektronische patiëntdossiers. Te veel evaluatiematen of lineair scheidbare data staan niet in die lijst.

**Simpel gezegd:** Ezelsbruggetje voor de zeven: Noisy, Large, Small, veel Klassen, Imbalance, Heterogeen, Nieuw domein. In een ziekenhuisdossier zie je ze allemaal: typfouten, miljoenen regels, weinig voorbeelden van een zeldzame ziekte, scans naast tekst.

*Bron: L01 slide 12–15*


### l01-taakdefinitie-01 · Taakdefinitie *(1 antwoord)*

YoungCapital has 711 vacancies with on average 62 candidates each, 37 features per candidate and a binary label 'invited: yes/no'. The goal is to rank the candidates within each vacancy. How does the lecture tackle this task?


- ▫️ **A.** Cluster all candidates of all vacancies together and invite the largest cluster  
  *Fout: clusteren gebruikt de labels niet en levert geen ranking per vacature.*
- ▫️ **B.** Train a regression model to predict the vacancy id  
  *Fout: het vacature-id is geen doel; je wilt kandidaten binnen een vacature ordenen.*
- ✅ **C.** Normalise the features per group (vacancy), train a model on the binary labels, output a probability per candidate, and rank the candidates within each group by that probability  
  *Goed: binaire labels gebruiken om een kans te leren en daarop per vacature te ranken is de aanpak uit de slides.*
- ▫️ **D.** Use the binary labels directly as the ranking, without training a model  
  *Fout: met alleen ja/nee-labels kun je nieuwe kandidaten niet ordenen; je hebt een model nodig dat een score geeft.*

**Antwoord:** C

**Uitleg:** De labels zijn binair (uitgenodigd ja/nee), maar de gewenste uitkomst is een ranking per groep. Daarom normaliseer je de features per vacature, train je een classifier op de labels, laat je die een kans tussen 0 en 1 geven, en sorteer je de kandidaten binnen elke vacature op die kans. Instanties zijn hier de kandidaten, gegroepeerd per vacature.

**Simpel gezegd:** Een recruiter met 62 sollicitanten wil een top-10, geen ja/nee-stapel. Het model geeft elke kandidaat een 'kans op uitnodiging', en binnen één vacature sorteer je daarop.

*Bron: L01 slide 21–22*


### l01-datatypes-01 · Datatypes *(meerdere antwoorden mogelijk)*

Which of the following are examples of semi-structured data according to the lecture? (Select all that apply)


- ✅ **A.** JSON files  
  *Goed: JSON heeft velden maar geen vast relationeel schema.*
- ✅ **B.** CSV files  
  *Goed: de slides noemen CSV als semi-gestructureerd.*
- ▫️ **C.** Chest X-ray images  
  *Fout: beelden zijn ongestructureerde data.*
- ✅ **D.** XML files  
  *Goed: XML gebruikt tags voor structuur, maar is geen relationele database.*
- ▫️ **E.** A relational SQL database with tables and keys  
  *Fout: tabellen met relationele sleutels zijn gestructureerde data.*
- ✅ **F.** A NoSQL store such as ElasticSearch  
  *Goed: NoSQL zoals ElasticSearch staat als voorbeeld op de slide.*

**Antwoord:** A, B, D, F

**Uitleg:** Semi-gestructureerde data hebben wel enige structuur (velden, tags, kolommen), maar geen vast relationeel schema: NoSQL (zoals ElasticSearch), XML, JSON en CSV. Een SQL-database met tabellen en relationele sleutels is gestructureerd, en röntgenfoto's zijn ongestructureerd.

**Simpel gezegd:** Gestructureerd is een strak ingevuld formulier in een database; semi-gestructureerd is een JSON-bestand met labels maar zonder vast schema; ongestructureerd is een foto of vrije tekst.

*Bron: L01 slide 24–26*


### l01-logistische-regressie-01 · Logistische regressie *(rekenvraag)*

A logistic regression model has learned w = (2, −1) and b = −0.5. For a test instance x = (1, 1), what are σ(z) and the predicted class (decision boundary 0.5)?


- ✅ **A.** σ(z) ≈ 0.62 → class 1  
  *Goed: z = 0.5, σ ≈ 0.62, en dat ligt boven de grens van 0.5.*
- ▫️ **B.** σ(z) ≈ 0.82 → class 1  
  *Fout: 0.82 komt niet uit deze gewichten; σ(0.5) is ongeveer 0.62.*
- ▫️ **C.** σ(z) = 0.5 → class 0  
  *Fout: σ = 0.5 hoort bij z = 0, maar hier is z = 0.5.*
- ▫️ **D.** σ(z) ≈ 0.38 → class 0  
  *Fout: 0.38 is σ(−0.5); het teken van z is omgedraaid.*

**Antwoord:** A

**Uitleg:** Bij logistische regressie bereken je z = w·x + b en zet je die met de sigmoid om naar een kans; boven 0.5 (dus z > 0) voorspel je klasse 1. Tijdens het trainen worden w en b gekozen door de cross-entropy loss te minimaliseren met gradient descent. Wie de bias vergeet, komt op z = 1 en σ ≈ 0.73.

**Simpel gezegd:** Logistische regressie is een weegschaal: features met hun gewichten duwen de score omhoog of omlaag, en de sigmoid vertaalt die score naar een kans. Boven de 50% zegt het model 'ja'.

**Berekening:**

- z = 2·1 + (−1)·1 − 0.5 = **0.5**
- σ(0.5) = 1 / (1 + e^(−0.5)) = 1 / 1.607 ≈ **0.62**
- 0.62 > 0.5 → **klasse 1**

*Bron: L01 slide 41–42*


### l01-visual-analytics-01 · Visual analytics *(1 antwoord)*

Visual analytics is described as knowledge discovery (DIKW) based on visualisation. What is the order of the DIKW pyramid, from bottom to top?


- ▫️ **A.** Data → Knowledge → Information → Wisdom  
  *Fout: kennis komt pas na informatie.*
- ▫️ **B.** Information → Data → Wisdom → Knowledge  
  *Fout: informatie komt na data, niet ervoor.*
- ▫️ **C.** Wisdom → Knowledge → Information → Data  
  *Fout: dit is de volgorde van boven naar beneden.*
- ✅ **D.** Data → Information → Knowledge → Wisdom  
  *Goed: data onderaan, wijsheid bovenaan.*

**Antwoord:** D

**Uitleg:** De DIKW-piramide begint onderaan bij ruwe data, die met context informatie wordt, waaruit kennis (patronen, verbanden) volgt, en bovenaan wijsheid (goede beslissingen). Visual analytics gebruikt visualisatie om die stap van data naar kennis te zetten.

**Simpel gezegd:** Data: '38,5'. Informatie: 'de temperatuur van patiënt X is 38,5 °C'. Kennis: 'dat is koorts'. Wijsheid: 'laat haar uitrusten en veel drinken'.

*Bron: L01 slide 52, L02 slide 5*


### l01-kpis-dashboards-02 · KPI's & dashboards *(1 antwoord)*

What is meant by 'codeless reporting' in the context of dashboards?


- ▫️ **A.** Generating Python code automatically from a dashboard  
  *Fout: het gaat om de gebruiker die geen code nodig heeft, niet om codegeneratie.*
- ▫️ **B.** Writing reports without any numbers in them  
  *Fout: dashboards zitten juist vol getallen, zoals KPI's.*
- ▫️ **C.** Reporting results without a code book for the variables  
  *Fout: een codeboek voor variabelen heeft hier niets mee te maken.*
- ✅ **D.** Making insights from data accessible without the user having to do any programming, for example through widgets with KPI metrics, OLAP slices or data-mining results  
  *Goed: dashboards maken inzichten toegankelijk zonder dat de gebruiker hoeft te programmeren.*

**Antwoord:** D

**Uitleg:** Een dashboard bundelt meerdere widgets op één pagina (KPI-metrics, OLAP-slices, data-miningresultaten), zodat managers inzichten zien zonder zelf te programmeren. Dat is 'codeless reporting': de analyse is al gedaan, de gebruiker klikt en kijkt.

**Simpel gezegd:** Een dashboard is het dashboard van je auto: je ziet snelheid en benzine zonder onder de motorkap te kruipen. Een manager ziet omzet en klachten zonder SQL te schrijven.

*Bron: L01 slide 69*


### l02-modelfamilies-01 · Modelfamilies *(meerdere antwoorden mogelijk)*

Which pairings of model family and example are correct according to the lecture? (Select all that apply)


- ✅ **A.** Example-based algorithm → kNN  
  *Goed: kNN is het voorbeeld van een example-based algoritme.*
- ✅ **B.** Ensemble algorithm → Random Forest  
  *Goed: een Random Forest is een ensemble van beslisbomen.*
- ▫️ **C.** Probabilistic model → C4.5  
  *Fout: C4.5 is een beslisboom, geen probabilistisch model.*
- ✅ **D.** Decision tree algorithm → C4.5  
  *Goed: C4.5 is het klassieke beslisboomalgoritme.*
- ▫️ **E.** Vector-space model → Naïve Bayes  
  *Fout: het vectorruimte-voorbeeld is de SVM; Naïve Bayes is probabilistisch.*
- ✅ **F.** Probabilistic model → Naïve Bayes  
  *Goed: Naïve Bayes is het voorbeeld van een probabilistisch model.*

**Antwoord:** A, B, D, F

**Uitleg:** De slides noemen zeven families met elk een voorbeeld: example-based (kNN), decision trees (C4.5), probabilistisch (Naïve Bayes), vectorruimte (SVM), neurale netwerken (feedforward), deep learning (CNN) en ensembles (Random Forest). C4.5 is een beslisboomalgoritme en Naïve Bayes een probabilistisch model, dus de laatste twee koppelingen zijn verwisseld.

**Simpel gezegd:** Zeven families, één voorbeeld elk: kNN (voorbeelden), C4.5 (boom), Naïve Bayes (kansen), SVM (vectorruimte), feedforward (neuraal), CNN (deep) en Random Forest (ensemble, een 'bos' van bomen).

*Bron: L02 slide 77*


### l02-toegankelijkheid-01 · Toegankelijkheid *(1 antwoord)*

Which advice about accessibility of visualisations is given in the lecture?


- ▫️ **A.** Use red for bad and green for good, because everyone understands traffic-light colours  
  *Fout: rood en groen samen zijn voor kleurenblinde lezers niet te onderscheiden.*
- ▫️ **B.** Use as many colours as possible so that every category stands out  
  *Fout: veel kleuren maken een grafiek onrustig en slecht leesbaar.*
- ✅ **C.** Make text large enough, make graph elements easy to see, and consider colour blindness: use a colour map such as viridis and avoid combining red and green  
  *Goed: dit zijn de drie adviezen van de slide, inclusief viridis en geen rood met groen.*
- ▫️ **D.** Use a rainbow colour map, because it uses the full colour spectrum  
  *Fout: een regenboogschaal is juist slecht voor ordening en voor kleurenblinden.*

**Antwoord:** C

**Uitleg:** De slide 'Accessibility' geeft drie adviezen: tekst groot genoeg, grafiekelementen goed zichtbaar, en rekening houden met kleurenblindheid (bijvoorbeeld viridis, en vermijd rood en groen samen). Rood-groen is juist de combinatie die de meeste kleurenblinden niet kunnen onderscheiden.

**Simpel gezegd:** Ongeveer 1 op de 12 mannen is (rood-groen) kleurenblind. Een verkeerslichtgrafiek is voor hen één bruine vlek; viridis (paars → groen → geel) blijft wel leesbaar.

*Bron: L02 slide 34*


### l02-grafiekkeuze-02 · Grafiekkeuze *(meerdere antwoorden mogelijk)*

Which statements about specific chart types are correct according to the lecture? (Select all that apply)


- ✅ **A.** Radar charts can have skewed scales and overplotting, which leads to over-evaluating differences  
  *Goed: scheve schalen en overplotting zijn de genoemde bezwaren.*
- ✅ **B.** For a radar chart, the order of the variables has a huge impact on how the chart looks  
  *Goed: een andere volgorde van de assen geeft een totaal andere vorm.*
- ▫️ **C.** Connecting scatter points is always allowed, because lines make patterns easier to see  
  *Fout: een lijn tussen ongeordende punten suggereert een verband dat er niet is.*
- ✅ **D.** You may only connect the dots of a scatter plot (connected scatter) if interpolation between the points makes sense, for example over time  
  *Goed: lijnen suggereren tussenwaarden, dus alleen bij interpolatie (zoals tijd) zinvol.*
- ✅ **E.** Circular bar plots are harder to read; just use a normal bar plot  
  *Goed: de slide zegt letterlijk: gebruik gewoon een normale barplot.*
- ▫️ **F.** Radar charts are the best choice when you need precise comparisons between many observations  
  *Fout: voor precieze vergelijkingen is een radar chart juist ongeschikt.*

**Antwoord:** A, B, D, E

**Uitleg:** Een connected scatter mag alleen als er tussen de punten iets zinnigs ligt (interpolatie), zoals opeenvolgende jaren. Radar charts hangen sterk af van de volgorde van de variabelen, kunnen scheve schalen en overplotting hebben, en laten verschillen groter lijken dan ze zijn. Circulaire barplots zijn mooi maar lastiger te lezen dan een gewone barplot.

**Simpel gezegd:** Inkomen per jaar mag je verbinden (2020 → 2021 → 2022), want daartussen lag ook een inkomen. Lengte tegen gewicht van tien losse mensen verbind je niet: er ligt geen 'persoon 3,5' tussen persoon 3 en 4.

*Bron: L02 slide 15–16, 19*


### l02-knn-02 · kNN *(1 antwoord)*

The lecture shows a Voronoi tessellation of the training points for 1NN classification. What does it show?


- ✅ **A.** Every training point gets a cell with all locations that are closest to it; the 1NN decision boundaries are the cell borders between points of different classes. With larger k, the boundary follows the majority of the k neighbours and becomes smoother.  
  *Goed: Voronoi-cellen geven de 1NN-beslisgrenzen; grotere k maakt die grens gladder.*
- ▫️ **B.** The separating hyperplane of an SVM with maximum margin  
  *Fout: een SVM geeft één scheidend hyperplane, geen cellen rond elk punt.*
- ▫️ **C.** The clusters found by k-means  
  *Fout: k-means clustert zonder labels en levert geen Voronoi-figuur van 1NN.*
- ▫️ **D.** The principal components of the data  
  *Fout: principal components zijn nieuwe assen, geen beslisgrenzen.*

**Antwoord:** A

**Uitleg:** Bij 1NN krijgt elk punt in de ruimte de klasse van het dichtstbijzijnde trainingspunt, dus de ruimte valt uiteen in Voronoi-cellen rond de trainingspunten. De beslisgrens bestaat uit de randen tussen cellen van verschillende klassen. Bij kNN met grotere k beslist de meerderheid van k buren, waardoor de grens gladder en minder gevoelig voor één afwijkend punt wordt.

**Simpel gezegd:** Denk aan een kaart met brandweerkazernes: elke straat hoort bij de dichtstbijzijnde kazerne. Dat zijn Voronoi-cellen. Bij 1NN hoort elk nieuw punt bij het 'district' van het dichtstbijzijnde trainingsvoorbeeld.

*Bron: L02 slide 79–80*


### l02-neurale-netwerken-04 · Neurale netwerken *(rekenvraag)*

A single neuron with a step activation outputs 1 if w₁x₁ + w₂x₂ + b > 0 and 0 otherwise. With w₁ = w₂ = 1, which logical function does it compute for b = −1, and which for b = 0 (inputs x₁, x₂ ∈ {0, 1})?


- ▫️ **A.** b = −1 gives OR; b = 0 gives AND  
  *Fout: dit is omgedraaid; een hogere drempel (b = −1) maakt het strenger, dus AND.*
- ▫️ **B.** Both give AND  
  *Fout: bij b = 0 geeft (1, 0) al 1 > 0, dus dat is OR en niet AND.*
- ✅ **C.** b = −1 gives AND; b = 0 gives OR  
  *Goed: met b = −1 moeten beide inputs 1 zijn (AND), met b = 0 is één genoeg (OR).*
- ▫️ **D.** b = −1 gives XOR; b = 0 gives OR  
  *Fout: XOR is met één neuron onmogelijk.*

**Antwoord:** C

**Uitleg:** Met bias −1 is de som alleen groter dan 0 als beide inputs 1 zijn (1 + 1 − 1 = 1): dat is AND. Met bias 0 is één input al genoeg (1 + 0 + 0 = 1 > 0): dat is OR. XOR kan één neuron nooit: daarvoor is een verborgen laag nodig.

**Simpel gezegd:** De bias is de 'drempel': met b = −1 moet je twee handtekeningen hebben om door te mogen (AND), met b = 0 is één handtekening genoeg (OR).

**Berekening:**

| x₁ | x₂ | z (b = −1) | uit | z (b = 0) | uit |
|---|---|---|---|---|---|
| 0 | 0 | −1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 2 | 1 |

b = −1 → **AND**, b = 0 → **OR**

*Bron: L02 slide 88–89*


### datatoviz-01 · Data-to-Viz caveats *(1 antwoord)*

Two groups have almost identical boxplots. Group A has 8 observations; group B has 800 observations with two clear peaks. What does the boxplot hide, and what is a better choice?


- ▫️ **A.** Nothing; a boxplot shows the full distribution, including the number of observations  
  *Fout: een boxplot toont alleen kwartielen en whiskers, niet de vorm of n.*
- ▫️ **B.** Only the outliers; remove them first and the boxplot becomes reliable  
  *Fout: outliers weghalen verbergt nog meer informatie en lost het echte probleem niet op.*
- ▫️ **C.** Only the mean; replace the median line by the mean to fix it  
  *Fout: het gemiddelde toevoegen laat de twee pieken nog steeds niet zien.*
- ✅ **D.** The sample size and the shape (two peaks) of the distribution; add jittered points or use a violin plot  
  *Goed: n en bimodaliteit zijn onzichtbaar in een boxplot; jitter of een violin plot laat ze zien.*

**Antwoord:** D

**Uitleg:** Een boxplot vat elke groep samen in vijf getallen, waardoor je niet ziet hoeveel waarnemingen erachter zitten en of de verdeling meerdere pieken heeft. Data-to-Viz raadt aan om de individuele punten (jitter) toe te voegen of een violin plot te gebruiken. Het gemiddelde of het weghalen van outliers lost die verborgen vorm en steekproefgrootte niet op.

**Simpel gezegd:** Twee klassen met dezelfde boxplot voor cijfers: in de ene klas haalde iedereen een 6 of 7, in de andere de helft een 3 en de helft een 9. De boxplot ziet er gelijk uit, de klassen totaal niet.

*Bron: L02 slide 67: data-to-viz.com/caveats*


### datatoviz-02 · Data-to-Viz caveats *(1 antwoord)*

In a bubble chart, country X has twice the value of country Y. How should X's bubble be drawn so that the chart is not misleading?


- ▫️ **A.** Diameter twice as large, because the diameter is what readers measure  
  *Fout: diameter ×2 is hetzelfde als straal ×2 en geeft ook oppervlakte ×4.*
- ▫️ **B.** Radius twice as large, so the area becomes four times larger  
  *Fout: straal ×2 geeft oppervlakte ×4, dus een overdreven verschil.*
- ✅ **C.** Area twice as large, so the radius is √2 ≈ 1.41 times larger  
  *Goed: oppervlakte ×2 betekent straal ×√2, en dan is de vergelijking eerlijk.*
- ▫️ **D.** Volume twice as large, by drawing the bubbles as 3D spheres  
  *Fout: 3D-volume is nog moeilijker te schatten en vergroot de vertekening.*

**Antwoord:** C

**Uitleg:** Lezers vergelijken bubbels op hun oppervlakte. Schaal je de straal mee met de waarde, dan groeit de oppervlakte kwadratisch en lijkt een verdubbeling een verviervoudiging. Daarom schaal je de oppervlakte, wat betekent dat de straal met de wortel van de factor groeit (√2 ≈ 1.41). Diameter is hetzelfde probleem als straal, en 3D maakt het nog erger.

**Simpel gezegd:** Een pizza van 30 cm is niet 'twee keer zo groot' als een van 15 cm, maar vier keer. Wil je een eerlijke 'dubbele' bubbel, dan wordt de straal maar ongeveer 1,4 keer zo groot.

*Bron: L02 slide 53–56; data-to-viz.com/caveats*


### datatoviz-03 · Data-to-Viz caveats *(meerdere antwoorden mogelijk)*

Which of these are visualisation caveats described on data-to-viz.com? (Select all that apply)


- ✅ **A.** Radar charts depend strongly on the order of the axes and are hard to compare  
  *Goed: de volgorde van de assen verandert de hele vorm van een radar chart.*
- ✅ **B.** A bar chart with error bars hides the underlying distribution of the data  
  *Goed: error bars op staven verbergen hoe de data echt verdeeld zijn.*
- ✅ **C.** Dual y-axes let you suggest almost any relationship by choosing the two scales  
  *Goed: met twee vrij gekozen schalen kun je lijnen elk gewenst verband laten tonen.*
- ▫️ **D.** A truncated y-axis is always fine for bar charts, as long as it is labelled  
  *Fout: bij staven is een afgekapte as misleidend, ook als hij gelabeld is.*
- ✅ **E.** A spaghetti chart with too many lines is unreadable; highlight one group instead  
  *Goed: te veel lijnen maken een spaghetti-grafiek; markeer één groep.*
- ▫️ **F.** A pie chart is the best choice when you compare many similar categories  
  *Fout: hoeken zijn slecht te vergelijken, dus taarten zijn ongeschikt voor veel categorieën.*

**Antwoord:** A, B, C, E

**Uitleg:** Data-to-Viz waarschuwt voor dubbele y-assen (met twee schalen kun je elk gewenst verband suggereren), staafdiagrammen met error bars (verbergen de verdeling; toon de punten), spaghetti-grafieken (te veel lijnen; markeer er één) en radar charts (asvolgorde bepaalt de vorm). Taartdiagrammen zijn juist slecht voor veel vergelijkbare categorieën, en bij staven moet de as bij nul beginnen.

**Simpel gezegd:** Met twee y-assen kun je 'ijsverkoop' en 'haaienaanvallen' precies over elkaar leggen, zodat het lijkt alsof ze elkaar veroorzaken. Dat is precies het trucje waar Data-to-Viz voor waarschuwt.

*Bron: L02 slide 15, 45–47, 67; data-to-viz.com/caveats*


### datatoviz-04 · Data-to-Viz caveats *(1 antwoord)*

Stock P rises from €10 to €20 and stock Q from €100 to €200 in the same period. How do the two rises look on a logarithmic y-axis?


- ▫️ **A.** P rises more steeply, because it starts from a lower value  
  *Fout: de startwaarde maakt niet uit; beide stijgen met dezelfde factor 2.*
- ▫️ **B.** Q rises ten times as steeply, because its absolute increase is ten times larger  
  *Fout: dat geldt op een lineaire as; een log-schaal kijkt naar verhoudingen.*
- ✅ **C.** Equally steep, because both are a +100% change and a log scale shows relative change  
  *Goed: beide verdubbelen, en een log-schaal toont gelijke verhoudingen als gelijke afstanden.*
- ▫️ **D.** Both lines are flat, because a log scale removes all trends  
  *Fout: een log-schaal haalt trends niet weg, hij zet ze om naar relatieve verandering.*

**Antwoord:** C

**Uitleg:** Op een logaritmische as is de afstand tussen 10 en 20 gelijk aan die tussen 100 en 200, want log(20) − log(10) = log(200) − log(100) = log(2). Gelijke procentuele veranderingen zien er dus even steil uit. Op een lineaire as lijkt Q tien keer zo hard te stijgen, wat misleidt als je in procenten wilt vergelijken; dat is waarom Data-to-Viz voor procentuele veranderingen een log-schaal aanraadt.

**Simpel gezegd:** Je salaris gaat van €1.000 naar €2.000 en dat van een CEO van €100.000 naar €200.000. Op een log-schaal is dat dezelfde sprong: allebei verdubbeld.

*Bron: L02 slide 67: data-to-viz.com/caveats*


## L03 · Missing Data, Evaluation & Data Collection


### l03-missing-data-01 · Missing data *(1 antwoord)*

In an online salary survey, people with very high incomes skip the income question much more often than others. Which type of missing data is this?


- ▫️ **A.** MAR  
  *Fout: bij MAR hangt het ontbreken af van een ándere gemeten variabele, niet van de waarde zelf.*
- ✅ **B.** MNAR  
  *Goed: het ontbreken hangt af van de ontbrekende waarde zelf (hoog inkomen), dus MNAR.*
- ▫️ **C.** A monotone missing value pattern  
  *Fout: 'monotone' is een patroon in de data, geen verklaring waaróm iets ontbreekt.*
- ▫️ **D.** MCAR  
  *Fout: bij MCAR hangt het ontbreken nergens van af, maar hier wel van het inkomen.*

**Antwoord:** B

**Uitleg:** De kans op een ontbrekende waarde hangt hier af van de ontbrekende waarde zelf (een hoog inkomen), dus Missing Not At Random. Dat is het lastigste geval: imputatie met het gemiddelde onderschat dan systematisch de inkomens. Bij MAR hangt het ontbreken alleen af van andere, wél gemeten variabelen, en 'monotone' is een patroon, geen mechanisme.

**Simpel gezegd:** Vraag op een feestje 'hoeveel verdien je?'. Juist de topverdieners zwijgen. Het gat in je data zit dus precies bij de hoge waarden, en dat kun je niet zomaar met het gemiddelde opvullen.

*Bron: L03 slide 5–8*


### l03-missing-data-02 · Missing data *(1 antwoord)*

Classify these three cases: (1) a lab robot loses 2% of the samples because of random power glitches; (2) in a survey on harassment at work, men and women respond at different rates, but within each gender the response does not depend on the answer; (3) patients drop out of a study because of severe side effects that are not measured.


- ▫️ **A.** (1) MAR, (2) MCAR, (3) MNAR  
  *Fout: een willekeurige stroomstoring is MCAR, niet MAR.*
- ▫️ **B.** (1) MCAR, (2) MNAR, (3) MAR  
  *Fout: geslacht is een gemeten variabele, dus case 2 is MAR, niet MNAR.*
- ▫️ **C.** (1) MNAR, (2) MAR, (3) MCAR  
  *Fout: de volgorde is precies omgedraaid voor case 1 en 3.*
- ✅ **D.** (1) MCAR, (2) MAR, (3) MNAR  
  *Goed: stroomstoring = puur toeval (MCAR), geslacht = andere variabele (MAR), bijwerkingen = de oorzaak zelf (MNAR).*

**Antwoord:** D

**Uitleg:** MCAR: het ontbreken is puur toeval (muntworp, stroomstoring). MAR: het ontbreken hangt alleen af van een andere gemeten variabele (geslacht), niet van de ontbrekende waarde zelf. MNAR: het ontbreken hangt af van de waarde zelf of van iets wat niet gemeten is (de bijwerkingen), en dat is het moeilijkst te corrigeren.

**Simpel gezegd:** Ezelsbruggetje: MCAR = muntje (puur toeval), MAR = 'Andere variabele Regelt het' (bijvoorbeeld geslacht), MNAR = 'Niet Aan te Raden' om te negeren, want de waarde zelf veroorzaakt het gat.

*Bron: L03 slide 6–8*


### l03-missing-data-03 · Missing data *(1 antwoord)*

In a longitudinal study, a participant who drops out in month 3 has missing values for month 3 and all later months, and never returns. Which missing value pattern is this?


- ▫️ **A.** Univariate  
  *Fout: univariaat betekent dat maar één variabele missende waarden heeft.*
- ▫️ **B.** Arbitrary  
  *Fout: arbitrary is de restcategorie zonder vaste structuur.*
- ▫️ **C.** MCAR  
  *Fout: MCAR is een mechanisme, geen patroon.*
- ✅ **D.** Monotone  
  *Goed: na uitval ontbreekt alles daarna; dat is een monotoon patroon.*

**Antwoord:** D

**Uitleg:** Een monotoon patroon ontstaat als, zodra een variabele ontbreekt, alle volgende variabelen ook ontbreken; typisch bij uitval (drop-out). Univariaat betekent dat er maar in één variabele waarden ontbreken, en alles wat niet univariaat of monotoon is heet arbitrary. MCAR is een mechanisme (waaróm iets ontbreekt), geen patroon.

**Simpel gezegd:** Monotoon is als een Netflix-serie waar iemand na aflevering 3 afhaakt: alle latere afleveringen zijn 'leeg'. Er komt niet ineens weer een gekeken aflevering 7 tussendoor.

*Bron: L03 slide 9*


### l03-imputatie-01 · Imputatie *(meerdere antwoorden mogelijk)*

Which statements about imputation methods are correct? (Select all that apply)


- ✅ **A.** Replacing missing values by the mean is quick, but introduces artificial bias and shrinks the variance of the feature.  
  *Goed: mean-imputatie is simpel, maar maakt de spreiding kunstmatig kleiner.*
- ✅ **B.** Complete Case Analysis (listwise deletion) is easy, but can throw away a large part of the data.  
  *Goed: CCA gooit hele rijen weg en verliest zo veel data.*
- ▫️ **C.** Complete Case Analysis gives unbiased results when the data are MNAR.  
  *Fout: bij MNAR geeft CCA juist vertekende resultaten.*
- ▫️ **D.** Imputing the most frequent value only works for numerical features.  
  *Fout: 'most frequent' (modus) is juist dé methode voor categorische features.*
- ✅ **E.** Regression imputation predicts a missing value from the other observed variables, for example with kNN or a Random Forest.  
  *Goed: regressie-imputatie schat de waarde uit de andere features (bijvoorbeeld met kNN).*
- ✅ **F.** A Missing Indicator Variable keeps the information that a value was missing, at the cost of extra features.  
  *Goed: MIV bewaart 'was missend' als extra feature, ten koste van meer features.*

**Antwoord:** A, B, E, F

**Uitleg:** CCA gebruikt alleen rijen zonder missende waarden en verliest dus veel informatie (en geeft bias als data niet MCAR zijn). Mean-, median- of mode-imputatie is simpel maar verlaagt de variantie en voegt kunstmatige bias toe. MIV voegt een vlag-feature (Xi_miss) toe zodat 'missend zijn' zelf informatie blijft, en regressie-imputatie gebruikt de andere features voor een slimmere schatting. 'Most frequent' (de modus) is juist dé methode voor categorische features.

**Simpel gezegd:** Een leeg vakje in een enquête kun je: de hele enquête weggooien (CCA), het gemiddelde invullen (mean), een vlaggetje 'niet ingevuld' zetten (MIV), of slim gokken op basis van de andere antwoorden (regressie-imputatie).

*Bron: L03 slide 10–14*


### l03-hyperparameter-tuning-01 · Hyperparameter tuning *(1 antwoord)*

Which hyperparameter tuning approach builds a model of the objective from earlier evaluations and samples the next setting where the expected improvement is highest?


- ▫️ **A.** Random Search  
  *Fout: random search trekt willekeurige combinaties, ook zonder te leren.*
- ▫️ **B.** Cross-validation  
  *Fout: cross-validation is een evaluatiemethode, geen zoekstrategie.*
- ✅ **C.** Bayesian Optimization  
  *Goed: Bayesian optimization bouwt een model van eerdere resultaten en kiest slim het volgende punt.*
- ▫️ **D.** Grid Search  
  *Fout: grid search probeert alle combinaties systematisch, zonder te leren van eerdere resultaten.*

**Antwoord:** C

**Uitleg:** Bayesian Optimization leert van eerdere observaties: het bouwt een (surrogaat)model, kiest het volgende punt waar de expected improvement het hoogst is en werkt het model bij (bijvoorbeeld SMAC3). Grid search probeert systematisch alle combinaties en random search trekt willekeurige combinaties; beide leren niet van eerdere resultaten. Random search is vaak efficiënter dan grid search, omdat het per belangrijke hyperparameter meer verschillende waarden probeert.

**Simpel gezegd:** Grid search is elk vakje van een schatkaart omspitten, random search is willekeurig graven, en Bayesian optimization graaft waar de eerdere vondsten op wijzen.

*Bron: L03 slide 23–25*


### l03-confusion-matrix-01 · Confusion matrix *(rekenvraag)*

A fraud detector is tested on 1,000 transactions. What is the F1-score for the fraud class?

| | Truth: fraud | Truth: no fraud |
|---|---|---|
| **Assigned: fraud** | 30 | 20 |
| **Assigned: no fraud** | 10 | 940 |


- ▫️ **A.** 0.60  
  *Fout: 0.60 is alleen de precision (30/50).*
- ▫️ **B.** 0.75  
  *Fout: 0.75 is alleen de recall (30/40).*
- ▫️ **C.** 0.97  
  *Fout: 0.97 is de accuracy, gedomineerd door de 940 true negatives.*
- ✅ **D.** ≈ 0.667  
  *Goed: F1 = 2 · 0.6 · 0.75 / 1.35 ≈ 0.667.*

**Antwoord:** D

**Uitleg:** F1 is het harmonisch gemiddelde van precision en recall, en ligt daardoor dichter bij de laagste van de twee. Precision kijkt naar de rij (60% van de fraude-alarmen is terecht), recall naar de kolom (75% van de echte fraude wordt gevonden). 0.97 is de accuracy, die bij deze scheve verdeling vooral door de 940 true negatives komt.

**Simpel gezegd:** F1 is als het eindcijfer voor een vak met twee deeltoetsen waarbij een onvoldoende zwaar weegt: met een 6 en een 7,5 kom je dichter bij de 6 uit. Je kunt een slechte precision niet compenseren met een hoge recall.

**Berekening:**

- Precision = 30 / (30 + 20) = 0.60
- Recall = 30 / (30 + 10) = 0.75
- F1 = 2 · 0.60 · 0.75 / (0.60 + 0.75) = 0.90 / 1.35 ≈ **0.667**

*Bron: L03 slide 29–34*


### l03-confusion-matrix-02 · Confusion matrix *(rekenvraag)*

A spam filter gives the confusion matrix below. What is the precision for the no spam class?

| | Truth: spam | Truth: no spam |
|---|---|---|
| **Assigned: spam** | 40 | 10 |
| **Assigned: no spam** | 20 | 130 |


- ▫️ **A.** 0.85  
  *Fout: 0.85 is de accuracy ((40 + 130)/200).*
- ▫️ **B.** 0.80  
  *Fout: 0.80 is de precision van de spam-klasse (40/50).*
- ✅ **C.** ≈ 0.867  
  *Goed: rij 'Assigned: no spam': 130 / (20 + 130) ≈ 0.867.*
- ▫️ **D.** ≈ 0.929  
  *Fout: 130 / (10 + 130) is de recall van 'no spam' (kolom).*

**Antwoord:** C

**Uitleg:** Precision voor een klasse = van alles wat het model aan die klasse toewees, welk deel klopt. Voor 'no spam' is dat de rij 'Assigned: no spam': 130 / (20 + 130) ≈ 0.867. De instinker 130 / (10 + 130) ≈ 0.929 is de recall van 'no spam' (de kolom), 0.80 is de precision van spam en 0.85 de accuracy.

**Simpel gezegd:** Precision van 'no spam' = 'als het filter zegt dat een mail veilig is, hoe vaak klopt dat?'. Van de 150 mails in je inbox zijn er 20 toch spam, dus 130/150.

**Berekening:**

- TP(no spam) = 130
- FP(no spam) = 20 (spam die als no spam werd gemarkeerd)
- Precision = 130 / 150 ≈ **0.867**

*Bron: L03 slide 30–33*


### l04-confusion-matrix-01 · Confusion matrix *(rekenvraag)*

For the 3-class confusion matrix below (rows = predicted, columns = actual), what is the recall of class B?

| | Actual A | Actual B | Actual C |
|---|---|---|---|
| **Predicted A** | 30 | 5 | 5 |
| **Predicted B** | 10 | 40 | 10 |
| **Predicted C** | 0 | 5 | 15 |


- ▫️ **A.** ≈ 0.667  
  *Fout: 40/60 is de precision van B (rij), niet de recall.*
- ▫️ **B.** ≈ 0.708  
  *Fout: 85/120 is de accuracy over alle klassen.*
- ✅ **C.** 0.80  
  *Goed: 40 van de 50 échte B's zijn als B voorspeld.*
- ▫️ **D.** 0.50  
  *Fout: 0.50 volgt uit geen enkele correcte formule.*

**Antwoord:** C

**Uitleg:** Recall van B = van alle échte B's (kolom Actual B: 5 + 40 + 5 = 50) heeft het model er 40 als B voorspeld: 40/50 = 0.80. 0.667 is de precision van B (rij Predicted B: 40/60) en 0.708 is de accuracy (diagonaal 85 gedeeld door 120).

**Simpel gezegd:** In een multi-class matrix werkt het per klasse net als bij twee klassen: recall = diagonaalcel gedeeld door de kolomsom (alle echte B's), precision = diagonaalcel gedeeld door de rijsom (alles wat B genoemd werd).

**Berekening:**

- TP(B) = 40
- Kolom Actual B = 5 + 40 + 5 = 50
- Recall(B) = 40 / 50 = **0.80**

*Bron: L04 slide 11–13*


### l03-class-imbalance-01 · Class imbalance *(rekenvraag)*

Using the same fraud data (40 real frauds among 1,000 transactions), a dummy model always predicts 'no fraud'. What are its accuracy and its recall for the fraud class?


- ✅ **A.** Accuracy = 0.96, recall = 0  
  *Goed: 960 van de 1000 zijn goed (0.96), maar geen enkele fraude wordt gevonden (recall 0).*
- ▫️ **B.** Accuracy = 0.04, recall = 0  
  *Fout: 0.04 is het aandeel fraude, niet de accuracy.*
- ▫️ **C.** Accuracy = 0.50, recall = 0.50  
  *Fout: een model dat altijd hetzelfde zegt, haalt geen 50/50.*
- ▫️ **D.** Accuracy = 0.96, recall = 1  
  *Fout: recall 1 zou betekenen dat alle fraude gevonden is, maar het model vindt er geen.*

**Antwoord:** A

**Uitleg:** Bij class imbalance haalt een model dat altijd de meerderheidsklasse kiest al 96% accuracy, terwijl het geen enkele fraude vindt (recall 0). Daarom zeggen de slides dat accuracy bij ongebalanceerde klassen vaak geen geschikte maat is: gebruik precision en recall (of F1) per klasse.

**Simpel gezegd:** Een rookmelder zonder batterij 'heeft het 99% van de dagen goed' (er is meestal geen brand), maar mist precies de ene keer dat het telt. Daarom is accuracy bij zeldzame gebeurtenissen misleidend.

**Berekening:**

- TP = 0, FN = 40, FP = 0, TN = 960
- Accuracy = (0 + 960) / 1000 = **0.96**
- Recall = 0 / (0 + 40) = **0**

*Bron: L03 slide 27*


### l03-ranking-evaluatie-01 · Ranking-evaluatie *(rekenvraag)*

A product search engine is evaluated on 5 queries. Each query has exactly one correct product, which appears at rank 1, 3, 2, not in the top 5, and 1. What are accuracy@1 and success@3?


- ▫️ **A.** accuracy@1 = 0.4, success@3 = 0.6  
  *Fout: success@3 telt ook rank 3 mee, dus 4 van 5.*
- ▫️ **B.** accuracy@1 = 0.2, success@3 = 0.8  
  *Fout: twee queries hebben het juiste antwoord op plek 1, dus 2/5.*
- ✅ **C.** accuracy@1 = 0.4, success@3 = 0.8  
  *Goed: 2 van 5 op plek 1 (0.4) en 4 van 5 in de top 3 (0.8).*
- ▫️ **D.** accuracy@1 = 0.6, success@3 = 1.0  
  *Fout: één query heeft geen treffer in de top 5, dus nooit 1.0.*

**Antwoord:** C

**Uitleg:** accuracy@1 telt alleen een treffer als het juiste antwoord bovenaan staat; success@n telt een treffer als het juiste antwoord ergens in de top n staat. Rank 3 telt dus wel mee voor success@3 maar niet voor accuracy@1, en de query zonder treffer in de top 5 telt voor geen van beide.

**Simpel gezegd:** accuracy@1 is 'staat het goede product bovenaan?'; success@3 is 'staat het op de eerste drie plekken, zodat de klant het ziet zonder te scrollen?'.

**Berekening:**

- Op plek 1: query 1 en 5 → 2/5 = **0.4**
- In de top 3: ranks 1, 3, 2, 1 → 4/5 = **0.8**

*Bron: L03 slide 44–46*


### l03-ranking-evaluatie-02 · Ranking-evaluatie *(rekenvraag)*

For the same 5 queries (correct answer at rank 1, 3, 2, not found, 1), what is the Mean Reciprocal Rank (MRR)?


- ▫️ **A.** ≈ 0.708  
  *Fout: 2.833 / 4 laat de query zonder treffer weg; die telt mee als 0.*
- ▫️ **B.** 0.4  
  *Fout: 0.4 is de accuracy@1.*
- ▫️ **C.** 1.75  
  *Fout: 1.75 is de gemiddelde rank, niet de gemiddelde reciprocal rank.*
- ✅ **D.** ≈ 0.567  
  *Goed: (1 + 1/3 + 1/2 + 0 + 1) / 5 ≈ 0.567.*

**Antwoord:** D

**Uitleg:** Per query is de reciprocal rank 1/R van de positie van het eerste juiste antwoord, en 0 als het niet gevonden is. MRR is het gemiddelde over álle queries, dus ook over die met RR = 0: (1 + 1/3 + 1/2 + 0 + 1) / 5 ≈ 0.567. De instinker 0.708 laat de gemiste query weg, en 1.75 is de gemiddelde rank.

**Simpel gezegd:** Reciprocal rank is een beloning: plek 1 = 1 punt, plek 2 = ½, plek 3 = ⅓, niet gevonden = 0. MRR is je gemiddelde beloning over alle zoekopdrachten.

**Berekening:**

- RR: 1, 1/3, 1/2, 0, 1
- Som = 2.833
- MRR = 2.833 / 5 ≈ **0.567**

*Bron: L03 slide 47–49*


### l03-dataverzameling-01 · Dataverzameling *(1 antwoord)*

A company wants to train a classifier for 'attractive product photo' and uses Instagram likes as labels. According to the lecture, what are the typical advantages and disadvantages of such labelled user-generated content?


- ▫️ **A.** The most reliable source of labels, because users are domain experts  
  *Fout: gebruikers zijn geen experts; likes zijn vaak inconsistent.*
- ✅ **B.** Potentially large and human-created, but noisy, possibly low-quality and only an indirect signal  
  *Goed: veel en door mensen gemaakt, maar ruisig en een indirect signaal.*
- ▫️ **C.** Reusable and allows comparison with others, but not available for every task  
  *Fout: dit zijn de voor- en nadelen van benchmarkdata.*
- ▫️ **D.** High-quality and well-defined, but never large  
  *Fout: hoge kwaliteit en goed gedefinieerd past bij expert- of benchmarkdata, niet bij likes.*

**Antwoord:** B

**Uitleg:** Gelabelde user-generated content (likes, tags, captions) is potentieel groot en door mensen gemaakt, maar ruisig, inconsistent en een indirect signaal: een like betekent niet precies 'mooie productfoto'. Optie C beschrijft benchmarkdata, en hoge kwaliteit is het voordeel van expertlabels, die niet altijd beschikbaar zijn.

**Simpel gezegd:** Een like op Instagram kan betekenen 'mooie foto', 'leuke vriend' of 'per ongeluk geklikt'. Je krijgt dus heel veel labels, maar ze meten niet precies wat jij wilt weten.

*Bron: L03 slide 56–59*


### l03-cohens-kappa-01 · Cohen's Kappa *(rekenvraag)*

Two annotators labelled the same 100 items. What is Cohen's kappa, and how is it interpreted?

| | A2: Yes | A2: No |
|---|---|---|
| **A1: Yes** | 30 | 10 |
| **A1: No** | 10 | 50 |


- ▫️ **A.** κ = 0.80: substantial agreement  
  *Fout: 0.80 is Pr(a), de ruwe overeenstemming zonder correctie voor toeval.*
- ▫️ **B.** κ ≈ 0.58: substantial agreement  
  *Fout: 0.58 valt in 0.41–0.60 (moderate); substantial begint pas bij 0.61.*
- ✅ **C.** κ ≈ 0.58: moderate agreement  
  *Goed: κ = (0.80 − 0.52)/(1 − 0.52) ≈ 0.58, en dat valt in 0.41–0.60 = moderate.*
- ▫️ **D.** κ = 0.52: moderate agreement  
  *Fout: 0.52 is Pr(e), de verwachte toevallige overeenstemming.*

**Antwoord:** C

**Uitleg:** Kappa corrigeert de gemeten overeenstemming Pr(a) voor de overeenstemming die je puur door toeval zou verwachten, Pr(e). De annotators zijn het in 80% van de gevallen eens, maar een flink deel daarvan is toeval, dus κ ≈ 0.58: moderate agreement (0.41–0.60). De instinker 0.80 is alleen Pr(a), en 0.52 is Pr(e).

**Simpel gezegd:** Twee docenten die allebei vaak een 6 geven, zijn het ook vaak eens zonder echt hetzelfde te vinden. Kappa trekt dat 'toevallig eens' eraf om te zien hoeveel ze écht overeenstemmen.

**Berekening:**

- Pr(a) = (30 + 50) / 100 = 0.80
- A1 'yes' = 40/100 = 0.40; A2 'yes' = 40/100 = 0.40
- Pr(e, yes) = 0.40 · 0.40 = 0.16; Pr(e, no) = 0.60 · 0.60 = 0.36 → Pr(e) = 0.52
- κ = (0.80 − 0.52) / (1 − 0.52) = 0.28 / 0.48 ≈ **0.58** → moderate

*Bron: L03 slide 65–72*


### l03-cohens-kappa-02 · Cohen's Kappa *(rekenvraag)*

Two annotators label 100 e-mails and agree on 80% of them. What are the chance agreement Pr(e) and κ, and why is κ much lower than 80%?

| | A2: Spam | A2: No spam |
|---|---|---|
| **A1: Spam** | 10 | 10 |
| **A1: No spam** | 10 | 70 |


- ✅ **A.** Pr(e) = 0.68 and κ = 0.375 (fair): most items are 'no spam', so the annotators would often agree by chance alone.  
  *Goed: Pr(e) = 0.04 + 0.64 = 0.68, dus κ = 0.12/0.32 = 0.375 (fair).*
- ▫️ **B.** Pr(e) = 0.04 and κ ≈ 0.79: only the spam label counts for chance agreement.  
  *Fout: Pr(e) moet ook de kans op samen 'no spam' meetellen.*
- ▫️ **C.** Pr(e) = 0.68 and κ = 0.80: kappa equals the percentage of agreement.  
  *Fout: kappa is niet hetzelfde als het percentage overeenstemming.*
- ▫️ **D.** Pr(e) = 0.50 and κ = 0.60 (moderate): chance agreement is always 50% with two labels.  
  *Fout: toevallige overeenstemming is alleen 50% als beide labels even vaak gekozen worden.*

**Antwoord:** A

**Uitleg:** Pr(e) is de kans dat de annotators het toevallig eens zijn, berekend uit hoe vaak elk van hen elk label kiest. Omdat beiden in 80% van de gevallen 'no spam' zeggen, is toevallige overeenstemming al 0.68, waardoor κ = (0.80 − 0.68) / (1 − 0.68) = 0.375 (fair). Optie B telt alleen Pr(e, spam) mee en vergeet Pr(e, no spam); optie D neemt ten onrechte aan dat toeval altijd 50% is.

**Simpel gezegd:** Als 80% van alle mail 'no spam' is en beide annotators dat weten, zijn ze het al vaak eens door gewoon 'no spam' te roepen. Hun échte expertise zit alleen in het stukje boven dat toeval.

**Berekening:**

- Pr(a) = (10 + 70) / 100 = 0.80
- A1 spam = 0.20, A2 spam = 0.20
- Pr(e) = 0.20·0.20 + 0.80·0.80 = 0.04 + 0.64 = **0.68**
- κ = (0.80 − 0.68) / 0.32 = **0.375** → fair agreement

*Bron: L03 slide 66–72*


### l03-evaluatie-regressie-01 · Evaluatie regressie *(rekenvraag)*

A regression model predicts ŷ = [2, 5, 4, 7] for true values y = [3, 5, 2, 7]. What are the MSE and the RMSE?


- ▫️ **A.** MSE = 5, RMSE ≈ 2.24  
  *Fout: 5 is de som van de kwadraten; je moet nog door 4 delen.*
- ✅ **B.** MSE = 1.25, RMSE ≈ 1.12  
  *Goed: (1 + 0 + 4 + 0) / 4 = 1.25 en √1.25 ≈ 1.12.*
- ▫️ **C.** MSE = 0.75, RMSE ≈ 0.87  
  *Fout: 0.75 is de MAE (gemiddelde absolute fout), niet de MSE.*
- ▫️ **D.** MSE ≈ 1.12, RMSE = 1.25  
  *Fout: MSE en RMSE zijn omgedraaid.*

**Antwoord:** B

**Uitleg:** MSE is het gemiddelde van de gekwadrateerde fouten; door te kwadrateren tellen grote fouten extra zwaar. RMSE is de wortel daarvan en staat weer in dezelfde eenheid als y, wat makkelijker te interpreteren is. Optie C neemt het gemiddelde van de absolute fouten (MAE = 0.75), en optie A vergeet door het aantal punten te delen.

**Simpel gezegd:** MSE straft grote missers extra: 2 ernaast telt als 4, 1 ernaast als 1. RMSE trekt daarna de wortel, zodat je weer 'in euro's' of 'in graden' kunt praten.

**Berekening:**

- Fouten: −1, 0, 2, 0
- Kwadraten: 1, 0, 4, 0 → som 5
- MSE = 5 / 4 = **1.25**
- RMSE = √1.25 ≈ **1.12**

*Bron: L03 slide 39, L04 slide 7*


### l03-cohens-kappa-03 · Cohen's Kappa *(rekenvraag)*

Two annotators label 100 items with the table below. What is κ, and how is it interpreted?

| | A2: Yes | A2: No |
|---|---|---|
| **A1: Yes** | 10 | 40 |
| **A1: No** | 40 | 10 |


- ✅ **A.** κ = −0.6: disagreement (they agree less often than expected by chance)  
  *Goed: Pr(a) = 0.2 ligt onder Pr(e) = 0.5, dus κ = −0.6.*
- ▫️ **B.** κ = 0.2: slight agreement  
  *Fout: 0.2 is Pr(a), de ruwe overeenstemming, niet kappa.*
- ▫️ **C.** κ = 0: agreement equal to chance  
  *Fout: κ = 0 zou betekenen dat Pr(a) = Pr(e); hier is Pr(a) veel lager.*
- ▫️ **D.** κ = 0.6: moderate agreement  
  *Fout: het teken klopt niet; de annotators zijn het juist systematisch oneens.*

**Antwoord:** A

**Uitleg:** De annotators zijn het maar in 20% van de gevallen eens, terwijl je bij toeval 50% zou verwachten. Dan is κ negatief: (0.20 − 0.50) / (1 − 0.50) = −0.6, en dat betekent disagreement. κ = 0 krijg je alleen als de overeenstemming precies gelijk is aan toeval (Pr(a) = Pr(e)); 0.2 is alleen Pr(a).

**Simpel gezegd:** Twee scheidsrechters die bijna altijd het tegenovergestelde fluiten, zijn slechter dan twee die een muntje opgooien. Dat is een negatieve kappa.

**Berekening:**

- Pr(a) = (10 + 10) / 100 = 0.20
- A1 ja = 0.50, A2 ja = 0.50 → Pr(e) = 0.25 + 0.25 = 0.50
- κ = (0.20 − 0.50) / 0.50 = **−0.6** → disagreement

*Bron: L03 slide 69–70*


### l03-cohens-kappa-04 · Cohen's Kappa *(meerdere antwoorden mogelijk)*

Which statements about Cohen's kappa are correct? (Select all that apply)


- ▫️ **A.** κ is simply the percentage of items on which both annotators agree  
  *Fout: het ruwe percentage overeenstemming is Pr(a), niet κ.*
- ✅ **B.** κ = 1 means perfect agreement  
  *Goed: als Pr(a) = 1 is, wordt κ = (1 − Pr(e)) / (1 − Pr(e)) = 1.*
- ✅ **C.** Pr(e) is the agreement you would expect if both annotators labelled at random with their own label frequencies  
  *Goed: Pr(e) is de verwachte overeenstemming als ze willekeurig met hun eigen labelverdeling zouden kiezen.*
- ▫️ **D.** κ = 0 means the annotators never agree  
  *Fout: bij κ = 0 zijn ze het nog steeds vaak eens, alleen niet vaker dan toeval.*
- ✅ **E.** κ < 0 means that the annotators agree less often than expected by chance  
  *Goed: een negatieve κ betekent systematische onenigheid.*
- ✅ **F.** κ = 0 when the measured agreement Pr(a) equals the chance agreement Pr(e)  
  *Goed: dan is de teller Pr(a) − Pr(e) gelijk aan 0.*

**Antwoord:** B, C, E, F

**Uitleg:** Kappa meet hoeveel beter dan toeval twee annotators overeenstemmen. Bij κ = 0 zijn ze precies zo vaak eens als je bij toeval verwacht, bij κ < 0 minder vaak, en bij κ = 1 altijd. Pr(e) is die toevalscorrectie: berekend uit hoe vaak elk van hen elk label kiest. Het ruwe percentage overeenstemming is Pr(a), niet κ.

**Simpel gezegd:** Kappa is een 'cijfer boven gokniveau': 0 is gokken, 1 is perfect, en onder 0 is slechter dan gokken.

*Bron: L03 slide 65–70*


## L04 · Statistical Concepts, XAI & Ethics


### extra-xai-shap-01 · XAI *(1 antwoord)*

What is the key concept behind SHAP (SHapley Additive exPlanations)?


- ▫️ **A.** Generating synthetic data to improve model accuracy.  
  *Fout: synthetische data maken doet SMOTE, niet SHAP.*
- ▫️ **B.** Reducing the dimensionality of large datasets.  
  *Fout: dimensiereductie doen PCA en t-SNE, niet SHAP.*
- ✅ **C.** Decomposing a prediction into the contribution of each feature based on game theory.  
  *Goed: SHAP verdeelt de voorspelling eerlijk over de features met Shapley values uit de speltheorie.*
- ▫️ **D.** Visualizing decision trees for easy understanding.  
  *Fout: SHAP visualiseert geen beslisbomen.*

**Antwoord:** C

**Uitleg:** SHAP gebruikt Shapley values uit de coöperatieve speltheorie: de voorspelling wordt eerlijk verdeeld over de features (de 'spelers') op basis van hun gemiddelde marginale bijdrage over alle combinaties. Het visualiseert geen beslisbomen, maakt geen synthetische data (dat doet SMOTE) en is geen dimensiereductie.

**Simpel gezegd:** Drie vrienden delen een taxirit; Shapley values bepalen eerlijk wie hoeveel moet betalen op basis van ieders bijdrage. SHAP doet hetzelfde met features: welke feature 'betaalt' hoeveel van de voorspelling?

*Bron: L04 slide 36–37*


### extra-ml-paradigmas-01 · ML-paradigma's *(1 antwoord)*

Which of the following is an example of supervised learning?


- ✅ **A.** Predicting house prices based on square footage and location  
  *Goed: huisprijzen voorspellen uit gelabelde voorbeelden met bekende prijzen is supervised.*
- ▫️ **B.** Principal Component Analysis (PCA)  
  *Fout: PCA gebruikt geen labels, dus unsupervised.*
- ▫️ **C.** Association rule mining (e.g., market basket analysis)  
  *Fout: association rule mining zoekt patronen zonder labels, dus unsupervised.*
- ▫️ **D.** K-means clustering  
  *Fout: k-means clustert zonder labels, dus unsupervised.*

**Antwoord:** A

**Uitleg:** Supervised learning leert van gelabelde voorbeelden (input x met bekende output y); huisprijzen voorspellen uit oppervlakte en locatie is regressie met bekende verkoopprijzen als labels. K-means, PCA en association rule mining gebruiken geen labels en zijn dus unsupervised.

**Simpel gezegd:** Supervised learning is leren met een antwoordenblad: je ziet duizend huizen mét verkoopprijs en leert daaruit de prijs van een nieuw huis te schatten.

*Bron: L04 slide 21, paper Jordan & Mitchell*


### extra-cross-validation-01 · Evaluatie-opzet *(1 antwoord)*

What is the main purpose of cross-validation in machine learning?


- ✅ **A.** To assess how the results of a statistical analysis or ML model will generalize to an independent dataset and prevent overfitting.  
  *Goed: het schat hoe goed het model generaliseert en helpt overfitting te herkennen.*
- ▫️ **B.** To speed up the training time of complex neural networks.  
  *Fout: cross-validation kost juist méér rekentijd, omdat je meerdere keren traint.*
- ▫️ **C.** To automatically select the best features from a high-dimensional dataset.  
  *Fout: feature selection is een aparte stap (bijvoorbeeld met mutual information).*
- ▫️ **D.** To balance imbalanced classes in a classification problem.  
  *Fout: class imbalance los je op met over- of undersampling (zoals SMOTE).*

**Antwoord:** A

**Uitleg:** Cross-validation schat hoe goed een model generaliseert naar onafhankelijke data, door herhaald te trainen en te testen op wisselende delen (folds) van de data; zo zie je overfitting. Het versnelt training niet, kiest niet zelf features en lost class imbalance niet op.

**Simpel gezegd:** Cross-validation is als een student die niet één, maar tien verschillende proeftentamens maakt. Het gemiddelde cijfer zegt veel betrouwbaarder hoe goed je echt bent dan één toevallig makkelijk tentamen.

*Bron: L03 slide 20–22, L04 slide 26*


### extra-overfitting-01 · Overfitting *(1 antwoord)*

What happens when a machine learning model is overfitted?


- ▫️ **A.** It performs poorly on both the training data and unseen test data.  
  *Fout: slecht op train én test is underfitting.*
- ▫️ **B.** It captures the underlying trend of the data well and generalizes accurately to new data.  
  *Fout: dit beschrijft een goed generaliserend model, niet overfitting.*
- ✅ **C.** It learns the training data (including noise and outliers) too well, resulting in high training accuracy but poor performance on unseen test data.  
  *Goed: het model leert de trainingsdata (met ruis) uit het hoofd en faalt op nieuwe data.*
- ▫️ **D.** It is too simple to capture the complexity of the data.  
  *Fout: te simpel zijn is underfitting.*

**Antwoord:** C

**Uitleg:** Een overfit model leert de trainingsdata inclusief ruis en uitschieters uit het hoofd: hoge training-accuracy, maar slechte prestaties op nieuwe testdata. Slecht op zowel train als test (opties A en D) is juist underfitting, en optie B beschrijft een goed generaliserend model.

**Simpel gezegd:** Overfitting is een student die de antwoorden van het oefententamen uit het hoofd leert. Bij precies dezelfde vragen scoort hij een 10, maar bij nieuwe vragen op het echte tentamen zakt hij.

*Bron: L04 slide 25*


### l04-class-imbalance-01 · Class imbalance *(1 antwoord)*

How does SMOTE handle class imbalance?


- ▫️ **A.** It removes majority-class points at random.  
  *Fout: willekeurig meerderheidspunten verwijderen is undersampling.*
- ▫️ **B.** It switches to a classifier that is less sensitive to class imbalance.  
  *Fout: een ander classificatiemodel kiezen is een aparte strategie.*
- ✅ **C.** It creates synthetic minority-class points close to existing minority points in feature space (between near neighbours).  
  *Goed: SMOTE maakt nieuwe, synthetische minderheidspunten tussen naaste buren.*
- ▫️ **D.** It duplicates existing minority-class points exactly.  
  *Fout: exact dupliceren is gewone oversampling, niet SMOTE.*

**Antwoord:** C

**Uitleg:** SMOTE (Synthetic Minority Over-sampling Technique) is een slimme vorm van oversampling: in plaats van minderheidspunten te kopiëren maakt het nieuwe, synthetische punten tussen bestaande minderheidspunten en hun naaste buren. Exact dupliceren (D) is naïeve oversampling, A is undersampling van de meerderheidsklasse, en B is de derde strategie uit de slides.

**Simpel gezegd:** Je hebt maar 5 foto's van een zeldzame vogel. In plaats van ze te kopiëren 'tekent' SMOTE nieuwe vogels die tussen de bestaande in liggen, zodat het model meer gevarieerde voorbeelden ziet.

*Bron: L04 slide 19*


### l04-hyperparameters-01 · Hyperparameters *(meerdere antwoorden mogelijk)*

Which of the following are hyperparameters (chosen before training) rather than model parameters (learned from the data)? (Select all that apply)


- ✅ **A.** The number of epochs of a neural network  
  *Goed: het aantal epochs stel je vooraf in.*
- ▫️ **B.** The weights and biases of a neural network  
  *Fout: gewichten en biases leert het netwerk zelf uit de data.*
- ✅ **C.** k in k-nearest neighbours  
  *Goed: k bepaal je zelf voordat kNN voorspelt.*
- ✅ **D.** The maximum depth of a decision tree  
  *Goed: de maximale diepte kies je vooraf.*
- ✅ **E.** The learning rate of gradient descent  
  *Goed: de learning rate stel je vooraf in.*
- ▫️ **F.** The learned coefficients β of a linear regression  
  *Fout: de coëfficiënten β worden uit de data geschat.*

**Antwoord:** A, C, D, E

**Uitleg:** Hyperparameters horen bij de methode en kies je vóór het trainen (diepte van een boom, aantal epochs, k, learning rate); je optimaliseert ze met grid search, random search of Bayesian optimization plus cross-validation. Gewichten, biases en regressiecoëfficiënten zijn modelparameters: die leert het algoritme zelf uit de trainingsdata.

**Simpel gezegd:** Hyperparameters zijn de knoppen op de oven (temperatuur, tijd) die jij instelt; modelparameters zijn wat er in de oven gebeurt met het deeg. Jij draait aan de knoppen, het model 'bakt' zelf zijn gewichten.

*Bron: L04 slide 22–23*


### l04-ml-valkuilen-01 · ML-valkuilen *(1 antwoord)*

A team spends two weeks tuning a deep neural network and reports that it beats logistic regression by 8 points. The logistic regression was run once with default settings. Which machine-learning trap is this?


- ▫️ **A.** Tuning hyperparameters on the test set  
  *Fout: er is niets op de testset getuned in dit scenario.*
- ▫️ **B.** Class imbalance  
  *Fout: class imbalance speelt hier geen rol.*
- ▫️ **C.** Data leakage through preprocessing before the split  
  *Fout: er wordt geen preprocessing vóór de split genoemd.*
- ✅ **D.** A weak (un-optimised) baseline, which makes the improvement look bigger than it is  
  *Goed: alleen het complexe model is getuned, dus de baseline is oneerlijk zwak.*

**Antwoord:** D

**Uitleg:** De slides noemen twee ML-valkuilen: je complexe methode optimaliseren maar de baseline vergeten (zwakke baselines zijn misleidend), en hyperparameters tunen op de testset. Hier is alleen het neurale netwerk getuned, dus de vergelijking is oneerlijk; tune de baseline met hetzelfde budget.

**Simpel gezegd:** Een Formule 1-auto wint van een fiets met lekke band. Dat zegt weinig: vergelijk met een goed afgestelde fiets (getunede baseline) om te zien hoeveel winst je echt boekt.

*Bron: L04 slide 23*


### l03-ml-valkuilen-01 · ML-valkuilen *(1 antwoord)*

A student tries 50 hyperparameter settings, picks the one with the best score on the test set, and reports that score as the final performance. What is wrong, and what should be done instead?


- ▫️ **A.** Nothing is wrong, as long as the test set is 20% of the data.  
  *Fout: de grootte van de testset maakt het niet goed; hij is niet meer ongezien.*
- ✅ **B.** The reported score is too optimistic, because the test set was used for model selection; tune with cross-validation on the training set and evaluate once on a held-out test set.  
  *Goed: de testset is gebruikt om te kiezen, dus de score is te optimistisch.*
- ▫️ **C.** They should have reported accuracy instead of F1.  
  *Fout: de keuze van metriek lost het lekprobleem niet op.*
- ▫️ **D.** The score is too pessimistic, because 50 settings is too few.  
  *Fout: het effect is juist te optimistisch, niet te pessimistisch.*

**Antwoord:** B

**Uitleg:** Als je hyperparameters kiest op de testset, is die testset niet meer 'ongezien' en overschat je hoe goed het model generaliseert. Houd een testset (10–20%) apart, doe hyperparameter-optimalisatie met cross-validation op de trainset (bijvoorbeeld GridSearchCV) en evalueer pas aan het eind één keer op de testset.

**Simpel gezegd:** Het is alsof je 50 keer het echte tentamen mag maken en dan je beste cijfer opgeeft. Oefen met proeftentamens (cross-validation) en maak het echte tentamen (testset) maar één keer.

*Bron: L03 slide 22, L04 slide 23*


### l03-cross-validation-01 · Cross-validation *(rekenvraag)*

You have 1,000 labelled instances and use 10-fold cross-validation. How many instances are used for training in each fold, and how many models would leave-one-out cross-validation train?


- ▫️ **A.** 100 training instances per fold; leave-one-out trains 10 models  
  *Fout: 100 is de testgrootte per fold, niet de trainingsgrootte.*
- ✅ **B.** 900 training instances per fold; leave-one-out trains 1,000 models  
  *Goed: elke fold traint op 9/10 = 900, en leave-one-out maakt 1000 modellen.*
- ▫️ **C.** 1,000 training instances per fold; leave-one-out trains 1,000 models  
  *Fout: je kunt niet op alle 1000 trainen én testen in dezelfde fold.*
- ▫️ **D.** 900 training instances per fold; leave-one-out trains 10 models  
  *Fout: leave-one-out heeft evenveel folds als datapunten, dus 1000.*

**Antwoord:** B

**Uitleg:** Bij k-fold cross-validation splits je de data in k delen; elk deel is één keer testset en de andere k − 1 delen vormen samen de trainset. Leave-one-out is het extreme geval waarin elk datapunt één keer de testset is, dus evenveel folds (modellen) als datapunten. Cross-validation gebruik je vooral bij kleine datasets en voor hyperparameter-tuning.

**Simpel gezegd:** Stel tien vrienden maken samen een quiz: elke ronde is één vriend de quizmaster (test) en spelen de andere negen (training). Bij leave-one-out is elke speler één keer quizmaster.

**Berekening:**

- Foldgrootte = 1000 / 10 = 100 (test)
- Training per fold = 1000 − 100 = **900**
- Leave-one-out: aantal folds = aantal datapunten = **1000** modellen

*Bron: L03 slide 21, L04 slide 26–27*


### l04-xai-01 · XAI *(1 antwoord)*

How is Grad-CAM, which highlights the image regions a CNN used for its prediction, best classified?


- ▫️ **A.** Global and model-agnostic  
  *Fout: Grad-CAM verklaart één afbeelding (lokaal) en werkt niet als black box op elk model.*
- ✅ **B.** Local and model-intrinsic (model-specific): it explains one prediction using the gradients and layers of the neural network itself  
  *Goed: Grad-CAM verklaart één voorspelling met de eigen gradiënten van het netwerk; op de slide staat het bij model intrinsic / local.*
- ▫️ **C.** Local and model-agnostic, just like LIME  
  *Fout: in tegenstelling tot LIME heeft Grad-CAM toegang tot het netwerk nodig.*
- ▫️ **D.** Global and model-intrinsic, like the feature importances of a Random Forest  
  *Fout: Random Forest-importances zijn globaal en intrinsiek; Grad-CAM is lokaal.*

**Antwoord:** B

**Uitleg:** Grad-CAM en saliency maps (pixel attribution) verklaren één specifieke voorspelling (lokaal) en gebruiken de interne gradiënten van het neurale netwerk zelf; op de slide 'Types of XAI' staat Grad-CAM daarom in het vak model intrinsic / local. LIME en SHAP zijn model-agnostisch (ze behandelen het model als black box), terwijl de feature importances van een Random Forest een globale, model-intrinsieke uitleg zijn.

**Simpel gezegd:** Grad-CAM legt een warmtekaart over een foto: 'hier keek het netwerk naar toen het zei: dit is een hond'. Dat werkt alleen bij netwerken waar je in de lagen kunt kijken.

*Bron: L04 slide 32, 41–42*


### l04-xai-02 · XAI *(1 antwoord)*

How does LIME explain a single prediction of a black-box model?


- ▫️ **A.** It retrains the black-box model without each feature in turn.  
  *Fout: LIME traint het black-boxmodel niet opnieuw.*
- ▫️ **B.** It visualises the gradients of the last convolutional layer.  
  *Fout: gradiënten van een convolutielaag is Grad-CAM.*
- ✅ **C.** It perturbs the instance, observes how the black-box prediction changes, and fits a simple (sparse linear) model locally around that instance.  
  *Goed: LIME verstoort de instantie en fit lokaal een simpel lineair model.*
- ▫️ **D.** It averages the marginal contribution of each feature over all possible coalitions of features.  
  *Fout: dit is de werking van Shapley values (SHAP).*

**Antwoord:** C

**Uitleg:** LIME (Local Interpretable Model-agnostic Explanations) maakt kleine variaties van één instantie, kijkt hoe de black box daarop reageert en past daar lokaal een simpel, interpreteerbaar (sparse lineair) model op. Optie D beschrijft Shapley values (SHAP) en optie B beschrijft Grad-CAM.

**Simpel gezegd:** LIME is als een monteur die bij één auto steeds één knopje een beetje verdraait en kijkt wat er gebeurt. Zo leert hij welke knoppen bij déze auto het meest invloed hebben, zonder de motor open te maken.

*Bron: L04 slide 33–35, 52*


### l04-ethiek-fact-01 · Ethiek & FACT *(1 antwoord)*

Match each problem to the FACT principle that is violated: (1) a bank rejects a loan and cannot tell the customer why; (2) a hiring model uses postcode as a proxy for ethnicity and rejects one group more often; (3) a hospital dataset with patient names is shared openly.


- ▫️ **A.** (1) Transparency, (2) Accuracy, (3) Confidentiality  
  *Fout: discriminatie via een proxy is een fairness-probleem, geen accuracy-probleem.*
- ▫️ **B.** (1) Accuracy, (2) Fairness, (3) Transparency  
  *Fout: een afwijzing zonder uitleg is geen accuracy-probleem, en gelekte data is geen transparency-probleem.*
- ✅ **C.** (1) Transparency, (2) Fairness, (3) Confidentiality  
  *Goed: geen uitleg = transparency, proxy-discriminatie = fairness, gelekte namen = confidentiality.*
- ▫️ **D.** (1) Fairness, (2) Confidentiality, (3) Transparency  
  *Fout: de principes zijn door elkaar gehusseld.*

**Antwoord:** C

**Uitleg:** FACT staat voor Fairness, Accuracy, Confidentiality en Transparency. Niet kunnen uitleggen waarom een lening wordt geweigerd is een transparantieprobleem, en indirecte discriminatie via een proxy-variabele is een fairnessprobleem (bias in data = bias in voorspellingen). Het openbaar delen van herleidbare patiëntgegevens schendt confidentiality (en de GDPR).

**Simpel gezegd:** FACT als checklist: Fair (behandel je iedereen gelijk?), Accurate (klopt het?), Confidential (blijft privé privé?), Transparent (kun je uitleggen hoe?).

*Bron: L04 slide 45–50*


### l04-ethiek-fact-02 · Ethiek & FACT *(1 antwoord)*

Which approach supports the Accuracy principle of FACT in responsible data science?


- ▫️ **A.** Making sure the model performs equally well for every demographic group.  
  *Fout: even goed presteren voor elke groep is de F van fairness.*
- ✅ **B.** Avoiding unsupported conclusions by validating results and reporting the uncertainty of predictions.  
  *Goed: accuracy in FACT betekent betrouwbare conclusies met een eerlijk beeld van de onzekerheid.*
- ▫️ **C.** Maximizing the accuracy score on the test set, even if this requires tuning the model on it.  
  *Fout: tunen op de testset geeft een opgeblazen score en dus juist onbetrouwbare conclusies.*
- ▫️ **D.** Explaining to users how the model processes inputs to generate outputs.  
  *Fout: uitleggen hoe het model werkt is de T van transparency.*

**Antwoord:** B

**Uitleg:** De A van FACT gaat over data science zonder giswerk: conclusies moeten kloppen en je moet eerlijk zijn over hoe zeker ze zijn. Dat betekent resultaten valideren, onzekerheid rapporteren en geen verbanden claimen die de data niet dragen. Het is dus niet hetzelfde als een zo hoog mogelijke accuracy-score: tunen op de testset levert juist een te mooi en onbetrouwbaar getal op. Even goed presteren voor elke groep is fairness, en uitleggen hoe het model werkt is transparency.

**Simpel gezegd:** Een weerman die zegt 'morgen 70% kans op regen' en daar over honderd dagen ook echt op uitkomt, is accuraat in de FACT-zin. Een weerman die altijd 'zeker zon' roept en toevallig vaak gelijk heeft, niet. Ezelsbruggetje: Accuracy = 'klopt het, en weet je hoe zeker?'

*Bron: L04 slide 48–49 (FACT, responsible data science)*


### l04-ethiek-fact-03 · Ethiek & FACT *(1 antwoord)*

How can confidentiality be ensured when using personal data for machine learning?


- ▫️ **A.** By sharing the full dataset openly so that the results can be reproduced.  
  *Fout: de volledige dataset openbaar delen is precies hoe gegevens uitlekken.*
- ▫️ **B.** By using a more complex model so that individual records cannot be recognized.  
  *Fout: een complexer model beschermt de onderliggende data niet.*
- ✅ **C.** By anonymizing or pseudonymizing the data and only collecting and storing what is needed for the task.  
  *Goed: anonimiseren en alleen bewaren wat nodig is houdt persoonsgegevens vertrouwelijk.*
- ▫️ **D.** By documenting the decision-making process and maintaining logs of model predictions.  
  *Fout: logs en documentatie horen bij accountability en transparency, niet bij vertrouwelijkheid.*

**Antwoord:** C

**Uitleg:** Confidentiality (de C van FACT) betekent vragen beantwoorden zonder geheimen prijs te geven: persoonsgegevens mogen niet naar individuen herleidbaar zijn of uitlekken. Dat doe je door te anonimiseren of pseudonimiseren en alleen de data te verzamelen en bewaren die je echt nodig hebt (dataminimalisatie, zoals de GDPR vraagt). Openbaar delen is precies het risico, een complexer model beschermt geen data, en logs bijhouden hoort bij accountability en transparency.

**Simpel gezegd:** Een ziekenhuis wil met AI wachttijden voorspellen. Het model heeft geen namen of BSN's nodig, dus die gaan eruit en patiënten krijgen een nummer. Zo kan niemand uit de data afleiden wie er behandeld is: dat is confidentiality.

*Bron: L04 slide 48–50 (FACT, data privacy, GDPR)*


### l04-regelgeving-01 · Regelgeving *(1 antwoord)*

Which statement about regulation is correct according to the lecture?


- ▫️ **A.** Under the EU AI Act, black-box models never need an explanation as long as they are accurate.  
  *Fout: de AI Act eist juist uitleg en transparantie bij risicovolle systemen.*
- ✅ **B.** The EU AI Act is one reason why XAI matters: explanations of (high-risk) AI systems are increasingly required by law.  
  *Goed: de slides noemen XAI 'required by legislation (EU AI Act)'.*
- ▫️ **C.** The GDPR is mainly about making machine-learning models more accurate.  
  *Fout: de GDPR gaat over privacy van persoonsgegevens, niet over modelnauwkeurigheid.*
- ▫️ **D.** The GDPR mainly applies to anonymised open data, such as Westland Infra's energy-consumption data.  
  *Fout: echt geanonimiseerde data vallen juist buiten de GDPR.*

**Antwoord:** B

**Uitleg:** De slides noemen XAI 'required by legislation (EU AI Act)': voor AI-systemen met een hoog risico moet je kunnen uitleggen hoe ze tot een beslissing komen. De GDPR (vernieuwd in 2018) gaat over dataprivacy: hoe persoonsgegevens worden opgeslagen en gebruikt. Echt geanonimiseerde data, zoals de open verbruiksdata van Westland Infra, vallen daar juist buiten.

**Simpel gezegd:** De GDPR is het 'privacy-slot' op je persoonsgegevens; de EU AI Act is de 'bijsluiter-plicht' voor risicovolle AI. Een bank die met AI leningen beoordeelt, moet beide kunnen laten zien.

*Bron: L04 slide 30, 50–51, 55–56*


### l04-xai-03 · XAI *(rekenvraag)*

A house-price model has an average prediction (base value) of €300,000. For one house, SHAP gives: living area +€45,000, age −€20,000, distance to the centre −€10,000, garden +€5,000. What is the model's prediction for this house?


- ▫️ **A.** €20,000  
  *Fout: 20,000 is alleen de som van de SHAP-waarden, zonder de base value.*
- ▫️ **B.** €380,000  
  *Fout: de negatieve bijdragen zijn als positief opgeteld.*
- ▫️ **C.** €350,000  
  *Fout: de negatieve bijdragen zijn weggelaten.*
- ✅ **D.** €320,000  
  *Goed: 300,000 + 45,000 − 20,000 − 10,000 + 5,000 = 320,000.*

**Antwoord:** D

**Uitleg:** SHAP is additief: de voorspelling is precies de base value (gemiddelde voorspelling) plus de som van alle SHAP-waarden. Positieve waarden duwen de voorspelling omhoog, negatieve omlaag. Wie alle bijdragen positief optelt komt op €380.000 en wie de negatieve vergeet op €350.000; €20.000 is alleen de som van de bijdragen.

**Simpel gezegd:** SHAP is een kassabon: je begint bij de gemiddelde prijs en elke feature telt een bedrag op of trekt het af. Onderaan staat precies de voorspelling van het model.

**Berekening:**

- Σ SHAP = 45,000 − 20,000 − 10,000 + 5,000 = 20,000
- Voorspelling = 300,000 + 20,000 = **€320,000**

*Bron: L04 slide 36–40*


### l04-evaluatie-clustering-01 · Evaluatie clustering *(1 antwoord)*

Clustering is harder to evaluate than classification. Which measure does the lecture give as an example, and what does it express?


- ▫️ **A.** The mean squared error of the cluster centres  
  *Fout: MSE is een regressiemaat en wordt in de slides niet voor clustering genoemd.*
- ✅ **B.** The Variance Ratio Criterion: the ratio of the between-cluster dispersion to the within-cluster dispersion (higher means better separated, compact clusters)  
  *Goed: tussen-clusterspreiding gedeeld door binnen-clusterspreiding; hoger is beter.*
- ▫️ **C.** Cohen's kappa between two clusterings  
  *Fout: kappa meet de overeenstemming tussen annotators, niet de clusterkwaliteit.*
- ▫️ **D.** Precision and recall per cluster, computed from the true labels  
  *Fout: precision en recall vereisen echte labels, die er bij clustering meestal niet zijn.*

**Antwoord:** B

**Uitleg:** Bij clustering heb je meestal geen labels, dus je meet de structuur zelf. Het Variance Ratio Criterion (Calinski-Harabasz) deelt de spreiding tússen clusters door de spreiding bínnen clusters: hoe hoger, hoe beter gescheiden en compacter de clusters. Precision en recall vereisen echte labels, en die zijn er bij clustering meestal niet.

**Simpel gezegd:** Goede clusters zijn als goed verdeelde eilanden: ver van elkaar (veel spreiding tussen) en elk eiland compact (weinig spreiding binnen).

*Bron: L04 slide 8*


### l04-cross-validation-01 · Cross-validation *(1 antwoord)*

When is leave-one-out cross-validation (LOOCV) a sensible choice, and what is its main drawback?


- ▫️ **A.** When you want to tune hyperparameters on the test set  
  *Fout: tunen op de testset is altijd een valkuil, met of zonder LOOCV.*
- ▫️ **B.** When the dataset is very large, because it needs only one model  
  *Fout: bij grote data is LOOCV juist extreem duur, want je traint n modellen.*
- ✅ **C.** When the dataset is very small: every point is used once as test set, so almost all data is used for training; the drawback is that you must train as many models as there are data points  
  *Goed: ideaal bij kleine data, maar je traint n modellen.*
- ▫️ **D.** LOOCV is the same as a single 80/20 train-test split  
  *Fout: een 80/20-split is één verdeling; LOOCV maakt er n.*

**Antwoord:** C

**Uitleg:** LOOCV is k-fold cross-validation met k = n: elk datapunt is één keer de testset, en het model traint telkens op alle andere n − 1 punten. Dat is handig bij heel kleine datasets, omdat je bijna alle data gebruikt om te trainen. Het nadeel is de rekentijd: n modellen trainen, wat bij grote datasets onhaalbaar is.

**Simpel gezegd:** Met 30 patiënten wil je niemand 'weggooien' als testset. LOOCV laat telkens één patiënt buiten de training en test op hem, 30 keer achter elkaar.

*Bron: L04 slide 26*


### l03-ml-concepten-01 · ML-concepten *(1 antwoord)*

What do 'CASH' and 'transfer learning' mean in the lecture?


- ✅ **A.** CASH = combined algorithm selection and hyperparameter optimisation; transfer learning = reusing a model (or its learned features) from one task for another task  
  *Goed: beide definities kloppen met de slides.*
- ▫️ **B.** CASH = class imbalance correction; transfer learning = SMOTE  
  *Fout: class imbalance en SMOTE zijn een ander onderwerp.*
- ▫️ **C.** CASH = a cost-aware sampling heuristic; transfer learning = moving data from the training set to the test set  
  *Fout: CASH heeft niets met samplingkosten te maken, en data naar de testset verplaatsen is leakage.*
- ▫️ **D.** CASH = cross-validation with a single hold-out; transfer learning = copying a dataset to another server  
  *Fout: CASH is geen vorm van cross-validation, en transfer learning gaat over modellen, niet over servers.*

**Antwoord:** A

**Uitleg:** CASH zoekt tegelijk het beste algoritme én de beste hyperparameters (zoals auto-sklearn en SMAC doen), in plaats van eerst een algoritme te kiezen en dat daarna te tunen. Transfer learning hergebruikt kennis van één taak voor een andere, bijvoorbeeld een CNN dat op ImageNet is getraind als startpunt voor röntgenfoto's.

**Simpel gezegd:** Transfer learning is als een pianist die gitaar leert: muziektheorie en ritmegevoel neemt hij mee. CASH is een kok die tegelijk het beste recept én de beste oventemperatuur zoekt.

*Bron: L03 slide 23, L04 slide 21*


### l04-xai-04 · XAI *(meerdere antwoorden mogelijk)*

Which are the four typical use cases of XAI listed in the lecture? (Select all that apply)


- ✅ **A.** Providing explanations to an end-user (domain expert)  
  *Goed: uitleg aan een domeinexpert is de eerste use case.*
- ✅ **B.** Identifying and mitigating unwanted bias in training data or model preferences  
  *Goed: bias in data of model opsporen is de derde.*
- ✅ **C.** Debugging AI models (seeing why things go wrong)  
  *Goed: debuggen ('waarom gaat het mis?') is de tweede.*
- ▫️ **D.** Replacing the need for a held-out test set  
  *Fout: XAI vervangt geen evaluatie op een aparte testset.*
- ▫️ **E.** Creating extra training data for the minority class  
  *Fout: data genereren is SMOTE of augmentatie, geen XAI.*
- ✅ **F.** Understanding feature importance and interactions for a given problem  
  *Goed: feature-importance en interacties begrijpen is de vierde.*

**Antwoord:** A, B, C, F

**Uitleg:** De slide 'Typical use-cases of XAI' noemt vier toepassingen: uitleg geven aan een eindgebruiker of domeinexpert, modellen debuggen, ongewenste bias vinden en verminderen, en feature-importance en interacties begrijpen. Extra data maken is SMOTE of augmentatie, en een testset blijft altijd nodig.

**Simpel gezegd:** Een arts vraagt 'waarom deze diagnose?' (uitleg), de ontwikkelaar 'waarom faalt het hier?' (debug), de toezichthouder 'discrimineert het?' (bias), en de onderzoeker 'wat telt het zwaarst?' (feature importance).

*Bron: L04 slide 31*


### l04-xai-05 · XAI *(meerdere antwoorden mogelijk)*

The XAI slide shows a diagram of properties that together lead to trustworthiness. Which of these are in that diagram? (Select all that apply)


- ✅ **A.** Stability  
  *Goed: stability staat in het diagram.*
- ▫️ **B.** Training speed  
  *Fout: trainingssnelheid is geen pijler van betrouwbaarheid.*
- ▫️ **C.** Number of parameters  
  *Fout: modelgrootte staat niet in het diagram.*
- ✅ **D.** Interpretability  
  *Goed: interpretability staat in het diagram.*
- ✅ **E.** Reproducibility  
  *Goed: reproducibility staat in het diagram.*
- ✅ **F.** Explainability  
  *Goed: explainability staat in het diagram.*
- ✅ **G.** Robustness  
  *Goed: robustness staat in het diagram.*

**Antwoord:** A, D, E, F, G

**Uitleg:** Het diagram zet trustworthiness in het midden met daaromheen stability, reproducibility, confidence, interactivity, interpretability, explainability en robustness, die elkaar onderling versterken. Trainingssnelheid en het aantal parameters zijn technische eigenschappen die niet in het schema staan.

**Simpel gezegd:** Vertrouwen in een AI is als vertrouwen in een collega: hij is stabiel en voorspelbaar, kan uitleggen wat hij doet, raakt niet in paniek bij rare situaties (robust), en doet morgen hetzelfde als vandaag (reproducible).

*Bron: L04 slide 30*


### l04-rapportage-01 · Rapportage *(meerdere antwoorden mogelijk)*

Which reporting guidelines for results are given in the lecture? (Select all that apply)


- ✅ **A.** Use 3 decimals for proportions (0.xxx) and 1 decimal for percentages (xx.x%)  
  *Goed: 0.xxx voor proporties en xx.x% voor percentages staat letterlijk op de slide.*
- ✅ **B.** When reporting significance, state which test was used and the p-values  
  *Goed: noem bij significantie de toets en de p-waarden.*
- ✅ **C.** Show an analysis of the results, such as a confusion matrix and/or error analysis  
  *Goed: een confusion matrix of foutenanalyse hoort bij de analyse.*
- ▫️ **D.** Report only your best run and leave out the other configurations  
  *Fout: alleen je beste run tonen is cherry-picking.*
- ▫️ **E.** Use 1 decimal for proportions (0.x)  
  *Fout: proporties krijgen 3 decimalen, niet 1.*
- ✅ **F.** Mark the best result in a results table in boldface  
  *Goed: het beste resultaat vetgedrukt maakt de tabel direct leesbaar.*

**Antwoord:** A, B, C, F

**Uitleg:** De slides geven concrete regels: resultaattabellen met het beste resultaat vetgedrukt, 3 decimalen voor proporties en 1 decimaal voor percentages, bij significantie de toets en p-waarden noemen, en een analyse met confusion matrix of foutenanalyse. Daarna bespreek je wat dat zegt over de taak, de data en de kwaliteit van de classifier.

**Simpel gezegd:** Een goed resultatenhoofdstuk is als een sportuitslag: een duidelijke tabel, de winnaar vetgedrukt, de scores in een vast formaat, en daarna de analyse van waaróm het zo ging.

*Bron: L04 slide 15*


### molnar-ch3-01 · Interpretability (Molnar H3) *(1 antwoord)*

According to Molnar (Interpretable Machine Learning, ch. 3), interpretability is not a goal in itself but serves three goals. Which three?


- ✅ **A.** Improving the model (including control), justifying the model and its predictions, and discovering insights  
  *Goed: improve (incl. control), justify en discover insights zijn de drie doelen.*
- ▫️ **B.** Fairness, accountability and confidentiality of the data that was used  
  *Fout: dit lijkt op FACT (responsible data science), niet op Molnars drie doelen.*
- ▫️ **C.** Raising test accuracy, shortening training time, and compressing the size of the model  
  *Fout: dit zijn prestatiedoelen van het model, geen doelen van uitleggen.*
- ▫️ **D.** Cleaning the data, choosing hyperparameters, and visualising the learned features  
  *Fout: dit zijn preprocessing- en tuningstappen, geen doelen van interpreteerbaarheid.*

**Antwoord:** A

**Uitleg:** Molnar baseert zich op Adadi & Berrada (2018): interpreteerbaarheid dient om het model te verbeteren (debuggen, shortcuts vinden; 'control' valt hieronder), om het model en zijn voorspellingen te rechtvaardigen tegenover anderen, en om nieuwe inzichten over de data of het domein te ontdekken. Accuracy of trainingstijd verbeteren is geen doel van interpreteerbaarheid zelf, en optie B lijkt op FACT, wat een ander kader is.

**Simpel gezegd:** Een garage legt uit wat er mis was met je auto om (1) de reparatie te verbeteren, (2) de rekening te rechtvaardigen, en (3) jou iets te leren over je auto. Zo dient uitleg bij AI ook verbeteren, rechtvaardigen en ontdekken.

*Bron: L04 slide 59 (homework: Molnar ch. 3)*


### molnar-ch3-02 · Interpretability (Molnar H3) *(1 antwoord)*

A husky-versus-wolf image classifier reaches a high test accuracy, but LIME shows it mainly uses the snow in the background. What is this an example of?


- ▫️ **A.** Class imbalance: there were many more husky images than wolf images  
  *Fout: het probleem is een misleidend achtergrondkenmerk, niet een scheve klasseverdeling.*
- ▫️ **B.** Data leakage: test images were accidentally used to train the model  
  *Fout: er is geen aanwijzing dat testdata in de training zat; de testset bevat gewoon dezelfde shortcut.*
- ✅ **C.** A Clever Hans predictor: the model learned a non-causal shortcut that the test metrics do not reveal  
  *Goed: het model leerde 'sneeuw = wolf', een shortcut die de testscore niet verraadt.*
- ▫️ **D.** The Rashomon effect: several equally accurate models use different features  
  *Fout: het Rashomon-effect gaat over meerdere even goede modellen met verschillende features, niet over één shortcut.*

**Antwoord:** C

**Uitleg:** Een Clever Hans-predictor (naar het 'rekenende' paard dat eigenlijk op zijn baasje lette) gebruikt een shortcut die niets met de taak te maken heeft, zoals sneeuw voor 'wolf'. Omdat de testset dezelfde shortcut bevat, dalen de testscores niet en kunnen ze zelfs stijgen: de performance paradox. Alleen een uitlegmethode zoals LIME maakt dit zichtbaar; het is dus een reden om te 'improve' via interpretability.

**Simpel gezegd:** Het paard Clever Hans leek te kunnen rekenen, maar stampte gewoon tot zijn baasje onbewust knikte. Een AI die wolven 'herkent' aan sneeuw doet hetzelfde: het juiste antwoord om de verkeerde reden.

*Bron: Molnar ch. 3; Ribeiro et al. (2016)*


### molnar-ch3-03 · Interpretability (Molnar H3) *(1 antwoord)*

In a pneumonia study (Caruana et al., 2015) an accurate model predicted that patients with asthma have a LOWER risk of dying. What explains this, and what does it show?


- ✅ **A.** Asthma patients were sent to intensive care and treated aggressively, so the treatment was a missing feature; an accurate model can still give dangerous advice  
  *Goed: de behandeling ontbrak als feature, waardoor een schijnverband ontstond dat gevaarlijk advies oplevert.*
- ▫️ **B.** The model overfitted on noisy labels, which is why it performed badly on the test set  
  *Fout: het model scoorde juist goed op de testset; het probleem zit in het geleerde verband.*
- ▫️ **C.** Asthma genuinely protects the lungs against pneumonia, so the model learned a true causal effect  
  *Fout: astma beschermt niet; het lage risico kwam door de intensievere behandeling.*
- ▫️ **D.** There were too few asthma patients in the data, so the model could not learn anything about them  
  *Fout: het model leerde wel iets, alleen een verband dat door de behandeling verklaard wordt.*

**Antwoord:** A

**Uitleg:** In de data hadden astmapatiënten een lager sterfterisico omdat artsen hen direct agressiever behandelden; die behandeling zat niet in de features. Het model was accuraat op de testdata (performance paradox), maar zou astmapatiënten naar huis sturen. Dit is Molnars kernvoorbeeld waarom je een model moet kunnen rechtvaardigen en verbeteren: hoge accuracy is geen garantie voor veilige beslissingen.

**Simpel gezegd:** Patiënten in het ziekenhuis sterven vaker dan mensen thuis. Dat betekent niet dat het ziekenhuis gevaarlijk is: wie ziek is, gaat erheen. Een model ziet alleen het verband, niet de reden.

*Bron: Molnar ch. 3; Caruana et al. (2015)*


### molnar-ch3-04 · Interpretability (Molnar H3) *(1 antwoord)*

In the stakeholder roles of Tomsett et al. (2018), a loan applicant who is rejected by a credit model and wants to contest the decision is a…


- ✅ **A.** Decision subject, who needs an explanation to have recourse  
  *Goed: de aanvrager wordt geraakt door de beslissing en heeft uitleg nodig voor recourse.*
- ▫️ **B.** Data subject, whose personal data was used to train the model  
  *Fout: data subjects zijn mensen wier data in de trainingsset zat; dat hoeft de aanvrager niet te zijn.*
- ▫️ **C.** Executor, who makes the final decision based on the model's output  
  *Fout: de executor is de bankmedewerker die de beslissing neemt, niet de aanvrager.*
- ▫️ **D.** Operator, who provides the model's inputs and receives its outputs  
  *Fout: een operator bedient het systeem (input geven, output lezen), zoals een medewerker achter de computer.*

**Antwoord:** A

**Uitleg:** Tomsett et al. onderscheiden zes rollen: creators (bouwen het systeem), operators (geven input en krijgen output), executors (nemen beslissingen met de output, zoals de bankmedewerker), decision subjects (worden door de beslissing geraakt), data subjects (hun data zat in de training) en examiners/auditors (controleren het systeem). De afgewezen aanvrager is decision subject: hij heeft uitleg nodig voor recourse, oftewel om de beslissing aan te vechten of te weten wat hij moet veranderen.

**Simpel gezegd:** Bij een afgewezen lening: de ontwikkelaar is creator, de baliemedewerker die de score opvraagt operator, de manager die beslist executor, jij als aanvrager decision subject, de klanten in de oude data data subjects, en de toezichthouder auditor.

*Bron: Molnar ch. 3; Tomsett et al. (2018)*


### molnar-ch3-05 · Interpretability (Molnar H3) *(meerdere antwoorden mogelijk)*

Molnar uses Miller (2017) to describe what makes a good, human-friendly explanation. Which of these properties belong to that list? (Select all that apply)


- ✅ **A.** Selective: it gives one to three main reasons rather than every cause  
  *Goed: een goede uitleg kiest een paar hoofdoorzaken in plaats van alles op te sommen.*
- ✅ **B.** It focuses on abnormal causes that were unlikely but happened  
  *Goed: opvallende, onwaarschijnlijke oorzaken krijgen de voorkeur in een goede uitleg.*
- ✅ **C.** Social: it is adapted to the audience and their prior knowledge  
  *Goed: uitleg is sociaal en wordt afgestemd op het publiek.*
- ▫️ **D.** Exhaustive: it lists every feature that influenced the prediction  
  *Fout: alle features opsommen maakt de uitleg juist onbruikbaar.*
- ▫️ **E.** Model-specific: it can only be produced for linear models  
  *Fout: goede uitleg is een eigenschap van de uitleg, niet van een lineair model.*
- ✅ **F.** Contrastive: it explains why this prediction instead of another one  
  *Goed: mensen vragen 'waarom dit en niet dat?', dus een goede uitleg is contrastief.*

**Antwoord:** A, B, C, F

**Uitleg:** Mensen willen een uitleg die contrastief is ('waarom A en niet B?'), selectief (een paar hoofdoorzaken), sociaal (afgestemd op wie het hoort) en gericht op abnormale oorzaken (het onverwachte dat het verschil maakte). Een uitputtende lijst van alle features is juist geen goede menselijke uitleg, en goede uitleg is niet beperkt tot lineaire modellen.

**Simpel gezegd:** Waarom kwam je te laat? 'Er lag een boom op het spoor' is een goede uitleg: contrastief (anders was je op tijd), selectief (één oorzaak), sociaal (je baas begrijpt het) en abnormaal (dat gebeurt zelden). 'De trein reed, ik stond op, het regende…' is dat niet.

*Bron: Molnar ch. 3; Miller (2017)*


### molnar-ch3-06 · Interpretability (Molnar H3) *(meerdere antwoorden mogelijk)*

Which statements about evaluating explanations are correct? (Select all that apply)


- ▫️ **A.** Stability: the accuracy of the model stays the same across cross-validation folds  
  *Fout: dit gaat over de stabiliteit van modelprestaties, niet van uitleg.*
- ✅ **B.** Consistency: different models that predict similarly get similar explanations  
  *Goed: consistency vergelijkt uitleg tussen verschillende modellen voor dezelfde taak.*
- ✅ **C.** Stability: similar instances get similar explanations from the same model  
  *Goed: stability betekent dat kleine verschillen in input geen totaal andere uitleg geven.*
- ✅ **D.** Fidelity: how well the explanation approximates the prediction of the black-box model  
  *Goed: fidelity is hoe goed de uitleg de voorspelling van het model volgt.*
- ▫️ **E.** Fidelity: how accurate the black-box model is on the test set  
  *Fout: dit is de accuracy van het model, niet de fidelity van de uitleg.*
- ✅ **F.** Rashomon effect: several models with similar accuracy can rely on different features, so their explanations can differ  
  *Goed: het Rashomon-effect: meerdere even goede 'verhalen' over dezelfde data.*

**Antwoord:** B, C, D, F

**Uitleg:** Fidelity meet hoe trouw de uitleg (bijvoorbeeld een LIME-surrogaat) de black box nabootst, stability of vergelijkbare instanties een vergelijkbare uitleg krijgen, en consistency of verschillende modellen voor dezelfde taak een vergelijkbare uitleg krijgen. Het Rashomon-effect laat zien waarom consistency lastig is: even goede modellen kunnen op verschillende features steunen. Testaccuracy en stabiliteit over folds zijn eigenschappen van het model, niet van de uitleg.

**Simpel gezegd:** Vier getuigen van een ongeluk vertellen elk een ander, even geloofwaardig verhaal: dat is het Rashomon-effect. Fidelity is of een getuige klopt met wat er gebeurde, stability of hij morgen hetzelfde vertelt.

*Bron: Molnar ch. 3 / evaluation of interpretability*


### l04-sklearn-cm-01 · Confusion matrix (oriëntatie) *(rekenvraag)*

The L04 slide shows this confusion matrix (rows = Predicted, columns = Actual, as on the slide). What are the precision and recall of Class1?

|  | Actual Class1 | Actual Class2 |
|---|---|---|
| **Predicted Class1** | 183 | 141 |
| **Predicted Class2** | 13 | 663 |


- ▫️ **A.** Precision = recall = 0.846  
  *Fout: 0.846 is de accuracy over beide klassen, geen klassemaat.*
- ✅ **B.** Precision ≈ 0.565, recall ≈ 0.934  
  *Goed: rij voor precision (183/324), kolom voor recall (183/196).*
- ▫️ **C.** Precision ≈ 0.565, recall = 0.846  
  *Fout: de precision klopt, maar 0.846 is de accuracy, niet de recall.*
- ▫️ **D.** Precision ≈ 0.934, recall ≈ 0.565  
  *Fout: dit zijn precision en recall omgedraaid, de klassieke oriëntatiefout.*

**Antwoord:** B

**Uitleg:** Precision kijkt naar alles wat als Class1 werd voorspeld (de rij): 183 van 183 + 141 = 324 is goed, dus 0.565. Recall kijkt naar alle echte Class1-items (de kolom): 183 van 183 + 13 = 196 gevonden, dus 0.934. Wie de rijen en kolommen verwisselt, draait precision en recall precies om; 0.846 is de accuracy.

**Simpel gezegd:** Precision: 'als het model Class1 roept, hoe vaak klopt dat?' Recall: 'van alle echte Class1, hoeveel vond het model?' Zoek altijd eerst het woord Predicted en het woord Actual bij de assen.

**Berekening:**

- Rijen = Predicted, kolommen = Actual
- TP = 183; FP = 141 (voorspeld Class1, echt Class2); FN = 13 (echt Class1, voorspeld Class2)
- Precision = 183 / (183 + 141) = 183 / 324 ≈ **0.565**
- Recall = 183 / (183 + 13) = 183 / 196 ≈ **0.934**
- (Accuracy = (183 + 663) / 1000 = 0.846)

*Bron: L04 slide 12*


### l04-sklearn-cm-02 · Confusion matrix (oriëntatie) *(rekenvraag)*

scikit-learn's `confusion_matrix(y_true, y_pred)` puts the TRUE labels on the rows and the PREDICTED labels on the columns. For the matrix below, what is the precision of class A?

|  | Predicted A | Predicted B |
|---|---|---|
| **True A** | 50 | 10 |
| **True B** | 30 | 110 |


- ▫️ **A.** 0.50  
  *Fout: 0.50 volgt uit geen correcte formule voor deze matrix.*
- ▫️ **B.** ≈ 0.833  
  *Fout: 50/60 is de recall (de rij 'True A'), omdat de rijen hier de echte klasse zijn.*
- ▫️ **C.** 0.80  
  *Fout: 0.80 is de accuracy over alle 200 items.*
- ✅ **D.** 0.625  
  *Goed: de kolom 'Predicted A' bevat 50 goed en 30 fout, dus 50/80.*

**Antwoord:** D

**Uitleg:** In de sklearn-oriëntatie is de kolom 'Predicted A' alles wat als A werd voorspeld: 50 goed en 30 fout, dus precision = 50 / 80 = 0.625. De rij 'True A' geeft de recall: 50 / 60 ≈ 0.833. Dat is precies omgekeerd aan de L03-matrices, waar de rijen de voorspellingen waren; 0.80 is de accuracy.

**Simpel gezegd:** Draai je hoofd een kwartslag: in sklearn staan de echte antwoorden links en de gokken van het model bovenaan. Precision lees je dan van boven naar beneden.

**Berekening:**

- Rijen = True, kolommen = Predicted
- TP(A) = 50; FP(A) = 30 (echt B, voorspeld A); FN(A) = 10
- Precision = 50 / (50 + 30) = **0.625**
- (Recall = 50 / 60 ≈ 0.833; accuracy = 160 / 200 = 0.80)

*Bron: L04 slide 13 (True label on the rows); sklearn*


### l04-sklearn-cm-03 · Confusion matrix (oriëntatie) *(rekenvraag)*

A 3-class confusion matrix from scikit-learn (rows = true label, columns = predicted label). What is the recall of class B?

|  | Predicted A | Predicted B | Predicted C |
|---|---|---|---|
| **True A** | 40 | 5 | 5 |
| **True B** | 10 | 30 | 10 |
| **True C** | 0 | 10 | 40 |


- ▫️ **A.** ≈ 0.667  
  *Fout: 30/45 is de precision (de kolom), want hier staan de echte labels op de rijen.*
- ▫️ **B.** ≈ 0.733  
  *Fout: 110/150 is de accuracy over alle klassen.*
- ✅ **C.** 0.60  
  *Goed: de rij 'True B' telt 50 echte B's, waarvan 30 gevonden.*
- ▫️ **D.** 0.75  
  *Fout: 0.75 volgt uit geen correcte combinatie van cellen.*

**Antwoord:** C

**Uitleg:** Recall van B = van alle items die echt B zijn (de rij 'True B': 10 + 30 + 10 = 50), hoeveel als B voorspeld zijn: 30 / 50 = 0.60. De kolom 'Predicted B' (5 + 30 + 10 = 45) geeft de precision, 30 / 45 ≈ 0.667, en 0.733 is de accuracy (110 / 150).

**Simpel gezegd:** Recall is 'hoeveel van de echte B-dossiers heb je teruggevonden?'. In sklearn staan alle echte B-dossiers in één rij, dus tel je die rij op.

**Berekening:**

- TP(B) = 30
- Rij True B = 10 + 30 + 10 = 50 → recall = 30 / 50 = **0.60**
- (Kolom Predicted B = 45 → precision ≈ 0.667; accuracy = (40 + 30 + 40) / 150 ≈ 0.733)

*Bron: L04 slide 13; sklearn*


### l04-sklearn-cm-04 · Confusion matrix (oriëntatie) *(rekenvraag)*

A fraud model evaluated with scikit-learn gives the matrix below (rows = true label, columns = predicted label, labels ordered [fraud, legit]). What are the recall and the F1-score of the fraud class?

|  | Predicted fraud | Predicted legit |
|---|---|---|
| **True fraud** | 90 | 10 |
| **True legit** | 30 | 870 |


- ✅ **A.** Recall = 0.90, F1 ≈ 0.818  
  *Goed: recall 90/100 uit de rij, en F1 met precision 0.75 geeft 0.818.*
- ▫️ **B.** Recall = 0.96, F1 ≈ 0.96  
  *Fout: 0.96 is de accuracy (960/1000), geen maat voor de fraudeklasse.*
- ▫️ **C.** Recall = 0.90, F1 = 0.825  
  *Fout: 0.825 is het gewone gemiddelde van 0.75 en 0.90, niet het harmonische.*
- ▫️ **D.** Recall = 0.75, F1 ≈ 0.818  
  *Fout: 0.75 is de precision (kolom); recall en precision zijn omgedraaid.*

**Antwoord:** A

**Uitleg:** In sklearn-oriëntatie is de rij 'True fraud' de basis voor recall: 90 van de 100 echte fraudegevallen gevonden, dus 0.90. Precision staat in de kolom: 90 / (90 + 30) = 0.75. F1 is het harmonisch gemiddelde: 2 · 0.75 · 0.90 / 1.65 ≈ 0.818, niet het gewone gemiddelde 0.825. Optie D draait recall en precision om, en 0.96 is de accuracy.

**Simpel gezegd:** F1 werkt als een ketting: zo sterk als de zwakste schakel. Met precision 0.75 en recall 0.90 kom je daardoor net onder het gewone gemiddelde uit.

**Berekening:**

- TP = 90, FN = 10 (rij), FP = 30 (kolom)
- Recall = 90 / 100 = **0.90**; precision = 90 / 120 = 0.75
- F1 = 2 · 0.75 · 0.90 / (0.75 + 0.90) = 1.35 / 1.65 ≈ **0.818**

*Bron: L03 slide 34; L04 slide 13; sklearn*


## L05 · Preprocessing


### extra-dimensiereductie-01 · Dimensiereductie *(1 antwoord)*

Which dimensionality reduction technique finds new orthogonal axes (principal components) that maximize the variance in the data?


- ▫️ **A.** t-SNE  
  *Fout: t-SNE behoudt lokale buurten en maximaliseert geen variantie.*
- ✅ **B.** PCA (Principal Component Analysis)  
  *Goed: PCA vindt orthogonale assen die achtereenvolgens de meeste variantie vangen.*
- ▫️ **C.** Decision Trees  
  *Fout: beslisbomen zijn classificatie- of regressiemodellen.*
- ▫️ **D.** K-means  
  *Fout: k-means is een clusteralgoritme, geen dimensiereductie.*

**Antwoord:** B

**Uitleg:** PCA zoekt nieuwe, orthogonale assen (principal components) die achtereenvolgens zoveel mogelijk variantie vangen. t-SNE is een niet-lineaire methode die lokale buurten bewaart, k-means is clustering en beslisbomen zijn een classificatiemodel.

**Simpel gezegd:** PCA is als een foto van een 3D-object vanuit de hoek waarin je de meeste vorm ziet. Je verliest één dimensie, maar behoudt zoveel mogelijk van het verschil tussen de punten.

*Bron: L05 slide 54–55*


### extra-data-leakage-01 · Preprocessing *(1 antwoord)*

Why is it important to split data into training and testing sets before applying preprocessing steps like scaling or imputation?


- ▫️ **A.** To reduce the computational memory required for preprocessing.  
  *Fout: geheugen is niet de reden; het gaat om eerlijke evaluatie.*
- ▫️ **B.** Because scaling algorithms cannot handle large datasets all at once.  
  *Fout: scaling kan prima grote datasets aan.*
- ✅ **C.** To prevent data leakage from the test set into the training process, which would lead to overly optimistic performance estimates.  
  *Goed: anders lekt informatie uit de testset in de training (data leakage) en is je score te optimistisch.*
- ▫️ **D.** To ensure the test set has the exact same mean and variance as the training set.  
  *Fout: de testset hoeft niet hetzelfde gemiddelde te hebben; hij moet juist ongezien blijven.*

**Antwoord:** C

**Uitleg:** Als je scaling of imputatie op de hele dataset fit, lekt informatie uit de testset (zoals het gemiddelde) naar het trainingsproces: data leakage. Daardoor wordt je prestatieschatting te optimistisch. Fit preprocessing dus alleen op de trainset en pas die transformatie daarna toe op de testset.

**Simpel gezegd:** Het is alsof je tijdens het leren al het gemiddelde cijfer van het echte tentamen kent. Je 'oefenscore' wordt dan te mooi. Bereken het gemiddelde voor scaling dus alleen op je eigen oefenmateriaal (de trainset).

*Bron: L03 slide 20–22, L05 slide 50*


### l05-featurematrices-01 · Featurematrices *(1 antwoord)*

A term-document matrix has 50,000 columns (one per word), and each document contains on average 120 distinct words. How is this feature matrix best described?


- ✅ **A.** High-dimensional and sparse  
  *Goed: veel kolommen (hoog-dimensionaal) en bijna overal nullen (sparse).*
- ▫️ **B.** Low-dimensional and sparse  
  *Fout: 50,000 kolommen is niet laag-dimensionaal.*
- ▫️ **C.** Low-dimensional and dense  
  *Fout: 50,000 features is niet laag-dimensionaal, en de matrix is vooral leeg.*
- ▫️ **D.** High-dimensional and dense  
  *Fout: de matrix is hoog-dimensionaal maar niet dense: de meeste waarden zijn 0.*

**Antwoord:** A

**Uitleg:** Elke term is een dimensie, dus 50.000 features is hoog-dimensionaal; en omdat een document maar ongeveer 120 van die woorden bevat, is bijna elke waarde 0: een sparse matrix. Een handvol handgemaakte features (feature engineering) geeft juist laag-dimensionale, dense data.

**Simpel gezegd:** Denk aan een bingokaart met 50.000 vakjes waarvan je er per document maar 120 afstreept. Bijna alles blijft leeg: dat is sparse.

*Bron: L05 slide 7–8, 12*


### l05-tekstpreprocessing-01 · Tekstpreprocessing *(1 antwoord)*

Which option correctly shows stemming versus lemmatization of 'computers' and 'computing'?


- ▫️ **A.** Stemming: computer, compute. Lemmatization: comput, comput.  
  *Fout: hier zijn stemming en lemmatization precies omgedraaid.*
- ▫️ **B.** Stemming removes stopwords; lemmatization lowercases the text.  
  *Fout: stopwoorden verwijderen en lowercasen zijn aparte stappen.*
- ▫️ **C.** Both give 'computer' for both words.  
  *Fout: 'computing' wordt bij lemmatization 'compute', niet 'computer'.*
- ✅ **D.** Stemming: comput, comput. Lemmatization: computer, compute.  
  *Goed: stemming hakt af tot 'comput', lemmatization geeft de woordenboekvorm.*

**Antwoord:** D

**Uitleg:** Stemming hakt woorden met regels af tot een stam die geen bestaand woord hoeft te zijn (computers → comput). Lemmatization zoekt de woordenboekvorm (lemma): computers → computer, computing → compute. Stopwoorden verwijderen en lowercasing zijn aparte preprocessingstappen.

**Simpel gezegd:** Stemming is een botte schaar die gewoon het einde afknipt ('comput'). Lemmatization is een woordenboek dat het nette basiswoord teruggeeft ('compute', 'computer').

*Bron: L05 slide 17*


### l05-tekstpreprocessing-02 · Tekstpreprocessing *(meerdere antwoorden mogelijk)*

Which are standard pre-processing or feature-creation steps for text classification? (Select all that apply)


- ✅ **A.** Lowercasing  
  *Goed: lowercasing gebeurt bijna altijd.*
- ▫️ **B.** Data augmentation by flipping and cropping  
  *Fout: flippen en croppen is augmentatie voor beelden.*
- ✅ **C.** Removing stopwords (optional)  
  *Goed: stopwoorden verwijderen is een optionele stap.*
- ▫️ **D.** Piecewise Aggregate Approximation (PAA)  
  *Fout: PAA hoort bij tijdreeksen (SAX), niet bij tekst.*
- ✅ **E.** Tokenization: splitting the text into words  
  *Goed: tokenization is altijd de eerste stap.*
- ✅ **F.** Adding bigrams such as 'not good' as extra features  
  *Goed: bigrams als 'not good' zijn extra frasefeatures.*

**Antwoord:** A, C, E, F

**Uitleg:** Volgens de slides: tokenizen, (bijna altijd) lowercasen, optioneel stopwoorden verwijderen en stemmen of lemmatiseren, en eventueel frasen (n-grams) toevoegen; daarna term-gewichten zoals tf-idf berekenen. Bigrams vangen betekenis zoals 'not good', maar zijn sparser en vragen meer data. Flippen en croppen is beeldaugmentatie en PAA hoort bij tijdreeksen (SAX).

**Simpel gezegd:** Tekst klaarmaken is als groenten snijden: eerst in stukjes (tokens), alles even groot (lowercase), de schillen weg (stopwoorden), en soms twee stukjes samen laten (bigrams zoals 'not good').

*Bron: L05 slide 14–18*


### l05-tf-idf-01 · TF-IDF *(rekenvraag)*

A collection has 10,000 documents. The term 'refund' appears in 100 of them. In document d, 'refund' occurs 10 times. Using tf = 1 + log₁₀(count) and idf = log₁₀(N / df), what is the tf-idf of 'refund' in d?


- ✅ **A.** 4  
  *Goed: tf = 2 en idf = 2, dus tf-idf = 4.*
- ▫️ **B.** 20  
  *Fout: 20 = ruwe telling 10 × idf 2; je moet de log-tf gebruiken.*
- ▫️ **C.** 1,000  
  *Fout: 1,000 = 10 × 100 gebruikt geen logaritmes.*
- ▫️ **D.** 2  
  *Fout: 2 is alleen de idf (of alleen de tf).*

**Antwoord:** A

**Uitleg:** De log-tf zorgt ervoor dat 10 keer voorkomen niet 10 keer zo belangrijk is als 1 keer, en idf beloont zeldzame termen: hoe minder documenten de term bevatten, hoe hoger het gewicht. Wie de ruwe telling (10) met idf vermenigvuldigt komt op 20, precies wat de log-frequentie wil voorkomen; 2 is alleen de idf.

**Simpel gezegd:** Een woord als 'refund' dat in weinig documenten staat is een goede zoekterm (hoge idf). Dat het 10 keer in jouw document staat telt mee, maar via de log: 10 keer is niet 10 keer zo belangrijk.

**Berekening:**

- idf = log₁₀(10,000 / 100) = log₁₀(100) = 2
- tf = 1 + log₁₀(10) = 1 + 1 = 2
- tf-idf = 2 · 2 = **4**

*Bron: L05 slide 19–22*


### l05-tf-idf-02 · TF-IDF *(rekenvraag)*

In a collection of 1,000 documents, document d contains 'the' 20 times (the word appears in all 1,000 documents) and 'blockchain' 2 times (it appears in 10 documents). Which tf-idf values are correct?


- ✅ **A.** tf-idf(the) = 0 and tf-idf(blockchain) ≈ 2.60  
  *Goed: 'the' heeft idf 0, en 'blockchain' ≈ 1.301 × 2 ≈ 2.60.*
- ▫️ **B.** tf-idf(the) = 0 and tf-idf(blockchain) = 4  
  *Fout: 4 gebruikt de ruwe telling 2 in plaats van de log-tf 1.301.*
- ▫️ **C.** tf-idf(the) = 20 and tf-idf(blockchain) = 2  
  *Fout: ruwe tellingen zijn geen tf-idf-waarden.*
- ▫️ **D.** tf-idf(the) ≈ 2.30 and tf-idf(blockchain) ≈ 1.30  
  *Fout: hier is alleen de tf berekend, zonder idf.*

**Antwoord:** A

**Uitleg:** Een term die in elk document staat heeft idf = log₁₀(1) = 0 en dus tf-idf 0: hij helpt niet om documenten te onderscheiden, ook al komt hij 20 keer voor. Zeldzame termen krijgen juist een hoog gewicht. Optie D vergeet de idf, en optie B vermenigvuldigt de ruwe telling (2) met de idf in plaats van de log-tf.

**Simpel gezegd:** 'the' staat in elke krant, dus het helpt je niet om een artikel te vinden (gewicht 0). 'blockchain' staat in weinig artikelen, dus als het erin staat, zegt het veel.

**Berekening:**

- the: idf = log₁₀(1000 / 1000) = 0 → tf-idf = **0**
- blockchain: idf = log₁₀(1000 / 10) = 2; tf = 1 + log₁₀(2) ≈ 1.301
- tf-idf ≈ 1.301 · 2 ≈ **2.60**

*Bron: L05 slide 19–22*


### l05-cnns-01 · CNN's *(rekenvraag)*

A convolutional layer outputs the 4×4 feature map below. What is the result of 2×2 max pooling with stride 2?

| | | | |
|---|---|---|---|
| 1 | 3 | 2 | 0 |
| 4 | 2 | 1 | 1 |
| 0 | 1 | 5 | 2 |
| 2 | 2 | 3 | 4 |


- ✅ **A.** [[4, 2], [2, 5]]  
  *Goed: het maximum per 2×2-blok is 4, 2, 2 en 5.*
- ▫️ **B.** [[4, 3], [2, 5]]  
  *Fout: rechtsboven is max(2, 0, 1, 1) = 2, niet 3.*
- ▫️ **C.** [[1, 0], [0, 2]]  
  *Fout: dit zijn de minima per blok (min pooling).*
- ▫️ **D.** [[2.5, 1], [1.25, 3.5]]  
  *Fout: dit zijn de gemiddelden per blok (average pooling).*

**Antwoord:** A

**Uitleg:** Max pooling neemt per 2×2-blok de grootste waarde en halveert zo de breedte en hoogte van de feature map; dat maakt het netwerk kleiner en robuuster voor kleine verschuivingen. Daarvoor schuiven convolutielagen kleine filters (kernels) als sliding window over de pixels; een CNN leert die filters zelf, van simpele patronen (randen) naar complexe (vormen, objecten). Optie D is average pooling en C is min pooling.

**Simpel gezegd:** Max pooling is een samenvatting per buurt: van elk blok van vier pixels onthoud je alleen de sterkste. De kaart wordt kleiner, maar de belangrijkste signalen blijven over.

**Berekening:**

- Linksboven [1, 3, 4, 2] → 4
- Rechtsboven [2, 0, 1, 1] → 2
- Linksonder [0, 1, 2, 2] → 2
- Rechtsonder [5, 2, 3, 4] → 5
- Resultaat **[[4, 2], [2, 5]]**

*Bron: L05 slide 28–30*


### l05-beeldpreprocessing-01 · Beeldpreprocessing *(meerdere antwoorden mogelijk)*

Which statements about image preprocessing are correct? (Select all that apply)


- ▫️ **A.** Adversarial examples are the standard way to enlarge the training set.  
  *Fout: adversarial examples zijn bedoeld om te testen, niet om data aan te vullen.*
- ✅ **B.** Adversarial examples add (almost) invisible noise to an image to investigate how robust a model is.  
  *Goed: adversarial examples testen de robuustheid met bijna onzichtbare ruis.*
- ▫️ **C.** You should also augment the test set, to increase the test score.  
  *Fout: augmentatie hoort alleen bij de training; de testset blijft ongewijzigd.*
- ✅ **D.** The one-pixel attack shows that changing a single pixel can fool a deep neural network.  
  *Goed: de one-pixel attack laat zien hoe kwetsbaar netwerken kunnen zijn.*
- ✅ **E.** Data augmentation makes the classifier more robust and increases the amount of training data.  
  *Goed: augmentatie maakt het model robuuster en geeft meer trainingsdata.*
- ✅ **F.** Flipping, slight rotation, random cropping and changing hue or contrast are forms of data augmentation.  
  *Goed: dit zijn standaardvormen van data augmentation.*

**Antwoord:** B, D, E, F

**Uitleg:** Augmentatie voegt kunstmatige variatie toe aan de trainingsdata (een schaap blijft een schaap, ook gespiegeld, gekanteld of donkerder), zodat het model robuuster wordt en meer data heeft. Adversarial examples en de one-pixel attack zijn bedoeld om de robuustheid van een model te testen: een minieme verandering kan de voorspelling volledig omgooien. De testset augmenteren om de score op te krikken is valsspelen.

**Simpel gezegd:** Augmentatie is een kind dat schapen leert herkennen op gespiegelde, donkere en scheve foto's. Een adversarial example is een strikvraag: één pixel veranderd en het netwerk zegt opeens 'struisvogel'.

*Bron: L05 slide 31–33*


### l05-tijdreeksen-01 · Tijdreeksen *(rekenvraag)*

A sensor time series has 100 measurements. You use a sliding window of size 10 with step size 5 and compute the mean, min and max per window. How many windows (rows of features) do you get?


- ▫️ **A.** 20  
  *Fout: 100/5 = 20 vergeet dat het laatste venster volledig moet passen.*
- ▫️ **B.** 91  
  *Fout: 91 vensters krijg je bij stapgrootte 1.*
- ✅ **C.** 19  
  *Goed: (100 − 10)/5 + 1 = 19 vensters.*
- ▫️ **D.** 10  
  *Fout: 10 vensters krijg je alleen zonder overlap (stap 10).*

**Antwoord:** C

**Uitleg:** Een sliding window loopt met overlap over de reeks (stapgrootte kleiner dan venstergrootte) en berekent per venster features zoals mean, median, min en max. Het laatste venster moet nog volledig binnen de reeks passen, daarom tel je (n − w)/s + 1 vensters en niet n/s = 20. 10 zou gelden zonder overlap en 91 bij stapgrootte 1.

**Simpel gezegd:** Schuif een raampje van 10 meetpunten steeds 5 stappen op over een lint van 100. Het raam start op 0, 5, 10, … tot 90; daarna past het niet meer. Tel de startposities: 19.

**Berekening:**

- (100 − 10) / 5 = 18
- 18 + 1 = **19** vensters (start op 0, 5, 10, …, 90)

*Bron: L05 slide 40–41*


### l05-tijdreeksen-sax-01 · Tijdreeksen: SAX *(rekenvraag)*

Apply SAX to the time series [1, 3, 2, 4, 6, 8, 7, 5] with 4 PAA segments and these simplified breakpoints: a if value < 2.5, b if 2.5 ≤ value < 4.5, c if 4.5 ≤ value < 6.5, d if value ≥ 6.5. What is the SAX string?


- ▫️ **A.** abcd  
  *Fout: 'abcd' sorteert de letters; de volgorde in de tijd moet behouden blijven.*
- ▫️ **B.** bbdc  
  *Fout: het eerste segmentgemiddelde is 2, en dat is 'a', niet 'b'.*
- ✅ **C.** abdc  
  *Goed: PAA = [2, 3, 7, 6] en dat wordt a, b, d, c.*
- ▫️ **D.** aacd  
  *Fout: 'aacd' gebruikt losse meetpunten in plaats van segmentgemiddelden.*

**Antwoord:** C

**Uitleg:** SAX (Symbolic Aggregate approXimation) zet een tijdreeks in twee stappen om naar een string: eerst Piecewise Aggregate Approximation (het gemiddelde per segment), daarna wordt elk segmentgemiddelde via breakpoints een letter. In echte SAX wordt de reeks eerst z-genormaliseerd en liggen de breakpoints onder een normale verdeling; hier zijn ze vereenvoudigd. 'aacd' krijg je als je losse meetpunten gebruikt in plaats van gemiddelden.

**Simpel gezegd:** SAX is een tijdreeks omzetten in een 'sms'-je: eerst elk stuk middelen (PAA), dan elk gemiddelde een letter geven (laag = a, hoog = d). Een hartslag wordt zo bijvoorbeeld 'abdc'.

**Berekening:**

- PAA: (1+3)/2 = 2, (2+4)/2 = 3, (6+8)/2 = 7, (7+5)/2 = 6 → [2, 3, 7, 6]
- Letters: 2 → a, 3 → b, 7 → d, 6 → c
- SAX-string: **abdc**

*Bron: L05 slide 44*


### l05-tijdreeksen-02 · Tijdreeksen *(1 antwoord)*

What are shapelets in time-series analysis?


- ✅ **A.** Short, informative subsequences of a time series that are characteristic for a class and can be used to classify or transform series  
  *Goed: shapelets zijn korte, typerende stukjes van een tijdreeks.*
- ▫️ **B.** The letters produced by SAX  
  *Fout: letters zijn de output van SAX.*
- ▫️ **C.** The principal components of a time series  
  *Fout: principal components komen uit PCA.*
- ▫️ **D.** Windows of fixed size that always overlap by 50%  
  *Fout: dat beschrijft een sliding window.*

**Antwoord:** A

**Uitleg:** Shapelets zijn korte stukjes (subsequences) van een tijdreeks die typerend zijn voor een klasse, bijvoorbeeld een specifieke piekvorm bij een defecte machine. Met de juiste shapelets kun je reeksen classificeren of transformeren voor verdere analyse, maar ze vinden kost veel rekentijd. SAX-letters en sliding windows zijn andere technieken.

**Simpel gezegd:** Een arts herkent een hartprobleem aan één typisch piekje in het ECG, niet aan de hele meting. Dat piekje is een shapelet.

*Bron: L05 slide 42–43*


### l05-tijdreeksen-03 · Tijdreeksen *(1 antwoord)*

Why are recurrent neural networks (RNNs, LSTMs) well suited for time-series data?


- ✅ **A.** They keep a hidden state that is passed from one time step to the next, so earlier measurements influence later outputs; LSTMs are designed to remember longer-term dependencies.  
  *Goed: een RNN geeft een verborgen toestand door; een LSTM onthoudt langer.*
- ▫️ **B.** They convert the time series into a string of letters.  
  *Fout: een tijdreeks naar letters omzetten is SAX.*
- ▫️ **C.** They have no cycles, so every time step is processed fully independently.  
  *Fout: een RNN heeft juist een terugkoppeling (cyclus) over de tijd.*
- ▫️ **D.** They slide convolution kernels over pixels, just like a CNN.  
  *Fout: kernels over pixels is een CNN.*

**Antwoord:** A

**Uitleg:** Een RNN verwerkt de reeks stap voor stap en geeft een verborgen toestand (geheugen) door naar de volgende stap; die terugkoppeling is precies het verschil met een feedforward-netwerk. LSTM-cellen hebben gates waarmee ze informatie langer kunnen onthouden. Een string van letters maken is SAX, en kernels over pixels is een CNN.

**Simpel gezegd:** Een RNN leest een zin zoals jij: woord voor woord, met in je hoofd wat er al gezegd is. Een LSTM is iemand met een goed notitieblok die ook onthoudt wat drie zinnen geleden stond.

*Bron: L05 slide 45*


### l05-feature-normalisatie-01 · Feature normalisatie *(rekenvraag)*

The feature 'age' has min 20, max 70, mean 40 and standard deviation 10 in the training set. For a customer aged 60, what are the min-max scaled value and the standardized (z-score) value?


- ▫️ **A.** scaled = 0.4, standardized = 2.0  
  *Fout: (60 − 40)/50 mengt het gemiddelde met het bereik.*
- ✅ **B.** scaled = 0.8, standardized = 2.0  
  *Goed: (60 − 20)/50 = 0.8 en (60 − 40)/10 = 2.0.*
- ▫️ **C.** scaled = 0.8, standardized = 4.0  
  *Fout: (60 − 20)/10 trekt het minimum af in plaats van het gemiddelde.*
- ▫️ **D.** scaled ≈ 0.86, standardized = 2.0  
  *Fout: 60/70 deelt door het maximum in plaats van door (max − min).*

**Antwoord:** B

**Uitleg:** Scaling (min-max) zet een feature lineair om naar [0, 1] met (x − min)/(max − min); standardization zet hem om naar gemiddelde 0 en standaarddeviatie 1 met (x − μ)/σ. Dat is nodig omdat features met grote getallen (vierkante meters) anders features met kleine getallen (aantal badkamers) overschaduwen, bijvoorbeeld bij afstanden in kNN. Optie D deelt door max in plaats van (max − min), en optie C trekt het minimum af in plaats van het gemiddelde.

**Simpel gezegd:** Scaling = 'hoeveel procent van de weg tussen jongste en oudste klant zit je?' (80%). Standardization = 'hoeveel standaarddeviaties zit je boven het gemiddelde?' (2).

**Berekening:**

- Scaled = (60 − 20) / (70 − 20) = 40 / 50 = **0.8**
- Standardized = (60 − 40) / 10 = **2.0**

*Bron: L05 slide 49–50, L01 slide 40*


### l05-dimensiereductie-01 · Dimensiereductie *(1 antwoord)*

Which dimensionality reduction technique is supervised: it uses the class labels and looks for directions that maximise the separation between classes?


- ▫️ **A.** PCA  
  *Fout: PCA gebruikt geen labels en maximaliseert variantie.*
- ✅ **B.** LDA (Linear Discriminant Analysis)  
  *Goed: LDA gebruikt labels om de klassen maximaal te scheiden.*
- ▫️ **C.** Autoencoder  
  *Fout: een autoencoder leert zonder labels via reconstructie.*
- ▫️ **D.** UMAP  
  *Fout: UMAP is unsupervised, net als t-SNE.*
- ▫️ **E.** t-SNE  
  *Fout: t-SNE is unsupervised en bedoeld voor visualisatie.*

**Antwoord:** B

**Uitleg:** LDA lijkt op PCA, maar zoekt niet de richtingen met de meeste variantie: het gebruikt de labels om de klassen zo goed mogelijk te scheiden, en is dus supervised. PCA, t-SNE, UMAP en autoencoders gebruiken geen labels. t-SNE en UMAP houden vergelijkbare instanties dicht bij elkaar (vooral voor 2D-visualisatie, UMAP schaalt beter), en een autoencoder comprimeert via een bottleneck-laag.

**Simpel gezegd:** PCA zoekt de richting waarin de data het meest uitwaaiert; LDA zoekt de richting waarin de groepen het best uit elkaar liggen. Alleen LDA weet welk punt bij welke groep hoort.

*Bron: L05 slide 55–58*


### l04-dimensiereductie-01 · Dimensiereductie *(meerdere antwoorden mogelijk)*

Which of the following are feature projection / transformation methods (they create new features), as opposed to feature selection? (Select all that apply)


- ▫️ **A.** Selecting the top-k features by mutual information  
  *Fout: top-k op mutual information is selectie: je houdt bestaande features.*
- ✅ **B.** PCA  
  *Goed: PCA maakt nieuwe assen als combinatie van features.*
- ▫️ **C.** Selecting features with a chi-square test  
  *Fout: chi-square-selectie houdt bestaande features over.*
- ✅ **D.** LDA  
  *Goed: LDA projecteert op nieuwe assen die klassen scheiden.*
- ✅ **E.** Non-negative matrix factorization (NMF)  
  *Goed: NMF ontbindt de matrix in nieuwe, niet-negatieve componenten.*
- ✅ **F.** Autoencoder  
  *Goed: de bottleneck-laag van een autoencoder is een nieuwe representatie.*

**Antwoord:** B, D, E, F

**Uitleg:** Bij feature selection hou je een deel van de originele features over (top-k op mutual information of chi-square, of op frequentie). Bij projectie of transformatie maak je nieuwe features als combinaties van de oude: PCA, NMF, LDA, t-SNE/UMAP en de bottleneck van een autoencoder. Redenen voor dimensiereductie: minder rekencomplexiteit, minder overfitting en visualisatie in 2D of 3D.

**Simpel gezegd:** Selectie is een team kiezen uit bestaande spelers; projectie is nieuwe 'superspelers' samenstellen uit stukjes van alle spelers. PCA, NMF, LDA en autoencoders maken superspelers.

*Bron: L04 slide 18, L05 slide 52–58*


### l05-feature-selection-01 · Feature selection *(1 antwoord)*

For text features, the lecture suggests selecting features by frequency: 'not the most frequent, not the long tail'. Why?


- ▫️ **A.** Because rare words always carry the class label  
  *Fout: zeldzame woorden komen te weinig voor om er betrouwbaar van te leren.*
- ✅ **B.** The most frequent words are mostly function words (stopwords) that do not discriminate between classes, and the long tail of very rare words (Zipf's law) is too sparse to learn from; the informative terms are in between  
  *Goed: frequente woorden zijn vaak stopwoorden, en de lange staart is te sparse; het middengebied is informatief.*
- ▫️ **C.** Because the long tail contains the stopwords  
  *Fout: stopwoorden zijn juist de allerfrequentste woorden, niet de zeldzame.*
- ▫️ **D.** Because the most frequent words are always spelling errors  
  *Fout: frequente woorden zijn juist functiewoorden zoals 'the' en 'and', geen spelfouten.*

**Antwoord:** B

**Uitleg:** Woordfrequenties volgen de wet van Zipf: een paar woorden komen extreem vaak voor ('the', 'of'), en een lange staart van woorden komt maar één of twee keer voor. De hele frequente woorden zeggen weinig over de klasse, en de zeldzame zijn te sparse om van te leren. Alternatieven uit de slides zijn selectie op mutual information of chi-square tussen feature en klasse.

**Simpel gezegd:** In de supermarkt zegt 'heeft melk gekocht' weinig over een klant (iedereen doet dat), en 'heeft saffraanzout gekocht' komt te weinig voor. 'Koopt biologisch' zit ertussen en zegt het meest.

*Bron: L05 slide 53–54*


### l04-dimensiereductie-02 · Dimensiereductie *(1 antwoord)*

Which statement about the dimensionality reduction methods NMF and UMAP is correct?


- ▫️ **A.** NMF and UMAP are both feature-selection methods that keep a subset of the original columns  
  *Fout: beide maken nieuwe features (projectie) in plaats van kolommen te selecteren.*
- ✅ **B.** NMF factorises the (non-negative) data matrix into non-negative components, a matrix-transformation method; UMAP is similar to t-SNE but scales better to large datasets  
  *Goed: NMF is een matrixtransformatie met niet-negatieve componenten, en UMAP is een schaalbaardere variant van het t-SNE-idee.*
- ▫️ **C.** UMAP maximises the variance along orthogonal axes, just like PCA  
  *Fout: variantie maximaliseren langs orthogonale assen is PCA.*
- ▫️ **D.** NMF requires class labels, just like LDA  
  *Fout: NMF is unsupervised; alleen LDA gebruikt labels.*

**Antwoord:** B

**Uitleg:** NMF (Non-negative Matrix Factorization) ontbindt een matrix met alleen niet-negatieve waarden (zoals een term-documentmatrix) in niet-negatieve componenten; het is een matrixtransformatie, net als PCA en autoencoders. UMAP doet hetzelfde als t-SNE (vergelijkbare punten dicht bij elkaar houden), maar schaalt beter naar grote datasets.

**Simpel gezegd:** NMF ontleedt documenten in 'ingrediënten' (onderwerpen) die je alleen kunt optellen, nooit aftrekken. UMAP tekent net als t-SNE een kaart waar gelijksoortige klanten bij elkaar staan, maar dan ook voor een miljoen klanten.

*Bron: L04 slide 18, L05 slide 54–56*


### l05-tekstclassificatie-01 · Tekstclassificatie *(1 antwoord)*

A tf-idf term-document matrix is sparse and high-dimensional. Which classifiers does the lecture name as suitable for such data?


- ▫️ **A.** Linear regression and PCA  
  *Fout: lineaire regressie voorspelt getallen, en PCA is dimensiereductie.*
- ▫️ **B.** Only kNN with Euclidean distance on raw counts  
  *Fout: de slide noemt kNN niet; afstanden op ruwe tellingen werken slecht in duizenden dimensies.*
- ✅ **C.** (Linear) SVM and Random Forests  
  *Goed: deze twee staan op de slide als geschikte classifiers voor sparse, hoog-dimensionale data.*
- ▫️ **D.** SAX and shapelets  
  *Fout: SAX en shapelets zijn technieken voor tijdreeksen.*

**Antwoord:** C

**Uitleg:** De slides zeggen dat je op de term-documentmatrix elke techniek kunt gebruiken die geschikt is voor sparse, hoog-dimensionale data, met als voorbeelden een (lineaire) SVM en Random Forests. Lineaire regressie is geen classifier en PCA geen classificatiemethode; SAX en shapelets horen bij tijdreeksen.

**Simpel gezegd:** Een lineaire SVM vindt makkelijk een scheidend vlak in een ruimte met 50.000 woorden, omdat er in zoveel dimensies bijna altijd ruimte voor zo'n vlak is.

*Bron: L05 slide 23*


### l05-cnns-02 · CNN's *(1 antwoord)*

The feature visualisation of a CNN trained on ImageNet shows low-level, mid-level and high-level features followed by a trainable classifier. What is the pattern?


- ▫️ **A.** The filters are hand-engineered by the data scientist and never learned  
  *Fout: een CNN leert juist zijn eigen filters; dat is het grote verschil met klassieke methoden.*
- ✅ **B.** Early layers detect simple patterns such as edges and colour blobs, middle layers combine them into textures and parts, and later layers respond to complex object parts; the classifier uses these high-level features  
  *Goed: van randen, via texturen en delen, naar objectdelen, en dan de classifier.*
- ▫️ **C.** Early layers detect whole objects and later layers detect edges  
  *Fout: de volgorde is omgekeerd; eerst eenvoudige patronen, daarna complexe.*
- ▫️ **D.** All layers learn exactly the same filters  
  *Fout: elke laag leert andere, steeds complexere filters.*

**Antwoord:** B

**Uitleg:** Een CNN bouwt een hiërarchie op: lage lagen leren randen en kleurvlakken, middelste lagen combineren die tot texturen en vormen, en hoge lagen herkennen objectdelen zoals wielen of ogen. Pooling verkleint tussendoor de feature maps. Een CNN leert die filters zelf, terwijl ze vroeger met de hand werden ontworpen.

**Simpel gezegd:** Een kind leert eerst lijnen en rondjes tekenen, dan ogen en wielen, en daarna een hele auto. Een CNN leert in dezelfde volgorde: laag na laag complexer.

*Bron: L05 slide 28–30*


### l05-tijdreeksen-04 · Tijdreeksen *(1 antwoord)*

Which gates does an LSTM cell use to control its cell state, as shown in the lecture?


- ▫️ **A.** An AND gate and an XOR gate  
  *Fout: logische poorten zoals AND en XOR zijn geen onderdeel van een LSTM.*
- ▫️ **B.** A max-pooling gate and a convolution gate  
  *Fout: pooling en convolutie horen bij CNN's.*
- ▫️ **C.** A softmax gate only  
  *Fout: softmax is een outputfunctie, geen gate van een LSTM.*
- ✅ **D.** A forget gate, an input gate and an output gate  
  *Goed: forget, input en output gate staan op de slide rond de cell state.*

**Antwoord:** D

**Uitleg:** Een LSTM-cel heeft een cell state (lange-termijngeheugen) en drie gates: de forget gate bepaalt wat vergeten wordt, de input gate wat er nieuw wordt opgeslagen, en de output gate wat er als werkgeheugen naar de volgende stap gaat. Zo kan een LSTM informatie veel langer onthouden dan een gewone RNN.

**Simpel gezegd:** Een LSTM is een student met een schrift: de forget gate gumt oude aantekeningen uit, de input gate schrijft iets nieuws op, en de output gate bepaalt wat hij hardop zegt.

*Bron: L05 slide 45*


## L06–L07 · Process Modelling & Process Mining


### extra-petri-nets-01 · Petri nets *(1 antwoord)*

In a Petri net diagram, when is a transition enabled to fire?


- ▫️ **A.** When at least one of its input places contains a token.  
  *Fout: alle input-places moeten een token hebben, niet maar één.*
- ▫️ **B.** When all of its output places are empty.  
  *Fout: de output-places mogen gewoon al tokens bevatten.*
- ✅ **C.** When each of its input places contains at least one token.  
  *Goed: een transitie is enabled als elke input-place minstens één token heeft.*
- ▫️ **D.** Whenever the process reaches its final state.  
  *Fout: enabling hangt af van de huidige marking, niet van een eindtoestand.*

**Antwoord:** C

**Uitleg:** Een transitie is enabled als élk van haar input-places minstens één token bevat. Een token in maar één van de inputs is niet genoeg (de valkuil bij een AND-join), en de output-places hoeven niet leeg te zijn.

**Simpel gezegd:** Een taart bakken kan pas als je eieren én bloem én suiker hebt (elke input-place een token). Heb je alleen eieren, dan gebeurt er niets. Na het bakken zijn de ingrediënten op en staat er een taart (output).

**Berekening:**

- Regel: transitie t is enabled ⇔ elke input-place van t bevat ≥ 1 token
- Vuren: haal 1 token uit elke input-place en leg 1 token in elke output-place

*Bron: L06 slide 34–35*


### extra-process-mining-01 · Process mining *(1 antwoord)*

Which of the following is NOT one of the three main types of process mining?


- ✅ **A.** Process Automation  
  *Goed: process automation (zoals RPA) is geen type process mining.*
- ▫️ **B.** Process Discovery  
  *Fout: discovery is een van de drie typen (model maken uit de log).*
- ▫️ **C.** Process Enhancement  
  *Fout: enhancement is een van de drie typen (model verrijken met log-info).*
- ▫️ **D.** Conformance Checking  
  *Fout: conformance checking is een van de drie typen (model vs. log).*

**Antwoord:** A

**Uitleg:** De drie typen process mining zijn discovery (model uit de log afleiden), conformance checking (model en log vergelijken) en enhancement (het model verrijken met informatie uit de log). Process automation (zoals RPA) is geen type process mining.

**Simpel gezegd:** Ezelsbruggetje D-C-E: Discovery (tekenen hoe het gaat), Conformance (controleren of het gaat zoals gepland), Enhancement (verbeteren met extra info zoals wachttijden). Automatiseren is een ander vak.

*Bron: L06 slide 21*


### extra-conformance-checking-01 · Process mining *(1 antwoord)*

What is the primary goal of Conformance Checking in process mining?


- ▫️ **A.** To predict the remaining time of an ongoing process instance.  
  *Fout: resttijd voorspellen is operational support / enhancement.*
- ▫️ **B.** To optimize resource allocation in a business process.  
  *Fout: resourceoptimalisatie hoort bij enhancement en procesverbetering.*
- ✅ **C.** To compare an existing process model with an event log of the same process to check if reality conforms to the model.  
  *Goed: conformance checking vergelijkt het model met de echte log om afwijkingen te vinden.*
- ▫️ **D.** To automatically generate a process model from raw event log data.  
  *Fout: een model genereren uit de log is process discovery.*

**Antwoord:** C

**Uitleg:** Bij conformance checking vergelijk je een bestaand procesmodel met de event log van hetzelfde proces om te zien waar de werkelijkheid afwijkt (bijvoorbeeld via replay). Een model genereren uit de log is discovery; resttijd voorspellen of resources optimaliseren valt onder enhancement en operational support.

**Simpel gezegd:** Het protocol zegt 'eerst betalen, dan leveren'. Conformance checking kijkt in de log of het magazijn ooit levert vóór de betaling binnen is. Het is een audit: klopt de praktijk met het boekje?

*Bron: L06 slide 21, L07 slide 25–26*


### l06-bedrijfsprocessen-01 · Bedrijfsprocessen *(1 antwoord)*

A company's recruitment and payroll process is which type of business process?


- ▫️ **A.** Operational process  
  *Fout: operationele processen vormen de kernwaardestroom, zoals productie en verkoop.*
- ▫️ **B.** Management process  
  *Fout: managementprocessen sturen het geheel, zoals strategie en governance.*
- ✅ **C.** Supporting process  
  *Goed: recruitment en salarisadministratie ondersteunen de kern; supporting.*
- ▫️ **D.** Production process  
  *Fout: 'production process' is geen van de drie typen uit de slides.*

**Antwoord:** C

**Uitleg:** Supporting processes ondersteunen de kernactiviteiten, zoals HR, recruitment, accounting, klantenservice en ICT-support. Operational processes vormen de primaire waardestroom (inkoop, productie, marketing en verkoop), en management processes sturen het geheel (corporate governance, strategie).

**Simpel gezegd:** In een bakkerij is brood bakken en verkopen operationeel, de boekhouding en het aannemen van personeel ondersteunend, en beslissen of je een tweede filiaal opent management.

*Bron: L06 slide 5*


### l06-procesmodellen-01 · Procesmodellen *(1 antwoord)*

A consultant draws a process model of how invoices SHOULD be handled under new compliance rules, before the change is implemented. Which function of a process model is this?


- ✅ **A.** Prescriptive  
  *Goed: een model van hoe het zou móeten is prescriptief.*
- ▫️ **B.** Conformance checking  
  *Fout: conformance checking is een process-miningtaak, geen modelfunctie.*
- ▫️ **C.** Explanatory  
  *Fout: explanatory legt uit waarom het proces zo is ingericht.*
- ▫️ **D.** Descriptive  
  *Fout: descriptief beschrijft wat er nú gebeurt.*

**Antwoord:** A

**Uitleg:** Een prescriptief model schrijft voor wat er zou móeten gebeuren. Een descriptief model beschrijft wat er werkelijk gebeurt (bijvoorbeeld ontdekt met process mining), en een explanatory model legt uit waarom het proces zo is ontworpen. Conformance checking is een process-miningtaak, geen functie van een model.

**Simpel gezegd:** Descriptief = een foto van hoe het gaat, prescriptief = een recept van hoe het moet, explanatory = de uitleg waarom het recept zo is.

*Bron: L06 slide 7*


### l06-petri-nets-01 · Petri nets *(meerdere antwoorden mogelijk)*

Which statements about the structure and behaviour of (classical) Petri nets are correct? (Select all that apply)


- ✅ **A.** Tokens can represent physical objects, information objects, or the state or condition of a process.  
  *Goed: tokens zijn objecten, informatie of een toestand/conditie.*
- ✅ **B.** Firing is atomic, and when several transitions are enabled only one fires at a time.  
  *Goed: vuren is atomair en er vuurt telkens één transitie.*
- ▫️ **C.** The total number of tokens in a net always stays the same.  
  *Fout: het aantal tokens kan veranderen bij ongelijke aantallen inputs en outputs.*
- ✅ **D.** Arcs are directed and always connect a place to a transition or a transition to a place.  
  *Goed: een Petri net is bipartiet; arcs gaan altijd place ↔ transitie.*
- ✅ **E.** A place can hold zero or more tokens.  
  *Goed: places kunnen nul of meer tokens bevatten.*
- ▫️ **F.** An arc may connect two places directly.  
  *Fout: twee places mogen nooit direct verbonden zijn.*

**Antwoord:** A, B, D, E

**Uitleg:** Een Petri net is bipartiet: arcs lopen altijd van place naar transitie of andersom, nooit place–place of transitie–transitie. Vuren is atomair en er vuurt telkens één transitie. Het aantal tokens kán veranderen als een transitie meer of minder output- dan input-places heeft, dus C is fout. Tokens stellen objecten, informatie of een toestand voor; places zijn passief (buffer, locatie, toestand) en transities actief (gebeurtenis, transformatie, transport).

**Simpel gezegd:** Zie een Petri net als een bordspel: vakjes (places) met pionnen (tokens) en actiekaarten (transities). Je kunt nooit van vakje naar vakje zonder een actiekaart te spelen.

*Bron: L06 slide 32–37, 55–58*


### l06-enabling-firing-01 · Enabling & firing *(rekenvraag)*

In the net below, p1 holds 2 tokens and p2 holds 1 token. Transition t has input places p1 and p2 and output place p3. What is the marking after t fires once, and is t still enabled?


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 150" width="100%" style="max-width:330px" role="img" aria-label="Petri net: p1 with 2 tokens and p2 with 1 token are inputs of t; p3 is its output" font-family="system-ui, sans-serif"><defs><marker id="arr1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#a1a1a6"/></marker></defs><line x1="56.4" y1="49.6" x2="148.0" y2="75.2" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr1)"/><line x1="56.4" y1="110.4" x2="148.0" y2="84.8" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr1)"/><line x1="182.0" y1="80.0" x2="273.0" y2="80.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr1)"/><circle cx="40" cy="45" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><circle cx="34" cy="45" r="4.5" fill="#f5f5f7"/><circle cx="46" cy="45" r="4.5" fill="#f5f5f7"/><text x="40" y="77" text-anchor="middle" font-size="12" fill="#a1a1a6">p1</text><circle cx="40" cy="115" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><circle cx="40" cy="115" r="5" fill="#f5f5f7"/><text x="40" y="147" text-anchor="middle" font-size="12" fill="#a1a1a6">p2</text><circle cx="290" cy="80" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="290" y="112" text-anchor="middle" font-size="12" fill="#a1a1a6">p3</text><rect x="148" y="63" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="165" y="85" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">t</text></svg>


- ▫️ **A.** [p1², p2, p3]; t can fire again, because firing does not consume tokens  
  *Fout: vuren consumeert wél tokens uit de input-places.*
- ▫️ **B.** [p1, p3]; t is still enabled, because p1 still holds a token  
  *Fout: alle input-places moeten een token hebben, en p2 is leeg.*
- ▫️ **C.** [p3]; all tokens are consumed  
  *Fout: er wordt maar één token per input-place verbruikt, dus p1 houdt er één.*
- ✅ **D.** [p1, p3]; t is no longer enabled, because p2 is empty  
  *Goed: p1 2→1, p2 1→0, p3 0→1; daarna is p2 leeg en t niet meer enabled.*

**Antwoord:** D

**Uitleg:** Een enabled transitie consumeert precies één token uit élke input-place en produceert één token in élke output-place. Dat p1 daarna nog een token heeft is niet genoeg: voor enabling moet elke input-place een token hebben. Daarom kan t hier maar één keer vuren.

**Simpel gezegd:** t is 'een broodje maken' met inputs brood (p1: 2 stuks) en kaas (p2: 1 plak). Na één broodje heb je nog 1 brood maar geen kaas meer, dus een tweede broodje kan niet.

**Berekening:**

- t is enabled: p1 = 2 ≥ 1 en p2 = 1 ≥ 1
- Vuren: p1 2 → 1, p2 1 → 0, p3 0 → 1 → **[p1, p3]**
- p2 is leeg → t is **niet** meer enabled

*Bron: L06 slide 34–35*


### l06-netstructuren-01 · Netstructuren *(1 antwoord)*

Which pattern do transitions A and D form in this Petri net?


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 170" width="100%" style="max-width:560px" role="img" aria-label="Petri net: p0 to A; A to p1 and p2; p1 to B to p3; p2 to C to p4; p3 and p4 to D; D to p5. One token in p0" font-family="system-ui, sans-serif"><defs><marker id="arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#a1a1a6"/></marker></defs><line x1="47.0" y1="80.0" x2="83.0" y2="80.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="117.0" y1="69.1" x2="155.7" y2="44.2" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="117.0" y1="90.9" x2="155.7" y2="115.8" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="187.0" y1="35.0" x2="253.0" y2="35.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="187.0" y1="125.0" x2="253.0" y2="125.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="287.0" y1="35.0" x2="353.0" y2="35.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="287.0" y1="125.0" x2="353.0" y2="125.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="384.8" y1="43.3" x2="433.0" y2="70.4" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="384.8" y1="116.7" x2="433.0" y2="89.6" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="467.0" y1="80.0" x2="513.0" y2="80.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><circle cx="30" cy="80" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><circle cx="30" cy="80" r="5" fill="#f5f5f7"/><text x="30" y="112" text-anchor="middle" font-size="12" fill="#a1a1a6">p0</text><circle cx="170" cy="35" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="170" y="67" text-anchor="middle" font-size="12" fill="#a1a1a6">p1</text><circle cx="170" cy="125" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="170" y="157" text-anchor="middle" font-size="12" fill="#a1a1a6">p2</text><circle cx="370" cy="35" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="370" y="67" text-anchor="middle" font-size="12" fill="#a1a1a6">p3</text><circle cx="370" cy="125" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="370" y="157" text-anchor="middle" font-size="12" fill="#a1a1a6">p4</text><circle cx="530" cy="80" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="530" y="112" text-anchor="middle" font-size="12" fill="#a1a1a6">p5</text><rect x="83" y="63" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="100" y="85" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">A</text><rect x="253" y="18" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="270" y="40" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">B</text><rect x="253" y="108" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="270" y="130" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">C</text><rect x="433" y="63" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="450" y="85" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">D</text></svg>


- ✅ **A.** A is an AND-split and D an AND-join: B and C can happen in parallel, in any order  
  *Goed: A splitst in twee parallelle takken, D wacht op beide.*
- ▫️ **B.** A is an XOR-split and D an XOR-join: either B or C happens  
  *Fout: een XOR-split is één place met meerdere uitgaande arcs; hier heeft transitie A twee output-places.*
- ▫️ **C.** A and D form an iteration (loop)  
  *Fout: er loopt geen pijl terug, dus er is geen lus.*
- ▫️ **D.** A and D form a mutual exclusion  
  *Fout: er is geen gedeelde place die maar één token doorlaat.*

**Antwoord:** A

**Uitleg:** Transitie A heeft twee output-places, dus na het vuren krijgen zowel B als C een token: dat is parallelisme (AND-split). D heeft twee input-places en kan pas vuren als B én C klaar zijn (AND-join). Bij een XOR-split heeft één place meerdere uitgaande arcs naar verschillende transities, zodat er maar één van die transities kan vuren.

**Simpel gezegd:** Na het bestellen (A) gaan de keuken (B) en de bar (C) tegelijk aan de slag. De ober (D) brengt pas alles naar tafel als eten én drinken klaar zijn: AND-split en AND-join.

**Berekening:**

- A heeft output-places p1 én p2 → na A krijgen beide een token → B en C zijn tegelijk enabled (AND-split)
- D heeft input-places p3 én p4 → D is pas enabled als B én C hebben gevuurd (AND-join)

*Bron: L06 slide 59–63*


### l06-netstructuren-02 · Netstructuren *(1 antwoord)*

In this net, place p1 has two outgoing arcs (to B and to C). What does this construct model, and how is it drawn in BPMN?


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 170" width="100%" style="max-width:560px" role="img" aria-label="Petri net: p0 to A to p1; p1 has arcs to B and to C; B and C both lead to p2; p2 to D to p3" font-family="system-ui, sans-serif"><defs><marker id="arr3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#a1a1a6"/></marker></defs><line x1="47.0" y1="80.0" x2="83.0" y2="80.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr3)"/><line x1="117.0" y1="80.0" x2="153.0" y2="80.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr3)"/><line x1="185.5" y1="73.0" x2="253.0" y2="42.6" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr3)"/><line x1="185.5" y1="87.0" x2="253.0" y2="117.3" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr3)"/><line x1="287.0" y1="42.6" x2="354.5" y2="73.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr3)"/><line x1="287.0" y1="117.3" x2="354.5" y2="87.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr3)"/><line x1="387.0" y1="80.0" x2="433.0" y2="80.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr3)"/><line x1="467.0" y1="80.0" x2="513.0" y2="80.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr3)"/><circle cx="30" cy="80" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><circle cx="30" cy="80" r="5" fill="#f5f5f7"/><text x="30" y="112" text-anchor="middle" font-size="12" fill="#a1a1a6">p0</text><circle cx="170" cy="80" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="170" y="112" text-anchor="middle" font-size="12" fill="#a1a1a6">p1</text><circle cx="370" cy="80" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="370" y="112" text-anchor="middle" font-size="12" fill="#a1a1a6">p2</text><circle cx="530" cy="80" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="530" y="112" text-anchor="middle" font-size="12" fill="#a1a1a6">p3</text><rect x="83" y="63" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="100" y="85" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">A</text><rect x="253" y="18" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="270" y="40" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">B</text><rect x="253" y="108" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="270" y="130" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">C</text><rect x="433" y="63" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="450" y="85" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">D</text></svg>


- ▫️ **A.** A choice (XOR-split); in BPMN a parallel gateway (diamond with +)  
  *Fout: de semantiek klopt, maar de parallel gateway (+) hoort bij AND, niet bij XOR.*
- ✅ **B.** A choice (XOR-split): only one of B or C fires; in BPMN an exclusive gateway (diamond with ×)  
  *Goed: B en C concurreren om één token (XOR); in BPMN een exclusive gateway (×).*
- ▫️ **C.** An iteration: B and C fire repeatedly  
  *Fout: er loopt geen pijl terug van p2 naar p1, dus geen lus.*
- ▫️ **D.** Parallelism: both B and C fire; in BPMN a parallel gateway (diamond with +)  
  *Fout: met één token in p1 kan maar één van beide vuren, dus niet parallel.*

**Antwoord:** B

**Uitleg:** Het ene token in p1 kan maar door één transitie worden geconsumeerd: B en C concurreren om hetzelfde token, dus er gebeurt precies één van beide (XOR-split); p2 met twee inkomende arcs is de XOR-join. In BPMN teken je dat met een exclusive gateway (ruit met ×); een AND-split (transitie met meerdere output-places) wordt een parallel gateway (ruit met +).

**Simpel gezegd:** Bij de kassa kies je óf pinnen (B) óf contant (C), nooit allebei. Eén token, twee deuren: dat is een XOR-keuze, in BPMN een ruit met ×.

**Berekening:**

- p1 krijgt na A één token
- B en C hebben allebei p1 als enige input → beide enabled, maar wie vuurt pakt het token → de ander is daarna niet meer enabled
- B en C leggen allebei een token in p2 → XOR-join

*Bron: L06 slide 63, L07 slide 4–6*


### l06-petri-net-eigenschappen-01 · Petri net eigenschappen *(meerdere antwoorden mogelijk)*

Consider the net with places p1, p2, p3 and transitions t1: p1 → p2, t2: p2 → p3 and t3: p3 → p1. Initially p1 holds 2 tokens. Which statements are correct? (Select all that apply)


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 220" width="100%" style="max-width:330px" role="img" aria-label="Petri net cycle p1 to t1 to p2 to t2 to p3 to t3 back to p1, with 2 tokens in p1" font-family="system-ui, sans-serif"><defs><marker id="arr4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#a1a1a6"/></marker></defs><line x1="77.0" y1="60.0" x2="148.0" y2="60.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr4)"/><line x1="182.0" y1="60.0" x2="253.0" y2="60.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr4)"/><line x1="261.6" y1="74.8" x2="239.7" y2="113.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr4)"/><line x1="213.0" y1="144.4" x2="178.0" y2="174.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr4)"/><line x1="152.0" y1="174.0" x2="117.0" y2="144.4" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr4)"/><line x1="90.3" y1="113.0" x2="68.4" y2="74.8" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr4)"/><circle cx="60" cy="60" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><circle cx="54" cy="60" r="4.5" fill="#f5f5f7"/><circle cx="66" cy="60" r="4.5" fill="#f5f5f7"/><text x="60" y="92" text-anchor="middle" font-size="12" fill="#a1a1a6">p1</text><circle cx="270" cy="60" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="270" y="92" text-anchor="middle" font-size="12" fill="#a1a1a6">p2</text><circle cx="165" cy="185" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="165" y="217" text-anchor="middle" font-size="12" fill="#a1a1a6">p3</text><rect x="148" y="43" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="165" y="65" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">t1</text><rect x="213" y="113" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="230" y="135" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">t2</text><rect x="83" y="113" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="100" y="135" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">t3</text></svg>


- ✅ **A.** The net is 2-bounded.  
  *Goed: beide tokens kunnen tegelijk in één place staan, maximaal 2.*
- ▫️ **B.** The net is a WF-net.  
  *Fout: er is geen bron-place zonder inputs en geen eind-place zonder outputs.*
- ✅ **C.** The net is deadlock-free.  
  *Goed: er is altijd minstens één transitie enabled.*
- ▫️ **D.** The net is safe.  
  *Fout: een place kan 2 tokens bevatten, dus niet 1-bounded.*
- ✅ **E.** Transition t1 is live.  
  *Goed: vanuit elke marking kan t1 weer enabled worden.*

**Antwoord:** A, C, E

**Uitleg:** Beide tokens kunnen tegelijk in dezelfde place staan, dus het net is 2-bounded maar niet safe (safe = 1-bounded). Omdat de tokens rondgaan, is er in elke bereikbare marking een transitie enabled (deadlock-free) en kun je t1 altijd opnieuw enabled maken (live). Een WF-net heeft één bron-place i zonder inputs en één eind-place o zonder outputs; deze cyclus heeft die niet.

**Simpel gezegd:** Twee speelgoedtreintjes op een rond spoor met drie stations: ze rijden eindeloos rond (deadlock-free, live), en soms staan ze samen op één station (2-bounded, niet safe).

**Berekening:**

- Bereikbare markings (aantal tokens in p1, p2, p3): (2,0,0), (1,1,0), (1,0,1), (0,2,0), (0,1,1), (0,0,2)
- Max tokens in één place = 2 → **2-bounded**, niet safe
- In elke marking is minstens één transitie enabled → **deadlock-free**
- Vanuit elke marking kan p1 weer een token krijgen → t1 is **live**

*Bron: L06 slide 71*


### l06-petri-net-eigenschappen-02 · Petri net eigenschappen *(meerdere antwoorden mogelijk)*

Consider the WF-net i → a → p → b → o, with one token in i. Which statements are correct according to the definitions in the lecture? (Select all that apply)


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 100" width="100%" style="max-width:420px" role="img" aria-label="WF-net i to a to p to b to o, one token in i" font-family="system-ui, sans-serif"><defs><marker id="arr5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#a1a1a6"/></marker></defs><line x1="47.0" y1="45.0" x2="103.0" y2="45.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr5)"/><line x1="137.0" y1="45.0" x2="193.0" y2="45.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr5)"/><line x1="227.0" y1="45.0" x2="283.0" y2="45.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr5)"/><line x1="317.0" y1="45.0" x2="373.0" y2="45.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr5)"/><circle cx="30" cy="45" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><circle cx="30" cy="45" r="5" fill="#f5f5f7"/><text x="30" y="77" text-anchor="middle" font-size="12" fill="#a1a1a6">i</text><circle cx="210" cy="45" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="210" y="77" text-anchor="middle" font-size="12" fill="#a1a1a6">p</text><circle cx="390" cy="45" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="390" y="77" text-anchor="middle" font-size="12" fill="#a1a1a6">o</text><rect x="103" y="28" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="120" y="50" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">a</text><rect x="283" y="28" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="300" y="50" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">b</text></svg>


- ▫️ **A.** Transition a is live.  
  *Fout: a kan maar één keer vuren en daarna nooit meer.*
- ✅ **B.** The net is safe.  
  *Goed: elke place bevat hooguit één token.*
- ▫️ **C.** The net is deadlock-free.  
  *Fout: in de eindmarking [o] is geen transitie meer enabled.*
- ✅ **D.** The net is sound.  
  *Goed: safe, proper completion, option to complete en geen dode transities.*

**Antwoord:** B, D

**Uitleg:** Het net is safe en sound: er staat nooit meer dan één token in een place, vanuit elke marking kun je [o] bereiken, dan is o de enige gemarkeerde place, en elke transitie kan vuren. Volgens de strikte definitie is het níet deadlock-free: in de eindmarking [o] is geen enkele transitie enabled (een dead state). En a is niet live, want na één keer vuren kan a nooit meer enabled worden.

**Simpel gezegd:** Een simpele bestelling (bestellen → leveren) eindigt netjes en zonder rommel: dat is sound. Maar aan het eind gebeurt er niets meer, dus volgens de strikte definitie is er een 'deadlock' in de eindtoestand.

**Berekening:**

- Markings: [i] → [p] → [o]
- Max 1 token per place → safe
- [o] is altijd bereikbaar, en dan de enige marking → proper completion + option to complete; a en b vuren allebei → sound
- In [o] is niets enabled → **niet** deadlock-free
- a kan na [p] nooit meer enabled worden → **niet** live

*Bron: L06 slide 53, 71; L07 slide 53*


### l07-soundness-01 · Soundness *(meerdere antwoorden mogelijk)*

Which conditions together define a sound WF-net in the lecture? (Select all that apply)


- ✅ **A.** Option to complete: from any reachable marking, it is possible to reach the output place  
  *Goed: option to complete hoort bij soundness.*
- ▫️ **B.** The net must contain at least one loop  
  *Fout: een lus is niet verplicht voor soundness.*
- ✅ **C.** No dead transitions: every transition can fire in some reachable marking  
  *Goed: geen dode transities hoort bij soundness.*
- ✅ **D.** Proper completion: if the output place is marked, it is the only marked place  
  *Goed: proper completion hoort bij soundness.*
- ▫️ **E.** Every place holds a token in the initial marking  
  *Fout: alleen de bron-place i heeft aan het begin een token.*
- ✅ **F.** Safe: places cannot hold multiple tokens at the same time  
  *Goed: safe hoort bij soundness.*

**Antwoord:** A, C, D, F

**Uitleg:** Een sound WF-net is safe, heeft proper completion (als o gemarkeerd is, is o de enige gemarkeerde place), heeft de option to complete (je kunt altijd het einde bereiken) en heeft geen dode transities. Een lus is niet verplicht, en in een WF-net begint alleen de bron-place i met een token.

**Simpel gezegd:** Een sound proces is een goed georganiseerde verhuizing: nooit twee bankstellen op één plek (safe), je komt altijd aan (option to complete), aan het eind staat er niets meer in de oude woning (proper completion), en elke klus wordt minstens één keer gedaan (geen dode transities).

**Berekening:**

- Sound WF-net = safe + proper completion + option to complete + no dead transitions
- Check per eis met de reachability graph

*Bron: L07 slide 53*


### l06-reachability-graph-01 · Reachability graph *(rekenvraag)*

For the AND-net in the figure (initial marking [p0]), how many different markings does the reachability graph contain, including the initial and the final marking?


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 170" width="100%" style="max-width:560px" role="img" aria-label="Petri net: p0 to A; A to p1 and p2; p1 to B to p3; p2 to C to p4; p3 and p4 to D; D to p5. One token in p0" font-family="system-ui, sans-serif"><defs><marker id="arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#a1a1a6"/></marker></defs><line x1="47.0" y1="80.0" x2="83.0" y2="80.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="117.0" y1="69.1" x2="155.7" y2="44.2" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="117.0" y1="90.9" x2="155.7" y2="115.8" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="187.0" y1="35.0" x2="253.0" y2="35.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="187.0" y1="125.0" x2="253.0" y2="125.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="287.0" y1="35.0" x2="353.0" y2="35.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="287.0" y1="125.0" x2="353.0" y2="125.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="384.8" y1="43.3" x2="433.0" y2="70.4" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="384.8" y1="116.7" x2="433.0" y2="89.6" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="467.0" y1="80.0" x2="513.0" y2="80.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><circle cx="30" cy="80" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><circle cx="30" cy="80" r="5" fill="#f5f5f7"/><text x="30" y="112" text-anchor="middle" font-size="12" fill="#a1a1a6">p0</text><circle cx="170" cy="35" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="170" y="67" text-anchor="middle" font-size="12" fill="#a1a1a6">p1</text><circle cx="170" cy="125" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="170" y="157" text-anchor="middle" font-size="12" fill="#a1a1a6">p2</text><circle cx="370" cy="35" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="370" y="67" text-anchor="middle" font-size="12" fill="#a1a1a6">p3</text><circle cx="370" cy="125" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="370" y="157" text-anchor="middle" font-size="12" fill="#a1a1a6">p4</text><circle cx="530" cy="80" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="530" y="112" text-anchor="middle" font-size="12" fill="#a1a1a6">p5</text><rect x="83" y="63" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="100" y="85" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">A</text><rect x="253" y="18" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="270" y="40" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">B</text><rect x="253" y="108" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="270" y="130" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">C</text><rect x="433" y="63" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="450" y="85" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">D</text></svg>


- ▫️ **A.** 5  
  *Fout: 5 telt maar één volgorde van B en C.*
- ▫️ **B.** 7  
  *Fout: er zijn geen zeven verschillende bereikbare markings.*
- ▫️ **C.** 4  
  *Fout: 4 laat beide tussenmarkings na A weg.*
- ✅ **D.** 6  
  *Goed: [p0], [p1,p2], [p2,p3], [p1,p4], [p3,p4] en [p5].*

**Antwoord:** D

**Uitleg:** Een reachability graph heeft één knoop per bereikbare marking en één pijl per transitie die vuurt. Door het parallellisme kunnen B en C in beide volgordes vuren, wat twee tussenmarkings oplevert die samenkomen in [p3, p4]. Wie maar één volgorde volgt, telt er 5.

**Simpel gezegd:** Twee vrienden (B en C) moeten elk één taak doen voordat jullie vertrekken (D). Ofwel B is eerst klaar, ofwel C: twee verschillende tussentoestanden, die samenkomen als beiden klaar zijn.

**Berekening:**

- [p0] —A→ [p1, p2]
- [p1, p2] —B→ [p2, p3] en —C→ [p1, p4]
- [p2, p3] —C→ [p3, p4] en [p1, p4] —B→ [p3, p4]
- [p3, p4] —D→ [p5]
- Markings: [p0], [p1,p2], [p2,p3], [p1,p4], [p3,p4], [p5] = **6** (met 6 pijlen)

*Bron: L06 slide 49–53*


### l06-reachability-graph-02 · Reachability graph *(rekenvraag)*

For the same AND-net (initial marking [p0]), which marking is NOT reachable?


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 170" width="100%" style="max-width:560px" role="img" aria-label="Petri net: p0 to A; A to p1 and p2; p1 to B to p3; p2 to C to p4; p3 and p4 to D; D to p5. One token in p0" font-family="system-ui, sans-serif"><defs><marker id="arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#a1a1a6"/></marker></defs><line x1="47.0" y1="80.0" x2="83.0" y2="80.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="117.0" y1="69.1" x2="155.7" y2="44.2" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="117.0" y1="90.9" x2="155.7" y2="115.8" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="187.0" y1="35.0" x2="253.0" y2="35.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="187.0" y1="125.0" x2="253.0" y2="125.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="287.0" y1="35.0" x2="353.0" y2="35.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="287.0" y1="125.0" x2="353.0" y2="125.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="384.8" y1="43.3" x2="433.0" y2="70.4" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="384.8" y1="116.7" x2="433.0" y2="89.6" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><line x1="467.0" y1="80.0" x2="513.0" y2="80.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr2)"/><circle cx="30" cy="80" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><circle cx="30" cy="80" r="5" fill="#f5f5f7"/><text x="30" y="112" text-anchor="middle" font-size="12" fill="#a1a1a6">p0</text><circle cx="170" cy="35" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="170" y="67" text-anchor="middle" font-size="12" fill="#a1a1a6">p1</text><circle cx="170" cy="125" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="170" y="157" text-anchor="middle" font-size="12" fill="#a1a1a6">p2</text><circle cx="370" cy="35" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="370" y="67" text-anchor="middle" font-size="12" fill="#a1a1a6">p3</text><circle cx="370" cy="125" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="370" y="157" text-anchor="middle" font-size="12" fill="#a1a1a6">p4</text><circle cx="530" cy="80" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="530" y="112" text-anchor="middle" font-size="12" fill="#a1a1a6">p5</text><rect x="83" y="63" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="100" y="85" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">A</text><rect x="253" y="18" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="270" y="40" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">B</text><rect x="253" y="108" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="270" y="130" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">C</text><rect x="433" y="63" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="450" y="85" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">D</text></svg>


- ▫️ **A.** [p5]  
  *Fout: [p5] is de eindmarking en is bereikbaar.*
- ▫️ **B.** [p1, p4]  
  *Fout: [p1, p4] is bereikbaar (C vuurt eerst).*
- ✅ **C.** [p1, p3]  
  *Goed: p1 en p3 liggen op dezelfde tak; die kunnen nooit tegelijk een token hebben.*
- ▫️ **D.** [p2, p3]  
  *Fout: [p2, p3] is bereikbaar (B vuurt eerst).*

**Antwoord:** C

**Uitleg:** p1 en p3 zijn twee toestanden van dezelfde tak (vóór en ná B): als B vuurt, verdwijnt het token uit p1 en verschijnt het in p3, dus ze kunnen nooit tegelijk een token hebben. De andere markings komen allemaal voor in de reachability graph.

**Simpel gezegd:** Een pakketje ligt óf nog op het sorteercentrum (p1) óf al bij de klant (p3), nooit op beide plekken tegelijk. In elke tak staat steeds precies één token.

**Berekening:**

- Bereikbaar: [p0], [p1,p2], [p2,p3], [p1,p4], [p3,p4], [p5]
- **[p1, p3]** staat er niet bij: dat zou twee tokens in de bovenste tak betekenen.

*Bron: L06 slide 49–53*


### l06-reachability-graph-03 · Reachability graph *(rekenvraag)*

Two traffic lights each have places red, green and orange, with transitions red→green, green→orange and orange→red; both start at red. A shared place x with one token is consumed by each red→green transition and produced by each orange→red transition. How many reachable markings are there with place x, and how many without it?


- ✅ **A.** 5 with x, 9 without x  
  *Goed: met x hooguit één licht niet-rood (5 markings), zonder x 3 × 3 = 9.*
- ▫️ **B.** 3 with x, 6 without x  
  *Fout: 3 en 6 komen niet uit de combinaties van twee lichten met drie kleuren.*
- ▫️ **C.** 4 with x, 9 without x  
  *Fout: met x zijn het er 5: rood/rood plus vier toestanden waarin één licht groen of oranje is.*
- ▫️ **D.** 9 with x, 9 without x  
  *Fout: met x zijn combinaties zoals groen/groen juist uitgesloten.*

**Antwoord:** A

**Uitleg:** Place x werkt als mutex: een licht kan alleen op groen als het token in x ligt, en geeft het pas terug als het weer op rood springt. Zo sluit je de gevaarlijke toestanden uit waarin beide lichten tegelijk groen of oranje zijn (mutual exclusion). Zonder x zijn de lichten onafhankelijk: 3 × 3 = 9 combinaties.

**Simpel gezegd:** Place x is de 'praatstok' op een kruispunt: alleen wie hem vasthoudt, mag op groen. Zo kunnen nooit beide richtingen tegelijk groen krijgen.

**Berekening:**

- Zonder x: 3 · 3 = **9**
- Met x: (rood, rood), (groen, rood), (oranje, rood), (rood, groen), (rood, oranje) = **5**

*Bron: L06 slide 41–48, 66–67*


### l07-bpmn-01 · BPMN *(meerdere antwoorden mogelijk)*

Which translations between BPMN and Petri nets are correct? (Select all that apply)


- ▫️ **A.** An exclusive gateway becomes a transition with several output places  
  *Fout: een transitie met meerdere output-places is een AND-split, geen XOR.*
- ✅ **B.** A BPMN activity (rounded rectangle) becomes a (labelled) transition  
  *Goed: activiteiten worden transities.*
- ✅ **C.** The start event (thin circle) corresponds to the source place i that holds the initial token  
  *Goed: het startevent hoort bij de bron-place i met het begin-token.*
- ✅ **D.** A parallel gateway (diamond with +) used as a split becomes a transition with several output places (AND-split)  
  *Goed: een AND-split is een transitie met meerdere output-places.*
- ✅ **E.** An exclusive gateway (diamond with ×) used as a split becomes a place with several outgoing arcs (XOR-split)  
  *Goed: een XOR-split is een place met meerdere uitgaande arcs.*
- ▫️ **F.** A sequence flow (solid arrow) becomes a token  
  *Fout: een sequence flow wordt een arc (met eventueel een place), geen token.*

**Antwoord:** B, C, D, E

**Uitleg:** Activiteiten zijn de actieve elementen en worden transities; de start- en eindevents horen bij de bron-place i en eind-place o van een WF-net. Een AND-gateway is een transitie die tegelijk tokens naar meerdere places stuurt, en een XOR-gateway een place waaruit maar één van meerdere transities het token kan pakken. Een sequence flow wordt een arc (eventueel met een tussenliggende place), geen token.

**Simpel gezegd:** BPMN is de 'presentatieversie' voor managers, een Petri net de 'technische tekening'. Ruit met + = alles tegelijk (AND), ruit met × = één van de opties (XOR), afgeronde rechthoek = een taak (transitie).

*Bron: L07 slide 3–7, 13*


### l07-play-in-play-out-replay-01 · Play-In / Play-Out / Replay *(1 antwoord)*

Match the terms: (1) building a process model from an event log; (2) generating example traces by 'playing' a model, for example in a simulation; (3) running the traces of a real log through a model to check conformance or add frequencies and times.


- ▫️ **A.** (1) Play-Out, (2) Play-In, (3) Replay  
  *Fout: Play-In en Play-Out zijn omgedraaid.*
- ▫️ **B.** (1) Replay, (2) Play-Out, (3) Play-In  
  *Fout: Replay en Play-In zijn omgedraaid.*
- ✅ **C.** (1) Play-In, (2) Play-Out, (3) Replay  
  *Goed: log → model is Play-In, model → gedrag is Play-Out, log op model is Replay.*
- ▫️ **D.** (1) Play-In, (2) Replay, (3) Play-Out  
  *Fout: Replay en Play-Out zijn omgedraaid.*

**Antwoord:** C

**Uitleg:** Play-In leidt een model af uit voorbeeldgedrag (process discovery), Play-Out genereert gedrag uit een model (simulatie of een workflow-engine), en Replay speelt een echte log af op een model. Replay gebruik je voor conformance checking, het repareren van modellen, het toevoegen van frequenties en tijden, en voor voorspellingen (operational support).

**Simpel gezegd:** Play-In: een recept afleiden door te kijken hoe mensen koken. Play-Out: volgens het recept zelf gaan koken. Replay: iemands kookfilmpje naast het recept leggen om te zien waar hij afwijkt.

*Bron: L07 slide 23–26*


### l07-event-logs-xes-01 · Event logs & XES *(meerdere antwoorden mogelijk)*

Which statements about event logs, XES and dotted charts are correct? (Select all that apply)


- ✅ **A.** In a dotted chart, the horizontal axis shows time, each row is a case, and the colour indicates the activity  
  *Goed: tijd horizontaal, cases verticaal, kleur per activiteit.*
- ✅ **B.** A dotted chart can show absolute or relative time  
  *Goed: een dotted chart kan absolute of relatieve tijd tonen.*
- ✅ **C.** XES (eXtensible Event Stream) is the IEEE standard format for storing event logs, supported by tools such as ProM  
  *Goed: XES is de IEEE-standaard voor event logs, ondersteund door ProM.*
- ▫️ **D.** XES is a process modelling notation, like BPMN  
  *Fout: XES is een opslagformaat voor logs, geen modelleertaal.*
- ▫️ **E.** An event log contains negative examples: behaviour that is not allowed  
  *Fout: een event log bevat alleen positieve voorbeelden.*
- ✅ **F.** Each event relates to precisely one case, and the events within a case are ordered  
  *Goed: elk event hoort bij precies één case, en binnen een case zijn events geordend.*

**Antwoord:** A, B, C, F

**Uitleg:** Een event log groepeert events per case (bijvoorbeeld één klantklacht); elk event hoort bij precies één case en heeft attributen als activiteit, tijd, resource en kosten. XES is het standaard opslagformaat voor zulke logs (IEEE, opvolger van MXML), en een dotted chart zet cases tegen de tijd met kleur per activiteit. XES is geen modelleertaal, en een event log bevat alleen positieve voorbeelden; dat is juist een van de redenen waarom process mining lastig is.

**Simpel gezegd:** Een event log is het 'logboek' van een pakketdienst: per pakketje (case) alle scans in volgorde, met tijd en medewerker. XES is het standaardformaat van dat logboek, en een dotted chart zet alle pakketjes als stippellijnen op een tijdlijn.

*Bron: L07 slide 28–42, 93*


### l07-alpha-algoritme-01 · α-algoritme *(meerdere antwoorden mogelijk)*

For the event log L = [⟨a,b,c,f⟩³, ⟨a,c,b,f⟩², ⟨a,d,e,f⟩⁴], which log-based ordering relations are correct? (Select all that apply)


- ✅ **A.** d → e  
  *Goed: d > e maar nooit e > d, dus d → e.*
- ▫️ **B.** a → f  
  *Fout: a en f staan nooit direct achter elkaar, dus a # f.*
- ✅ **C.** b ∥ c  
  *Goed: b > c en c > b, dus b ∥ c.*
- ✅ **D.** b # e  
  *Goed: b en e volgen elkaar nooit direct op, dus b # e.*
- ✅ **E.** a > b  
  *Goed: in ⟨a,b,c,f⟩ volgt b direct op a.*
- ▫️ **F.** e → d  
  *Fout: de causaliteit loopt van d naar e, niet andersom.*

**Antwoord:** A, C, D, E

**Uitleg:** Kijk eerst naar directe opvolging (>): b staat direct voor c én c direct voor b, dus b ∥ c. d > e maar nooit e > d, dus d → e (causaal), en b en e volgen elkaar nooit direct op, dus b # e. a en f staan nooit direct achter elkaar, dus a # f en niet a → f.

**Simpel gezegd:** Kijk naar wie direct achter wie in de rij staat. Staan b en c in beide volgordes, dan doen ze het 'tegelijk' (∥). Staat d altijd vóór e, dan is d de oorzaak (→). Staan ze nooit naast elkaar, dan hebben ze niets met elkaar te maken (#).

**Berekening:**

- Directe opvolging (>): a>b, a>c, a>d, b>c, c>b, b>f, c>f, d>e, e>f
- Footprint: a→b, a→c, a→d, b→f, c→f, d→e, e→f, **b∥c**, alle andere paren #


*Bron: L07 slide 59–63*


### l07-alpha-algoritme-02 · α-algoritme *(rekenvraag)*

Apply the α-algorithm to the same log L = [⟨a,b,c,f⟩³, ⟨a,c,b,f⟩², ⟨a,d,e,f⟩⁴]. How many places does the resulting Petri net α(L) have, including the input place iL and the output place oL?


- ✅ **A.** 7  
  *Goed: 5 maximale pairs in Y_L plus iL en oL = 7.*
- ▫️ **B.** 13  
  *Fout: 13 telt alle 11 pairs uit X_L in plaats van alleen de maximale.*
- ▫️ **C.** 5  
  *Fout: 5 vergeet de input-place iL en de output-place oL.*
- ▫️ **D.** 6  
  *Fout: 6 vergeet één van de maximale pairs of één van iL/oL.*

**Antwoord:** A

**Uitleg:** Elke maximale pair (A, B) in Y_L wordt precies één place, met arcs vanuit alle transities in A en naar alle transities in B; daarna komen er nog een input-place iL en een output-place oL bij. b en c staan nooit samen in één set omdat ze parallel zijn (b ∥ c). Wie alle niet-maximale pairs uit X_L meetelt komt op 13, en wie iL en oL vergeet op 5.

**Simpel gezegd:** Elke maximale 'overdrachtsregel' (van groep A naar groep B) wordt één wachtruimte (place) in het net. Tel die wachtruimtes en vergeet de voordeur (iL) en achterdeur (oL) niet.

**Berekening:**

- Directe opvolging (>): a>b, a>c, a>d, b>c, c>b, b>f, c>f, d>e, e>f
- Footprint: a→b, a→c, a→d, b→f, c→f, d→e, e→f, **b∥c**, alle andere paren #
- T_L = {a, b, c, d, e, f}, T_I = {a}, T_O = {f}
- X_L (11 pairs): ({a},{b}), ({a},{c}), ({a},{d}), ({a},{b,d}), ({a},{c,d}), ({b},{f}), ({c},{f}), ({e},{f}), ({b,e},{f}), ({c,e},{f}), ({d},{e})
- Y_L (maximaal): ({a},{b,d}), ({a},{c,d}), ({d},{e}), ({b,e},{f}), ({c,e},{f}) → 5
- Places = 5 + iL + oL = **7**

*Bron: L07 slide 65–73*


### l07-alpha-algoritme-03 · α-algoritme *(rekenvraag)*

For the same log L = [⟨a,b,c,f⟩³, ⟨a,c,b,f⟩², ⟨a,d,e,f⟩⁴], which pair belongs to Y_L (the set of maximal pairs)?


- ✅ **A.** ({a}, {b, d})  
  *Goed: a → b, a → d en b # d, en het pair is niet verder uit te breiden.*
- ▫️ **B.** ({a}, {b})  
  *Fout: ({a}, {b}) zit in X_L, maar ({a}, {b, d}) is groter, dus niet maximaal.*
- ▫️ **C.** ({b, c}, {f})  
  *Fout: b ∥ c, en elementen binnen A moeten # zijn.*
- ▫️ **D.** ({a}, {b, c})  
  *Fout: b ∥ c, en elementen binnen B moeten # zijn.*

**Antwoord:** A

**Uitleg:** Een pair (A, B) zit in X_L als elke activiteit in A causaal vóór elke activiteit in B staat, en de activiteiten binnen A en binnen B onderling # zijn. ({a}, {b}) zit wel in X_L, maar is niet maximaal omdat ({a}, {b, d}) groter is; Y_L bevat alleen de maximale pairs. b en c mogen nooit samen in één set, omdat ze parallel (∥) zijn en dus niet #.

**Simpel gezegd:** Een place in α(L) zegt: 'na a komt óf b óf d'. Daarom mogen in één set alleen activiteiten staan die elkaar uitsluiten (#), en je neemt steeds de grootst mogelijke set.

**Berekening:**

- Directe opvolging (>): a>b, a>c, a>d, b>c, c>b, b>f, c>f, d>e, e>f
- Footprint: a→b, a→c, a→d, b→f, c→f, d→e, e→f, **b∥c**, alle andere paren #
- ({a},{b,d}): a→b, a→d en b#d ✓, en niet uit te breiden → **in Y_L**
- ({a},{b}) ⊂ ({a},{b,d}) → niet maximaal
- {b, c}: b∥c, niet # → niet toegestaan

*Bron: L07 slide 66–71*


### l07-kwaliteit-van-procesmodellen-01 · Kwaliteit van procesmodellen *(1 antwoord)*

Two discovered models for the same event log: model 1 is a 'flower model' that allows any activity in any order; model 2 lists exactly the observed traces as separate paths. Which assessment is correct?


- ▫️ **A.** Both models are ideal, because they can replay every trace in the log.  
  *Fout: perfecte fitness alleen maakt een model nog niet goed.*
- ✅ **B.** Model 1 has perfect fitness but very poor precision (underfitting); model 2 has high fitness and precision but poor generalization (overfitting) and is not simple.  
  *Goed: flower = underfitting (fitness 1, slechte precision); exacte traces = overfitting.*
- ▫️ **C.** Model 1 has perfect precision; model 2 has perfect generalization.  
  *Fout: het flower model heeft juist de slechtste precision.*
- ▫️ **D.** Both models have poor fitness.  
  *Fout: beide modellen kunnen alle traces in de log afspelen, dus fitness is hoog.*

**Antwoord:** B

**Uitleg:** Het flower model kan elke trace afspelen (fitness = 1), maar staat ook allerlei gedrag toe dat nooit is gezien, dus de precision is slecht (underfitting). Een model dat alleen exact de geziene traces toestaat is precies maar generaliseert niet naar nieuw, plausibel gedrag (overfitting) en wordt bovendien groot en complex. Een goed model balanceert de vier eisen: fitness, precision, generalization en simplicity.

**Simpel gezegd:** Het flower model is een menukaart waarop 'alles in elke volgorde' staat: niets is fout, maar je weet ook niets. Het andere model is een lijst van alle bestellingen van gisteren: precies, maar morgen bestelt iemand iets nieuws.

*Bron: L07 slide 58, 81–92*


### l07-noise-incompleteness-01 · Noise & incompleteness *(1 antwoord)*

Case A: a few traces show 'pay compensation' before 'register request' because of a logging error. Case B: the log contains only 20 traces, so some valid orderings of parallel activities were never recorded. What are these?


- ▫️ **A.** A = incompleteness, B = noise  
  *Fout: de definities zijn omgedraaid.*
- ✅ **B.** A = noise, B = incompleteness  
  *Goed: foutieve registraties zijn noise; te weinig traces is incompleteness.*
- ▫️ **C.** Both are noise  
  *Fout: ontbrekende volgordes door een te kleine log zijn geen noise maar incompleteness.*
- ▫️ **D.** Both are examples of underfitting  
  *Fout: underfitting is een eigenschap van een model, niet van de log.*

**Antwoord:** B

**Uitleg:** Noise is zeldzaam, niet-representatief gedrag in de log (zoals foutieve registraties) dat je niet in je model wilt. Incompleteness betekent dat de log te weinig gedrag bevat om alle onderliggende structuren te ontdekken; bij parallelle activiteiten groeit het aantal mogelijke volgordes snel. Discovery-algoritmen nemen aan dat de log een representatieve steekproef is, en beide fenomenen verstoren dat.

**Simpel gezegd:** Noise is een tikfout in het logboek ('betaald vóór geregistreerd'). Incompleteness is een logboek dat maar één week beslaat, zodat zeldzame maar normale routes er nog niet in staan.

*Bron: L07 slide 80*


### l06-bedrijfsprocessen-02 · Bedrijfsprocessen *(1 antwoord)*

What is the difference between a service process and a production process in the lecture?


- ▫️ **A.** There is no difference; both terms mean the same thing  
  *Fout: de slides maken juist expliciet onderscheid tussen beide.*
- ✅ **B.** A service process provides a value transfer; a production process provides a value creation  
  *Goed: service = waardeoverdracht, productie = waardecreatie.*
- ▫️ **C.** A service process creates a physical product; a production process only transfers information  
  *Fout: het is precies andersom; productie maakt iets, een dienst draagt waarde over.*
- ▫️ **D.** Service processes are management processes; production processes are supporting processes  
  *Fout: dat is een andere indeling (management, operationeel, ondersteunend).*

**Antwoord:** B

**Uitleg:** Een proces is een reeks samenhangende acties om een doel te bereiken. Een serviceproces levert een waardeoverdracht (een dienst, zoals een verzekering afsluiten), een productieproces een waardecreatie (iets maken, zoals een auto bouwen). Dat staat los van de indeling in management-, operationele en ondersteunende processen.

**Simpel gezegd:** Een kapper levert een dienst (waardeoverdracht: jij gaat mooier de deur uit), een bakker produceert brood (waardecreatie: er is iets nieuws ontstaan).

*Bron: L06 slide 3*


### l06-bpm-lifecycle-01 · BPM lifecycle *(1 antwoord)*

What is the order of the phases in the classical BPM lifecycle?


- ▫️ **A.** Configuration → diagnosis → design → enactment → adjustment  
  *Fout: de diagnose volgt op uitvoering en monitoring, niet direct op configuratie.*
- ▫️ **B.** Diagnosis → enactment → configuration → design → adjustment  
  *Fout: configureren komt na het ontwerp, niet tussen uitvoering en ontwerp in.*
- ▫️ **C.** Enactment → design → diagnosis → configuration → adjustment  
  *Fout: je kunt een proces niet uitvoeren voordat het ontworpen is.*
- ✅ **D.** (Re)design → configuration/implementation → enactment/monitoring → adjustment → diagnosis/requirements → (re)design  
  *Goed: ontwerp, implementatie, uitvoering met monitoring, aanpassing, diagnose, en dan opnieuw ontwerp.*

**Antwoord:** D

**Uitleg:** In de klassieke BPM-levenscyclus ontwerp je eerst een proces, configureer of implementeer je het in een systeem, voer je het uit en monitor je het, pas je het tijdens de uitvoering aan, en stel je dan een diagnose en nieuwe eisen op voor een herontwerp. In het midden staan data en modellen, die bij elke fase gebruikt worden (documentatie, verificatie, specificatie, configuratie).

**Simpel gezegd:** Het is als een restaurantmenu: bedenken (design), de keuken inrichten (configuration), koken en gasten observeren (enactment/monitoring), kleine aanpassingen (adjustment), klachten analyseren (diagnosis), en dan een nieuw menu.

*Bron: L06 slide 8*


### l06-procesmodellen-02 · Procesmodellen *(1 antwoord)*

A process model is used to describe a Process-Aware Information System (PAIS) before it is built, as a 'contract' between the developer and management. Which goal of process modelling is this?


- ▫️ **A.** Animation  
  *Fout: animation laat eindgebruikers scenario's uitspelen en feedback geven.*
- ▫️ **B.** Insight  
  *Fout: insight is wat je als modelleur leert door het proces van verschillende kanten te bekijken.*
- ✅ **C.** Specification  
  *Goed: een model als contract voor een nog te bouwen PAIS is specification.*
- ▫️ **D.** Verification  
  *Fout: verification analyseert modellen op fouten zoals deadlocks.*

**Antwoord:** C

**Uitleg:** De acht doelen van procesmodellen zijn insight, discussion, documentation, verification, performance analysis, animation, specification en configuration. Specification betekent dat het model een systeem beschrijft vóórdat het gebouwd wordt, als contract tussen ontwikkelaar en eindgebruiker of management. Animation laat gebruikers scenario's naspelen, verification zoekt fouten zoals deadlocks, en insight is wat de modelleur zelf leert tijdens het modelleren.

**Simpel gezegd:** Specification is de bouwtekening van een architect: de aannemer (developer) en de klant (management) tekenen ervoor vóór er één steen ligt.

*Bron: L06 slide 9–10*


### l06-process-mining-01 · Process mining *(1 antwoord)*

The lecture warns that hand-made process models can be 'paper tigers'. What does that mean, and what is the answer?


- ▫️ **A.** Paper tigers are BPMN diagrams printed on paper instead of stored digitally  
  *Fout: het gaat niet om het medium, maar om de afstand tot de werkelijkheid.*
- ✅ **B.** Hand-made models may give an idealised view that is disconnected from reality; process mining builds models from actual event data instead  
  *Goed: een geïdealiseerd model dat los staat van de werkelijkheid; process mining gebruikt echte event data.*
- ▫️ **C.** Paper tigers are event logs that contain noise  
  *Fout: noise is een probleem in de log, geen eigenschap van handgemaakte modellen.*
- ▫️ **D.** Paper tigers are Petri nets that are not safe  
  *Fout: safeness is een eigenschap van Petri nets, geen definitie van een paper tiger.*

**Antwoord:** B

**Uitleg:** Handgemaakte modellen beschrijven vaak hoe het proces zou moeten gaan, niet hoe het echt gaat: ze zijn een geïdealiseerd 'papieren' beeld. Omdat er meestal volop event logs beschikbaar zijn, zet process mining die event data om in modellen die de werkelijkheid laten zien. Zo sluit model-based analyse weer aan op de realiteit.

**Simpel gezegd:** Het officiële reglement zegt 'eerst betalen, dan leveren', maar in het magazijn leveren ze al als de klant belt. Het reglement is een papieren tijger; de event log laat zien wat er echt gebeurt.

*Bron: L06 slide 13, L07 slide 52*


### l06-automaten-01 · Automaten *(1 antwoord)*

A finite automaton is defined as FA = (Q, Σ, q₀, A, δ). What do A and δ stand for?


- ▫️ **A.** A is the alphabet of input symbols, and δ is the initial state  
  *Fout: het alfabet is Σ en de begintoestand is q₀.*
- ▫️ **B.** A is the set of activities, and δ is the set of tokens  
  *Fout: activiteiten en tokens horen bij (gelabelde) Petri nets, niet bij een automaat.*
- ▫️ **C.** A is the set of arcs, and δ is the set of places  
  *Fout: arcs en places zijn begrippen uit Petri nets.*
- ✅ **D.** A is the set of accepting states, and δ: Q × Σ → Q is the transition function  
  *Goed: A zijn de accepterende toestanden en δ is de transitiefunctie.*

**Antwoord:** D

**Uitleg:** Een eindige automaat heeft een eindige verzameling toestanden Q, een alfabet Σ van invoersymbolen, een begintoestand q₀, een verzameling accepterende toestanden A ⊆ Q, en een transitiefunctie δ die bij elke toestand en elk symbool de volgende toestand geeft. Anders dan een Petri net zit een automaat altijd in precies één toestand, dus parallelisme met meerdere tokens kan hij niet compact weergeven.

**Simpel gezegd:** Een automaat is als een kauwgomautomaat: hij staat altijd in één toestand ('wacht op munt', 'munt ontvangen'), en elke invoer (munt, draai) brengt hem volgens vaste regels (δ) naar de volgende toestand.

*Bron: L06 slide 31*


### l06-toestanden-01 · Toestanden *(meerdere antwoorden mogelijk)*

For the WF-net i → a → p → b → o with one token in i, which statements about its states are correct? (Select all that apply)


<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 100" width="100%" style="max-width:420px" role="img" aria-label="WF-net i to a to p to b to o, one token in i" font-family="system-ui, sans-serif"><defs><marker id="arr5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#a1a1a6"/></marker></defs><line x1="47.0" y1="45.0" x2="103.0" y2="45.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr5)"/><line x1="137.0" y1="45.0" x2="193.0" y2="45.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr5)"/><line x1="227.0" y1="45.0" x2="283.0" y2="45.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr5)"/><line x1="317.0" y1="45.0" x2="373.0" y2="45.0" stroke="#a1a1a6" stroke-width="1.6" marker-end="url(#arr5)"/><circle cx="30" cy="45" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><circle cx="30" cy="45" r="5" fill="#f5f5f7"/><text x="30" y="77" text-anchor="middle" font-size="12" fill="#a1a1a6">i</text><circle cx="210" cy="45" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="210" y="77" text-anchor="middle" font-size="12" fill="#a1a1a6">p</text><circle cx="390" cy="45" r="17" fill="none" stroke="#f5f5f7" stroke-width="1.8"/><text x="390" y="77" text-anchor="middle" font-size="12" fill="#a1a1a6">o</text><rect x="103" y="28" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="120" y="50" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">a</text><rect x="283" y="28" width="34" height="34" rx="3" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.8"/><text x="300" y="50" text-anchor="middle" font-size="13" font-weight="600" fill="#f5f5f7">b</text></svg>


- ▫️ **A.** [i] is a home marking.  
  *Fout: vanuit [p] of [o] kun je nooit meer terug naar [i].*
- ✅ **B.** [o] is a dead state (no transition is enabled).  
  *Goed: in [o] is geen enkele transitie enabled.*
- ▫️ **C.** [p] is a dead state.  
  *Fout: in [p] is transitie b nog enabled, dus [p] is niet dood.*
- ✅ **D.** [o] is a home marking (it is reachable from every reachable marking).  
  *Goed: vanuit elke bereikbare marking kom je uiteindelijk in [o].*

**Antwoord:** B, D

**Uitleg:** Een dead (final) state is een marking waarin geen transitie meer enabled is; een home marking is een marking waar je vanuit elke bereikbare marking altijd naar kunt terugkeren. In dit net is [o] allebei: er is niets meer enabled, en vanuit [i], [p] en [o] kom je altijd in [o]. [i] is geen home marking, want vanuit [p] kom je nooit meer terug in [i].

**Simpel gezegd:** Een dead state is de eindhalte van de bus: daar rijdt niets meer verder. Een home marking is 'thuis': waar je ook bent in de stad, je kunt altijd naar huis.

**Berekening:**

- Reachability graph: [i] —a→ [p] —b→ [o]
- Dead: [o] (niets enabled); [p] niet, want b is enabled
- Home: [o] is vanuit [i], [p] en [o] bereikbaar → home; [i] is vanuit [p] niet bereikbaar → geen home

*Bron: L06 slide 53*


### l06-petri-net-varianten-01 · Petri net varianten *(rekenvraag)*

In a Petri net with multiple arcs, transition t has two arcs from place p1 and one arc to place p2. Initially p1 holds 3 tokens and p2 is empty. How many times can t fire in total, and what is the final marking?


- ▫️ **A.** Three times; final marking [p2³]  
  *Fout: elke keer vuren kost 2 tokens uit p1, niet 1.*
- ✅ **B.** Once; final marking [p1, p2]  
  *Goed: t verbruikt 2 tokens per keer, dus na één keer blijft er 1 token in p1 over.*
- ▫️ **C.** Once; final marking [p2]  
  *Fout: er gaat 2 af van 3, dus er blijft 1 token in p1 staan.*
- ▫️ **D.** Twice; final marking [p2²]  
  *Fout: voor een tweede keer vuren zijn er 4 tokens in p1 nodig, maar er zijn er 3.*

**Antwoord:** B

**Uitleg:** Bij meervoudige arcs moet een input-place minstens zoveel tokens hebben als er arcs zijn, en bij het vuren worden er ook zoveel verbruikt. t verbruikt dus 2 tokens uit p1 en legt 1 token in p2. Na één keer vuren staat er nog 1 token in p1, en dat is te weinig voor een tweede keer.

**Simpel gezegd:** Een draaihek dat twee muntjes per keer vraagt: met 3 muntjes kom je één keer door en houd je er 1 over.

**Berekening:**

- Start: p1 = 3, p2 = 0 → t enabled (3 ≥ 2)
- Vuren: p1 = 3 − 2 = 1, p2 = 0 + 1 = 1
- p1 = 1 < 2 → t niet meer enabled
- Totaal **1 keer**, eindmarking **[p1, p2]**

*Bron: L06 slide 70*


### l06-petri-net-varianten-02 · Petri net varianten *(meerdere antwoorden mogelijk)*

Which statements about Petri net variants and extensions are correct? (Select all that apply)


- ✅ **A.** Petri nets with inhibitor arcs are Turing complete  
  *Goed: inhibitor arcs ('vuur alleen als deze place leeg is') maken Petri nets Turing-compleet.*
- ✅ **B.** Coloured Petri nets (K. Jensen) give tokens values (colours)  
  *Goed: coloured Petri nets (Jensen) geven tokens een waarde of kleur.*
- ▫️ **C.** A classical Petri net may contain several arcs between the same place and transition  
  *Fout: in het klassieke net is er hooguit één arc tussen twee knopen.*
- ✅ **D.** Timed and prioritised Petri nets are extensions of the classical Petri net  
  *Goed: timed en prioritized Petri nets staan in de lijst met extensies.*
- ✅ **E.** In a net with multiple arcs, the flow relation is a multiset of arcs  
  *Goed: bij meervoudige arcs is F′ een multiset over F.*
- ▫️ **F.** Inhibitor arcs make Petri nets less expressive than classical Petri nets  
  *Fout: inhibitor arcs maken Petri nets juist krachtiger, tot Turing-compleet.*

**Antwoord:** A, B, D, E

**Uitleg:** De slides noemen als varianten: meervoudige arcs (de flow relation wordt een multiset), coloured Petri nets (tokens met waarden), nets met inhibitor arcs (die daardoor Turing-compleet worden), en prioritized en timed Petri nets. In het klassieke net is er hooguit één arc tussen twee knopen; meervoudige arcs zijn juist een variant.

**Simpel gezegd:** Een inhibitor arc is een 'alleen als het stil is'-regel: de printer start alleen als de wachtrij van een andere printer leeg is. Die extra uitdrukkingskracht maakt het net net zo krachtig als een computer.

*Bron: L06 slide 69–72*


### l07-bpmn-02 · BPMN *(1 antwoord)*

In BPMN, what does the gateway drawn as a diamond with a circle (O) mean?


- ▫️ **A.** An exclusive (XOR) gateway: exactly one branch  
  *Fout: de XOR-gateway is een ruit met ×.*
- ▫️ **B.** A parallel (AND) gateway: all branches always  
  *Fout: de AND-gateway is een ruit met +.*
- ▫️ **C.** A start event  
  *Fout: een start-event is een dunne cirkel zonder ruit.*
- ✅ **D.** An OR-gateway: as a split, one or more of the outgoing branches can be taken; as a join, it waits for the branches that were activated  
  *Goed: de ruit met cirkel is de OR-gateway: één of meer takken.*

**Antwoord:** D

**Uitleg:** De slide 'Simple BPMN Gates' toont drie gateways: + voor AND (alle takken), × voor XOR (precies één tak) en O voor OR (één of meer takken). De OR-join wacht op de takken die bij de split werden gekozen. Een start-event is een losse cirkel zonder ruit.

**Simpel gezegd:** Op een feestje kies je bij de XOR-gateway óf bier óf wijn, bij de AND-gateway pak je beide, en bij de OR-gateway pak je bier, wijn of allebei, maar minstens één.

*Bron: L07 slide 6*


### l07-bpmn-03 · BPMN *(meerdere antwoorden mogelijk)*

Which statements about BPMN features are correct? (Select all that apply)


- ✅ **A.** A marker with three vertical bars (|||) indicates multiple instances, e.g. 'obtain quote' for each supplier  
  *Goed: ||| betekent multiple instances, zoals een offerte per leverancier.*
- ✅ **B.** Dotted arcs connect data objects and documents (such as an invoice or a database) to activities, while solid arcs show the sequence flow  
  *Goed: gestippelde arcs verbinden data en documenten; doorgetrokken pijlen zijn de sequence flow.*
- ✅ **C.** An activity with a small [+] marker is a collapsed sub-process that can be expanded and reused  
  *Goed: [+] is de marker van een (ingeklapt) subproces.*
- ✅ **D.** A circular arrow marker indicates a loop, e.g. repeat until the response is approved  
  *Goed: het ronde pijltje is de loop-marker.*
- ▫️ **E.** The multiple-instance marker means the activity is skipped  
  *Fout: multiple instances betekent dat de activiteit meerdere keren wordt uitgevoerd, niet overgeslagen.*
- ▫️ **F.** A sub-process cannot contain its own start and end events  
  *Fout: een uitgeklapt subproces heeft juist zijn eigen start- en eindevent.*

**Antwoord:** A, B, C, D

**Uitleg:** BPMN maakt grote modellen beheersbaar met subprocessen (een activiteit met [+] die je kunt uitklappen en hergebruiken), multiple instances (|||, dezelfde activiteit voor elk element zoals elke leverancier) en loops (een rond pijltje, herhalen tot een voorwaarde klopt). Gestippelde arcs koppelen data en documenten aan activiteiten, terwijl doorgetrokken pijlen de volgorde van het proces aangeven.

**Simpel gezegd:** In BPMN is [+] een map met submappen (klik om te openen), ||| is 'doe dit voor iedereen in de lijst', en ↻ is 'herhaal tot het goed is'. Stippellijnen tonen welke papieren erbij horen.

*Bron: L07 slide 7–13*


### l07-event-logs-01 · Event logs *(meerdere antwoorden mogelijk)*

Which are the challenges of extracting event logs from data, according to the lecture? (Select all that apply)


- ✅ **A.** Correlation: events must be grouped per case, which requires relating events to each other  
  *Goed: events moeten aan de juiste case gekoppeld worden.*
- ▫️ **B.** Event logs are always too large to store  
  *Fout: de grootte van logs wordt niet als extractie-uitdaging genoemd.*
- ✅ **C.** Scoping: deciding which tables to incorporate  
  *Goed: je moet kiezen welke tabellen relevant zijn.*
- ▫️ **D.** There are no negative examples in the log  
  *Fout: dat geen negatieve voorbeelden beschikbaar zijn, maakt discovery lastig, niet de extractie.*
- ✅ **E.** Snapshots: cases may start before or end after the recorded period  
  *Goed: cases die buiten de logperiode vallen zijn onvolledig.*
- ✅ **F.** Timestamps: events must be ordered per case, but there may be only dates, different clocks or delayed logging  
  *Goed: ordening per case gaat mis bij alleen datums, verschillende klokken of vertraagd loggen.*

**Antwoord:** A, C, E, F

**Uitleg:** Bij het extraheren van een event log uit bedrijfsdata spelen vier uitdagingen: correlation (welke events horen bij dezelfde case), timestamps (alleen datums, verschillende klokken, vertraagd loggen), snapshots (cases die buiten de logperiode beginnen of eindigen) en scoping (welke tabellen neem je mee). Het ontbreken van negatieve voorbeelden is een reden waarom process discovery lastig is, geen extractieprobleem.

**Simpel gezegd:** Een event log maken is als een fotoalbum uit losse foto's: welke foto hoort bij welk feest (correlation), in welke volgorde (timestamps), wat als het feest al bezig was toen je aankwam (snapshots), en welke dozen met foto's neem je mee (scoping).

*Bron: L07 slide 32–33*


### l07-alpha-algoritme-04 · α-algoritme *(1 antwoord)*

For the logs L₁₀ = [⟨a, a⟩⁵⁵] and L₁₁ = [⟨a, b, c⟩²⁰, ⟨a, c⟩³⁰], no WF-net with unique labels can be discovered. Why not?


- ▫️ **A.** Both logs contain parallel activities  
  *Fout: in deze logs komt geen parallelisme voor.*
- ▫️ **B.** Both logs contain noise  
  *Fout: beide logs zijn juist schoon en consistent; het probleem zit in het modeltype.*
- ▫️ **C.** Both logs are too large for the α-algorithm  
  *Fout: de grootte van de log is niet het probleem; het gaat om de structuur.*
- ✅ **D.** L₁₀ needs activity a twice in sequence, which requires duplicate labels; L₁₁ needs a way to skip b, which requires a silent (τ) transition or duplicate labels  
  *Goed: L₁₀ vraagt om dubbele labels, en L₁₁ om een silent τ-transitie (of dubbele labels).*

**Antwoord:** D

**Uitleg:** Het α-algoritme maakt precies één transitie per activiteit (unieke labels). In L₁₀ moet a twee keer na elkaar gebeuren en daarna stoppen; dat lukt alleen met twee transities die allebei 'a' heten. In L₁₁ moet b overgeslagen kunnen worden; dat lukt met een onzichtbare τ-transitie (silent step) of met dubbele labels. Zulke constructies kan het α-algoritme niet ontdekken.

**Simpel gezegd:** Het α-algoritme heeft per activiteit precies één stempel. ⟨a, a⟩ vraagt om twee keer dezelfde stempel op verschillende plekken, en 'b mag je overslaan' vraagt om een onzichtbare stempel (τ).

*Bron: L07 slide 78–79*


### l07-process-mining-01 · Process mining *(meerdere antwoorden mogelijk)*

Why is process mining (discovery) so difficult, according to the lecture? (Select all that apply)


- ▫️ **A.** Event logs never contain timestamps  
  *Fout: event logs bevatten juist meestal tijdstempels.*
- ▫️ **B.** Petri nets cannot model parallel activities  
  *Fout: Petri nets kunnen parallelisme prima modelleren met AND-splits.*
- ✅ **C.** There are no negative examples: the log only shows what happened, not what is impossible  
  *Goed: de log toont alleen wat er gebeurde, nooit wat verboden is.*
- ✅ **D.** It is like 'creating a 2D slice of a 3D reality'  
  *Goed: dit is de metafoor van de slide.*
- ✅ **E.** Because of concurrency, loops and choices, the log typically contains only a fraction of all possible behaviour  
  *Goed: bij parallelisme en lussen explodeert het aantal mogelijke volgordes.*
- ✅ **F.** There is no clear (monotonic) relation between the size of a model and its behaviour: a smaller model may allow more or less behaviour  
  *Goed: een kleiner model kan zowel meer als minder gedrag toestaan.*

**Antwoord:** C, D, E, F

**Uitleg:** De slides geven vier redenen: er zijn geen negatieve voorbeelden, de zoekruimte is complex door parallelisme, lussen en keuzes (zodat de log maar een fractie van het mogelijke gedrag laat zien), en de grootte van een model zegt niets eenduidigs over hoeveel gedrag het toestaat. Samengevat: je maakt een 2D-doorsnede van een 3D-werkelijkheid.

**Simpel gezegd:** Je probeert de spelregels van een bordspel te raden door alleen naar gespeelde potjes te kijken. Niemand vertelt je welke zetten verboden zijn, en je hebt vast niet alle mogelijke potjes gezien.

*Bron: L07 slide 93*


### l07-kwaliteit-van-procesmodellen-02 · Kwaliteit van procesmodellen *(1 antwoord)*

In 'Four models, one log', model N₄ enumerates all 21 trace variants seen in the log as separate paths. How does it score on the four quality criteria?


- ▫️ **A.** Fitness +, precision −, generalization +, simplicity +  
  *Fout: dit zijn de scores van N₃, dat te veel gedrag toestaat.*
- ▫️ **B.** Fitness +, precision +, generalization +, simplicity +  
  *Fout: overal + hoort bij N₁, het gebalanceerde model.*
- ▫️ **C.** Fitness −, precision +, generalization −, simplicity +  
  *Fout: dit zijn de scores van N₂, het model met één vast sequentieel pad.*
- ✅ **D.** Fitness +, precision +, generalization −, simplicity −  
  *Goed: perfecte fitness en precision, maar overfitting en een complex model.*

**Antwoord:** D

**Uitleg:** N₄ kan elke trace uit de log afspelen (fitness +) en staat niets anders toe (precision +), maar generaliseert niet naar nieuwe, plausibele volgordes (overfitting) en is enorm groot. De andere combinaties horen bij N₂ (één vast pad: fitness −, generalization −), N₃ (bijna een flower model: precision −) en N₁ (het goede model: overal +).

**Simpel gezegd:** N₄ is een receptenboek met alle 21 gerechten die ooit gekookt zijn, uitgeschreven. Alles klopt, maar je leert er niet van hoe je iets nieuws kookt, en het boek is dik.

*Bron: L07 slide 89–92*


### l07-kwaliteit-van-procesmodellen-03 · Kwaliteit van procesmodellen *(1 antwoord)*

Model N₂ only allows one sequential path (register request, examine casually, check ticket, decide, reject request), while the log contains many other variants. Which assessment fits N₂?


- ▫️ **A.** Fitness +, generalization −, simplicity −: it enumerates all variants  
  *Fout: dit beschrijft N₄, dat alle varianten opsomt.*
- ✅ **B.** Fitness −, precision +, generalization −, simplicity +: it is simple and precise but cannot replay most of the log  
  *Goed: simpel en precies, maar het kan het meeste gedrag in de log niet afspelen.*
- ▫️ **C.** It scores + on all four criteria  
  *Fout: overal + krijgt alleen N₁.*
- ▫️ **D.** Fitness +, precision −: it allows everything, like a flower model  
  *Fout: dit beschrijft N₃ of het flower model, dat te veel toestaat.*

**Antwoord:** B

**Uitleg:** Een model met maar één pad is simpel en staat niets vreemds toe (precision +, simplicity +), maar de meeste traces in de log passen er niet in (fitness −) en het generaliseert niet (generalization −). Het tegenovergestelde is N₃ of het flower model, dat alles toestaat maar onnauwkeurig is.

**Simpel gezegd:** N₂ is een routeplanner die maar één route kent. Superduidelijk, maar de meeste chauffeurs nemen in werkelijkheid een andere weg, dus hij past niet bij wat er echt gebeurt.

*Bron: L07 slide 90*


## Papers · Utts (2003) & Jordan & Mitchell (2015)


### utts-oorzaak-gevolg-01 · Utts: oorzaak & gevolg *(1 antwoord)*

Headline: 'Coffee drinkers live longer, study of 400,000 adults finds.' The study was observational. Which conclusion is justified?


- ▫️ **A.** The result must be wrong, because observational studies are always biased.  
  *Fout: observationeel onderzoek is niet per se fout, het laat alleen geen causale conclusie toe.*
- ▫️ **B.** Drinking more coffee will make you live longer, because the sample is very large.  
  *Fout: een grote steekproef lost confounding niet op.*
- ▫️ **C.** Causation is proven because the effect is statistically significant.  
  *Fout: significantie bewijst geen oorzaak-gevolgrelatie.*
- ✅ **D.** Coffee drinking is associated with a longer life, but we cannot conclude that it causes it: confounders such as health, income or lifestyle may explain the link.  
  *Goed: observationeel onderzoek toont een verband, maar confounders kunnen het verklaren.*

**Antwoord:** D

**Uitleg:** Alleen een (groot) gerandomiseerd experiment laat een causale conclusie toe; bij een observationeel onderzoek kunnen confounding variables zowel het koffiedrinken als de levensduur beïnvloeden. Een grote steekproef of significantie lost dat niet op. Utts' voorbeeld is 'Prayer can lower blood pressure', waarbij gezondere mensen ook simpelweg vaker naar de kerk kunnen gaan.

**Simpel gezegd:** In zomers worden meer ijsjes verkocht én verdrinken meer mensen. IJs veroorzaakt geen verdrinking: het warme weer (confounder) zit achter allebei.

*Bron: Utts (2003) §3*


### utts-praktische-significantie-01 · Utts: praktische significantie *(1 antwoord)*

A study of 507,125 military recruits finds a highly significant difference in height between recruits born in spring and in autumn: 0.6 cm. The headline says 'Spring birthday confers height advantage'. What is the main issue?


- ▫️ **A.** The study had too little power to detect the difference.  
  *Fout: met 507,125 rekruten is de power juist enorm.*
- ▫️ **B.** A difference of 0.6 cm can never be statistically significant.  
  *Fout: met zo'n grote steekproef kan een klein verschil wel degelijk significant zijn.*
- ✅ **C.** With a very large sample even a tiny difference becomes statistically significant; 0.6 cm has little practical importance.  
  *Goed: bij een half miljoen mensen wordt zelfs 0.6 cm significant, maar praktisch is het onbelangrijk.*
- ▫️ **D.** This is an example of confusion of the inverse.  
  *Fout: confusion of the inverse gaat over omgedraaide conditionele kansen.*

**Antwoord:** C

**Uitleg:** Statistische significantie zegt alleen dat een verschil waarschijnlijk niet op toeval berust, niet dat het groot of belangrijk is. Met een half miljoen rekruten wordt zelfs 0.6 cm significant, maar dat is in de praktijk geen 'height advantage'. Lage power speelt juist bij kleine steekproeven.

**Simpel gezegd:** Een nieuwe tandpasta maakt tanden 'significant witter' in een studie met 100.000 mensen, maar het verschil is met het blote oog niet te zien. Significant betekent 'waarschijnlijk echt', niet 'belangrijk'.

*Bron: Utts (2003) §4*


### utts-lage-power-01 · Utts: lage power *(1 antwoord)*

A small pilot study with 40 participants finds no statistically significant effect of a new sales training, and the newspaper writes 'Training has no effect'. What is the problem?


- ✅ **A.** 'No significant effect' is not the same as 'no effect': with a small sample the power is low, so a real effect may be missed; look at the (wide) confidence interval.  
  *Goed: niet significant bij een kleine steekproef betekent vaak 'te weinig power', niet 'geen effect'.*
- ▫️ **B.** The study is biased because the questions were badly worded.  
  *Fout: er wordt niets gezegd over slecht geformuleerde vragen.*
- ▫️ **C.** The effect is significant but not practically important.  
  *Fout: dit gaat over het omgekeerde probleem (te grote steekproef).*
- ▫️ **D.** The study proves the training is useless, because p > 0.05.  
  *Fout: p > 0.05 bewijst niet dat er geen effect is.*

**Antwoord:** A

**Uitleg:** Een kleine steekproef heeft weinig power: ook als er een echt effect is, wordt het vaak niet significant. Kijk daarom naar de steekproefgrootte en het betrouwbaarheidsinterval; een breed interval betekent 'we weten het niet', niet 'geen effect'. Utts' voorbeeld: de mammografie-studie bij vrouwen van 40–49 meldde 'geen reductie', terwijl het interval (0.85–1.39) zowel winst als verlies toeliet.

**Simpel gezegd:** Als je met een vergrootglas naar sterren zoekt en er geen ziet, bewijst dat niet dat er geen sterren zijn; je instrument was te zwak. Een kleine studie is zo'n vergrootglas.

*Bron: Utts (2003) §5*


### utts-survey-bias-01 · Utts: survey bias *(1 antwoord)*

A Gallup poll found 68% in favour of teaching creationism 'ALONG WITH evolution' but only 40% 'INSTEAD OF evolution'. In another survey, asking about dating frequency before 'How happy are you with life in general?' made the two answers strongly related. What do these examples show?


- ▫️ **A.** The sample sizes were too small.  
  *Fout: Gallup ondervroeg meer dan 1,000 mensen; de steekproef is niet het probleem.*
- ▫️ **B.** Coincidences are more common than people think.  
  *Fout: toevalligheden hebben niets met enquêtevragen te maken.*
- ▫️ **C.** Average is not the same as normal.  
  *Fout: gemiddeld versus normaal gaat over natuurlijke variatie.*
- ✅ **D.** The wording and the order of survey questions can strongly bias the results.  
  *Goed: formulering en volgorde van vragen sturen de antwoorden.*

**Antwoord:** D

**Uitleg:** Kleine verschillen in formulering ('along with' versus 'instead of') geven totaal andere percentages, die elk kamp naar zijn hand kan zetten. En de volgorde van vragen beïnvloedt hoe mensen een latere vraag interpreteren ('gegeven wat je net over daten zei, hoe gelukkig ben je?'). Andere bronnen van bias zijn volunteer response en sociaal wenselijke antwoorden.

**Simpel gezegd:** 'Wil je een gratis dessert erbij?' krijgt meer ja dan 'Wil je een dessert in plaats van je hoofdgerecht?'. Zelfde dessert, andere formulering, ander antwoord.

*Bron: Utts (2003) §6*


### utts-toevalligheden-01 · Utts: toevalligheden *(rekenvraag)*

An event has a one-in-a-million chance of happening to a given person on a given day. With about 6 billion people in the world, roughly how many people experience it every day?


- ▫️ **A.** About 1  
  *Fout: 1 zou gelden voor 1 miljoen mensen, niet 6 miljard.*
- ✅ **B.** About 6,000  
  *Goed: 6 miljard × 1/1.000.000 = 6.000 mensen per dag.*
- ▫️ **C.** About 600,000  
  *Fout: 600,000 is honderd keer te veel.*
- ▫️ **D.** About 6  
  *Fout: 6 is duizend keer te weinig.*

**Antwoord:** B

**Uitleg:** Een gebeurtenis die voor één persoon extreem onwaarschijnlijk is, gebeurt bij zoveel mensen toch dagelijks duizenden keren. De vraag 'wat is de kans dat dit precies mij overkomt' is de verkeerde; relevant is 'wat is de kans dat iets vergelijkbaars ergens iemand overkomt'. Zo is de kans dat iemand in de VS binnen zeven jaar twee keer een staatsloterij wint ongeveer fifty-fifty.

**Simpel gezegd:** De kans dat jij vandaag een oude klasgenoot tegenkomt in een buitenlandse stad is klein. De kans dat íémand op de wereld dat vandaag overkomt is bijna 100%.

**Berekening:**

- n · p = 6,000,000,000 × 1/1,000,000 = **6,000** mensen per dag

*Bron: Utts (2003) §7*


### utts-confusion-of-the-inverse-01 · Utts: confusion of the inverse *(rekenvraag)*

A disease affects 2% of a population. A test detects 90% of sick people and gives a false positive for 5% of healthy people. A random person tests positive. What is the probability that this person actually has the disease?


- ▫️ **A.** 95%  
  *Fout: 95% is de specificiteit (1 − 5%), niet de gevraagde kans.*
- ▫️ **B.** 2%  
  *Fout: 2% is de prevalentie vóór de test; een positieve test verhoogt de kans.*
- ✅ **C.** ≈ 27%  
  *Goed: 180 echt-positieven van de 670 positieven ≈ 27%.*
- ▫️ **D.** 90%  
  *Fout: 90% is P(positief | ziek), de omgekeerde kans: confusion of the inverse.*

**Antwoord:** C

**Uitleg:** Veel mensen (en artsen) verwarren P(ziek | positief) met P(positief | ziek) = 90%: dat is confusion of the inverse. Omdat de ziekte zeldzaam is, zijn er veel meer gezonde mensen, en hun 5% vals-positieven (490) is groter dan het aantal zieken met een positieve test (180). In Utts' mammografievoorbeeld was het juiste antwoord maar 7.5%, terwijl de meeste artsen ongeveer 75% gokten.

**Simpel gezegd:** Een inbraakalarm dat bijna nooit een inbraak mist, maar ook af en toe bij een kat afgaat. Omdat er veel meer katten dan inbrekers zijn, is een alarm meestal een kat.

**Berekening:**

| | Test + | Test − | Totaal |
|---|---|---|---|
| Ziek | 180 | 20 | 200 |
| Gezond | 490 | 9,310 | 9,800 |
| Totaal | 670 | 9,330 | 10,000 |

P(ziek | +) = 180 / 670 ≈ **0.269 ≈ 27%**

*Bron: Utts (2003) §8*


### utts-gemiddeld-vs-normaal-01 · Utts: gemiddeld vs. normaal *(1 antwoord)*

A company blames an odour problem on 'abnormal' rainfall: 170% of the average. Over 1951–1997, the five-number summary of yearly rainfall (in inches) is 6.1, 12.1, 16.7, 25.4, 37.4, and this year had 29.7 inches. What is the flaw in the reasoning?


- ▫️ **A.** 29.7 inches is an outlier, so the rainfall was indeed abnormal.  
  *Fout: 29.7 ligt onder het historische maximum van 37.4 en is geen uitschieter.*
- ✅ **B.** Average is not the same as normal: rainfall naturally varies a lot, and 29.7 inches is well within the normal range.  
  *Goed: 29.7 ligt tussen Q3 en het maximum, dus binnen het normale bereik.*
- ▫️ **C.** The data are observational, so no conclusion at all is possible.  
  *Fout: je kunt prima beschrijven of een waarde binnen het gebruikelijke bereik valt.*
- ▫️ **D.** The median should have been used instead of the five-number summary.  
  *Fout: de mediaan alleen verandert niets aan de conclusie; het gaat om de spreiding.*

**Antwoord:** B

**Uitleg:** Natuurlijke variabiliteit hoort bij 'normaal': 29.7 inch ligt tussen het derde kwartiel (25.4) en het maximum (37.4) van de afgelopen decennia. Dat het 170% van het gemiddelde is, maakt het nog niet abnormaal; 'gemiddeld' is één getal, 'normaal' is een bereik.

**Simpel gezegd:** Je lengte is 'normaal' als je 1,85 m bent, ook al is het gemiddelde 1,80 m. Normaal is een bereik, gemiddeld is één punt.

*Bron: Utts (2003) §9*


### jordan-mitchell-paradigmas-01 · Jordan & Mitchell: paradigma's *(1 antwoord)*

A system learns to play a video game. It is never told the correct move; it only receives a reward or penalty after its actions. Which machine-learning paradigm is this?


- ▫️ **A.** Supervised learning  
  *Fout: supervised learning krijgt voor elke input het juiste antwoord.*
- ✅ **B.** Reinforcement learning  
  *Goed: alleen een beloning of straf, niet de juiste actie: reinforcement learning.*
- ▫️ **C.** Semi-supervised learning  
  *Fout: semi-supervised combineert gelabelde en ongelabelde data.*
- ▫️ **D.** Unsupervised learning  
  *Fout: unsupervised learning krijgt helemaal geen feedback.*

**Antwoord:** B

**Uitleg:** Bij reinforcement learning zit de informatie tussen supervised en unsupervised in: het systeem krijgt alleen een signaal of een actie goed of fout was, niet wat de juiste actie was. Supervised learning heeft voor elke input het juiste antwoord (label), unsupervised learning heeft geen labels, en semi-supervised combineert gelabelde met ongelabelde data.

**Simpel gezegd:** Een hond leren zitten: je zegt niet precies hoe hij zijn spieren moet bewegen, je geeft alleen een snoepje als het goed gaat. Dat is reinforcement learning.

*Bron: Jordan & Mitchell (2015)*


### jordan-mitchell-paradigmas-02 · Jordan & Mitchell: paradigma's *(1 antwoord)*

A model for classifying medical images may choose which unlabelled images it sends to a radiologist for labelling, so that it learns the most from as few labels as possible. Which learning setting is this?


- ✅ **A.** Active learning  
  *Goed: het model kiest zelf welke voorbeelden het laat labelen: active learning.*
- ▫️ **B.** Reinforcement learning  
  *Fout: reinforcement learning leert van beloningen voor acties.*
- ▫️ **C.** Unsupervised learning  
  *Fout: er worden wel labels gebruikt, dus niet unsupervised.*
- ▫️ **D.** Semi-supervised learning  
  *Fout: semi-supervised gebruikt ongelabelde data, maar kiest niet zelf wat er gelabeld wordt.*

**Antwoord:** A

**Uitleg:** Bij active learning mag het algoritme zelf datapunten kiezen en de 'trainer' (hier de radioloog) gericht om het label vragen. Semi-supervised learning gebruikt gelabelde én ongelabelde data samen, maar kiest niet zelf wat er gelabeld wordt; reinforcement learning leert van beloningen voor acties.

**Simpel gezegd:** Active learning is een student die de docent alleen de vragen stelt waar hij echt over twijfelt, in plaats van het hele boek uitgelegd te krijgen.

*Bron: Jordan & Mitchell (2015)*


### jordan-mitchell-causaliteit-privacy-01 · Jordan & Mitchell: causaliteit & privacy *(1 antwoord)*

According to Jordan & Mitchell, what do causal modeling and differential privacy aim at?


- ▫️ **A.** Causal modeling maximises predictive accuracy; differential privacy removes names from the data.  
  *Fout: namen weghalen is geen differential privacy, en causal modeling gaat niet om maximale accuracy.*
- ✅ **B.** Causal modeling goes beyond predictive relations to find which variables causally influence others; differential privacy ensures an observer of the output cannot reliably infer whether a particular individual supplied data.  
  *Goed: causal modeling zoekt echte oorzaken; differential privacy beschermt individuen in de output.*
- ▫️ **C.** Both are methods to make recommendation systems faster.  
  *Fout: geen van beide gaat over de snelheid van recommenders.*
- ▫️ **D.** Causal modeling finds as many correlations as possible; differential privacy encrypts all data.  
  *Fout: correlaties verzamelen is geen causal modeling, en differential privacy is geen encryptie.*

**Antwoord:** B

**Uitleg:** Causal modeling probeert verder te gaan dan voorspellende verbanden: welke variabelen beïnvloeden andere écht? Differential privacy definieert een probabilistisch kanaal tussen data en buitenwereld, zodat je uit de output niet betrouwbaar kunt afleiden of een specifiek persoon in de data zat. Dat levert een afweging op tussen privacy en nauwkeurigheid; alleen namen weghalen is géén differential privacy.

**Simpel gezegd:** Causal modeling vraagt 'werkt dit medicijn écht?' in plaats van 'nemen gezonde mensen het vaker?'. Differential privacy voegt zoveel ruis toe dat niemand kan zien of jóuw gegevens in de statistiek zitten.

*Bron: Jordan & Mitchell (2015)*


### jordan-mitchell-pac-learning-01 · Jordan & Mitchell: PAC learning *(1 antwoord)*

What does the 'probably approximately correct' (PAC) learning framework study?


- ▫️ **A.** A clustering algorithm for unlabelled data  
  *Fout: PAC is een theoretisch kader, geen clusteralgoritme.*
- ✅ **B.** How error rates, training-set size and other parameters of a learning algorithm relate when the computation must run in polynomial time  
  *Goed: PAC koppelt foutkans, datahoeveelheid en complexiteit aan een polynomiaal rekenbudget.*
- ▫️ **C.** A visualisation method for high-dimensional data  
  *Fout: PAC is geen visualisatiemethode.*
- ▫️ **D.** A method to collect labels through crowdsourcing  
  *Fout: PAC heeft niets met crowdsourcing te maken.*

**Antwoord:** B

**Uitleg:** PAC learning is een theoretisch kader dat statistische grootheden (foutkans, aantal datapunten, complexiteit van de hypotheseklasse) koppelt aan rekenkracht: wat kun je leren binnen een polynomiaal tijdsbudget? 'Probably' slaat op een hoge kans en 'approximately correct' op een kleine fout. Het is geen algoritme, labelmethode of visualisatie.

**Simpel gezegd:** PAC beantwoordt 'hoeveel voorbeelden heb ik nodig om met 95% zekerheid (probably) een model met hooguit 5% fout (approximately correct) te leren, in redelijke tijd?'.

*Bron: Jordan & Mitchell (2015)*


### jordan-mitchell-recommenders-01 · Jordan & Mitchell: recommenders *(1 antwoord)*

Which description of a recommendation system matches the paper?


- ✅ **A.** A machine-learning system based on data that link users to items (purchases, ratings, clicks), which predicts which other items a user will like, for example with collaborative filtering  
  *Goed: een recommender leert uit gebruiker–item-data welke items iemand leuk zal vinden.*
- ▫️ **B.** A rule-based expert system that works without any data  
  *Fout: een recommender is juist datagedreven, geen regelsysteem.*
- ▫️ **C.** A system that ranks users by their privacy risk  
  *Fout: het rangschikt items voor gebruikers, geen gebruikers op privacyrisico.*
- ▫️ **D.** A reinforcement-learning agent that plays games against users  
  *Fout: een recommender speelt geen spellen tegen gebruikers.*

**Antwoord:** A

**Uitleg:** Een recommender systeem leert uit gegevens die gebruikers koppelen aan items (aankopen, ratings, kliks) en voorspelt welke andere items een gebruiker waarschijnlijk interessant vindt, vaak door patronen van vergelijkbare gebruikers te benutten (collaborative filtering). Netflix en Amazon zijn klassieke voorbeelden; het is een datagedreven ML-systeem, geen regelsysteem.

**Simpel gezegd:** Netflix ziet dat mensen die net als jij 'Breaking Bad' keken ook 'Ozark' leuk vonden, en raadt jou dat dus aan. Dat is collaborative filtering.

*Bron: Jordan & Mitchell (2015)*


### utts-multiple-comparisons-01 · Utts: multiple comparisons *(rekenvraag)*

A study relates taking aspirin to 20 different health outcomes, each tested at significance level 0.05, and the media report only the one outcome that came out significant. If aspirin had no effect at all, how many significant results would you expect by chance alone, and what is the problem?


- ▫️ **A.** 0; any significant result must be real  
  *Fout: met 20 toetsen is de kans op minstens één toevalstreffer juist groot.*
- ✅ **B.** About 1; reporting only the significant result is misleading (multiple comparisons)  
  *Goed: 20 × 0.05 = 1, dus één 'significant' resultaat is precies wat toeval oplevert.*
- ▫️ **C.** About 20; every test will be significant  
  *Fout: bij α = 0.05 is maar 5% van de nul-toetsen significant, niet allemaal.*
- ▫️ **D.** About 5; the study had too little power  
  *Fout: het gaat niet om power; 5 zou 20 × 0.25 zijn.*

**Antwoord:** B

**Uitleg:** Bij elke toets met α = 0.05 is er 5% kans op een vals-positief resultaat, dus bij 20 toetsen verwacht je er ongeveer één puur door toeval. Als alleen dat ene significante resultaat in het nieuws komt, lijkt het een ontdekking, terwijl het waarschijnlijk toeval is. Utts noemt dit het multiple-comparisons-probleem; onderzoekers moeten ervoor corrigeren.

**Simpel gezegd:** Als je twintig keer een dobbelsteen gooit en één keer een zes gooit, ben je geen dobbelkampioen. Zo werkt het ook met twintig toetsen en één significant resultaat.

**Berekening:**

- 20 toetsen × 0.05 = **1** verwacht significant resultaat door toeval
- Alleen dat ene resultaat rapporteren → multiple-comparisons-bias

*Bron: Utts (2003) §4*


### jordan-mitchell-theorie-01 · Jordan & Mitchell: theorie *(1 antwoord)*

According to Jordan & Mitchell, what do the 'sample complexity' and 'computational complexity' of a learning algorithm describe?


- ▫️ **A.** Both terms mean the same: the size of the dataset  
  *Fout: het zijn twee verschillende hulpbronnen: data en rekentijd.*
- ▫️ **B.** Sample complexity is the cost of labelling; computational complexity is the cost of storage  
  *Fout: labelkosten en opslag zijn praktische kosten, geen complexiteitsbegrippen uit de paper.*
- ▫️ **C.** Sample complexity is the number of features; computational complexity is the number of classes  
  *Fout: het aantal features of klassen is geen definitie van deze begrippen.*
- ✅ **D.** Sample complexity is how much data is needed to learn accurately; computational complexity is how much computation is needed; theory studies the trade-offs between the two  
  *Goed: data nodig versus rekenwerk nodig, en de afweging daartussen.*

**Antwoord:** D

**Uitleg:** Machine-learningtheorie probeert tegelijk te karakteriseren hoeveel data nodig is (sample complexity) en hoeveel rekenwerk (computational complexity), en hoe die van elkaar afhangen. Met grote datasets worden algoritmen met lineaire of zelfs sublineaire tijd belangrijk; het PAC-kader koppelt deze twee kanten aan elkaar.

**Simpel gezegd:** Leren is als koken voor veel gasten: sample complexity is hoeveel ingrediënten je nodig hebt, computational complexity hoeveel kooktijd. Met meer ingrediënten kun je soms sneller klaar zijn, en omgekeerd.

*Bron: Jordan & Mitchell (2015)*


### jordan-mitchell-methoden-01 · Jordan & Mitchell: methoden *(1 antwoord)*

What are topic models, as described by Jordan & Mitchell?


- ▫️ **A.** A supervised classifier that assigns exactly one label to each document  
  *Fout: topic models zijn unsupervised en geven een mengsel, niet één label.*
- ▫️ **B.** A reinforcement-learning method for chatbots  
  *Fout: topic models hebben niets met beloningen of acties te maken.*
- ✅ **C.** An unsupervised method that views each document as a mixture of topics, where each topic is a probability distribution over words  
  *Goed: documenten zijn mengsels van onderwerpen, en onderwerpen zijn verdelingen over woorden.*
- ▫️ **D.** A method to correct for multiple comparisons  
  *Fout: multiple comparisons is een statistisch probleem uit Utts.*

**Antwoord:** C

**Uitleg:** Topic modeling analyseert documenten zonder labels: elk document is een mengsel van onderwerpen, en elk onderwerp is een kansverdeling over woorden. Zo vind je automatisch thema's in grote tekstcollecties. Het is een voorbeeld van unsupervised learning met een probabilistisch model.

**Simpel gezegd:** Een krantenartikel over een voetbalclub die naar de beurs gaat is bijvoorbeeld 60% 'sport' en 40% 'economie'. Een topic model ontdekt die onderwerpen zelf uit de woorden.

*Bron: Jordan & Mitchell (2015), Fig. 3*


### jordan-mitchell-toekomst-01 · Jordan & Mitchell: toekomst *(1 antwoord)*

Jordan & Mitchell discuss 'lifelong' (never-ending) learning and 'mixed-initiative' (team-based) learning. What do these ideas mean?


- ✅ **A.** Lifelong learners run for years and learn many related skills, using what they learned before to learn the next; mixed-initiative learning lets machines and humans work together as a team to collect and analyse data  
  *Goed: doorlopend veel samenhangende vaardigheden leren, en samenwerken in teams van mensen en machines.*
- ▫️ **B.** Lifelong learning means training one model on one dataset forever; mixed-initiative means mixing training and test data  
  *Fout: lifelong learning gaat juist over veel taken, en train- en testdata mengen is leakage.*
- ▫️ **C.** Lifelong learning is reinforcement learning; mixed-initiative learning is clustering  
  *Fout: het zijn geen synoniemen voor reinforcement learning of clustering.*
- ▫️ **D.** Both mean retraining a model every night on the same data  
  *Fout: elke nacht hertrainen op dezelfde data is geen lifelong learning.*

**Antwoord:** A

**Uitleg:** De meeste ML-systemen leren één functie uit één databron, terwijl mensen jarenlang veel vaardigheden leren, van makkelijk naar moeilijk. Lifelong of never-ending learners proberen dat na te doen: ze leren doorlopend duizenden samenhangende functies en gebruiken eerdere kennis om nieuwe dingen sneller te leren. Mixed-initiative learning laat mensen en machines als team samenwerken, zoals biologen die samen genomische data verzamelen en analyseren.

**Simpel gezegd:** Een mens leert eerst lezen, dan rekenen, dan programmeren, en elke vaardigheid helpt bij de volgende: dat is lifelong learning. Mixed-initiative is een arts en een AI die samen een diagnose stellen.

*Bron: Jordan & Mitchell (2015)*
