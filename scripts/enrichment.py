"""Static feedback for every question: one sentence per option (fb, in option order),
a simple example or memory hook (ex), and extra worked steps where useful (steps)."""

E = {}


def e(id, fb, ex, steps=None):
    E[id] = {"fb": fb, "ex": ex, "steps": steps}


# ------------------------------------------------------------------ Wooclap
e("W38", ["Fout: dat een document weinig woorden bevat verklaart dat de matrix sparse is, niet waarom er zoveel dimensies zijn.",
          "Fout: als elk woord een feature wordt, krijg je juist heel veel dimensies.",
          "Goed: elk woord uit de collectie wordt een feature, dus tienduizenden dimensies.",
          "Fout: tekstdata is hoog-dimensionaal; 'weinig woorden per document' gaat over sparsity."],
  "Stel je een spreadsheet voor met een kolom voor elk woord uit het woordenboek: 50.000 kolommen. Een tweet vult er maar 15 van, de rest is 0. Veel kolommen = hoog-dimensionaal, bijna alles 0 = sparse.")
e("W39", ["Fout: normaliseren verandert niets aan de bias van het model.",
          "Fout: overfitting voorkom je met regularisatie of meer data, niet met normaliseren.",
          "Goed: op dezelfde schaal telt elke feature vooraf even zwaar mee.",
          "Fout: je kunt elke feature ook zonder normaliseren gebruiken, alleen weegt hij dan oneerlijk."],
  "Vergelijk huizen op 'prijs in euro's' (300.000) en 'aantal kamers' (4). Zonder schaling lijkt de prijs duizenden keren belangrijker, puur omdat het getal groter is. Normaliseren zet beide op dezelfde meetlat.")
e("W40", ["Goed: kNN bewaart de voorbeelden en vergelijkt pas bij het voorspellen.",
          "Fout: PCA is dimensiereductie, geen model om mee te voorspellen.",
          "Fout: een Random Forest leert vooraf een ensemble van bomen.",
          "Fout: een SVM leert vooraf een hyperplane, dus model-based."],
  "Example-based is als een nieuwe collega die bij elke vraag in het archief zoekt naar het meest vergelijkbare oude geval. Model-based is een collega die vooraf vuistregels heeft geleerd en het archief niet meer nodig heeft.")
e("W41", ["Goed: een extra 0/1-kolom 'was missend' is een methode uit de slides.",
          "Goed: regressie-imputatie voorspelt de ontbrekende waarde uit de andere features.",
          "Fout: 'Principle Component Replacement' is geen bestaande methode.",
          "Goed: Complete Case Analysis laat de onvolledige rijen weg.",
          "Fout: Random Forest is een voorspelmodel, geen methode om met missende waarden om te gaan."],
  "Een enquête waarin mensen hun leeftijd niet invulden: je kunt die mensen weglaten (CCA), noteren dát ze het niet invulden (indicator), of hun leeftijd schatten uit hun andere antwoorden (regressie-imputatie).")
e("W42", ["Fout: enquêtes meten meningen en gedrag; ze geven geen 'zeer accurate voorspellingen'.",
          "Fout: enquêtes zijn juist een relatief goedkope manier om veel mensen te bereiken.",
          "Fout: sturende vragen zijn een vorm van response bias, maar 'makkelijk te manipuleren' is niet het typische probleem.",
          "Goed: lage respons en response bias zijn de klassieke problemen van enquêtes."],
  "Een supermarkt mailt een tevredenheidsenquête. Vooral klanten die heel blij of heel boos zijn vullen hem in, en de rest negeert hem. De uitkomst zegt dan vooral iets over die twee groepen.")
e("W43", ["Fout: alleen op accuracy sturen kan een kleine groep juist benadelen.",
          "Fout: het aantal features per klasse heeft niets met eerlijkheid te maken.",
          "Goed: geen bias, en even goed presteren voor verschillende groepen.",
          "Fout: meer features voorkomt underfitting, maar maakt een model niet eerlijker."],
  "Een sollicitatiemodel dat voor mannen 90% goed zit en voor vrouwen 60% is oneerlijk, ook al is de gemiddelde accuracy hoog. Fairness = voor iedere groep even betrouwbaar.")
e("W44", ["Fout: een complexer model is juist moeilijker te verantwoorden.",
          "Goed: documentatie en logs maken achteraf na te gaan wie wat besliste en waarom.",
          "Fout: snelheid van uitrollen zegt niets over verantwoording.",
          "Fout: zonder menselijk toezicht is er juist niemand verantwoordelijk."],
  "Net als een zwarte doos in een vliegtuig: als er iets misgaat, wil je kunnen terugkijken wat er gebeurde. Logs en documentatie zijn de zwarte doos van een ML-model.")
e("W45", ["Fout: het zijn vier verschillende datasets, niet vier technieken op dezelfde data.",
          "Goed: vier datasets met dezelfde statistieken die er op dezelfde soort plot totaal anders uitzien.",
          "Fout: ze zijn juist alle vier op dezelfde manier getekend.",
          "Fout: een trend die omdraait per groep is Simpson's paradox."],
  "Vier klassen hebben precies hetzelfde gemiddelde cijfer. Pas als je de cijfers per leerling tekent, zie je dat de ene klas netjes verdeeld is en de andere bestaat uit enen en tienen. Kijk dus altijd naar de grafiek.")
e("W46", ["Fout: structured data zijn tabellen met relaties in een database (SQL).",
          "Fout: semi-structured zijn formaten zoals JSON, XML, CSV en NoSQL.",
          "Goed: de slides noemen tijdreeksen (sensordata) als unstructured data."],
  "Een hartslagmeter spuugt elke seconde een getal uit: een eindeloze stroom zonder kolommen of relaties. Net als beeld en geluid valt dat onder unstructured.")
e("W47", ["Fout: structured is een relationele database met een vast schema, zoals MySQL.",
          "Goed: NoSQL (zoals ElasticSearch) staat in de slides bij semi-structured data.",
          "Fout: unstructured is bijvoorbeeld beeld, tekst of geluid."],
  "Een NoSQL-database is als een map met JSON-bestanden: elk document heeft velden, maar niet elk document hoeft dezelfde velden te hebben. Wel structuur, geen vast schema = semi-structured.")
e("W48", ["Fout: Petri dishes zijn kweekschaaltjes uit de biologie.",
          "Goed: Petri nets zijn een formele taal om processen te modelleren.",
          "Fout: een sociaal netwerk beschrijft relaties tussen mensen, geen procesverloop.",
          "Goed: BPMN (hier gespeld als 'BMPN') is de standaardnotatie voor bedrijfsprocessen.",
          "Fout: een gewone graaf heeft geen vaste semantiek voor processen.",
          "Fout: 'Business Graph Notation' bestaat niet."],
  "Ezelsbruggetje: de twee formele procestalen uit het college zijn 'PN en BPMN': Petri Nets voor de wiskunde, BPMN voor de praktijk.")
e("W49", ["Fout: actieve elementen of gebeurtenissen zijn transitions (vierkantjes).",
          "Fout: de causale relaties leggen de arcs (pijlen) vast.",
          "Goed: places zijn passief, bevatten tokens en stellen toestanden of voorwaarden voor.",
          "Fout: de flow ontstaat door transitions die vuren, niet door places."],
  "Een place is als een parkeerplaats: auto's (tokens) staan er stil te wachten. Een transition is de slagboom die opengaat en ze doorlaat.")
e("W50", ["Fout: precies één pad kiezen is een XOR-split (ruit met een kruis).",
          "Fout: parallelle takken samenvoegen is een AND-join, geen split.",
          "Fout: een lus is geen gateway-split.",
          "Goed: een AND-split activeert alle uitgaande paden tegelijk."],
  "Een AND-split is als 'iedereen aan de slag': na de bestelling gaat het magazijn inpakken én de boekhouding factureren, tegelijk. Bij een XOR-split kies je één weg.")

e("W01", [
    "Fout: bij een normale verdeling zijn mean en median vrijwel gelijk, dus de mediaan voegt dan niets toe.",
    "Goed: uitschieters aan één kant trekken het gemiddelde mee, terwijl de mediaan op zijn plek blijft.",
    "Fout: zonder uitschieters zijn mean en median ongeveer gelijk; dan is de mediaan niet extra informatief.",
    "Fout: bij scheve data met uitschieters is de mediaan juist wél informatiever."],
  "Tien mensen in een café verdienen €3.000; dan loopt een miljardair binnen. Het gemiddelde inkomen schiet naar miljoenen, de mediaan blijft €3.000. Ezelsbruggetje: de mediaan 'staat in het midden van de rij' en trekt zich niets aan van één reus achteraan.")
e("W02", [
    "Goed: de TOTAL-staaf staat waar je 'jaar 6' verwacht en laat de jaarwaarden klein lijken.",
    "Fout: de jaarstaven zijn niet cumulatief en ze dalen juist (120 → 10).",
    "Fout: 120 + 100 + 60 + 35 + 10 = 325, dus het totaal klopt.",
    "Goed: er staan geen labels of schaalwaarden op de y-as."],
  "Stel dat je je weekuitgaven per dag in een grafiek zet en daarnaast een staaf 'hele week'. Die laatste staaf is zo hoog dat alle dagen piepklein lijken, terwijl hij iets totaal anders meet. Totalen horen in een apart getal of een aparte grafiek.")
e("W03", ["Fout: recall 0 zou betekenen dat geen enkele echte kat als kat is herkend, maar dat gebeurde 10 keer.",
          "Goed: 10 van de 30 echte katten (kolom 'Truth: Cat') zijn gevonden, dus recall = 1/3.",
          "Fout: 1/2 is 10 van de 20 kat-voorspellingen (de rij), dat is de precision.",
          "Fout: recall 1 zou betekenen dat geen enkele kat als hond is geclassificeerd, maar dat gebeurde 20 keer."],
  "Denk aan een zoekhond die katten moet vinden: recall is 'hoeveel van alle katten in het huis heb je gevonden?'. Er waren er 30, hij vond er 10, dus een derde. Ezelsbruggetje: Recall = Real (kolom van de echte klasse).")
