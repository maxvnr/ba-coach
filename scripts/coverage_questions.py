"""Coverage round: questions for every learning goal and slide topic that the first
120 questions did not cover yet. Added to the bank by build_questions.main()."""
from enrichment import e


def add(Q, O, fig, nets):
    NET_SEQ, FIG_SEQ = nets["NET_SEQ"], nets["FIG_SEQ"]

    # ------------------------------------------------------------------ L01
    Q("N84", "L01-L02", "Data science stappen", "single",
      "What is the correct order of the six steps to set up and execute an experiment in data science, according to the lecture?",
      ["Task definition → data sampling (and labelling) → data exploration → pre-processing (and feature extraction) → model learning → evaluation",
       "Data exploration → task definition → model learning → pre-processing → data sampling → evaluation",
       "Model learning → evaluation → task definition → data sampling → data exploration → pre-processing",
       "Data sampling → model learning → task definition → evaluation → pre-processing → data exploration"], "A",
      "Je begint altijd met een heldere taakdefinitie (onderzoeksvraag, supervised of niet, type taak, data en labels). Daarna verzamel en label je data, verken je die, maak je er features van, train je modellen en evalueer je ze. "
      "Wie eerst modellen traint of pas aan het eind de taak definieert, weet niet wat hij eigenlijk meet.",
      ref="L01 slide 17")
    e("N84", ["Goed: dit is precies de volgorde van de slides: definiëren, verzamelen, verkennen, voorbewerken, leren, evalueren.",
              "Fout: je kunt de data niet zinvol verkennen of modelleren zonder eerst de taak te definiëren.",
              "Fout: model learning komt pas na preprocessing, niet aan het begin.",
              "Fout: evaluatie is de laatste stap, en de taakdefinitie komt eerst."],
      "Denk aan koken: eerst bepaal je wat je maakt (taak), dan haal je boodschappen (data), bekijk je wat je hebt (exploratie), snijd je alles (preprocessing), kook je (model) en proef je (evaluatie).")

    Q("N85", "L01-L02", "Data challenges", "multi",
      "Which of the following are data challenges mentioned in the lecture? (Select all that apply)",
      ["Noisy data (scans, typos, abbreviations, missing codes)", "Class imbalance", "Heterogeneous data or features (numbers, images and text together)",
       "Small data, e.g. when you focus on one rare diagnosis", "Too many evaluation metrics to choose from", "Data that is always linearly separable"], "ABCD",
      "De slides noemen als uitdagingen: noisy data, large data, small data, een groot of onbekend aantal klassen, class imbalance, heterogene data/features en een nieuw domein (waarvoor je domeinexperts nodig hebt). "
      "Het voorbeeld is elektronische patiëntdossiers. Te veel evaluatiematen of lineair scheidbare data staan niet in die lijst.",
      ref="L01 slide 12–15")
    e("N85", ["Goed: noisy data (scans, typfouten, afkortingen) is de eerste uitdaging op de slide.",
              "Goed: class imbalance staat in de lijst; diagnosecodes hebben een scheve verdeling.",
              "Goed: heterogene features zoals getallen, beelden en tekst samen zijn een uitdaging.",
              "Goed: small data ontstaat als je inzoomt op één diagnose of één type gebeurtenis.",
              "Fout: het aantal evaluatiematen is geen data-uitdaging uit de slides.",
              "Fout: lineair scheidbare data zou juist makkelijk zijn en is geen uitdaging."],
      "Ezelsbruggetje voor de zeven: Noisy, Large, Small, veel Klassen, Imbalance, Heterogeen, Nieuw domein. In een ziekenhuisdossier zie je ze allemaal: typfouten, miljoenen regels, weinig voorbeelden van een zeldzame ziekte, scans naast tekst.")

    Q("N86", "L01-L02", "Taakdefinitie", "single",
      "YoungCapital has 711 vacancies with on average 62 candidates each, 37 features per candidate and a binary label 'invited: yes/no'. The goal is to rank the candidates within each vacancy. How does the lecture tackle this task?",
      ["Normalise the features per group (vacancy), train a model on the binary labels, output a probability per candidate, and rank the candidates within each group by that probability",
       "Train a regression model to predict the vacancy id",
       "Cluster all candidates of all vacancies together and invite the largest cluster",
       "Use the binary labels directly as the ranking, without training a model"], "A",
      "De labels zijn binair (uitgenodigd ja/nee), maar de gewenste uitkomst is een ranking per groep. Daarom normaliseer je de features per vacature, train je een classifier op de labels, laat je die een kans tussen 0 en 1 geven, en sorteer je de kandidaten binnen elke vacature op die kans. "
      "Instanties zijn hier de kandidaten, gegroepeerd per vacature.",
      ref="L01 slide 21–22")
    e("N86", ["Goed: binaire labels gebruiken om een kans te leren en daarop per vacature te ranken is de aanpak uit de slides.",
              "Fout: het vacature-id is geen doel; je wilt kandidaten binnen een vacature ordenen.",
              "Fout: clusteren gebruikt de labels niet en levert geen ranking per vacature.",
              "Fout: met alleen ja/nee-labels kun je nieuwe kandidaten niet ordenen; je hebt een model nodig dat een score geeft."],
      "Een recruiter met 62 sollicitanten wil een top-10, geen ja/nee-stapel. Het model geeft elke kandidaat een 'kans op uitnodiging', en binnen één vacature sorteer je daarop.")

    Q("N87", "L01-L02", "Datatypes", "multi",
      "Which of the following are examples of semi-structured data according to the lecture? (Select all that apply)",
      ["JSON files", "XML files", "CSV files", "A NoSQL store such as ElasticSearch", "A relational SQL database with tables and keys", "Chest X-ray images"], "ABCD",
      "Semi-gestructureerde data hebben wel enige structuur (velden, tags, kolommen), maar geen vast relationeel schema: NoSQL (zoals ElasticSearch), XML, JSON en CSV. "
      "Een SQL-database met tabellen en relationele sleutels is gestructureerd, en röntgenfoto's zijn ongestructureerd.",
      ref="L01 slide 24–26")
    e("N87", ["Goed: JSON heeft velden maar geen vast relationeel schema.",
              "Goed: XML gebruikt tags voor structuur, maar is geen relationele database.",
              "Goed: de slides noemen CSV als semi-gestructureerd.",
              "Goed: NoSQL zoals ElasticSearch staat als voorbeeld op de slide.",
              "Fout: tabellen met relationele sleutels zijn gestructureerde data.",
              "Fout: beelden zijn ongestructureerde data."],
      "Gestructureerd is een strak ingevuld formulier in een database; semi-gestructureerd is een JSON-bestand met labels maar zonder vast schema; ongestructureerd is een foto of vrije tekst.")

    Q("N88", "L01-L02", "Logistische regressie", "calc",
      "A logistic regression model has learned w = (2, −1) and b = −0.5. For a test instance x = (1, 1), what are σ(z) and the predicted class (decision boundary 0.5)?",
      [O("σ(z) ≈ 0.62 → class 1", [0.62, 1]), O("σ(z) ≈ 0.38 → class 0", [0.38, 0]),
       O("σ(z) = 0.5 → class 0", [0.5, 0]), O("σ(z) ≈ 0.82 → class 1", [0.82, 1])], "A",
      "Bij logistische regressie bereken je z = w·x + b en zet je die met de sigmoid om naar een kans; boven 0.5 (dus z > 0) voorspel je klasse 1. "
      "Tijdens het trainen worden w en b gekozen door de cross-entropy loss te minimaliseren met gradient descent. Wie de bias vergeet, komt op z = 1 en σ ≈ 0.73.",
      ref="L01 slide 41–42",
      hint="z = w·x + b, σ(z) = 1/(1 + e^(−z)), klasse 1 als σ(z) > 0.5.",
      steps="- z = 2·1 + (−1)·1 − 0.5 = **0.5**\n- σ(0.5) = 1 / (1 + e^(−0.5)) = 1 / 1.607 ≈ **0.62**\n- 0.62 > 0.5 → **klasse 1**",
      check={"kind": "logistic", "w": [2, -1], "b": -0.5, "x": [1, 1]})
    e("N88", ["Goed: z = 0.5, σ ≈ 0.62, en dat ligt boven de grens van 0.5.",
              "Fout: 0.38 is σ(−0.5); het teken van z is omgedraaid.",
              "Fout: σ = 0.5 hoort bij z = 0, maar hier is z = 0.5.",
              "Fout: 0.82 komt niet uit deze gewichten; σ(0.5) is ongeveer 0.62."],
      "Logistische regressie is een weegschaal: features met hun gewichten duwen de score omhoog of omlaag, en de sigmoid vertaalt die score naar een kans. Boven de 50% zegt het model 'ja'.")

    Q("N89", "L01-L02", "Visual analytics", "single",
      "Visual analytics is described as knowledge discovery (DIKW) based on visualisation. What is the order of the DIKW pyramid, from bottom to top?",
      ["Data → Information → Knowledge → Wisdom", "Information → Data → Wisdom → Knowledge", "Wisdom → Knowledge → Information → Data", "Data → Knowledge → Information → Wisdom"], "A",
      "De DIKW-piramide begint onderaan bij ruwe data, die met context informatie wordt, waaruit kennis (patronen, verbanden) volgt, en bovenaan wijsheid (goede beslissingen). "
      "Visual analytics gebruikt visualisatie om die stap van data naar kennis te zetten.",
      ref="L01 slide 52, L02 slide 5")
    e("N89", ["Goed: data onderaan, wijsheid bovenaan.",
              "Fout: informatie komt na data, niet ervoor.",
              "Fout: dit is de volgorde van boven naar beneden.",
              "Fout: kennis komt pas na informatie."],
      "Data: '38,5'. Informatie: 'de temperatuur van patiënt X is 38,5 °C'. Kennis: 'dat is koorts'. Wijsheid: 'laat haar uitrusten en veel drinken'.")

    Q("N90", "L01-L02", "KPI's & dashboards", "single",
      "What is meant by 'codeless reporting' in the context of dashboards?",
      ["Making insights from data accessible without the user having to do any programming, for example through widgets with KPI metrics, OLAP slices or data-mining results",
       "Writing reports without any numbers in them", "Generating Python code automatically from a dashboard", "Reporting results without a code book for the variables"], "A",
      "Een dashboard bundelt meerdere widgets op één pagina (KPI-metrics, OLAP-slices, data-miningresultaten), zodat managers inzichten zien zonder zelf te programmeren. "
      "Dat is 'codeless reporting': de analyse is al gedaan, de gebruiker klikt en kijkt.",
      ref="L01 slide 69")
    e("N90", ["Goed: dashboards maken inzichten toegankelijk zonder dat de gebruiker hoeft te programmeren.",
              "Fout: dashboards zitten juist vol getallen, zoals KPI's.",
              "Fout: het gaat om de gebruiker die geen code nodig heeft, niet om codegeneratie.",
              "Fout: een codeboek voor variabelen heeft hier niets mee te maken."],
      "Een dashboard is het dashboard van je auto: je ziet snelheid en benzine zonder onder de motorkap te kruipen. Een manager ziet omzet en klachten zonder SQL te schrijven.")

    # ------------------------------------------------------------------ L02
    Q("N91", "L01-L02", "Modelfamilies", "multi",
      "Which pairings of model family and example are correct according to the lecture? (Select all that apply)",
      ["Example-based algorithm → kNN", "Decision tree algorithm → C4.5", "Probabilistic model → Naïve Bayes", "Ensemble algorithm → Random Forest",
       "Probabilistic model → C4.5", "Vector-space model → Naïve Bayes"], "ABCD",
      "De slides noemen zeven families met elk een voorbeeld: example-based (kNN), decision trees (C4.5), probabilistisch (Naïve Bayes), vectorruimte (SVM), neurale netwerken (feedforward), deep learning (CNN) en ensembles (Random Forest). "
      "C4.5 is een beslisboomalgoritme en Naïve Bayes een probabilistisch model, dus de laatste twee koppelingen zijn verwisseld.",
      ref="L02 slide 77")
    e("N91", ["Goed: kNN is het voorbeeld van een example-based algoritme.",
              "Goed: C4.5 is het klassieke beslisboomalgoritme.",
              "Goed: Naïve Bayes is het voorbeeld van een probabilistisch model.",
              "Goed: een Random Forest is een ensemble van beslisbomen.",
              "Fout: C4.5 is een beslisboom, geen probabilistisch model.",
              "Fout: het vectorruimte-voorbeeld is de SVM; Naïve Bayes is probabilistisch."],
      "Zeven families, één voorbeeld elk: kNN (voorbeelden), C4.5 (boom), Naïve Bayes (kansen), SVM (vectorruimte), feedforward (neuraal), CNN (deep) en Random Forest (ensemble, een 'bos' van bomen).")

    Q("N92", "L01-L02", "Toegankelijkheid", "single",
      "Which advice about accessibility of visualisations is given in the lecture?",
      ["Make text large enough, make graph elements easy to see, and consider colour blindness: use a colour map such as viridis and avoid combining red and green",
       "Use red for bad and green for good, because everyone understands traffic-light colours",
       "Use as many colours as possible so that every category stands out",
       "Use a rainbow colour map, because it uses the full colour spectrum"], "A",
      "De slide 'Accessibility' geeft drie adviezen: tekst groot genoeg, grafiekelementen goed zichtbaar, en rekening houden met kleurenblindheid (bijvoorbeeld viridis, en vermijd rood en groen samen). "
      "Rood-groen is juist de combinatie die de meeste kleurenblinden niet kunnen onderscheiden.",
      ref="L02 slide 34")
    e("N92", ["Goed: dit zijn de drie adviezen van de slide, inclusief viridis en geen rood met groen.",
              "Fout: rood en groen samen zijn voor kleurenblinde lezers niet te onderscheiden.",
              "Fout: veel kleuren maken een grafiek onrustig en slecht leesbaar.",
              "Fout: een regenboogschaal is juist slecht voor ordening en voor kleurenblinden."],
      "Ongeveer 1 op de 12 mannen is (rood-groen) kleurenblind. Een verkeerslichtgrafiek is voor hen één bruine vlek; viridis (paars → groen → geel) blijft wel leesbaar.")

    Q("N93", "L01-L02", "Grafiekkeuze", "multi",
      "Which statements about specific chart types are correct according to the lecture? (Select all that apply)",
      ["You may only connect the dots of a scatter plot (connected scatter) if interpolation between the points makes sense, for example over time",
       "For a radar chart, the order of the variables has a huge impact on how the chart looks",
       "Radar charts can have skewed scales and overplotting, which leads to over-evaluating differences",
       "Circular bar plots are harder to read; just use a normal bar plot",
       "Radar charts are the best choice when you need precise comparisons between many observations",
       "Connecting scatter points is always allowed, because lines make patterns easier to see"], "ABCD",
      "Een connected scatter mag alleen als er tussen de punten iets zinnigs ligt (interpolatie), zoals opeenvolgende jaren. Radar charts hangen sterk af van de volgorde van de variabelen, kunnen scheve schalen en overplotting hebben, en laten verschillen groter lijken dan ze zijn. "
      "Circulaire barplots zijn mooi maar lastiger te lezen dan een gewone barplot.",
      ref="L02 slide 15–16, 19")
    e("N93", ["Goed: lijnen suggereren tussenwaarden, dus alleen bij interpolatie (zoals tijd) zinvol.",
              "Goed: een andere volgorde van de assen geeft een totaal andere vorm.",
              "Goed: scheve schalen en overplotting zijn de genoemde bezwaren.",
              "Goed: de slide zegt letterlijk: gebruik gewoon een normale barplot.",
              "Fout: voor precieze vergelijkingen is een radar chart juist ongeschikt.",
              "Fout: een lijn tussen ongeordende punten suggereert een verband dat er niet is."],
      "Inkomen per jaar mag je verbinden (2020 → 2021 → 2022), want daartussen lag ook een inkomen. Lengte tegen gewicht van tien losse mensen verbind je niet: er ligt geen 'persoon 3,5' tussen persoon 3 en 4.")

    Q("N94", "L01-L02", "kNN", "single",
      "The lecture shows a Voronoi tessellation of the training points for 1NN classification. What does it show?",
      ["Every training point gets a cell with all locations that are closest to it; the 1NN decision boundaries are the cell borders between points of different classes. With larger k, the boundary follows the majority of the k neighbours and becomes smoother.",
       "The clusters found by k-means", "The separating hyperplane of an SVM with maximum margin", "The principal components of the data"], "A",
      "Bij 1NN krijgt elk punt in de ruimte de klasse van het dichtstbijzijnde trainingspunt, dus de ruimte valt uiteen in Voronoi-cellen rond de trainingspunten. De beslisgrens bestaat uit de randen tussen cellen van verschillende klassen. "
      "Bij kNN met grotere k beslist de meerderheid van k buren, waardoor de grens gladder en minder gevoelig voor één afwijkend punt wordt.",
      ref="L02 slide 79–80")
    e("N94", ["Goed: Voronoi-cellen geven de 1NN-beslisgrenzen; grotere k maakt die grens gladder.",
              "Fout: k-means clustert zonder labels en levert geen Voronoi-figuur van 1NN.",
              "Fout: een SVM geeft één scheidend hyperplane, geen cellen rond elk punt.",
              "Fout: principal components zijn nieuwe assen, geen beslisgrenzen."],
      "Denk aan een kaart met brandweerkazernes: elke straat hoort bij de dichtstbijzijnde kazerne. Dat zijn Voronoi-cellen. Bij 1NN hoort elk nieuw punt bij het 'district' van het dichtstbijzijnde trainingsvoorbeeld.")

    Q("N95", "L01-L02", "Neurale netwerken", "calc",
      "A single neuron with a step activation outputs 1 if w₁x₁ + w₂x₂ + b > 0 and 0 otherwise. With w₁ = w₂ = 1, which logical function does it compute for b = −1, and which for b = 0 (inputs x₁, x₂ ∈ {0, 1})?",
      [O("b = −1 gives AND; b = 0 gives OR", ["AND", "OR"]), O("b = −1 gives OR; b = 0 gives AND", ["OR", "AND"]),
       O("b = −1 gives XOR; b = 0 gives OR", ["XOR", "OR"]), O("Both give AND", ["AND", "AND"])], "A",
      "Met bias −1 is de som alleen groter dan 0 als beide inputs 1 zijn (1 + 1 − 1 = 1): dat is AND. Met bias 0 is één input al genoeg (1 + 0 + 0 = 1 > 0): dat is OR. "
      "XOR kan één neuron nooit: daarvoor is een verborgen laag nodig.",
      ref="L02 slide 88–89",
      hint="Vul de vier combinaties (0,0), (0,1), (1,0) en (1,1) in en kijk wanneer de som > 0 is.",
      steps="| x₁ | x₂ | z (b = −1) | uit | z (b = 0) | uit |\n|---|---|---|---|---|---|\n| 0 | 0 | −1 | 0 | 0 | 0 |\n| 0 | 1 | 0 | 0 | 1 | 1 |\n| 1 | 0 | 0 | 0 | 1 | 1 |\n| 1 | 1 | 1 | 1 | 2 | 1 |\n\nb = −1 → **AND**, b = 0 → **OR**",
      check={"kind": "perceptron", "w": [1, 1], "biases": [-1, 0]})
    e("N95", ["Goed: met b = −1 moeten beide inputs 1 zijn (AND), met b = 0 is één genoeg (OR).",
              "Fout: dit is omgedraaid; een hogere drempel (b = −1) maakt het strenger, dus AND.",
              "Fout: XOR is met één neuron onmogelijk.",
              "Fout: bij b = 0 geeft (1, 0) al 1 > 0, dus dat is OR en niet AND."],
      "De bias is de 'drempel': met b = −1 moet je twee handtekeningen hebben om door te mogen (AND), met b = 0 is één handtekening genoeg (OR).")

    # ------------------------------------------------------------------ L03 / L04
    Q("N96", "L03", "Evaluatie regressie", "calc",
      "A regression model predicts ŷ = [2, 5, 4, 7] for true values y = [3, 5, 2, 7]. What are the MSE and the RMSE?",
      [O("MSE = 1.25, RMSE ≈ 1.12", [1.25, 1.118]), O("MSE = 0.75, RMSE ≈ 0.87", [0.75, 0.866]),
       O("MSE = 5, RMSE ≈ 2.24", [5, 2.236]), O("MSE ≈ 1.12, RMSE = 1.25", [1.118, 1.25])], "A",
      "MSE is het gemiddelde van de gekwadrateerde fouten; door te kwadrateren tellen grote fouten extra zwaar. RMSE is de wortel daarvan en staat weer in dezelfde eenheid als y, wat makkelijker te interpreteren is. "
      "Optie B neemt het gemiddelde van de absolute fouten (MAE = 0.75), en optie C vergeet door het aantal punten te delen.",
      ref="L03 slide 39, L04 slide 7",
      hint="MSE = gemiddelde van (ŷ − y)². RMSE = √MSE.",
      steps="- Fouten: −1, 0, 2, 0\n- Kwadraten: 1, 0, 4, 0 → som 5\n- MSE = 5 / 4 = **1.25**\n- RMSE = √1.25 ≈ **1.12**",
      check={"kind": "mse", "y": [3, 5, 2, 7], "yhat": [2, 5, 4, 7]})
    e("N96", ["Goed: (1 + 0 + 4 + 0) / 4 = 1.25 en √1.25 ≈ 1.12.",
              "Fout: 0.75 is de MAE (gemiddelde absolute fout), niet de MSE.",
              "Fout: 5 is de som van de kwadraten; je moet nog door 4 delen.",
              "Fout: MSE en RMSE zijn omgedraaid."],
      "MSE straft grote missers extra: 2 ernaast telt als 4, 1 ernaast als 1. RMSE trekt daarna de wortel, zodat je weer 'in euro's' of 'in graden' kunt praten.")

    Q("N97", "L04", "Evaluatie clustering", "single",
      "Clustering is harder to evaluate than classification. Which measure does the lecture give as an example, and what does it express?",
      ["The Variance Ratio Criterion: the ratio of the between-cluster dispersion to the within-cluster dispersion (higher means better separated, compact clusters)",
       "Precision and recall per cluster, computed from the true labels", "The mean squared error of the cluster centres", "Cohen's kappa between two clusterings"], "A",
      "Bij clustering heb je meestal geen labels, dus je meet de structuur zelf. Het Variance Ratio Criterion (Calinski-Harabasz) deelt de spreiding tússen clusters door de spreiding bínnen clusters: hoe hoger, hoe beter gescheiden en compacter de clusters. "
      "Precision en recall vereisen echte labels, en die zijn er bij clustering meestal niet.",
      ref="L04 slide 8")
    e("N97", ["Goed: tussen-clusterspreiding gedeeld door binnen-clusterspreiding; hoger is beter.",
              "Fout: precision en recall vereisen echte labels, die er bij clustering meestal niet zijn.",
              "Fout: MSE is een regressiemaat en wordt in de slides niet voor clustering genoemd.",
              "Fout: kappa meet de overeenstemming tussen annotators, niet de clusterkwaliteit."],
      "Goede clusters zijn als goed verdeelde eilanden: ver van elkaar (veel spreiding tussen) en elk eiland compact (weinig spreiding binnen).")

    Q("N98", "L04", "Cross-validation", "single",
      "When is leave-one-out cross-validation (LOOCV) a sensible choice, and what is its main drawback?",
      ["When the dataset is very small: every point is used once as test set, so almost all data is used for training; the drawback is that you must train as many models as there are data points",
       "When the dataset is very large, because it needs only one model",
       "When you want to tune hyperparameters on the test set",
       "LOOCV is the same as a single 80/20 train-test split"], "A",
      "LOOCV is k-fold cross-validation met k = n: elk datapunt is één keer de testset, en het model traint telkens op alle andere n − 1 punten. Dat is handig bij heel kleine datasets, omdat je bijna alle data gebruikt om te trainen. "
      "Het nadeel is de rekentijd: n modellen trainen, wat bij grote datasets onhaalbaar is.",
      ref="L04 slide 26")
    e("N98", ["Goed: ideaal bij kleine data, maar je traint n modellen.",
              "Fout: bij grote data is LOOCV juist extreem duur, want je traint n modellen.",
              "Fout: tunen op de testset is altijd een valkuil, met of zonder LOOCV.",
              "Fout: een 80/20-split is één verdeling; LOOCV maakt er n."],
      "Met 30 patiënten wil je niemand 'weggooien' als testset. LOOCV laat telkens één patiënt buiten de training en test op hem, 30 keer achter elkaar.")

    Q("N99", "L04", "ML-concepten", "single",
      "What do 'CASH' and 'transfer learning' mean in the lecture?",
      ["CASH = combined algorithm selection and hyperparameter optimisation; transfer learning = reusing a model (or its learned features) from one task for another task",
       "CASH = a cost-aware sampling heuristic; transfer learning = moving data from the training set to the test set",
       "CASH = cross-validation with a single hold-out; transfer learning = copying a dataset to another server",
       "CASH = class imbalance correction; transfer learning = SMOTE"], "A",
      "CASH zoekt tegelijk het beste algoritme én de beste hyperparameters (zoals auto-sklearn en SMAC doen), in plaats van eerst een algoritme te kiezen en dat daarna te tunen. "
      "Transfer learning hergebruikt kennis van één taak voor een andere, bijvoorbeeld een CNN dat op ImageNet is getraind als startpunt voor röntgenfoto's.",
      ref="L03 slide 23, L04 slide 21")
    e("N99", ["Goed: beide definities kloppen met de slides.",
              "Fout: CASH heeft niets met samplingkosten te maken, en data naar de testset verplaatsen is leakage.",
              "Fout: CASH is geen vorm van cross-validation, en transfer learning gaat over modellen, niet over servers.",
              "Fout: class imbalance en SMOTE zijn een ander onderwerp."],
      "Transfer learning is als een pianist die gitaar leert: muziektheorie en ritmegevoel neemt hij mee. CASH is een kok die tegelijk het beste recept én de beste oventemperatuur zoekt.")

    Q("N100", "L03", "Cohen's Kappa", "calc",
      "Two annotators label 100 items with the table below. What is κ, and how is it interpreted?\n\n"
      "| | A2: Yes | A2: No |\n|---|---|---|\n| **A1: Yes** | 10 | 40 |\n| **A1: No** | 40 | 10 |",
      [O("κ = −0.6: disagreement (they agree less often than expected by chance)", [-0.6, "disagreement"]),
       O("κ = 0.2: slight agreement", [0.2, "slight"]),
       O("κ = 0: agreement equal to chance", [0, "slight"]),
       O("κ = 0.6: moderate agreement", [0.6, "moderate"])], "A",
      "De annotators zijn het maar in 20% van de gevallen eens, terwijl je bij toeval 50% zou verwachten. Dan is κ negatief: (0.20 − 0.50) / (1 − 0.50) = −0.6, en dat betekent disagreement. "
      "κ = 0 krijg je alleen als de overeenstemming precies gelijk is aan toeval (Pr(a) = Pr(e)); 0.2 is alleen Pr(a).",
      ref="L03 slide 69–70",
      hint="κ = (Pr(a) − Pr(e)) / (1 − Pr(e)). Een negatieve κ betekent minder overeenstemming dan toeval.",
      steps="- Pr(a) = (10 + 10) / 100 = 0.20\n- A1 ja = 0.50, A2 ja = 0.50 → Pr(e) = 0.25 + 0.25 = 0.50\n- κ = (0.20 − 0.50) / 0.50 = **−0.6** → disagreement",
      check={"kind": "kappa", "table": [[10, 40], [40, 10]], "outputs": ["kappa", "label"]})
    e("N100", ["Goed: Pr(a) = 0.2 ligt onder Pr(e) = 0.5, dus κ = −0.6.",
               "Fout: 0.2 is Pr(a), de ruwe overeenstemming, niet kappa.",
               "Fout: κ = 0 zou betekenen dat Pr(a) = Pr(e); hier is Pr(a) veel lager.",
               "Fout: het teken klopt niet; de annotators zijn het juist systematisch oneens."],
      "Twee scheidsrechters die bijna altijd het tegenovergestelde fluiten, zijn slechter dan twee die een muntje opgooien. Dat is een negatieve kappa.")

    Q("N101", "L03", "Cohen's Kappa", "multi",
      "Which statements about Cohen's kappa are correct? (Select all that apply)",
      ["κ = 0 when the measured agreement Pr(a) equals the chance agreement Pr(e)",
       "κ < 0 means that the annotators agree less often than expected by chance",
       "Pr(e) is the agreement you would expect if both annotators labelled at random with their own label frequencies",
       "κ = 1 means perfect agreement",
       "κ = 0 means the annotators never agree",
       "κ is simply the percentage of items on which both annotators agree"], "ABCD",
      "Kappa meet hoeveel beter dan toeval twee annotators overeenstemmen. Bij κ = 0 zijn ze precies zo vaak eens als je bij toeval verwacht, bij κ < 0 minder vaak, en bij κ = 1 altijd. "
      "Pr(e) is die toevalscorrectie: berekend uit hoe vaak elk van hen elk label kiest. Het ruwe percentage overeenstemming is Pr(a), niet κ.",
      ref="L03 slide 65–70")
    e("N101", ["Goed: dan is de teller Pr(a) − Pr(e) gelijk aan 0.",
               "Goed: een negatieve κ betekent systematische onenigheid.",
               "Goed: Pr(e) is de verwachte overeenstemming als ze willekeurig met hun eigen labelverdeling zouden kiezen.",
               "Goed: als Pr(a) = 1 is, wordt κ = (1 − Pr(e)) / (1 − Pr(e)) = 1.",
               "Fout: bij κ = 0 zijn ze het nog steeds vaak eens, alleen niet vaker dan toeval.",
               "Fout: het ruwe percentage overeenstemming is Pr(a), niet κ."],
      "Kappa is een 'cijfer boven gokniveau': 0 is gokken, 1 is perfect, en onder 0 is slechter dan gokken.")

    Q("N102", "L04", "XAI", "multi",
      "Which are the four typical use cases of XAI listed in the lecture? (Select all that apply)",
      ["Providing explanations to an end-user (domain expert)", "Debugging AI models (seeing why things go wrong)",
       "Identifying and mitigating unwanted bias in training data or model preferences", "Understanding feature importance and interactions for a given problem",
       "Creating extra training data for the minority class", "Replacing the need for a held-out test set"], "ABCD",
      "De slide 'Typical use-cases of XAI' noemt vier toepassingen: uitleg geven aan een eindgebruiker of domeinexpert, modellen debuggen, ongewenste bias vinden en verminderen, en feature-importance en interacties begrijpen. "
      "Extra data maken is SMOTE of augmentatie, en een testset blijft altijd nodig.",
      ref="L04 slide 31")
    e("N102", ["Goed: uitleg aan een domeinexpert is de eerste use case.",
               "Goed: debuggen ('waarom gaat het mis?') is de tweede.",
               "Goed: bias in data of model opsporen is de derde.",
               "Goed: feature-importance en interacties begrijpen is de vierde.",
               "Fout: data genereren is SMOTE of augmentatie, geen XAI.",
               "Fout: XAI vervangt geen evaluatie op een aparte testset."],
      "Een arts vraagt 'waarom deze diagnose?' (uitleg), de ontwikkelaar 'waarom faalt het hier?' (debug), de toezichthouder 'discrimineert het?' (bias), en de onderzoeker 'wat telt het zwaarst?' (feature importance).")

    Q("N103", "L04", "XAI", "multi",
      "The XAI slide shows a diagram of properties that together lead to trustworthiness. Which of these are in that diagram? (Select all that apply)",
      ["Robustness", "Explainability", "Interpretability", "Reproducibility", "Stability", "Training speed", "Number of parameters"], "ABCDE",
      "Het diagram zet trustworthiness in het midden met daaromheen stability, reproducibility, confidence, interactivity, interpretability, explainability en robustness, die elkaar onderling versterken. "
      "Trainingssnelheid en het aantal parameters zijn technische eigenschappen die niet in het schema staan.",
      ref="L04 slide 30")
    e("N103", ["Goed: robustness staat in het diagram.",
               "Goed: explainability staat in het diagram.",
               "Goed: interpretability staat in het diagram.",
               "Goed: reproducibility staat in het diagram.",
               "Goed: stability staat in het diagram.",
               "Fout: trainingssnelheid is geen pijler van betrouwbaarheid.",
               "Fout: modelgrootte staat niet in het diagram."],
      "Vertrouwen in een AI is als vertrouwen in een collega: hij is stabiel en voorspelbaar, kan uitleggen wat hij doet, raakt niet in paniek bij rare situaties (robust), en doet morgen hetzelfde als vandaag (reproducible).")

    Q("N104", "L04", "Rapportage", "multi",
      "Which reporting guidelines for results are given in the lecture? (Select all that apply)",
      ["Mark the best result in a results table in boldface", "Use 3 decimals for proportions (0.xxx) and 1 decimal for percentages (xx.x%)",
       "When reporting significance, state which test was used and the p-values", "Show an analysis of the results, such as a confusion matrix and/or error analysis",
       "Report only your best run and leave out the other configurations", "Use 1 decimal for proportions (0.x)"], "ABCD",
      "De slides geven concrete regels: resultaattabellen met het beste resultaat vetgedrukt, 3 decimalen voor proporties en 1 decimaal voor percentages, bij significantie de toets en p-waarden noemen, en een analyse met confusion matrix of foutenanalyse. "
      "Daarna bespreek je wat dat zegt over de taak, de data en de kwaliteit van de classifier.",
      ref="L04 slide 15")
    e("N104", ["Goed: het beste resultaat vetgedrukt maakt de tabel direct leesbaar.",
               "Goed: 0.xxx voor proporties en xx.x% voor percentages staat letterlijk op de slide.",
               "Goed: noem bij significantie de toets en de p-waarden.",
               "Goed: een confusion matrix of foutenanalyse hoort bij de analyse.",
               "Fout: alleen je beste run tonen is cherry-picking.",
               "Fout: proporties krijgen 3 decimalen, niet 1."],
      "Een goed resultatenhoofdstuk is als een sportuitslag: een duidelijke tabel, de winnaar vetgedrukt, de scores in een vast formaat, en daarna de analyse van waaróm het zo ging.")

    # ------------------------------------------------------------------ L05
    Q("N105", "L05", "Feature selection", "single",
      "For text features, the lecture suggests selecting features by frequency: 'not the most frequent, not the long tail'. Why?",
      ["The most frequent words are mostly function words (stopwords) that do not discriminate between classes, and the long tail of very rare words (Zipf's law) is too sparse to learn from; the informative terms are in between",
       "Because the most frequent words are always spelling errors",
       "Because rare words always carry the class label",
       "Because the long tail contains the stopwords"], "A",
      "Woordfrequenties volgen de wet van Zipf: een paar woorden komen extreem vaak voor ('the', 'of'), en een lange staart van woorden komt maar één of twee keer voor. De hele frequente woorden zeggen weinig over de klasse, en de zeldzame zijn te sparse om van te leren. "
      "Alternatieven uit de slides zijn selectie op mutual information of chi-square tussen feature en klasse.",
      ref="L05 slide 53–54")
    e("N105", ["Goed: frequente woorden zijn vaak stopwoorden, en de lange staart is te sparse; het middengebied is informatief.",
               "Fout: frequente woorden zijn juist functiewoorden zoals 'the' en 'and', geen spelfouten.",
               "Fout: zeldzame woorden komen te weinig voor om er betrouwbaar van te leren.",
               "Fout: stopwoorden zijn juist de allerfrequentste woorden, niet de zeldzame."],
      "In de supermarkt zegt 'heeft melk gekocht' weinig over een klant (iedereen doet dat), en 'heeft saffraanzout gekocht' komt te weinig voor. 'Koopt biologisch' zit ertussen en zegt het meest.")

    Q("N106", "L05", "Dimensiereductie", "single",
      "Which statement about the dimensionality reduction methods NMF and UMAP is correct?",
      ["NMF factorises the (non-negative) data matrix into non-negative components, a matrix-transformation method; UMAP is similar to t-SNE but scales better to large datasets",
       "NMF and UMAP are both feature-selection methods that keep a subset of the original columns",
       "NMF requires class labels, just like LDA",
       "UMAP maximises the variance along orthogonal axes, just like PCA"], "A",
      "NMF (Non-negative Matrix Factorization) ontbindt een matrix met alleen niet-negatieve waarden (zoals een term-documentmatrix) in niet-negatieve componenten; het is een matrixtransformatie, net als PCA en autoencoders. "
      "UMAP doet hetzelfde als t-SNE (vergelijkbare punten dicht bij elkaar houden), maar schaalt beter naar grote datasets.",
      ref="L04 slide 18, L05 slide 54–56")
    e("N106", ["Goed: NMF is een matrixtransformatie met niet-negatieve componenten, en UMAP is een schaalbaardere variant van het t-SNE-idee.",
               "Fout: beide maken nieuwe features (projectie) in plaats van kolommen te selecteren.",
               "Fout: NMF is unsupervised; alleen LDA gebruikt labels.",
               "Fout: variantie maximaliseren langs orthogonale assen is PCA."],
      "NMF ontleedt documenten in 'ingrediënten' (onderwerpen) die je alleen kunt optellen, nooit aftrekken. UMAP tekent net als t-SNE een kaart waar gelijksoortige klanten bij elkaar staan, maar dan ook voor een miljoen klanten.")

    Q("N107", "L05", "Tekstclassificatie", "single",
      "A tf-idf term-document matrix is sparse and high-dimensional. Which classifiers does the lecture name as suitable for such data?",
      ["(Linear) SVM and Random Forests", "Only kNN with Euclidean distance on raw counts", "Linear regression and PCA", "SAX and shapelets"], "A",
      "De slides zeggen dat je op de term-documentmatrix elke techniek kunt gebruiken die geschikt is voor sparse, hoog-dimensionale data, met als voorbeelden een (lineaire) SVM en Random Forests. "
      "Lineaire regressie is geen classifier en PCA geen classificatiemethode; SAX en shapelets horen bij tijdreeksen.",
      ref="L05 slide 23")
    e("N107", ["Goed: deze twee staan op de slide als geschikte classifiers voor sparse, hoog-dimensionale data.",
               "Fout: de slide noemt kNN niet; afstanden op ruwe tellingen werken slecht in duizenden dimensies.",
               "Fout: lineaire regressie voorspelt getallen, en PCA is dimensiereductie.",
               "Fout: SAX en shapelets zijn technieken voor tijdreeksen."],
      "Een lineaire SVM vindt makkelijk een scheidend vlak in een ruimte met 50.000 woorden, omdat er in zoveel dimensies bijna altijd ruimte voor zo'n vlak is.")

    Q("N108", "L05", "CNN's", "single",
      "The feature visualisation of a CNN trained on ImageNet shows low-level, mid-level and high-level features followed by a trainable classifier. What is the pattern?",
      ["Early layers detect simple patterns such as edges and colour blobs, middle layers combine them into textures and parts, and later layers respond to complex object parts; the classifier uses these high-level features",
       "Early layers detect whole objects and later layers detect edges",
       "All layers learn exactly the same filters",
       "The filters are hand-engineered by the data scientist and never learned"], "A",
      "Een CNN bouwt een hiërarchie op: lage lagen leren randen en kleurvlakken, middelste lagen combineren die tot texturen en vormen, en hoge lagen herkennen objectdelen zoals wielen of ogen. "
      "Pooling verkleint tussendoor de feature maps. Een CNN leert die filters zelf, terwijl ze vroeger met de hand werden ontworpen.",
      ref="L05 slide 28–30")
    e("N108", ["Goed: van randen, via texturen en delen, naar objectdelen, en dan de classifier.",
               "Fout: de volgorde is omgekeerd; eerst eenvoudige patronen, daarna complexe.",
               "Fout: elke laag leert andere, steeds complexere filters.",
               "Fout: een CNN leert juist zijn eigen filters; dat is het grote verschil met klassieke methoden."],
      "Een kind leert eerst lijnen en rondjes tekenen, dan ogen en wielen, en daarna een hele auto. Een CNN leert in dezelfde volgorde: laag na laag complexer.")

    Q("N109", "L05", "Tijdreeksen", "single",
      "Which gates does an LSTM cell use to control its cell state, as shown in the lecture?",
      ["A forget gate, an input gate and an output gate", "A max-pooling gate and a convolution gate", "An AND gate and an XOR gate", "A softmax gate only"], "A",
      "Een LSTM-cel heeft een cell state (lange-termijngeheugen) en drie gates: de forget gate bepaalt wat vergeten wordt, de input gate wat er nieuw wordt opgeslagen, en de output gate wat er als werkgeheugen naar de volgende stap gaat. "
      "Zo kan een LSTM informatie veel langer onthouden dan een gewone RNN.",
      ref="L05 slide 45")
    e("N109", ["Goed: forget, input en output gate staan op de slide rond de cell state.",
               "Fout: pooling en convolutie horen bij CNN's.",
               "Fout: logische poorten zoals AND en XOR zijn geen onderdeel van een LSTM.",
               "Fout: softmax is een outputfunctie, geen gate van een LSTM."],
      "Een LSTM is een student met een schrift: de forget gate gumt oude aantekeningen uit, de input gate schrijft iets nieuws op, en de output gate bepaalt wat hij hardop zegt.")

    # ------------------------------------------------------------------ L06 / L07
    Q("N110", "L06-L07", "Bedrijfsprocessen", "single",
      "What is the difference between a service process and a production process in the lecture?",
      ["A service process provides a value transfer; a production process provides a value creation",
       "A service process creates a physical product; a production process only transfers information",
       "Service processes are management processes; production processes are supporting processes",
       "There is no difference; both terms mean the same thing"], "A",
      "Een proces is een reeks samenhangende acties om een doel te bereiken. Een serviceproces levert een waardeoverdracht (een dienst, zoals een verzekering afsluiten), een productieproces een waardecreatie (iets maken, zoals een auto bouwen). "
      "Dat staat los van de indeling in management-, operationele en ondersteunende processen.",
      ref="L06 slide 3")
    e("N110", ["Goed: service = waardeoverdracht, productie = waardecreatie.",
               "Fout: het is precies andersom; productie maakt iets, een dienst draagt waarde over.",
               "Fout: dat is een andere indeling (management, operationeel, ondersteunend).",
               "Fout: de slides maken juist expliciet onderscheid tussen beide."],
      "Een kapper levert een dienst (waardeoverdracht: jij gaat mooier de deur uit), een bakker produceert brood (waardecreatie: er is iets nieuws ontstaan).")

    Q("N111", "L06-L07", "BPM lifecycle", "single",
      "What is the order of the phases in the classical BPM lifecycle?",
      ["(Re)design → configuration/implementation → enactment/monitoring → adjustment → diagnosis/requirements → (re)design",
       "Enactment → design → diagnosis → configuration → adjustment",
       "Diagnosis → enactment → configuration → design → adjustment",
       "Configuration → diagnosis → design → enactment → adjustment"], "A",
      "In de klassieke BPM-levenscyclus ontwerp je eerst een proces, configureer of implementeer je het in een systeem, voer je het uit en monitor je het, pas je het tijdens de uitvoering aan, en stel je dan een diagnose en nieuwe eisen op voor een herontwerp. "
      "In het midden staan data en modellen, die bij elke fase gebruikt worden (documentatie, verificatie, specificatie, configuratie).",
      ref="L06 slide 8")
    e("N111", ["Goed: ontwerp, implementatie, uitvoering met monitoring, aanpassing, diagnose, en dan opnieuw ontwerp.",
               "Fout: je kunt een proces niet uitvoeren voordat het ontworpen is.",
               "Fout: configureren komt na het ontwerp, niet tussen uitvoering en ontwerp in.",
               "Fout: de diagnose volgt op uitvoering en monitoring, niet direct op configuratie."],
      "Het is als een restaurantmenu: bedenken (design), de keuken inrichten (configuration), koken en gasten observeren (enactment/monitoring), kleine aanpassingen (adjustment), klachten analyseren (diagnosis), en dan een nieuw menu.")

    Q("N112", "L06-L07", "Procesmodellen", "single",
      "A process model is used to describe a Process-Aware Information System (PAIS) before it is built, as a 'contract' between the developer and management. Which goal of process modelling is this?",
      ["Specification", "Animation", "Verification", "Insight"], "A",
      "De acht doelen van procesmodellen zijn insight, discussion, documentation, verification, performance analysis, animation, specification en configuration. Specification betekent dat het model een systeem beschrijft vóórdat het gebouwd wordt, als contract tussen ontwikkelaar en eindgebruiker of management. "
      "Animation laat gebruikers scenario's naspelen, verification zoekt fouten zoals deadlocks, en insight is wat de modelleur zelf leert tijdens het modelleren.",
      ref="L06 slide 9–10")
    e("N112", ["Goed: een model als contract voor een nog te bouwen PAIS is specification.",
               "Fout: animation laat eindgebruikers scenario's uitspelen en feedback geven.",
               "Fout: verification analyseert modellen op fouten zoals deadlocks.",
               "Fout: insight is wat je als modelleur leert door het proces van verschillende kanten te bekijken."],
      "Specification is de bouwtekening van een architect: de aannemer (developer) en de klant (management) tekenen ervoor vóór er één steen ligt.")

    Q("N113", "L06-L07", "Process mining", "single",
      "The lecture warns that hand-made process models can be 'paper tigers'. What does that mean, and what is the answer?",
      ["Hand-made models may give an idealised view that is disconnected from reality; process mining builds models from actual event data instead",
       "Paper tigers are Petri nets that are not safe",
       "Paper tigers are BPMN diagrams printed on paper instead of stored digitally",
       "Paper tigers are event logs that contain noise"], "A",
      "Handgemaakte modellen beschrijven vaak hoe het proces zou moeten gaan, niet hoe het echt gaat: ze zijn een geïdealiseerd 'papieren' beeld. Omdat er meestal volop event logs beschikbaar zijn, zet process mining die event data om in modellen die de werkelijkheid laten zien. "
      "Zo sluit model-based analyse weer aan op de realiteit.",
      ref="L06 slide 13, L07 slide 52")
    e("N113", ["Goed: een geïdealiseerd model dat los staat van de werkelijkheid; process mining gebruikt echte event data.",
               "Fout: safeness is een eigenschap van Petri nets, geen definitie van een paper tiger.",
               "Fout: het gaat niet om het medium, maar om de afstand tot de werkelijkheid.",
               "Fout: noise is een probleem in de log, geen eigenschap van handgemaakte modellen."],
      "Het officiële reglement zegt 'eerst betalen, dan leveren', maar in het magazijn leveren ze al als de klant belt. Het reglement is een papieren tijger; de event log laat zien wat er echt gebeurt.")

    Q("N114", "L06-L07", "Automaten", "single",
      "A finite automaton is defined as FA = (Q, Σ, q₀, A, δ). What do A and δ stand for?",
      ["A is the set of accepting states, and δ: Q × Σ → Q is the transition function",
       "A is the alphabet of input symbols, and δ is the initial state",
       "A is the set of activities, and δ is the set of tokens",
       "A is the set of arcs, and δ is the set of places"], "A",
      "Een eindige automaat heeft een eindige verzameling toestanden Q, een alfabet Σ van invoersymbolen, een begintoestand q₀, een verzameling accepterende toestanden A ⊆ Q, en een transitiefunctie δ die bij elke toestand en elk symbool de volgende toestand geeft. "
      "Anders dan een Petri net zit een automaat altijd in precies één toestand, dus parallelisme met meerdere tokens kan hij niet compact weergeven.",
      ref="L06 slide 31")
    e("N114", ["Goed: A zijn de accepterende toestanden en δ is de transitiefunctie.",
               "Fout: het alfabet is Σ en de begintoestand is q₀.",
               "Fout: activiteiten en tokens horen bij (gelabelde) Petri nets, niet bij een automaat.",
               "Fout: arcs en places zijn begrippen uit Petri nets."],
      "Een automaat is als een kauwgomautomaat: hij staat altijd in één toestand ('wacht op munt', 'munt ontvangen'), en elke invoer (munt, draai) brengt hem volgens vaste regels (δ) naar de volgende toestand.")

    Q("N115", "L06-L07", "Toestanden", "multi",
      "For the WF-net i → a → p → b → o with one token in i, which statements about its states are correct? (Select all that apply)",
      [O("[o] is a dead state (no transition is enabled).", claim={"dead": "o:1"}),
       O("[o] is a home marking (it is reachable from every reachable marking).", claim={"home": "o:1"}),
       O("[i] is a home marking.", claim={"home": "i:1"}),
       O("[p] is a dead state.", claim={"dead": "p:1"})], "AB",
      "Een dead (final) state is een marking waarin geen transitie meer enabled is; een home marking is een marking waar je vanuit elke bereikbare marking altijd naar kunt terugkeren. "
      "In dit net is [o] allebei: er is niets meer enabled, en vanuit [i], [p] en [o] kom je altijd in [o]. [i] is geen home marking, want vanuit [p] kom je nooit meer terug in [i].",
      ref="L06 slide 53",
      hint="Teken de reachability graph [i] → [p] → [o] en controleer per marking: is er iets enabled? Kun je er vanuit elke marking naartoe?",
      steps="- Reachability graph: [i] —a→ [p] —b→ [o]\n- Dead: [o] (niets enabled); [p] niet, want b is enabled\n- Home: [o] is vanuit [i], [p] en [o] bereikbaar → home; [i] is vanuit [p] niet bereikbaar → geen home",
      figure=FIG_SEQ, check={"kind": "petri_states", "net": NET_SEQ, "marking": {"i": 1}}, calc=True)
    e("N115", ["Goed: in [o] is geen enkele transitie enabled.",
               "Goed: vanuit elke bereikbare marking kom je uiteindelijk in [o].",
               "Fout: vanuit [p] of [o] kun je nooit meer terug naar [i].",
               "Fout: in [p] is transitie b nog enabled, dus [p] is niet dood."],
      "Een dead state is de eindhalte van de bus: daar rijdt niets meer verder. Een home marking is 'thuis': waar je ook bent in de stad, je kunt altijd naar huis.")

    Q("N116", "L06-L07", "Petri net varianten", "calc",
      "In a Petri net with multiple arcs, transition t has two arcs from place p1 and one arc to place p2. Initially p1 holds 3 tokens and p2 is empty. How many times can t fire in total, and what is the final marking?",
      [O("Once; final marking [p1, p2]", [1, "p1:1,p2:1"]), O("Three times; final marking [p2³]", [3, "p2:3"]),
       O("Once; final marking [p2]", [1, "p2:1"]), O("Twice; final marking [p2²]", [2, "p2:2"])], "A",
      "Bij meervoudige arcs moet een input-place minstens zoveel tokens hebben als er arcs zijn, en bij het vuren worden er ook zoveel verbruikt. t verbruikt dus 2 tokens uit p1 en legt 1 token in p2. "
      "Na één keer vuren staat er nog 1 token in p1, en dat is te weinig voor een tweede keer.",
      ref="L06 slide 70",
      hint="Elke arc telt apart: twee arcs van p1 naar t betekent dat t 2 tokens uit p1 nodig heeft en verbruikt.",
      steps="- Start: p1 = 3, p2 = 0 → t enabled (3 ≥ 2)\n- Vuren: p1 = 3 − 2 = 1, p2 = 0 + 1 = 1\n- p1 = 1 < 2 → t niet meer enabled\n- Totaal **1 keer**, eindmarking **[p1, p2]**",
      check={"kind": "petri_maxfire", "net": {"t": {"in": ["p1", "p1"], "out": ["p2"]}}, "marking": {"p1": 3}})
    e("N116", ["Goed: t verbruikt 2 tokens per keer, dus na één keer blijft er 1 token in p1 over.",
               "Fout: elke keer vuren kost 2 tokens uit p1, niet 1.",
               "Fout: er gaat 2 af van 3, dus er blijft 1 token in p1 staan.",
               "Fout: voor een tweede keer vuren zijn er 4 tokens in p1 nodig, maar er zijn er 3."],
      "Een draaihek dat twee muntjes per keer vraagt: met 3 muntjes kom je één keer door en houd je er 1 over.")

    Q("N117", "L06-L07", "Petri net varianten", "multi",
      "Which statements about Petri net variants and extensions are correct? (Select all that apply)",
      ["Petri nets with inhibitor arcs are Turing complete", "Coloured Petri nets (K. Jensen) give tokens values (colours)",
       "Timed and prioritised Petri nets are extensions of the classical Petri net", "In a net with multiple arcs, the flow relation is a multiset of arcs",
       "Inhibitor arcs make Petri nets less expressive than classical Petri nets", "A classical Petri net may contain several arcs between the same place and transition"], "ABCD",
      "De slides noemen als varianten: meervoudige arcs (de flow relation wordt een multiset), coloured Petri nets (tokens met waarden), nets met inhibitor arcs (die daardoor Turing-compleet worden), en prioritized en timed Petri nets. "
      "In het klassieke net is er hooguit één arc tussen twee knopen; meervoudige arcs zijn juist een variant.",
      ref="L06 slide 69–72")
    e("N117", ["Goed: inhibitor arcs ('vuur alleen als deze place leeg is') maken Petri nets Turing-compleet.",
               "Goed: coloured Petri nets (Jensen) geven tokens een waarde of kleur.",
               "Goed: timed en prioritized Petri nets staan in de lijst met extensies.",
               "Goed: bij meervoudige arcs is F′ een multiset over F.",
               "Fout: inhibitor arcs maken Petri nets juist krachtiger, tot Turing-compleet.",
               "Fout: in het klassieke net is er hooguit één arc tussen twee knopen."],
      "Een inhibitor arc is een 'alleen als het stil is'-regel: de printer start alleen als de wachtrij van een andere printer leeg is. Die extra uitdrukkingskracht maakt het net net zo krachtig als een computer.")

    Q("N118", "L06-L07", "BPMN", "single",
      "In BPMN, what does the gateway drawn as a diamond with a circle (O) mean?",
      ["An OR-gateway: as a split, one or more of the outgoing branches can be taken; as a join, it waits for the branches that were activated",
       "An exclusive (XOR) gateway: exactly one branch", "A parallel (AND) gateway: all branches always", "A start event"], "A",
      "De slide 'Simple BPMN Gates' toont drie gateways: + voor AND (alle takken), × voor XOR (precies één tak) en O voor OR (één of meer takken). "
      "De OR-join wacht op de takken die bij de split werden gekozen. Een start-event is een losse cirkel zonder ruit.",
      ref="L07 slide 6")
    e("N118", ["Goed: de ruit met cirkel is de OR-gateway: één of meer takken.",
               "Fout: de XOR-gateway is een ruit met ×.",
               "Fout: de AND-gateway is een ruit met +.",
               "Fout: een start-event is een dunne cirkel zonder ruit."],
      "Op een feestje kies je bij de XOR-gateway óf bier óf wijn, bij de AND-gateway pak je beide, en bij de OR-gateway pak je bier, wijn of allebei, maar minstens één.")

    Q("N119", "L06-L07", "BPMN", "multi",
      "Which statements about BPMN features are correct? (Select all that apply)",
      ["An activity with a small [+] marker is a collapsed sub-process that can be expanded and reused",
       "A marker with three vertical bars (|||) indicates multiple instances, e.g. 'obtain quote' for each supplier",
       "A circular arrow marker indicates a loop, e.g. repeat until the response is approved",
       "Dotted arcs connect data objects and documents (such as an invoice or a database) to activities, while solid arcs show the sequence flow",
       "A sub-process cannot contain its own start and end events",
       "The multiple-instance marker means the activity is skipped"], "ABCD",
      "BPMN maakt grote modellen beheersbaar met subprocessen (een activiteit met [+] die je kunt uitklappen en hergebruiken), multiple instances (|||, dezelfde activiteit voor elk element zoals elke leverancier) en loops (een rond pijltje, herhalen tot een voorwaarde klopt). "
      "Gestippelde arcs koppelen data en documenten aan activiteiten, terwijl doorgetrokken pijlen de volgorde van het proces aangeven.",
      ref="L07 slide 7–13")
    e("N119", ["Goed: [+] is de marker van een (ingeklapt) subproces.",
               "Goed: ||| betekent multiple instances, zoals een offerte per leverancier.",
               "Goed: het ronde pijltje is de loop-marker.",
               "Goed: gestippelde arcs verbinden data en documenten; doorgetrokken pijlen zijn de sequence flow.",
               "Fout: een uitgeklapt subproces heeft juist zijn eigen start- en eindevent.",
               "Fout: multiple instances betekent dat de activiteit meerdere keren wordt uitgevoerd, niet overgeslagen."],
      "In BPMN is [+] een map met submappen (klik om te openen), ||| is 'doe dit voor iedereen in de lijst', en ↻ is 'herhaal tot het goed is'. Stippellijnen tonen welke papieren erbij horen.")

    Q("N120", "L06-L07", "Event logs", "multi",
      "Which are the challenges of extracting event logs from data, according to the lecture? (Select all that apply)",
      ["Correlation: events must be grouped per case, which requires relating events to each other",
       "Timestamps: events must be ordered per case, but there may be only dates, different clocks or delayed logging",
       "Snapshots: cases may start before or end after the recorded period",
       "Scoping: deciding which tables to incorporate",
       "There are no negative examples in the log",
       "Event logs are always too large to store"], "ABCD",
      "Bij het extraheren van een event log uit bedrijfsdata spelen vier uitdagingen: correlation (welke events horen bij dezelfde case), timestamps (alleen datums, verschillende klokken, vertraagd loggen), snapshots (cases die buiten de logperiode beginnen of eindigen) en scoping (welke tabellen neem je mee). "
      "Het ontbreken van negatieve voorbeelden is een reden waarom process discovery lastig is, geen extractieprobleem.",
      ref="L07 slide 32–33")
    e("N120", ["Goed: events moeten aan de juiste case gekoppeld worden.",
               "Goed: ordening per case gaat mis bij alleen datums, verschillende klokken of vertraagd loggen.",
               "Goed: cases die buiten de logperiode vallen zijn onvolledig.",
               "Goed: je moet kiezen welke tabellen relevant zijn.",
               "Fout: dat geen negatieve voorbeelden beschikbaar zijn, maakt discovery lastig, niet de extractie.",
               "Fout: de grootte van logs wordt niet als extractie-uitdaging genoemd."],
      "Een event log maken is als een fotoalbum uit losse foto's: welke foto hoort bij welk feest (correlation), in welke volgorde (timestamps), wat als het feest al bezig was toen je aankwam (snapshots), en welke dozen met foto's neem je mee (scoping).")

    Q("N121", "L06-L07", "α-algoritme", "single",
      "For the logs L₁₀ = [⟨a, a⟩⁵⁵] and L₁₁ = [⟨a, b, c⟩²⁰, ⟨a, c⟩³⁰], no WF-net with unique labels can be discovered. Why not?",
      ["L₁₀ needs activity a twice in sequence, which requires duplicate labels; L₁₁ needs a way to skip b, which requires a silent (τ) transition or duplicate labels",
       "Both logs contain noise", "Both logs are too large for the α-algorithm", "Both logs contain parallel activities"], "A",
      "Het α-algoritme maakt precies één transitie per activiteit (unieke labels). In L₁₀ moet a twee keer na elkaar gebeuren en daarna stoppen; dat lukt alleen met twee transities die allebei 'a' heten. "
      "In L₁₁ moet b overgeslagen kunnen worden; dat lukt met een onzichtbare τ-transitie (silent step) of met dubbele labels. Zulke constructies kan het α-algoritme niet ontdekken.",
      ref="L07 slide 78–79")
    e("N121", ["Goed: L₁₀ vraagt om dubbele labels, en L₁₁ om een silent τ-transitie (of dubbele labels).",
               "Fout: beide logs zijn juist schoon en consistent; het probleem zit in het modeltype.",
               "Fout: de grootte van de log is niet het probleem; het gaat om de structuur.",
               "Fout: in deze logs komt geen parallelisme voor."],
      "Het α-algoritme heeft per activiteit precies één stempel. ⟨a, a⟩ vraagt om twee keer dezelfde stempel op verschillende plekken, en 'b mag je overslaan' vraagt om een onzichtbare stempel (τ).")

    Q("N122", "L06-L07", "Process mining", "multi",
      "Why is process mining (discovery) so difficult, according to the lecture? (Select all that apply)",
      ["There are no negative examples: the log only shows what happened, not what is impossible",
       "Because of concurrency, loops and choices, the log typically contains only a fraction of all possible behaviour",
       "There is no clear (monotonic) relation between the size of a model and its behaviour: a smaller model may allow more or less behaviour",
       "It is like 'creating a 2D slice of a 3D reality'",
       "Event logs never contain timestamps",
       "Petri nets cannot model parallel activities"], "ABCD",
      "De slides geven vier redenen: er zijn geen negatieve voorbeelden, de zoekruimte is complex door parallelisme, lussen en keuzes (zodat de log maar een fractie van het mogelijke gedrag laat zien), en de grootte van een model zegt niets eenduidigs over hoeveel gedrag het toestaat. "
      "Samengevat: je maakt een 2D-doorsnede van een 3D-werkelijkheid.",
      ref="L07 slide 93")
    e("N122", ["Goed: de log toont alleen wat er gebeurde, nooit wat verboden is.",
               "Goed: bij parallelisme en lussen explodeert het aantal mogelijke volgordes.",
               "Goed: een kleiner model kan zowel meer als minder gedrag toestaan.",
               "Goed: dit is de metafoor van de slide.",
               "Fout: event logs bevatten juist meestal tijdstempels.",
               "Fout: Petri nets kunnen parallelisme prima modelleren met AND-splits."],
      "Je probeert de spelregels van een bordspel te raden door alleen naar gespeelde potjes te kijken. Niemand vertelt je welke zetten verboden zijn, en je hebt vast niet alle mogelijke potjes gezien.")

    Q("N123", "L06-L07", "Kwaliteit van procesmodellen", "single",
      "In 'Four models, one log', model N₄ enumerates all 21 trace variants seen in the log as separate paths. How does it score on the four quality criteria?",
      ["Fitness +, precision +, generalization −, simplicity −", "Fitness −, precision +, generalization −, simplicity +",
       "Fitness +, precision −, generalization +, simplicity +", "Fitness +, precision +, generalization +, simplicity +"], "A",
      "N₄ kan elke trace uit de log afspelen (fitness +) en staat niets anders toe (precision +), maar generaliseert niet naar nieuwe, plausibele volgordes (overfitting) en is enorm groot. "
      "De andere combinaties horen bij N₂ (één vast pad: fitness −, generalization −), N₃ (bijna een flower model: precision −) en N₁ (het goede model: overal +).",
      ref="L07 slide 89–92")
    e("N123", ["Goed: perfecte fitness en precision, maar overfitting en een complex model.",
               "Fout: dit zijn de scores van N₂, het model met één vast sequentieel pad.",
               "Fout: dit zijn de scores van N₃, dat te veel gedrag toestaat.",
               "Fout: overal + hoort bij N₁, het gebalanceerde model."],
      "N₄ is een receptenboek met alle 21 gerechten die ooit gekookt zijn, uitgeschreven. Alles klopt, maar je leert er niet van hoe je iets nieuws kookt, en het boek is dik.")

    Q("N124", "L06-L07", "Kwaliteit van procesmodellen", "single",
      "Model N₂ only allows one sequential path (register request, examine casually, check ticket, decide, reject request), while the log contains many other variants. Which assessment fits N₂?",
      ["Fitness −, precision +, generalization −, simplicity +: it is simple and precise but cannot replay most of the log",
       "Fitness +, precision −: it allows everything, like a flower model",
       "Fitness +, generalization −, simplicity −: it enumerates all variants",
       "It scores + on all four criteria"], "A",
      "Een model met maar één pad is simpel en staat niets vreemds toe (precision +, simplicity +), maar de meeste traces in de log passen er niet in (fitness −) en het generaliseert niet (generalization −). "
      "Het tegenovergestelde is N₃ of het flower model, dat alles toestaat maar onnauwkeurig is.",
      ref="L07 slide 90")
    e("N124", ["Goed: simpel en precies, maar het kan het meeste gedrag in de log niet afspelen.",
               "Fout: dit beschrijft N₃ of het flower model, dat te veel toestaat.",
               "Fout: dit beschrijft N₄, dat alle varianten opsomt.",
               "Fout: overal + krijgt alleen N₁."],
      "N₂ is een routeplanner die maar één route kent. Superduidelijk, maar de meeste chauffeurs nemen in werkelijkheid een andere weg, dus hij past niet bij wat er echt gebeurt.")

    # ------------------------------------------------------------------ Papers
    Q("N125", "Papers", "Utts: multiple comparisons", "calc",
      "A study relates taking aspirin to 20 different health outcomes, each tested at significance level 0.05, and the media report only the one outcome that came out significant. If aspirin had no effect at all, how many significant results would you expect by chance alone, and what is the problem?",
      [O("About 1; reporting only the significant result is misleading (multiple comparisons)", 1), O("0; any significant result must be real", 0),
       O("About 5; the study had too little power", 5), O("About 20; every test will be significant", 20)], "A",
      "Bij elke toets met α = 0.05 is er 5% kans op een vals-positief resultaat, dus bij 20 toetsen verwacht je er ongeveer één puur door toeval. "
      "Als alleen dat ene significante resultaat in het nieuws komt, lijkt het een ontdekking, terwijl het waarschijnlijk toeval is. Utts noemt dit het multiple-comparisons-probleem; onderzoekers moeten ervoor corrigeren.",
      source="Paper", ref="Utts (2003) §4",
      hint="Verwacht aantal vals-positieven = aantal toetsen × α.",
      steps="- 20 toetsen × 0.05 = **1** verwacht significant resultaat door toeval\n- Alleen dat ene resultaat rapporteren → multiple-comparisons-bias",
      check={"kind": "expected", "n": 20, "p": 0.05})
    e("N125", ["Goed: 20 × 0.05 = 1, dus één 'significant' resultaat is precies wat toeval oplevert.",
               "Fout: met 20 toetsen is de kans op minstens één toevalstreffer juist groot.",
               "Fout: het gaat niet om power; 5 zou 20 × 0.25 zijn.",
               "Fout: bij α = 0.05 is maar 5% van de nul-toetsen significant, niet allemaal."],
      "Als je twintig keer een dobbelsteen gooit en één keer een zes gooit, ben je geen dobbelkampioen. Zo werkt het ook met twintig toetsen en één significant resultaat.")

    Q("N126", "Papers", "Jordan & Mitchell: theorie", "single",
      "According to Jordan & Mitchell, what do the 'sample complexity' and 'computational complexity' of a learning algorithm describe?",
      ["Sample complexity is how much data is needed to learn accurately; computational complexity is how much computation is needed; theory studies the trade-offs between the two",
       "Sample complexity is the number of features; computational complexity is the number of classes",
       "Both terms mean the same: the size of the dataset",
       "Sample complexity is the cost of labelling; computational complexity is the cost of storage"], "A",
      "Machine-learningtheorie probeert tegelijk te karakteriseren hoeveel data nodig is (sample complexity) en hoeveel rekenwerk (computational complexity), en hoe die van elkaar afhangen. "
      "Met grote datasets worden algoritmen met lineaire of zelfs sublineaire tijd belangrijk; het PAC-kader koppelt deze twee kanten aan elkaar.",
      source="Paper", ref="Jordan & Mitchell (2015)")
    e("N126", ["Goed: data nodig versus rekenwerk nodig, en de afweging daartussen.",
               "Fout: het aantal features of klassen is geen definitie van deze begrippen.",
               "Fout: het zijn twee verschillende hulpbronnen: data en rekentijd.",
               "Fout: labelkosten en opslag zijn praktische kosten, geen complexiteitsbegrippen uit de paper."],
      "Leren is als koken voor veel gasten: sample complexity is hoeveel ingrediënten je nodig hebt, computational complexity hoeveel kooktijd. Met meer ingrediënten kun je soms sneller klaar zijn, en omgekeerd.")

    Q("N127", "Papers", "Jordan & Mitchell: methoden", "single",
      "What are topic models, as described by Jordan & Mitchell?",
      ["An unsupervised method that views each document as a mixture of topics, where each topic is a probability distribution over words",
       "A supervised classifier that assigns exactly one label to each document",
       "A method to correct for multiple comparisons",
       "A reinforcement-learning method for chatbots"], "A",
      "Topic modeling analyseert documenten zonder labels: elk document is een mengsel van onderwerpen, en elk onderwerp is een kansverdeling over woorden. Zo vind je automatisch thema's in grote tekstcollecties. "
      "Het is een voorbeeld van unsupervised learning met een probabilistisch model.",
      source="Paper", ref="Jordan & Mitchell (2015), Fig. 3")
    e("N127", ["Goed: documenten zijn mengsels van onderwerpen, en onderwerpen zijn verdelingen over woorden.",
               "Fout: topic models zijn unsupervised en geven een mengsel, niet één label.",
               "Fout: multiple comparisons is een statistisch probleem uit Utts.",
               "Fout: topic models hebben niets met beloningen of acties te maken."],
      "Een krantenartikel over een voetbalclub die naar de beurs gaat is bijvoorbeeld 60% 'sport' en 40% 'economie'. Een topic model ontdekt die onderwerpen zelf uit de woorden.")

    Q("N128", "Papers", "Jordan & Mitchell: toekomst", "single",
      "Jordan & Mitchell discuss 'lifelong' (never-ending) learning and 'mixed-initiative' (team-based) learning. What do these ideas mean?",
      ["Lifelong learners run for years and learn many related skills, using what they learned before to learn the next; mixed-initiative learning lets machines and humans work together as a team to collect and analyse data",
       "Lifelong learning means training one model on one dataset forever; mixed-initiative means mixing training and test data",
       "Both mean retraining a model every night on the same data",
       "Lifelong learning is reinforcement learning; mixed-initiative learning is clustering"], "A",
      "De meeste ML-systemen leren één functie uit één databron, terwijl mensen jarenlang veel vaardigheden leren, van makkelijk naar moeilijk. Lifelong of never-ending learners proberen dat na te doen: ze leren doorlopend duizenden samenhangende functies en gebruiken eerdere kennis om nieuwe dingen sneller te leren. "
      "Mixed-initiative learning laat mensen en machines als team samenwerken, zoals biologen die samen genomische data verzamelen en analyseren.",
      source="Paper", ref="Jordan & Mitchell (2015)")
    e("N128", ["Goed: doorlopend veel samenhangende vaardigheden leren, en samenwerken in teams van mensen en machines.",
               "Fout: lifelong learning gaat juist over veel taken, en train- en testdata mengen is leakage.",
               "Fout: elke nacht hertrainen op dezelfde data is geen lifelong learning.",
               "Fout: het zijn geen synoniemen voor reinforcement learning of clustering."],
      "Een mens leert eerst lezen, dan rekenen, dan programmeren, en elke vaardigheid helpt bij de volgende: dat is lifelong learning. Mixed-initiative is een arts en een AI die samen een diagnose stellen.")