e("W04", ["Fout: 181 hoort niet bij label 1; de TP van label 1 is 52.",
          "Fout: dit is TP/(TP+FN), de recall (kolom), niet de precision.",
          "Goed: rij 'Predicted 1' geeft 52 goed van 64 voorspellingen, dus 0.8125.",
          "Fout: het getal klopt, maar precision is TP/(TP+FP), niet TP/(TP+FN)."],
  "Precision is 'als het alarm afgaat, hoe vaak klopt het dan?'. Het model riep 64 keer 'label 1' en had 52 keer gelijk. Ezelsbruggetje: Precision = Predicted (rij van wat het model zei).")
e("W05", ["Fout: 181 hoort niet bij label 1 en de formule is die van precision.",
          "Goed: van de 60 echte items met label 1 zijn er 52 gevonden, dus ≈ 0.866.",
          "Fout: dit is TP/(TP+FP), de precision (rij), al staat er 'Recall' voor.",
          "Fout: de formule klopt, maar 3+7+2 zijn de FP's uit de rij; de FN's staan in de kolom (2+5+1)."],
  "Recall is 'van alle echte gevallen, hoeveel heb je er gevangen?'. Een visnet dat 52 van de 60 vissen vangt heeft recall 0.87, los van hoeveel rommel er nog meer in het net zit.")
e("W06", ["Fout: benchmarkdatasets zoals ImageNet zijn juist groot.",
          "Fout: herbruikbaarheid is een voordeel; iedereen kan dezelfde data opnieuw gebruiken.",
          "Goed: dit is géén voordeel, want voor veel specifieke taken bestaat er geen benchmark.",
          "Fout: vergelijken met anderen is precies wat benchmarks mogelijk maken."],
  "Een benchmark is als een gestandaardiseerd examen: iedereen maakt dezelfde toets, dus je kunt scores vergelijken. Maar voor het specifieke probleem van jouw bedrijf (bijvoorbeeld klachten over jouw product) bestaat zo'n examen meestal niet.")
e("W07", ["Fout: CSV is volgens de slides semi-gestructureerd (vaste kolommen, maar geen database).",
          "Goed: een PDF bevat vrije tekst, dus ongestructureerde data.",
          "Fout: een MySQL-database is het schoolvoorbeeld van gestructureerde data.",
          "Goed: röntgenfoto's zijn beelddata, dus ongestructureerd.",
          "Goed: sensordata zijn tijdreeksen en vallen in de slides onder ongestructureerd."],
  "Gestructureerd is een Excel-achtige tabel met vaste kolommen en relaties, zoals een klantendatabase. Ongestructureerd is alles wat je eerst moet 'vertalen' naar getallen: een e-mail, een foto, een spraakbericht of het trillingssignaal van een brug.")
e("W08", ["Goed: scaling (min-max) zet een feature om naar het bereik [0, 1].",
          "Fout: t-SNE is een niet-lineaire dimensiereductie voor visualisatie.",
          "Goed: standardization zet een feature om naar gemiddelde 0 en standaarddeviatie 1.",
          "Fout: LDA is een supervised dimensiereductietechniek.",
          "Fout: t-SNE en LDA horen er niet bij, dus 'All of the above' klopt niet."],
  "Normaliseren is alle features in dezelfde 'munteenheid' zetten. Huisoppervlak in m² (50–300) en aantal badkamers (1–3) kun je anders niet eerlijk vergelijken; na scaling liggen beide tussen 0 en 1.")
e("W09", ["Fout: bij Simpson's paradox draait een trend om als je groepen samenvoegt; dat zie je hier niet.",
          "Goed: vier datasets met dezelfde statistieken en regressielijn maar een totaal ander beeld.",
          "Fout: het zijn vier keer dezelfde techniek (scatterplot), alleen met andere data.",
          "Fout: PCA zou nieuwe assen tonen; hier zie je gewone x-y-scatterplots."],
  "Vier klassen halen allemaal precies een 7 gemiddeld, maar in de ene klas heeft iedereen een 7 en in de andere de helft een 4 en de helft een 10. Dezelfde samenvatting, totaal andere werkelijkheid: kijk dus altijd naar de grafiek.")
e("W10", ["Goed: 'Happy is up' is een metafoor (een stijgende lijn voelt positief).",
          "Fout: een bar chart is een grafiektype, geen metafoor.",
          "Fout: een 3D-taartdiagram is een (slecht) grafiektype, geen metafoor.",
          "Goed: 'Categories are containers' is een metafoor (groepen tekenen als vakjes of omkaderingen).",
          "Goed: 'Control is up' is een metafoor (wie bovenaan staat, heeft de leiding)."],
  "Denk aan een organogram: de baas staat bovenaan (Control is Up) en afdelingen zijn vakjes (Categories are Containers). Je begrijpt het zonder uitleg, omdat het aansluit bij hoe we over de wereld denken.")
e("W11", ["Fout: clustering evalueer je met maten zoals de Variance Ratio Criterion, niet met KPI's.",
          "Fout: dimensiereductie (zoals PCA) heeft niets met KPI's te maken.",
          "Fout: een KPI is geen trainingstechniek voor modellen.",
          "Goed: een KPI meet de prestaties van (een deel van) een organisatie."],
  "Een KPI is een dashboardmeter voor het bedrijf, zoals 'gemiddelde wachttijd aan de klantenservice' of 'omzet per maand'. Ezelsbruggetje: KPI = de 'cijferlijst' van een afdeling.")
e("W12", ["Fout: binary heeft maar twee klassen, hier zijn het er tien.",
          "Goed: precies één label per cijfer uit tien klassen (0–9), dus multi-class.",
          "Fout: multi-label betekent meerdere labels per afbeelding, maar elk cijfer heeft er precies één.",
          "Fout: het label is een categorie, geen continu getal."],
  "Een postsorteermachine leest een handgeschreven cijfer en moet het in één van tien bakjes (0–9) leggen. Eén bakje per brief = multi-class. Zou een brief in meerdere bakjes tegelijk mogen, dan was het multi-label.")
e("W13", ["Fout: dit is het tegenovergestelde van MCAR (Completely At Random).",
          "Goed: bij MCAR hangt de kans op ontbreken niet af van de ontbrekende waarde zelf (of van iets anders).",
          "Fout: verzonnen; de rankingmaat uit het vak heet MRR (Mean Reciprocal Rank).",
          "Fout: een grapje; MCAR is geen auto."],
  "MCAR is alsof de koffie omvalt over willekeurige vakjes van een enquêteformulier. Welke vakjes nat worden heeft niets met de antwoorden te maken, dus het ontbreken is pure pech.")
e("W14", ["Goed: globaal = gedrag van het hele model, lokaal = uitleg van één voorspelling.",
          "Fout: snelheid is niet het onderscheid; dat hangt af van de methode.",
          "Fout: globale methoden zoals SHAP (gemiddeld) werken op elk model, niet alleen op lineaire.",
          "Fout: een uitleg die voor alle instanties geldt, is juist globaal."],
  "Globaal: 'Bij deze bank telt inkomen gemiddeld het zwaarst mee bij leningen.' Lokaal: 'Jóuw lening werd afgewezen vooral door je korte arbeidscontract.' Het ene gaat over het model, het andere over jou.")
e("W15", ["Fout: R² is een standaardmaat voor hoe goed een regressiemodel de variantie verklaart.",
          "Fout: RMSE is juist een standaard regressiemaat (wortel van de gemiddelde gekwadrateerde fout).",
          "Goed: precision is een classificatiemaat en past niet bij continue voorspellingen.",
          "Fout: MAE (gemiddelde absolute fout) is een standaard regressiemaat."],
  "Bij een huisprijsvoorspelling vraag je 'hoeveel euro zat ik ernaast?' (MAE, RMSE), niet 'hoeveel van mijn alarmen waren terecht?' (precision). Regressie = afstand tot het echte getal.")
e("W16", ["Fout: een black box is per definitie niet transparant, hoe accuraat ook.",
          "Goed: documenteren hoe input tot output leidt, maakt het model transparanter.",
          "Fout: snel uitrollen zegt niets over transparantie en kan het zelfs verminderen.",
          "Fout: complexiteit boven begrijpelijkheid maakt een model juist minder transparant."],
  "Transparantie is als een bijsluiter bij een medicijn: je ziet wat erin zit en hoe het werkt. Een model zonder documentatie is een pil zonder bijsluiter.")
e("W17", ["Fout: 'binary regression' is geen taaktype; spam is een categorie, geen getal.",
          "Fout: multi-label betekent meerdere labels per bericht.",
          "Goed: twee klassen en precies één per bericht: binary classification.",
          "Fout: multi-class heeft meer dan twee klassen.",
          "Fout: regressie voorspelt een continu getal.",
          "Fout: ranking sorteert items; hier krijgt elk bericht een label."],
  "Een spamfilter is een portier met twee deuren: 'inbox' of 'spambox'. Elke mail gaat door precies één deur, dus binary classification.")
e("W18", ["Fout: SHAP visualiseert geen beslisbomen.",
          "Goed: SHAP verdeelt de voorspelling eerlijk over de features met Shapley values uit de speltheorie.",
          "Fout: synthetische data maken doet SMOTE, niet SHAP.",
          "Fout: dimensiereductie doen PCA en t-SNE, niet SHAP."],
  "Drie vrienden delen een taxirit; Shapley values bepalen eerlijk wie hoeveel moet betalen op basis van ieders bijdrage. SHAP doet hetzelfde met features: welke feature 'betaalt' hoeveel van de voorspelling?")
e("W19", ["Fout: PCA is dimensiereductie, geen uitlegmethode.",
          "Goed: SHAP is een model-agnostische XAI-methode (lokaal én globaal).",
          "Fout: MCAR is een type missing data.",
          "Goed: Random Forest feature importances zijn een globale, model-intrinsieke uitleg.",
          "Goed: LIME is een lokale, model-agnostische XAI-methode.",
          "Fout: Gaussian Process Regression is een voorspelmodel.",
          "Fout: een SVM is een classificatiemodel, geen uitlegmethode."],
  "XAI-methoden beantwoorden 'waarom zei het model dit?'. SHAP, LIME en feature importances geven dat antwoord; PCA, SVM en GPR zijn gereedschap om data te verwerken of te voorspellen, en MCAR gaat over missende data.")
e("W20", ["Fout: er staan geen getallen bij, dus de grafiek toont niet hoeveel data groepen gebruiken.",
          "Fout: er is helemaal geen as, dus 'niet bij nul beginnen' is niet het probleem.",
          "Goed: geen as en geen getallen, dus de balklengtes zijn puur illustratief en suggereren een kwantiteit.",
          "Fout: de grafiek suggereert getallen die er niet zijn, dat is misleidend."],
  "Het is alsof iemand met handgebaren laat zien 'zóveel, zóveel en zóóóveel', maar nooit een getal noemt. Het lijkt een meting, maar het is decoratie.")
e("W21", ["Fout: een SVM leert een model (het hyperplane), dus model-based.",
          "Fout: een beslisboom leert regels uit de data, dus model-based.",
          "Goed: kNN bewaart de voorbeelden en vergelijkt pas bij het voorspellen.",
          "Fout: een Random Forest leert een ensemble van bomen.",
          "Fout: een neuraal netwerk leert gewichten, dus model-based.",
          "Fout: PCA is dimensiereductie, geen classificatiemethode."],
  "kNN werkt zoals wanneer je een nieuwe buurt inschat: 'de drie dichtstbijzijnde huizen zijn duur, dus dit huis ook'. Je onthoudt alle voorbeelden in plaats van een regel te leren.")
e("W22", ["Goed: kNN gebruikt afstanden in de vectorruimte; nabij = vergelijkbaar.",
          "Fout: Random Forests splitsen op drempels per feature, zonder afstanden.",
          "Goed: een SVM is een vectorruimtemodel dat aaneengesloten klassegebieden scheidt.",
          "Fout: beslisbomen splitsen op losse feature-drempels, niet op nabijheid.",
          "Goed: een neuraal netwerk trekt grenzen in de vectorruimte en rekent op aaneengesloten klassegebieden.",
          "Goed: logistische regressie trekt een lineaire grens in de vectorruimte tussen twee aaneengesloten gebieden."],
  "De contiguity hypothesis is 'soort zoekt soort': katten liggen in de feature-ruimte in één gebied bij elkaar, honden in een ander. Alles wat grenzen trekt of buren zoekt in die ruimte (kNN, SVM, logistische regressie, ANN) rekent daarop; bomen splitsen gewoon per feature.")
e("W23", ["Fout: bij een niet-lineair verband past een rechte lijn slecht.",
          "Goed: lineaire regressie veronderstelt een lineair verband tussen X en Y.",
          "Fout: de fouten moeten juist onafhankelijk (ongecorreleerd) zijn.",
          "Fout: bij regressie is Y continu; een discrete Y vraagt om classificatie."],
  "Hoe meer m², hoe hoger de huisprijs, ongeveer langs een rechte lijn: dat is lineair. Voor iets als 'groei die eerst snel en dan steeds langzamer gaat' is een rechte lijn de verkeerde vorm.")
e("W24", ["Goed: data-driven is een van de twee paradigma's (begin bij de data).",
          "Fout: 'ML-driven research' is geen paradigma uit het vak.",
          "Goed: question-driven is het andere paradigma (begin bij een hypothese).",
          "Fout: 'curiosity-driven research' wordt in het vak niet als paradigma genoemd."],
  "Question-driven is een detective met een verdachte die bewijs zoekt. Data-driven is een detective die eerst alle camerabeelden bekijkt en dan pas ziet wie verdacht is.")
e("W25", ["Fout: eerst een hypothese en dan data verzamelen is question-driven.",
          "Goed: patronen ontdekken in bestaande data zonder vooraf gestelde hypothese is data-driven.",
          "Fout: een A/B-test toetst een vooraf gestelde vraag, dus question-driven.",
          "Fout: interviews met experts zijn kwalitatief onderzoek, geen data-driven analyse."],
  "Albert Heijn kijkt in de kassadata en ontdekt dat chips en bier vaak samen worden gekocht, zonder dat iemand dat had bedacht. Dat is data-driven: de data brengen de vraag.")
e("W26", ["Fout: een histogram toont de vorm, maar losse uitschieters vallen weg in een bin met weinig hoogte.",
          "Fout: lijnplots tonen verloop in de tijd, niet speciaal uitschieters.",
          "Goed: een boxplot tekent uitschieters als losse punten buiten de whiskers.",
          "Fout: een taartdiagram toont aandelen, geen uitschieters."],
  "Een boxplot is als een klassenfoto waar de 'gewone' leerlingen in het blok staan en de uitzonderingen als losse stipjes ernaast. Die stipjes zijn je outliers.")
e("W27", ["Fout: de verdeling van één variabele toon je met een histogram of boxplot.",
          "Fout: correlaties toon je met een correlatiematrix of heatmap.",
          "Goed: een dendrogram toont hoe hiërarchische clustering clusters stap voor stap samenvoegt.",
          "Fout: beslisgrenzen teken je in een scatterplot van de feature-ruimte."],
  "Een dendrogram is een stamboom voor data: onderaan staan losse punten, en hoe hoger je komt, hoe meer 'families' samensmelten tot grotere groepen.")
e("W28", ["Goed: transities zijn de actieve elementen: gebeurtenissen of activiteiten.",
          "Fout: de causale relatie wordt weergegeven door de arcs (pijlen).",
          "Fout: dit beschrijft places (cirkels), de passieve elementen.",
          "Fout: de controlestroom ontstaat door tokens die over arcs bewegen, niet door de transitie zelf."],
  "In een restaurant zijn de tafels en de keukenbalie de places (waar dingen liggen of wachten) en zijn 'koken', 'opdienen' en 'afrekenen' de transities (wat er gebeurt). Rechthoek = actie.")
e("W29", ["Fout: alle input-places moeten een token hebben, niet maar één.",
          "Fout: de output-places mogen gewoon al tokens bevatten.",
          "Goed: een transitie is enabled als elke input-place minstens één token heeft.",
          "Fout: enabling hangt af van de huidige marking, niet van een eindtoestand."],
  "Een taart bakken kan pas als je eieren én bloem én suiker hebt (elke input-place een token). Heb je alleen eieren, dan gebeurt er niets. Na het bakken zijn de ingrediënten op en staat er een taart (output).",
  steps="- Regel: transitie t is enabled ⇔ elke input-place van t bevat ≥ 1 token\n- Vuren: haal 1 token uit elke input-place en leg 1 token in elke output-place")
e("W30", ["Fout: fitness gaat over het kunnen afspelen van het gedrag in de log.",
          "Fout: simplicity gaat over een zo eenvoudig mogelijk model.",
          "Fout: generalization gaat over overfitting voorkomen, niet underfitting.",
          "Goed: precision verbiedt gedrag dat niets met de log te maken heeft, tegen underfitting."],
  "Een routebeschrijving 'je mag elke straat in elke volgorde nemen' brengt je altijd aan (perfecte fitness), maar is waardeloos: veel te weinig precisie. Precision zegt: sta alleen toe wat lijkt op wat er echt gebeurt.")
e("W31", ["Fout: discovery is een van de drie typen (model maken uit de log).",
          "Fout: conformance checking is een van de drie typen (model vs. log).",
          "Fout: enhancement is een van de drie typen (model verrijken met log-info).",
          "Goed: process automation (zoals RPA) is geen type process mining."],
  "Ezelsbruggetje D-C-E: Discovery (tekenen hoe het gaat), Conformance (controleren of het gaat zoals gepland), Enhancement (verbeteren met extra info zoals wachttijden). Automatiseren is een ander vak.")
e("W32", ["Fout: een model genereren uit de log is process discovery.",
          "Goed: conformance checking vergelijkt het model met de echte log om afwijkingen te vinden.",
          "Fout: resttijd voorspellen is operational support / enhancement.",
          "Fout: resourceoptimalisatie hoort bij enhancement en procesverbetering."],
  "Het protocol zegt 'eerst betalen, dan leveren'. Conformance checking kijkt in de log of het magazijn ooit levert vóór de betaling binnen is. Het is een audit: klopt de praktijk met het boekje?")
e("W33", ["Fout: k-means clustert zonder labels, dus unsupervised.",
          "Fout: PCA gebruikt geen labels, dus unsupervised.",
          "Goed: huisprijzen voorspellen uit gelabelde voorbeelden met bekende prijzen is supervised.",
          "Fout: association rule mining zoekt patronen zonder labels, dus unsupervised."],
  "Supervised learning is leren met een antwoordenblad: je ziet duizend huizen mét verkoopprijs en leert daaruit de prijs van een nieuw huis te schatten.")
e("W34", ["Fout: cross-validation kost juist méér rekentijd, omdat je meerdere keren traint.",
          "Goed: het schat hoe goed het model generaliseert en helpt overfitting te herkennen.",
          "Fout: feature selection is een aparte stap (bijvoorbeeld met mutual information).",
          "Fout: class imbalance los je op met over- of undersampling (zoals SMOTE)."],
  "Cross-validation is als een student die niet één, maar tien verschillende proeftentamens maakt. Het gemiddelde cijfer zegt veel betrouwbaarder hoe goed je echt bent dan één toevallig makkelijk tentamen.")
e("W35", ["Fout: slecht op train én test is underfitting.",
          "Fout: dit beschrijft een goed generaliserend model, niet overfitting.",
          "Goed: het model leert de trainingsdata (met ruis) uit het hoofd en faalt op nieuwe data.",
          "Fout: te simpel zijn is underfitting."],
  "Overfitting is een student die de antwoorden van het oefententamen uit het hoofd leert. Bij precies dezelfde vragen scoort hij een 10, maar bij nieuwe vragen op het echte tentamen zakt hij.")
e("W36", ["Fout: t-SNE behoudt lokale buurten en maximaliseert geen variantie.",
          "Goed: PCA vindt orthogonale assen die achtereenvolgens de meeste variantie vangen.",
          "Fout: k-means is een clusteralgoritme, geen dimensiereductie.",
          "Fout: beslisbomen zijn classificatie- of regressiemodellen."],
  "PCA is als een foto van een 3D-object vanuit de hoek waarin je de meeste vorm ziet. Je verliest één dimensie, maar behoudt zoveel mogelijk van het verschil tussen de punten.")
e("W37", ["Fout: geheugen is niet de reden; het gaat om eerlijke evaluatie.",
          "Goed: anders lekt informatie uit de testset in de training (data leakage) en is je score te optimistisch.",
          "Fout: scaling kan prima grote datasets aan.",
          "Fout: de testset hoeft niet hetzelfde gemiddelde te hebben; hij moet juist ongezien blijven."],
  "Het is alsof je tijdens het leren al het gemiddelde cijfer van het echte tentamen kent. Je 'oefenscore' wordt dan te mooi. Bereken het gemiddelde voor scaling dus alleen op je eigen oefenmateriaal (de trainset).")