# ---------------------------------------------------------------- learning goals → questions
GOALS = [
    # L01 (both parts)
    ("L01", "List the steps to take in data science research", ["N84"]),
    ("L01", "List at least three challenges of working with data", ["N85"]),
    ("L01", "Give a clear task definition from a data set and problem description", ["N86", "W12", "W17", "N14"]),
    ("L01", "Statistics for data exploration (mean vs median, histogram vs boxplot)", ["W01", "W26"]),
    ("L01", "Simple and multiple linear regression, and why normalisation is needed", ["W23", "N49"]),
    ("L01", "Logistic regression: cross-entropy loss, gradient descent, sigmoid", ["N88", "N10", "N13"]),
    ("L01", "Research paradigms: question-driven vs data-driven", ["W24", "W25"]),
    ("L01", "Structured, semi-structured and unstructured data", ["W07", "N87"]),
    ("L01", "List ways of visualising data; DIKW and visual analytics", ["N89", "N05", "W27"]),
    ("L01", "Spot misleading information in visualisations", ["W02", "W20", "N01", "N02", "N03"]),
    ("L01", "Anscombe's quartet and Simpson's paradox", ["W09", "N04"]),
    ("L01", "Visualisation metaphors", ["W10"]),
    ("L01", "KPIs (SMART), dashboards and codeless reporting", ["W11", "N06", "N90"]),
    ("L01", "(paper) Explain why an erroneous statistical claim is wrong", ["N72", "N73", "N74", "N75", "N76", "N77", "N78", "N125"]),
    # L02
    ("L02", "Name visualisation methods for different data and relations", ["N05", "N93"]),
    ("L02", "Identify misleading elements in visualisations (axes, icons, 3D pies, choropleth, rainbow)", ["N01", "N02", "N03", "W02", "W20"]),
    ("L02", "Accessibility and colour blindness", ["N92"]),
    ("L02", "Data-to-Viz caveats (boxplot, bubbles, dual axes, error bars, log scale, spaghetti, radar)", ["V01", "V02", "V03", "V04"]),
    ("L02", "Binary, multi-class or multi-label classification", ["W12", "W17"]),
    ("L02", "Contiguity hypothesis in the vector space model", ["W22", "N94"]),
    ("L02", "Example-based vs model-based methods; the 7 model families", ["W21", "N07", "N91"]),
    ("L02", "Conceptually explain SVMs (max margin, n−1 hyperplane, kernel trick)", ["N08", "N09"]),
    ("L02", "Architecture of feedforward neural networks (weights, bias, activation, softmax, training)", ["N10", "N12", "N13", "N95"]),
    ("L02", "Role of the hidden layer (XOR)", ["N11"]),
    # L03
    ("L03", "Kinds of missing values (MCAR, MAR, MNAR)", ["W13", "N14", "N15"]),
    ("L03", "Pros and cons of CCA, mean, most frequent, MIV, regression imputation", ["N17"]),
    ("L03", "Patterns of missing values", ["N16"]),
    ("L03", "Set up an evaluation (held-out test set, CV, hyperparameter tuning approaches)", ["W34", "W37", "N18", "N31", "N32"]),
    ("L03", "Evaluation metrics for classification", ["W03", "W04", "W05", "N19", "N20", "N21", "N22"]),
    ("L03", "Evaluation metrics for regression (MSE, RMSE)", ["W15", "N96"]),
    ("L03", "Success rate and reciprocal rank for rankings", ["N23", "N24"]),
    ("L03", "Collecting data without labelled data; sources and their pros/cons", ["W06", "N25"]),
    ("L03", "Difficulties of manual annotation", ["N26", "N27"]),
    ("L03", "Calculate Cohen's kappa", ["N26", "N27", "N100"]),
    ("L03", "Purpose of chance agreement; κ = 0 and κ < 0", ["N27", "N100", "N101"]),
    # L04
    ("L04", "Analyse results with a confusion matrix and error analysis; reporting", ["N21", "N104"]),
    ("L04", "Dimensionality reduction approaches and class imbalance (SMOTE, sampling)", ["N28", "N51", "N22"]),
    ("L04", "Supervised vs unsupervised, transfer learning, hyperparameter optimisation, CASH", ["W33", "N29", "N99"]),
    ("L04", "Overfitting; why and how cross-validation works (incl. LOOCV)", ["W34", "W35", "N32", "N98"]),
    ("L04", "ML traps: weak baseline, tuning on the test set", ["N30", "N31"]),
    ("L04", "Clustering evaluation (Variance Ratio Criterion)", ["N97"]),
    ("L04", "Name and explain two XAI methods (LIME, SHAP, Grad-CAM)", ["W14", "W18", "W19", "N33", "N34", "N37"]),
    ("L04", "Importance of XAI: use cases, trustworthiness, legislation", ["N102", "N103", "N36"]),
    ("L04", "Four principles of responsible data science (FACT), GDPR", ["W16", "W43", "N35", "N36", "N129", "N130"]),
    ("L04", "Homework Molnar ch. 3: goals, Clever Hans, stakeholders, Miller, fidelity/stability/consistency", ["M01", "M02", "M03", "M04", "M05", "M06"]),
    ("L04", "Confusion matrix orientation: slide (Predicted on rows) vs sklearn (True on rows)", ["S01", "S02", "S03", "S04"]),
    # L05
    ("L05", "High- vs low-dimensional and sparse vs dense feature sets", ["N38"]),
    ("L05", "Pre-processing steps for text data", ["N39", "N40"]),
    ("L05", "Feature extraction from text (tf-idf) and classifiers for sparse data", ["N41", "N42", "N107"]),
    ("L05", "How CNNs work on image data (kernels, pooling, feature hierarchy)", ["N43", "N108"]),
    ("L05", "Ways to augment image data; adversarial examples", ["N44"]),
    ("L05", "Rolling/moving window approach for time series", ["N45"]),
    ("L05", "Recurrent neural networks and LSTM for time series", ["N48", "N109"]),
    ("L05", "SAX and its two steps; shapelets", ["N46", "N47"]),
    ("L05", "Why feature normalisation/standardisation is necessary", ["W08", "N49", "W37"]),
    ("L05", "Two reasons for dimensionality reduction", ["N51"]),
    ("L05", "Two methods for dimensionality reduction (selection vs projection: MI, chi², PCA, LDA, NMF, t-SNE, UMAP, AE)", ["W36", "N50", "N51", "N105", "N106"]),
    # L06
    ("L06", "Processes: service vs production; types of business processes", ["N110", "N52"]),
    ("L06", "Process models: functions, goals, BPM lifecycle, paper tigers", ["N53", "N111", "N112", "N113"]),
    ("L06", "Basic theory of Petri nets (elements, enabling, firing)", ["W28", "W29", "N54", "N55"]),
    ("L06", "Create a Petri net model: typical net structures", ["N56", "N57", "N63"]),
    ("L06", "Follow how a marked Petri net unfolds (reachability graph)", ["N61", "N62", "N63"]),
    ("L06", "Properties: k-bounded, safe, deadlock-free, live, WF-net", ["N58", "N59"]),
    ("L06", "Types of states: initial, reachable, dead, home", ["N115"]),
    ("L06", "Finite automata vs Petri nets", ["N114"]),
    ("L06", "Petri net variants (multiple arcs, coloured, inhibitor, timed, prioritised)", ["N116", "N117"]),
    ("L06", "Process mining tasks: discovery, conformance, enhancement", ["W31", "W32"]),
    # L07
    ("L07", "Create business process models with BPMN and relate them to Petri nets", ["N57", "N64", "N118", "N119"]),
    ("L07", "Event logs, XES, dotted charts and extraction challenges", ["N66", "N120"]),
    ("L07", "Play-In, Play-Out, Replay", ["N65"]),
    ("L07", "Soundness of WF-nets", ["N59", "N60"]),
    ("L07", "Automated process discovery: the α-algorithm (footprint, X_L, Y_L, places)", ["N67", "N68", "N69"]),
    ("L07", "Limitations of the α-algorithm (duplicate labels, silent τ)", ["N121"]),
    ("L07", "Quality criteria: fitness, precision, generalization, simplicity; flower model; N1–N4", ["W30", "N70", "N123", "N124"]),
    ("L07", "Noise and incompleteness; why process mining is difficult", ["N71", "N122"]),
    # Papers
    ("Papers", "Utts: the 7 topics + multiple comparisons", ["N72", "N73", "N74", "N75", "N76", "N77", "N78", "N125"]),
    ("Papers", "Jordan & Mitchell: learning paradigms (supervised, unsupervised, RL, semi-supervised, active)", ["W33", "N79", "N80"]),
    ("Papers", "Jordan & Mitchell: causal modeling, privacy, PAC, sample vs computational complexity", ["N81", "N82", "N126"]),
    ("Papers", "Jordan & Mitchell: recommenders, topic models, lifelong and mixed-initiative learning", ["N83", "N127", "N128"]),
]