# ------------------------------------------------------------------ L01–L02
e("N01", ["Goed: de as begint bij 33, waardoor een klein verschil enorm lijkt.",
          "Fout: een taartdiagram is slechter leesbaar en lost de vertekening niet op.",
          "Fout: sorteren verandert niets aan de afgekapte as.",
          "Fout: bij staven moet de lengte evenredig zijn met de waarde, dus inzoomen is misleidend."],
  "Twee mensen van 1,78 m en 1,80 m. Als je de meetlat bij 1,77 m laat beginnen, lijkt de tweede drie keer zo lang. Staven moeten bij nul beginnen.")
e("N02", ["Fout: 2× klopt alleen als je maar één dimensie (de hoogte) schaalt.",
          "Goed: hoogte ×2 en breedte ×2 geeft oppervlakte ×4.",
          "Fout: 8× krijg je pas bij een 3D-icoon (volume), niet bij 2D.",
          "Fout: √2 zou kloppen als je de oppervlakte (niet de zijden) had verdubbeld."],
  "Een pizza met twee keer zo grote diameter heeft vier keer zoveel pizza. Zo werkt het ook met iconen: twee keer zo hoog én breed is vier keer zoveel 'inkt'.")
e("N03", ["Goed: perspectief laat voorste taartpunten groter lijken dan ze zijn.",
          "Goed: een regenboog heeft geen logische volgorde en is lastig voor kleurenblinden.",
          "Goed: grote, dunbevolkte regio's domineren het kaartbeeld terwijl er weinig mensen wonen.",
          "Fout: een y-as vanaf nul is juist de correcte keuze bij staven.",
          "Fout: viridis is een aanbevolen, kleurenblind-vriendelijke kleurenschaal."],
  "Op een verkiezingskaart van de VS lijkt het hele land rood, omdat lege staten als Wyoming veel oppervlakte hebben. Maar er wonen meer mensen in een paar kleine, blauwe stedelijke gebieden. Oppervlakte is geen aantal mensen.")
e("N04", ["Goed: A wint in beide subgroepen, B wint in totaal; dat is Simpson's paradox.",
          "Fout: B is in geen van beide subgroepen beter (87% < 93%, 69% < 73%).",
          "Fout: in totaal scoort B hoger (83% vs. 78%).",
          "Fout: het is precies andersom: A wint in de groepen, B in totaal."],
  "Een topchirurg krijgt de zwaarste patiënten en heeft daardoor gemiddeld meer sterfgevallen dan een beginner met lichte gevallen, terwijl hij per type operatie beter is. Vergelijk dus binnen groepen.")
e("N05", ["Goed: een violin plot toont de volledige vorm van een verdeling, ook twee pieken.",
          "Goed: een Sankey toont stromen tussen stappen met breedte als hoeveelheid.",
          "Goed: een treemap toont hiërarchisch deel-van-geheel als geneste rechthoeken.",
          "Goed: een chord diagram toont stromen tussen meerdere entiteiten in beide richtingen.",
          "Fout: met 12 vergelijkbare stukken zijn hoeken niet te vergelijken; gebruik een barplot.",
          "Fout: absolute aantallen op een choropleth tonen vooral bevolkingsdichtheid; normaliseer per inwoner."],
  "Kies de grafiek bij de vraag: 'hoe ziet de verdeling eruit?' → violin/boxplot; 'waar stroomt het heen?' → Sankey/chord; 'wat is het deel van het geheel?' → treemap; 'hoe zit het per regio?' → choropleth met per-inwonercijfers.")
e("N06", ["Fout: niet specifiek, niet meetbaar en zonder deadline.",
          "Goed: specifiek, meetbaar (uren), realistisch en met een deadline.",
          "Fout: niet meetbaar en niet realistisch.",
          "Fout: geen concrete streefwaarde en geen deadline."],
  "'Ik wil fitter worden' is geen SMART-doel; 'ik wil op 1 maart 5 km hardlopen binnen 30 minuten' wel. Een KPI werkt hetzelfde: getal, eenheid en datum.")
e("N07", ["Fout: 3-NN geeft 'stay', en kNN leert geen model.",
          "Goed: 2 van de 3 dichtstbijzijnde buren zijn 'stay', en kNN is example-based.",
          "Fout: met k = 3 wint 'stay', ook al is de allerdichtste buur 'churn'.",
          "Fout: de voorspelling klopt, maar kNN is niet model-based."],
  "Je verhuist en vraagt de drie dichtstbijzijnde buren of ze hun energiecontract opzeggen. Twee zeggen 'nee', dus je gokt dat jij ook blijft. Met meer buren (k = 5) kan de uitkomst omslaan.")
e("N08", ["Goed: een SVM maximaliseert de marge tot de dichtstbijzijnde punten (support vectors).",
          "Goed: in n dimensies is het hyperplane n − 1-dimensionaal, dus 2D bij 3 features.",
          "Goed: de kernel trick maakt niet-lineair scheidbare data lineair scheidbaar in een hogere dimensie.",
          "Fout: dit beschrijft kNN, niet SVM.",
          "Fout: dankzij de kernel trick kan een SVM ook niet-lineaire grenzen leren."],
  "Een SVM legt de breedst mogelijke 'straat' tussen twee groepen huizen. Kan dat niet met een rechte straat, dan til je de huizen in een extra dimensie op (kernel trick) zodat een plat vlak ze wél scheidt.")
e("N09", ["Goed: z = 4 + 4 = 8, en 8 < 9 betekent binnen de cirkel, dus klasse A.",
          "Fout: z = 4 vergeet dat je beide coördinaten moet kwadrateren en optellen.",
          "Fout: z = 8 < 9 ligt binnen de cirkel, en binnen is klasse A, niet B.",
          "Fout: (2 + 2)² = 16 kwadrateert de som in plaats van de losse termen."],
  "Denk aan een dartbord: z = x² + y² is de 'afstand tot de roos' in het kwadraat. Alles met z onder 9 ligt binnen de ring met straal 3, dus in de roos (klasse A).")
e("N10", ["Goed: z = −0.5, ReLU zet dat op 0 en de sigmoid geeft ongeveer 0.38.",
          "Fout: ReLU laat geen negatieve waarden door; max(−0.5, 0) = 0.",
          "Fout: het teken van z is verkeerd; 0.5 − 2 + 1 = −0.5.",
          "Fout: z = −1.5 vergeet de bias b = 1."],
  "Een neuron is een stemmachine: inputs × gewichten optellen, plus een 'startbonus' (bias). ReLU is een poortwachter die alleen positieve stemmen doorlaat; de sigmoid zet de score om in een kans tussen 0 en 1.")
e("N11", ["Goed: h = [2, 1] en y = 2 − 2 = 0, en de verborgen laag maakt XOR lineair scheidbaar.",
          "Fout: XOR van [1, 1] is juist 0 (niet beide tegelijk).",
          "Fout: h = [1, 0] hoort bij de inputs [0, 1] en [1, 0], niet bij [1, 1].",
          "Fout: ReLU(1 + 1 − 1) = 1, dus h₂ is niet 0."],
  "XOR is 'óf koffie óf thee, maar niet allebei'. Eén rechte lijn kan dat niet scheiden. De verborgen laag maakt eerst nieuwe kenmerken ('minstens één drankje', 'allebei') waarna een simpele regel wél werkt.")
e("N12", ["Goed: e³ / (e³ + e¹ + e⁰) ≈ 20.09 / 23.80 ≈ 0.844.",
          "Fout: 3 / (3 + 1 + 0) normaliseert zonder exponent; dat is geen softmax.",
          "Fout: 1/3 zou gelden als alle scores gelijk waren.",
          "Fout: 3 is de ruwe score, geen kans (kansen liggen tussen 0 en 1)."],
  "Softmax is een talentenjacht waarbij de jury elke score 'opblaast' met e^x en daarna het percentage van de totale stemmen uitrekent. De favoriet krijgt een veel groter deel dan zijn ruwe score doet vermoeden.")
e("N13", ["Goed: loss (cross-entropy) meet de fout, gradient descent verkleint hem en backpropagation verdeelt de updates over alle lagen.",
          "Fout: alleen in het XOR-voorbeeld zijn de gewichten met de hand gekozen; normaal worden ze geleerd.",
          "Fout: feedforward betekent juist géén cycli.",
          "Fout: softmax is de output-functie, niet de loss, en alle lagen worden bijgewerkt."],
  "Trainen is als darten met feedback: je gooit (voorspelling), ziet hoe ver je ernaast zat (loss), en past je worp aan (gradient descent). Backpropagation vertelt elke spier in je arm hoeveel hij moet bijsturen.")

# ------------------------------------------------------------------ L03
e("N14", ["Fout: bij MCAR hangt het ontbreken nergens van af, maar hier wel van het inkomen.",
          "Fout: bij MAR hangt het ontbreken af van een ándere gemeten variabele, niet van de waarde zelf.",
          "Goed: het ontbreken hangt af van de ontbrekende waarde zelf (hoog inkomen), dus MNAR.",
          "Fout: 'monotone' is een patroon in de data, geen verklaring waaróm iets ontbreekt."],
  "Vraag op een feestje 'hoeveel verdien je?'. Juist de topverdieners zwijgen. Het gat in je data zit dus precies bij de hoge waarden, en dat kun je niet zomaar met het gemiddelde opvullen.")
e("N15", ["Goed: stroomstoring = puur toeval (MCAR), geslacht = andere variabele (MAR), bijwerkingen = de oorzaak zelf (MNAR).",
          "Fout: geslacht is een gemeten variabele, dus case 2 is MAR, niet MNAR.",
          "Fout: een willekeurige stroomstoring is MCAR, niet MAR.",
          "Fout: de volgorde is precies omgedraaid voor case 1 en 3."],
  "Ezelsbruggetje: MCAR = muntje (puur toeval), MAR = 'Andere variabele Regelt het' (bijvoorbeeld geslacht), MNAR = 'Niet Aan te Raden' om te negeren, want de waarde zelf veroorzaakt het gat.")
e("N16", ["Fout: univariaat betekent dat maar één variabele missende waarden heeft.",
          "Goed: na uitval ontbreekt alles daarna; dat is een monotoon patroon.",
          "Fout: arbitrary is de restcategorie zonder vaste structuur.",
          "Fout: MCAR is een mechanisme, geen patroon."],
  "Monotoon is als een Netflix-serie waar iemand na aflevering 3 afhaakt: alle latere afleveringen zijn 'leeg'. Er komt niet ineens weer een gekeken aflevering 7 tussendoor.")
e("N17", ["Goed: CCA gooit hele rijen weg en verliest zo veel data.",
          "Goed: mean-imputatie is simpel, maar maakt de spreiding kunstmatig kleiner.",
          "Goed: MIV bewaart 'was missend' als extra feature, ten koste van meer features.",
          "Goed: regressie-imputatie schat de waarde uit de andere features (bijvoorbeeld met kNN).",
          "Fout: bij MNAR geeft CCA juist vertekende resultaten.",
          "Fout: 'most frequent' (modus) is juist dé methode voor categorische features."],
  "Een leeg vakje in een enquête kun je: de hele enquête weggooien (CCA), het gemiddelde invullen (mean), een vlaggetje 'niet ingevuld' zetten (MIV), of slim gokken op basis van de andere antwoorden (regressie-imputatie).")
e("N18", ["Fout: grid search probeert alle combinaties systematisch, zonder te leren van eerdere resultaten.",
          "Fout: random search trekt willekeurige combinaties, ook zonder te leren.",
          "Goed: Bayesian optimization bouwt een model van eerdere resultaten en kiest slim het volgende punt.",
          "Fout: cross-validation is een evaluatiemethode, geen zoekstrategie."],
  "Grid search is elk vakje van een schatkaart omspitten, random search is willekeurig graven, en Bayesian optimization graaft waar de eerdere vondsten op wijzen.")
e("N19", ["Goed: F1 = 2 · 0.6 · 0.75 / 1.35 ≈ 0.667.",
          "Fout: 0.60 is alleen de precision (30/50).",
          "Fout: 0.75 is alleen de recall (30/40).",
          "Fout: 0.97 is de accuracy, gedomineerd door de 940 true negatives."],
  "F1 is als het eindcijfer voor een vak met twee deeltoetsen waarbij een onvoldoende zwaar weegt: met een 6 en een 7,5 kom je dichter bij de 6 uit. Je kunt een slechte precision niet compenseren met een hoge recall.")
e("N20", ["Goed: rij 'Assigned: no spam': 130 / (20 + 130) ≈ 0.867.",
          "Fout: 130 / (10 + 130) is de recall van 'no spam' (kolom).",
          "Fout: 0.80 is de precision van de spam-klasse (40/50).",
          "Fout: 0.85 is de accuracy ((40 + 130)/200)."],
  "Precision van 'no spam' = 'als het filter zegt dat een mail veilig is, hoe vaak klopt dat?'. Van de 150 mails in je inbox zijn er 20 toch spam, dus 130/150.")
e("N21", ["Goed: 40 van de 50 échte B's zijn als B voorspeld.",
          "Fout: 40/60 is de precision van B (rij), niet de recall.",
          "Fout: 85/120 is de accuracy over alle klassen.",
          "Fout: 0.50 volgt uit geen enkele correcte formule."],
  "In een multi-class matrix werkt het per klasse net als bij twee klassen: recall = diagonaalcel gedeeld door de kolomsom (alle echte B's), precision = diagonaalcel gedeeld door de rijsom (alles wat B genoemd werd).")
e("N22", ["Goed: 960 van de 1000 zijn goed (0.96), maar geen enkele fraude wordt gevonden (recall 0).",
          "Fout: recall 1 zou betekenen dat alle fraude gevonden is, maar het model vindt er geen.",
          "Fout: 0.04 is het aandeel fraude, niet de accuracy.",
          "Fout: een model dat altijd hetzelfde zegt, haalt geen 50/50."],
  "Een rookmelder zonder batterij 'heeft het 99% van de dagen goed' (er is meestal geen brand), maar mist precies de ene keer dat het telt. Daarom is accuracy bij zeldzame gebeurtenissen misleidend.")
e("N23", ["Goed: 2 van 5 op plek 1 (0.4) en 4 van 5 in de top 3 (0.8).",
          "Fout: success@3 telt ook rank 3 mee, dus 4 van 5.",
          "Fout: twee queries hebben het juiste antwoord op plek 1, dus 2/5.",
          "Fout: één query heeft geen treffer in de top 5, dus nooit 1.0."],
  "accuracy@1 is 'staat het goede product bovenaan?'; success@3 is 'staat het op de eerste drie plekken, zodat de klant het ziet zonder te scrollen?'.")
e("N24", ["Goed: (1 + 1/3 + 1/2 + 0 + 1) / 5 ≈ 0.567.",
          "Fout: 2.833 / 4 laat de query zonder treffer weg; die telt mee als 0.",
          "Fout: 0.4 is de accuracy@1.",
          "Fout: 1.75 is de gemiddelde rank, niet de gemiddelde reciprocal rank."],
  "Reciprocal rank is een beloning: plek 1 = 1 punt, plek 2 = ½, plek 3 = ⅓, niet gevonden = 0. MRR is je gemiddelde beloning over alle zoekopdrachten.")
e("N25", ["Goed: veel en door mensen gemaakt, maar ruisig en een indirect signaal.",
          "Fout: hoge kwaliteit en goed gedefinieerd past bij expert- of benchmarkdata, niet bij likes.",
          "Fout: dit zijn de voor- en nadelen van benchmarkdata.",
          "Fout: gebruikers zijn geen experts; likes zijn vaak inconsistent."],
  "Een like op Instagram kan betekenen 'mooie foto', 'leuke vriend' of 'per ongeluk geklikt'. Je krijgt dus heel veel labels, maar ze meten niet precies wat jij wilt weten.")
e("N26", ["Goed: κ = (0.80 − 0.52)/(1 − 0.52) ≈ 0.58, en dat valt in 0.41–0.60 = moderate.",
          "Fout: 0.80 is Pr(a), de ruwe overeenstemming zonder correctie voor toeval.",
          "Fout: 0.58 valt in 0.41–0.60 (moderate); substantial begint pas bij 0.61.",
          "Fout: 0.52 is Pr(e), de verwachte toevallige overeenstemming."],
  "Twee docenten die allebei vaak een 6 geven, zijn het ook vaak eens zonder echt hetzelfde te vinden. Kappa trekt dat 'toevallig eens' eraf om te zien hoeveel ze écht overeenstemmen.")
e("N27", ["Goed: Pr(e) = 0.04 + 0.64 = 0.68, dus κ = 0.12/0.32 = 0.375 (fair).",
          "Fout: toevallige overeenstemming is alleen 50% als beide labels even vaak gekozen worden.",
          "Fout: kappa is niet hetzelfde als het percentage overeenstemming.",
          "Fout: Pr(e) moet ook de kans op samen 'no spam' meetellen."],
  "Als 80% van alle mail 'no spam' is en beide annotators dat weten, zijn ze het al vaak eens door gewoon 'no spam' te roepen. Hun échte expertise zit alleen in het stukje boven dat toeval.")

# ------------------------------------------------------------------ L04
e("N28", ["Goed: SMOTE maakt nieuwe, synthetische minderheidspunten tussen naaste buren.",
          "Fout: exact dupliceren is gewone oversampling, niet SMOTE.",
          "Fout: willekeurig meerderheidspunten verwijderen is undersampling.",
          "Fout: een ander classificatiemodel kiezen is een aparte strategie."],
  "Je hebt maar 5 foto's van een zeldzame vogel. In plaats van ze te kopiëren 'tekent' SMOTE nieuwe vogels die tussen de bestaande in liggen, zodat het model meer gevarieerde voorbeelden ziet.")
e("N29", ["Goed: de maximale diepte kies je vooraf.",
          "Goed: het aantal epochs stel je vooraf in.",
          "Goed: k bepaal je zelf voordat kNN voorspelt.",
          "Fout: gewichten en biases leert het netwerk zelf uit de data.",
          "Fout: de coëfficiënten β worden uit de data geschat.",
          "Goed: de learning rate stel je vooraf in."],
  "Hyperparameters zijn de knoppen op de oven (temperatuur, tijd) die jij instelt; modelparameters zijn wat er in de oven gebeurt met het deeg. Jij draait aan de knoppen, het model 'bakt' zelf zijn gewichten.")
e("N30", ["Goed: alleen het complexe model is getuned, dus de baseline is oneerlijk zwak.",
          "Fout: er is niets op de testset getuned in dit scenario.",
          "Fout: er wordt geen preprocessing vóór de split genoemd.",
          "Fout: class imbalance speelt hier geen rol."],
  "Een Formule 1-auto wint van een fiets met lekke band. Dat zegt weinig: vergelijk met een goed afgestelde fiets (getunede baseline) om te zien hoeveel winst je echt boekt.")
e("N31", ["Goed: de testset is gebruikt om te kiezen, dus de score is te optimistisch.",
          "Fout: de grootte van de testset maakt het niet goed; hij is niet meer ongezien.",
          "Fout: het effect is juist te optimistisch, niet te pessimistisch.",
          "Fout: de keuze van metriek lost het lekprobleem niet op."],
  "Het is alsof je 50 keer het echte tentamen mag maken en dan je beste cijfer opgeeft. Oefen met proeftentamens (cross-validation) en maak het echte tentamen (testset) maar één keer.")
e("N32", ["Goed: elke fold traint op 9/10 = 900, en leave-one-out maakt 1000 modellen.",
          "Fout: 100 is de testgrootte per fold, niet de trainingsgrootte.",
          "Fout: leave-one-out heeft evenveel folds als datapunten, dus 1000.",
          "Fout: je kunt niet op alle 1000 trainen én testen in dezelfde fold."],
  "Stel tien vrienden maken samen een quiz: elke ronde is één vriend de quizmaster (test) en spelen de andere negen (training). Bij leave-one-out is elke speler één keer quizmaster.")
e("N33", ["Goed: Grad-CAM verklaart één voorspelling met de eigen gradiënten van het netwerk; op de slide staat het bij model intrinsic / local.",
          "Fout: Grad-CAM verklaart één afbeelding (lokaal) en werkt niet als black box op elk model.",
          "Fout: in tegenstelling tot LIME heeft Grad-CAM toegang tot het netwerk nodig.",
          "Fout: Random Forest-importances zijn globaal en intrinsiek; Grad-CAM is lokaal."],
  "Grad-CAM legt een warmtekaart over een foto: 'hier keek het netwerk naar toen het zei: dit is een hond'. Dat werkt alleen bij netwerken waar je in de lagen kunt kijken.")
e("N34", ["Goed: LIME verstoort de instantie en fit lokaal een simpel lineair model.",
          "Fout: dit is de werking van Shapley values (SHAP).",
          "Fout: LIME traint het black-boxmodel niet opnieuw.",
          "Fout: gradiënten van een convolutielaag is Grad-CAM."],
  "LIME is als een monteur die bij één auto steeds één knopje een beetje verdraait en kijkt wat er gebeurt. Zo leert hij welke knoppen bij déze auto het meest invloed hebben, zonder de motor open te maken.")
e("N35", ["Goed: geen uitleg = transparency, proxy-discriminatie = fairness, gelekte namen = confidentiality.",
          "Fout: een afwijzing zonder uitleg is geen accuracy-probleem, en gelekte data is geen transparency-probleem.",
          "Fout: discriminatie via een proxy is een fairness-probleem, geen accuracy-probleem.",
          "Fout: de principes zijn door elkaar gehusseld."],
  "FACT als checklist: Fair (behandel je iedereen gelijk?), Accurate (klopt het?), Confidential (blijft privé privé?), Transparent (kun je uitleggen hoe?).")
e("N129", ["Goed: accuracy in FACT betekent betrouwbare conclusies met een eerlijk beeld van de onzekerheid.",
           "Fout: tunen op de testset geeft een opgeblazen score en dus juist onbetrouwbare conclusies.",
           "Fout: even goed presteren voor elke groep is de F van fairness.",
           "Fout: uitleggen hoe het model werkt is de T van transparency."],
  "Een weerman die zegt 'morgen 70% kans op regen' en daar over honderd dagen ook echt op uitkomt, is accuraat in de FACT-zin. Een weerman die altijd 'zeker zon' roept en toevallig vaak gelijk heeft, niet. Ezelsbruggetje: Accuracy = 'klopt het, en weet je hoe zeker?'")
e("N130", ["Goed: anonimiseren en alleen bewaren wat nodig is houdt persoonsgegevens vertrouwelijk.",
           "Fout: de volledige dataset openbaar delen is precies hoe gegevens uitlekken.",
           "Fout: een complexer model beschermt de onderliggende data niet.",
           "Fout: logs en documentatie horen bij accountability en transparency, niet bij vertrouwelijkheid."],
  "Een ziekenhuis wil met AI wachttijden voorspellen. Het model heeft geen namen of BSN's nodig, dus die gaan eruit en patiënten krijgen een nummer. Zo kan niemand uit de data afleiden wie er behandeld is: dat is confidentiality.")
e("N36", ["Goed: de slides noemen XAI 'required by legislation (EU AI Act)'.",
          "Fout: de GDPR gaat over privacy van persoonsgegevens, niet over modelnauwkeurigheid.",
          "Fout: echt geanonimiseerde data vallen juist buiten de GDPR.",
          "Fout: de AI Act eist juist uitleg en transparantie bij risicovolle systemen."],
  "De GDPR is het 'privacy-slot' op je persoonsgegevens; de EU AI Act is de 'bijsluiter-plicht' voor risicovolle AI. Een bank die met AI leningen beoordeelt, moet beide kunnen laten zien.")
e("N37", ["Goed: 300,000 + 45,000 − 20,000 − 10,000 + 5,000 = 320,000.",
          "Fout: de negatieve bijdragen zijn als positief opgeteld.",
          "Fout: de negatieve bijdragen zijn weggelaten.",
          "Fout: 20,000 is alleen de som van de SHAP-waarden, zonder de base value."],
  "SHAP is een kassabon: je begint bij de gemiddelde prijs en elke feature telt een bedrag op of trekt het af. Onderaan staat precies de voorspelling van het model.")

# ------------------------------------------------------------------ L05
e("N38", ["Goed: veel kolommen (hoog-dimensionaal) en bijna overal nullen (sparse).",
          "Fout: 50,000 features is niet laag-dimensionaal, en de matrix is vooral leeg.",
          "Fout: de matrix is hoog-dimensionaal maar niet dense: de meeste waarden zijn 0.",
          "Fout: 50,000 kolommen is niet laag-dimensionaal."],
  "Denk aan een bingokaart met 50.000 vakjes waarvan je er per document maar 120 afstreept. Bijna alles blijft leeg: dat is sparse.")
e("N39", ["Goed: stemming hakt af tot 'comput', lemmatization geeft de woordenboekvorm.",
          "Fout: hier zijn stemming en lemmatization precies omgedraaid.",
          "Fout: 'computing' wordt bij lemmatization 'compute', niet 'computer'.",
          "Fout: stopwoorden verwijderen en lowercasen zijn aparte stappen."],
  "Stemming is een botte schaar die gewoon het einde afknipt ('comput'). Lemmatization is een woordenboek dat het nette basiswoord teruggeeft ('compute', 'computer').")
e("N40", ["Goed: tokenization is altijd de eerste stap.",
          "Goed: lowercasing gebeurt bijna altijd.",
          "Goed: stopwoorden verwijderen is een optionele stap.",
          "Goed: bigrams als 'not good' zijn extra frasefeatures.",
          "Fout: flippen en croppen is augmentatie voor beelden.",
          "Fout: PAA hoort bij tijdreeksen (SAX), niet bij tekst."],
  "Tekst klaarmaken is als groenten snijden: eerst in stukjes (tokens), alles even groot (lowercase), de schillen weg (stopwoorden), en soms twee stukjes samen laten (bigrams zoals 'not good').")
e("N41", ["Goed: tf = 2 en idf = 2, dus tf-idf = 4.",
          "Fout: 20 = ruwe telling 10 × idf 2; je moet de log-tf gebruiken.",
          "Fout: 2 is alleen de idf (of alleen de tf).",
          "Fout: 1,000 = 10 × 100 gebruikt geen logaritmes."],
  "Een woord als 'refund' dat in weinig documenten staat is een goede zoekterm (hoge idf). Dat het 10 keer in jouw document staat telt mee, maar via de log: 10 keer is niet 10 keer zo belangrijk.")
e("N42", ["Goed: 'the' heeft idf 0, en 'blockchain' ≈ 1.301 × 2 ≈ 2.60.",
          "Fout: hier is alleen de tf berekend, zonder idf.",
          "Fout: 4 gebruikt de ruwe telling 2 in plaats van de log-tf 1.301.",
          "Fout: ruwe tellingen zijn geen tf-idf-waarden."],
  "'the' staat in elke krant, dus het helpt je niet om een artikel te vinden (gewicht 0). 'blockchain' staat in weinig artikelen, dus als het erin staat, zegt het veel.")
e("N43", ["Goed: het maximum per 2×2-blok is 4, 2, 2 en 5.",
          "Fout: dit zijn de gemiddelden per blok (average pooling).",
          "Fout: dit zijn de minima per blok (min pooling).",
          "Fout: rechtsboven is max(2, 0, 1, 1) = 2, niet 3."],
  "Max pooling is een samenvatting per buurt: van elk blok van vier pixels onthoud je alleen de sterkste. De kaart wordt kleiner, maar de belangrijkste signalen blijven over.")
e("N44", ["Goed: dit zijn standaardvormen van data augmentation.",
          "Goed: augmentatie maakt het model robuuster en geeft meer trainingsdata.",
          "Goed: adversarial examples testen de robuustheid met bijna onzichtbare ruis.",
          "Goed: de one-pixel attack laat zien hoe kwetsbaar netwerken kunnen zijn.",
          "Fout: augmentatie hoort alleen bij de training; de testset blijft ongewijzigd.",
          "Fout: adversarial examples zijn bedoeld om te testen, niet om data aan te vullen."],
  "Augmentatie is een kind dat schapen leert herkennen op gespiegelde, donkere en scheve foto's. Een adversarial example is een strikvraag: één pixel veranderd en het netwerk zegt opeens 'struisvogel'.")
e("N45", ["Goed: (100 − 10)/5 + 1 = 19 vensters.",
          "Fout: 100/5 = 20 vergeet dat het laatste venster volledig moet passen.",
          "Fout: 10 vensters krijg je alleen zonder overlap (stap 10).",
          "Fout: 91 vensters krijg je bij stapgrootte 1."],
  "Schuif een raampje van 10 meetpunten steeds 5 stappen op over een lint van 100. Het raam start op 0, 5, 10, … tot 90; daarna past het niet meer. Tel de startposities: 19.")
e("N46", ["Goed: PAA = [2, 3, 7, 6] en dat wordt a, b, d, c.",
          "Fout: 'aacd' gebruikt losse meetpunten in plaats van segmentgemiddelden.",
          "Fout: 'abcd' sorteert de letters; de volgorde in de tijd moet behouden blijven.",
          "Fout: het eerste segmentgemiddelde is 2, en dat is 'a', niet 'b'."],
  "SAX is een tijdreeks omzetten in een 'sms'-je: eerst elk stuk middelen (PAA), dan elk gemiddelde een letter geven (laag = a, hoog = d). Een hartslag wordt zo bijvoorbeeld 'abdc'.")
e("N47", ["Goed: shapelets zijn korte, typerende stukjes van een tijdreeks.",
          "Fout: letters zijn de output van SAX.",
          "Fout: dat beschrijft een sliding window.",
          "Fout: principal components komen uit PCA."],
  "Een arts herkent een hartprobleem aan één typisch piekje in het ECG, niet aan de hele meting. Dat piekje is een shapelet.")
e("N48", ["Goed: een RNN geeft een verborgen toestand door; een LSTM onthoudt langer.",
          "Fout: kernels over pixels is een CNN.",
          "Fout: een RNN heeft juist een terugkoppeling (cyclus) over de tijd.",
          "Fout: een tijdreeks naar letters omzetten is SAX."],
  "Een RNN leest een zin zoals jij: woord voor woord, met in je hoofd wat er al gezegd is. Een LSTM is iemand met een goed notitieblok die ook onthoudt wat drie zinnen geleden stond.")
e("N49", ["Goed: (60 − 20)/50 = 0.8 en (60 − 40)/10 = 2.0.",
          "Fout: 60/70 deelt door het maximum in plaats van door (max − min).",
          "Fout: (60 − 20)/10 trekt het minimum af in plaats van het gemiddelde.",
          "Fout: (60 − 40)/50 mengt het gemiddelde met het bereik."],
  "Scaling = 'hoeveel procent van de weg tussen jongste en oudste klant zit je?' (80%). Standardization = 'hoeveel standaarddeviaties zit je boven het gemiddelde?' (2).")
e("N50", ["Fout: PCA gebruikt geen labels en maximaliseert variantie.",
          "Goed: LDA gebruikt labels om de klassen maximaal te scheiden.",
          "Fout: t-SNE is unsupervised en bedoeld voor visualisatie.",
          "Fout: UMAP is unsupervised, net als t-SNE.",
          "Fout: een autoencoder leert zonder labels via reconstructie."],
  "PCA zoekt de richting waarin de data het meest uitwaaiert; LDA zoekt de richting waarin de groepen het best uit elkaar liggen. Alleen LDA weet welk punt bij welke groep hoort.")
e("N51", ["Goed: PCA maakt nieuwe assen als combinatie van features.",
          "Goed: NMF ontbindt de matrix in nieuwe, niet-negatieve componenten.",
          "Goed: de bottleneck-laag van een autoencoder is een nieuwe representatie.",
          "Goed: LDA projecteert op nieuwe assen die klassen scheiden.",
          "Fout: top-k op mutual information is selectie: je houdt bestaande features.",
          "Fout: chi-square-selectie houdt bestaande features over."],
  "Selectie is een team kiezen uit bestaande spelers; projectie is nieuwe 'superspelers' samenstellen uit stukjes van alle spelers. PCA, NMF, LDA en autoencoders maken superspelers.")

# ------------------------------------------------------------------ L06–L07
e("N52", ["Fout: managementprocessen sturen het geheel, zoals strategie en governance.",
          "Fout: operationele processen vormen de kernwaardestroom, zoals productie en verkoop.",
          "Goed: recruitment en salarisadministratie ondersteunen de kern; supporting.",
          "Fout: 'production process' is geen van de drie typen uit de slides."],
  "In een bakkerij is brood bakken en verkopen operationeel, de boekhouding en het aannemen van personeel ondersteunend, en beslissen of je een tweede filiaal opent management.")
e("N53", ["Fout: descriptief beschrijft wat er nú gebeurt.",
          "Goed: een model van hoe het zou móeten is prescriptief.",
          "Fout: explanatory legt uit waarom het proces zo is ingericht.",
          "Fout: conformance checking is een process-miningtaak, geen modelfunctie."],
  "Descriptief = een foto van hoe het gaat, prescriptief = een recept van hoe het moet, explanatory = de uitleg waarom het recept zo is.")
e("N54", ["Goed: een Petri net is bipartiet; arcs gaan altijd place ↔ transitie.",
          "Goed: places kunnen nul of meer tokens bevatten.",
          "Goed: vuren is atomair en er vuurt telkens één transitie.",
          "Goed: tokens zijn objecten, informatie of een toestand/conditie.",
          "Fout: twee places mogen nooit direct verbonden zijn.",
          "Fout: het aantal tokens kan veranderen bij ongelijke aantallen inputs en outputs."],
  "Zie een Petri net als een bordspel: vakjes (places) met pionnen (tokens) en actiekaarten (transities). Je kunt nooit van vakje naar vakje zonder een actiekaart te spelen.")
e("N55", ["Goed: p1 2→1, p2 1→0, p3 0→1; daarna is p2 leeg en t niet meer enabled.",
          "Fout: alle input-places moeten een token hebben, en p2 is leeg.",
          "Fout: vuren consumeert wél tokens uit de input-places.",
          "Fout: er wordt maar één token per input-place verbruikt, dus p1 houdt er één."],
  "t is 'een broodje maken' met inputs brood (p1: 2 stuks) en kaas (p2: 1 plak). Na één broodje heb je nog 1 brood maar geen kaas meer, dus een tweede broodje kan niet.")
e("N56", ["Goed: A splitst in twee parallelle takken, D wacht op beide.",
          "Fout: een XOR-split is één place met meerdere uitgaande arcs; hier heeft transitie A twee output-places.",
          "Fout: er loopt geen pijl terug, dus er is geen lus.",
          "Fout: er is geen gedeelde place die maar één token doorlaat."],
  "Na het bestellen (A) gaan de keuken (B) en de bar (C) tegelijk aan de slag. De ober (D) brengt pas alles naar tafel als eten én drinken klaar zijn: AND-split en AND-join.",
  steps="- A heeft output-places p1 én p2 → na A krijgen beide een token → B en C zijn tegelijk enabled (AND-split)\n- D heeft input-places p3 én p4 → D is pas enabled als B én C hebben gevuurd (AND-join)")
e("N57", ["Goed: B en C concurreren om één token (XOR); in BPMN een exclusive gateway (×).",
          "Fout: met één token in p1 kan maar één van beide vuren, dus niet parallel.",
          "Fout: de semantiek klopt, maar de parallel gateway (+) hoort bij AND, niet bij XOR.",
          "Fout: er loopt geen pijl terug van p2 naar p1, dus geen lus."],
  "Bij de kassa kies je óf pinnen (B) óf contant (C), nooit allebei. Eén token, twee deuren: dat is een XOR-keuze, in BPMN een ruit met ×.",
  steps="- p1 krijgt na A één token\n- B en C hebben allebei p1 als enige input → beide enabled, maar wie vuurt pakt het token → de ander is daarna niet meer enabled\n- B en C leggen allebei een token in p2 → XOR-join")
e("N58", ["Goed: beide tokens kunnen tegelijk in één place staan, maximaal 2.",
          "Fout: een place kan 2 tokens bevatten, dus niet 1-bounded.",
          "Goed: er is altijd minstens één transitie enabled.",
          "Goed: vanuit elke marking kan t1 weer enabled worden.",
          "Fout: er is geen bron-place zonder inputs en geen eind-place zonder outputs."],
  "Twee speelgoedtreintjes op een rond spoor met drie stations: ze rijden eindeloos rond (deadlock-free, live), en soms staan ze samen op één station (2-bounded, niet safe).")
e("N59", ["Goed: elke place bevat hooguit één token.",
          "Goed: safe, proper completion, option to complete en geen dode transities.",
          "Fout: in de eindmarking [o] is geen transitie meer enabled.",
          "Fout: a kan maar één keer vuren en daarna nooit meer."],
  "Een simpele bestelling (bestellen → leveren) eindigt netjes en zonder rommel: dat is sound. Maar aan het eind gebeurt er niets meer, dus volgens de strikte definitie is er een 'deadlock' in de eindtoestand.")
e("N60", ["Goed: safe hoort bij soundness.",
          "Goed: proper completion hoort bij soundness.",
          "Goed: option to complete hoort bij soundness.",
          "Goed: geen dode transities hoort bij soundness.",
          "Fout: een lus is niet verplicht voor soundness.",
          "Fout: alleen de bron-place i heeft aan het begin een token."],
  "Een sound proces is een goed georganiseerde verhuizing: nooit twee bankstellen op één plek (safe), je komt altijd aan (option to complete), aan het eind staat er niets meer in de oude woning (proper completion), en elke klus wordt minstens één keer gedaan (geen dode transities).",
  steps="- Sound WF-net = safe + proper completion + option to complete + no dead transitions\n- Check per eis met de reachability graph")
e("N61", ["Goed: [p0], [p1,p2], [p2,p3], [p1,p4], [p3,p4] en [p5].",
          "Fout: 5 telt maar één volgorde van B en C.",
          "Fout: 4 laat beide tussenmarkings na A weg.",
          "Fout: er zijn geen zeven verschillende bereikbare markings."],
  "Twee vrienden (B en C) moeten elk één taak doen voordat jullie vertrekken (D). Ofwel B is eerst klaar, ofwel C: twee verschillende tussentoestanden, die samenkomen als beiden klaar zijn.")
e("N62", ["Fout: [p1, p4] is bereikbaar (C vuurt eerst).",
          "Fout: [p2, p3] is bereikbaar (B vuurt eerst).",
          "Goed: p1 en p3 liggen op dezelfde tak; die kunnen nooit tegelijk een token hebben.",
          "Fout: [p5] is de eindmarking en is bereikbaar."],
  "Een pakketje ligt óf nog op het sorteercentrum (p1) óf al bij de klant (p3), nooit op beide plekken tegelijk. In elke tak staat steeds precies één token.")
e("N63", ["Goed: met x hooguit één licht niet-rood (5 markings), zonder x 3 × 3 = 9.",
          "Fout: 3 en 6 komen niet uit de combinaties van twee lichten met drie kleuren.",
          "Fout: met x zijn combinaties zoals groen/groen juist uitgesloten.",
          "Fout: met x zijn het er 5: rood/rood plus vier toestanden waarin één licht groen of oranje is."],
  "Place x is de 'praatstok' op een kruispunt: alleen wie hem vasthoudt, mag op groen. Zo kunnen nooit beide richtingen tegelijk groen krijgen.")
e("N64", ["Goed: activiteiten worden transities.",
          "Goed: een AND-split is een transitie met meerdere output-places.",
          "Goed: een XOR-split is een place met meerdere uitgaande arcs.",
          "Goed: het startevent hoort bij de bron-place i met het begin-token.",
          "Fout: een transitie met meerdere output-places is een AND-split, geen XOR.",
          "Fout: een sequence flow wordt een arc (met eventueel een place), geen token."],
  "BPMN is de 'presentatieversie' voor managers, een Petri net de 'technische tekening'. Ruit met + = alles tegelijk (AND), ruit met × = één van de opties (XOR), afgeronde rechthoek = een taak (transitie).")
e("N65", ["Goed: log → model is Play-In, model → gedrag is Play-Out, log op model is Replay.",
          "Fout: Play-In en Play-Out zijn omgedraaid.",
          "Fout: Replay en Play-In zijn omgedraaid.",
          "Fout: Replay en Play-Out zijn omgedraaid."],
  "Play-In: een recept afleiden door te kijken hoe mensen koken. Play-Out: volgens het recept zelf gaan koken. Replay: iemands kookfilmpje naast het recept leggen om te zien waar hij afwijkt.")
e("N66", ["Goed: elk event hoort bij precies één case, en binnen een case zijn events geordend.",
          "Goed: XES is de IEEE-standaard voor event logs, ondersteund door ProM.",
          "Goed: tijd horizontaal, cases verticaal, kleur per activiteit.",
          "Goed: een dotted chart kan absolute of relatieve tijd tonen.",
          "Fout: XES is een opslagformaat voor logs, geen modelleertaal.",
          "Fout: een event log bevat alleen positieve voorbeelden."],
  "Een event log is het 'logboek' van een pakketdienst: per pakketje (case) alle scans in volgorde, met tijd en medewerker. XES is het standaardformaat van dat logboek, en een dotted chart zet alle pakketjes als stippellijnen op een tijdlijn.")
e("N67", ["Goed: b > c en c > b, dus b ∥ c.",
          "Goed: d > e maar nooit e > d, dus d → e.",
          "Goed: b en e volgen elkaar nooit direct op, dus b # e.",
          "Fout: a en f staan nooit direct achter elkaar, dus a # f.",
          "Fout: de causaliteit loopt van d naar e, niet andersom.",
          "Goed: in ⟨a,b,c,f⟩ volgt b direct op a."],
  "Kijk naar wie direct achter wie in de rij staat. Staan b en c in beide volgordes, dan doen ze het 'tegelijk' (∥). Staat d altijd vóór e, dan is d de oorzaak (→). Staan ze nooit naast elkaar, dan hebben ze niets met elkaar te maken (#).")
e("N68", ["Goed: 5 maximale pairs in Y_L plus iL en oL = 7.",
          "Fout: 5 vergeet de input-place iL en de output-place oL.",
          "Fout: 6 vergeet één van de maximale pairs of één van iL/oL.",
          "Fout: 13 telt alle 11 pairs uit X_L in plaats van alleen de maximale."],
  "Elke maximale 'overdrachtsregel' (van groep A naar groep B) wordt één wachtruimte (place) in het net. Tel die wachtruimtes en vergeet de voordeur (iL) en achterdeur (oL) niet.")
e("N69", ["Goed: a → b, a → d en b # d, en het pair is niet verder uit te breiden.",
          "Fout: ({a}, {b}) zit in X_L, maar ({a}, {b, d}) is groter, dus niet maximaal.",
          "Fout: b ∥ c, en elementen binnen B moeten # zijn.",
          "Fout: b ∥ c, en elementen binnen A moeten # zijn."],
  "Een place in α(L) zegt: 'na a komt óf b óf d'. Daarom mogen in één set alleen activiteiten staan die elkaar uitsluiten (#), en je neemt steeds de grootst mogelijke set.")
e("N70", ["Goed: flower = underfitting (fitness 1, slechte precision); exacte traces = overfitting.",
          "Fout: beide modellen kunnen alle traces in de log afspelen, dus fitness is hoog.",
          "Fout: het flower model heeft juist de slechtste precision.",
          "Fout: perfecte fitness alleen maakt een model nog niet goed."],
  "Het flower model is een menukaart waarop 'alles in elke volgorde' staat: niets is fout, maar je weet ook niets. Het andere model is een lijst van alle bestellingen van gisteren: precies, maar morgen bestelt iemand iets nieuws.")
e("N71", ["Goed: foutieve registraties zijn noise; te weinig traces is incompleteness.",
          "Fout: de definities zijn omgedraaid.",
          "Fout: ontbrekende volgordes door een te kleine log zijn geen noise maar incompleteness.",
          "Fout: underfitting is een eigenschap van een model, niet van de log."],
  "Noise is een tikfout in het logboek ('betaald vóór geregistreerd'). Incompleteness is een logboek dat maar één week beslaat, zodat zeldzame maar normale routes er nog niet in staan.")

# ------------------------------------------------------------------ Papers
e("N72", ["Goed: observationeel onderzoek toont een verband, maar confounders kunnen het verklaren.",
          "Fout: een grote steekproef lost confounding niet op.",
          "Fout: observationeel onderzoek is niet per se fout, het laat alleen geen causale conclusie toe.",
          "Fout: significantie bewijst geen oorzaak-gevolgrelatie."],
  "In zomers worden meer ijsjes verkocht én verdrinken meer mensen. IJs veroorzaakt geen verdrinking: het warme weer (confounder) zit achter allebei.")
e("N73", ["Goed: bij een half miljoen mensen wordt zelfs 0.6 cm significant, maar praktisch is het onbelangrijk.",
          "Fout: met zo'n grote steekproef kan een klein verschil wel degelijk significant zijn.",
          "Fout: met 507,125 rekruten is de power juist enorm.",
          "Fout: confusion of the inverse gaat over omgedraaide conditionele kansen."],
  "Een nieuwe tandpasta maakt tanden 'significant witter' in een studie met 100.000 mensen, maar het verschil is met het blote oog niet te zien. Significant betekent 'waarschijnlijk echt', niet 'belangrijk'.")
e("N74", ["Goed: niet significant bij een kleine steekproef betekent vaak 'te weinig power', niet 'geen effect'.",
          "Fout: p > 0.05 bewijst niet dat er geen effect is.",
          "Fout: dit gaat over het omgekeerde probleem (te grote steekproef).",
          "Fout: er wordt niets gezegd over slecht geformuleerde vragen."],
  "Als je met een vergrootglas naar sterren zoekt en er geen ziet, bewijst dat niet dat er geen sterren zijn; je instrument was te zwak. Een kleine studie is zo'n vergrootglas.")
e("N75", ["Goed: formulering en volgorde van vragen sturen de antwoorden.",
          "Fout: Gallup ondervroeg meer dan 1,000 mensen; de steekproef is niet het probleem.",
          "Fout: toevalligheden hebben niets met enquêtevragen te maken.",
          "Fout: gemiddeld versus normaal gaat over natuurlijke variatie."],
  "'Wil je een gratis dessert erbij?' krijgt meer ja dan 'Wil je een dessert in plaats van je hoofdgerecht?'. Zelfde dessert, andere formulering, ander antwoord.")
e("N76", ["Goed: 6 miljard × 1/1.000.000 = 6.000 mensen per dag.",
          "Fout: 1 zou gelden voor 1 miljoen mensen, niet 6 miljard.",
          "Fout: 6 is duizend keer te weinig.",
          "Fout: 600,000 is honderd keer te veel."],
  "De kans dat jij vandaag een oude klasgenoot tegenkomt in een buitenlandse stad is klein. De kans dat íémand op de wereld dat vandaag overkomt is bijna 100%.")
e("N77", ["Goed: 180 echt-positieven van de 670 positieven ≈ 27%.",
          "Fout: 90% is P(positief | ziek), de omgekeerde kans: confusion of the inverse.",
          "Fout: 95% is de specificiteit (1 − 5%), niet de gevraagde kans.",
          "Fout: 2% is de prevalentie vóór de test; een positieve test verhoogt de kans."],
  "Een inbraakalarm dat bijna nooit een inbraak mist, maar ook af en toe bij een kat afgaat. Omdat er veel meer katten dan inbrekers zijn, is een alarm meestal een kat.")
e("N78", ["Goed: 29.7 ligt tussen Q3 en het maximum, dus binnen het normale bereik.",
          "Fout: 29.7 ligt onder het historische maximum van 37.4 en is geen uitschieter.",
          "Fout: de mediaan alleen verandert niets aan de conclusie; het gaat om de spreiding.",
          "Fout: je kunt prima beschrijven of een waarde binnen het gebruikelijke bereik valt."],
  "Je lengte is 'normaal' als je 1,85 m bent, ook al is het gemiddelde 1,80 m. Normaal is een bereik, gemiddeld is één punt.")
e("N79", ["Fout: supervised learning krijgt voor elke input het juiste antwoord.",
          "Fout: unsupervised learning krijgt helemaal geen feedback.",
          "Goed: alleen een beloning of straf, niet de juiste actie: reinforcement learning.",
          "Fout: semi-supervised combineert gelabelde en ongelabelde data."],
  "Een hond leren zitten: je zegt niet precies hoe hij zijn spieren moet bewegen, je geeft alleen een snoepje als het goed gaat. Dat is reinforcement learning.")
e("N80", ["Fout: semi-supervised gebruikt ongelabelde data, maar kiest niet zelf wat er gelabeld wordt.",
          "Goed: het model kiest zelf welke voorbeelden het laat labelen: active learning.",
          "Fout: reinforcement learning leert van beloningen voor acties.",
          "Fout: er worden wel labels gebruikt, dus niet unsupervised."],
  "Active learning is een student die de docent alleen de vragen stelt waar hij echt over twijfelt, in plaats van het hele boek uitgelegd te krijgen.")
e("N81", ["Goed: causal modeling zoekt echte oorzaken; differential privacy beschermt individuen in de output.",
          "Fout: correlaties verzamelen is geen causal modeling, en differential privacy is geen encryptie.",
          "Fout: namen weghalen is geen differential privacy, en causal modeling gaat niet om maximale accuracy.",
          "Fout: geen van beide gaat over de snelheid van recommenders."],
  "Causal modeling vraagt 'werkt dit medicijn écht?' in plaats van 'nemen gezonde mensen het vaker?'. Differential privacy voegt zoveel ruis toe dat niemand kan zien of jóuw gegevens in de statistiek zitten.")
e("N82", ["Goed: PAC koppelt foutkans, datahoeveelheid en complexiteit aan een polynomiaal rekenbudget.",
          "Fout: PAC heeft niets met crowdsourcing te maken.",
          "Fout: PAC is een theoretisch kader, geen clusteralgoritme.",
          "Fout: PAC is geen visualisatiemethode."],
  "PAC beantwoordt 'hoeveel voorbeelden heb ik nodig om met 95% zekerheid (probably) een model met hooguit 5% fout (approximately correct) te leren, in redelijke tijd?'.")
e("N83", ["Goed: een recommender leert uit gebruiker–item-data welke items iemand leuk zal vinden.",
          "Fout: een recommender speelt geen spellen tegen gebruikers.",
          "Fout: een recommender is juist datagedreven, geen regelsysteem.",
          "Fout: het rangschikt items voor gebruikers, geen gebruikers op privacyrisico."],
  "Netflix ziet dat mensen die net als jij 'Breaking Bad' keken ook 'Ozark' leuk vonden, en raadt jou dat dus aan. Dat is collaborative filtering.")
