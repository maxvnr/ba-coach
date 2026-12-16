"""Builds public/courses/ba-course.json and data/ba_alle_vragen.md for BA Coach.

Questions and options are in English (like the exam); explanations are in Dutch.
Every calculation question carries a `check` block that verify_math.py recomputes.

    python scripts/build_questions.py && python verify_math.py
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import figures as fig  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
QUESTIONS = []
LETTERS = "ABCDEFGH"


def O(text, val=None, claim=None, formula=None):
    o = {"text": text}
    if val is not None:
        o["val"] = val
    if claim is not None:
        o["claim"] = claim
    if formula is not None:
        o["formula"] = formula  # verify_math checks the formula too, when two options give the same number
    return o


def Q(id, module, topic, type, question, options, correct, explanation, source="Slides", ref="",
      figure=None, hint=None, steps=None, check=None, calc=False):
    opts = []
    for i, o in enumerate(options):
        o = O(o) if isinstance(o, str) else o
        opts.append({"id": LETTERS[i], **o})
    QUESTIONS.append({
        "id": id, "module": module, "source": source, "ref": ref, "topic": topic,
        "type": type, "calc": calc or type == "calc",
        "question": question, "figure": figure, "options": opts, "correct": list(correct),
        "explanation": explanation, "hint": hint, "steps": steps, "check": check,
    })


# --------------------------------------------------------------------------------------
# Petri nets used in questions (also stored in the check blocks)
NET_FIRE = {"t": {"in": ["p1", "p2"], "out": ["p3"]}}
NET_AND = {"A": {"in": ["p0"], "out": ["p1", "p2"]}, "B": {"in": ["p1"], "out": ["p3"]},
           "C": {"in": ["p2"], "out": ["p4"]}, "D": {"in": ["p3", "p4"], "out": ["p5"]}}
NET_CYCLE = {"t1": {"in": ["p1"], "out": ["p2"]}, "t2": {"in": ["p2"], "out": ["p3"]}, "t3": {"in": ["p3"], "out": ["p1"]}}
NET_SEQ = {"a": {"in": ["i"], "out": ["p"]}, "b": {"in": ["p"], "out": ["o"]}}


def light(n, mutex):
    x = ["x"] if mutex else []
    return {f"rg{n}": {"in": [f"red{n}"] + x, "out": [f"green{n}"]},
            f"go{n}": {"in": [f"green{n}"], "out": [f"orange{n}"]},
            f"or{n}": {"in": [f"orange{n}"], "out": [f"red{n}"] + x}}


NET_LIGHTS_MUTEX = {**light(1, True), **light(2, True)}
NET_LIGHTS_FREE = {**light(1, False), **light(2, False)}

FIG_FIRE = fig.petri(330, 150, {"p1": (40, 45, 2), "p2": (40, 115, 1), "p3": (290, 80, 0)}, {"t": (165, 80)},
                     [("p1", "t"), ("p2", "t"), ("t", "p3")], "Petri net: p1 with 2 tokens and p2 with 1 token are inputs of t; p3 is its output")
FIG_AND = fig.petri(560, 170, {"p0": (30, 80, 1), "p1": (170, 35, 0), "p2": (170, 125, 0), "p3": (370, 35, 0), "p4": (370, 125, 0), "p5": (530, 80, 0)},
                    {"A": (100, 80), "B": (270, 35), "C": (270, 125), "D": (450, 80)},
                    [("p0", "A"), ("A", "p1"), ("A", "p2"), ("p1", "B"), ("p2", "C"), ("B", "p3"), ("C", "p4"), ("p3", "D"), ("p4", "D"), ("D", "p5")],
                    "Petri net: p0 to A; A to p1 and p2; p1 to B to p3; p2 to C to p4; p3 and p4 to D; D to p5. One token in p0")
FIG_XOR = fig.petri(560, 170, {"p0": (30, 80, 1), "p1": (170, 80, 0), "p2": (370, 80, 0), "p3": (530, 80, 0)},
                    {"A": (100, 80), "B": (270, 35), "C": (270, 125), "D": (450, 80)},
                    [("p0", "A"), ("A", "p1"), ("p1", "B"), ("p1", "C"), ("B", "p2"), ("C", "p2"), ("p2", "D"), ("D", "p3")],
                    "Petri net: p0 to A to p1; p1 has arcs to B and to C; B and C both lead to p2; p2 to D to p3")
FIG_CYCLE = fig.petri(330, 220, {"p1": (60, 60, 2), "p2": (270, 60, 0), "p3": (165, 185, 0)},
                      {"t1": (165, 60), "t2": (230, 130), "t3": (100, 130)},
                      [("p1", "t1"), ("t1", "p2"), ("p2", "t2"), ("t2", "p3"), ("p3", "t3"), ("t3", "p1")],
                      "Petri net cycle p1 to t1 to p2 to t2 to p3 to t3 back to p1, with 2 tokens in p1")
FIG_SEQ = fig.petri(420, 100, {"i": (30, 45, 1), "p": (210, 45, 0), "o": (390, 45, 0)}, {"a": (120, 45), "b": (300, 45)},
                    [("i", "a"), ("a", "p"), ("p", "b"), ("b", "o")], "WF-net i to a to p to b to o, one token in i")

ALPHA_LOG = [["abcf", 3], ["acbf", 2], ["adef", 4]]
ALPHA_LOG_TXT = "L = [⟨a,b,c,f⟩³, ⟨a,c,b,f⟩², ⟨a,d,e,f⟩⁴]"


def cm2(rows, cols, m):
    """Markdown 2x2 / NxN table. rows/cols: header labels; m: matrix."""
    head = "| | " + " | ".join(cols) + " |\n|---|" + "---|" * len(cols) + "\n"
    return head + "\n".join(f"| **{r}** | " + " | ".join(str(v) for v in row) + " |" for r, row in zip(rows, m))


# ======================================================================================
# 1. The 37 official Wooclap questions
# ======================================================================================
W = "Wooclap"
EXTRA = "Extra"  # from the old practice file, but not part of the official Wooclap quiz

Q("W01", "L01-L02", "Data exploration", "single",
  "In what situations is it more informative to report the median than the mean? Why?",
  ["The median is more informative if the data is normally distributed.",
   "The median is more informative to report if there are outliers in the data, specifically if outliers only occur on one side of the distribution.",
   "The median is more informative if there are no outliers present in the data.",
   "The median is usually not more informative than the mean."], "B",
  "De mediaan is ongevoelig voor uitschieters: één extreem hoge waarde trekt het gemiddelde mee, maar verschuift de middelste waarde nauwelijks. "
  "Bij een scheve verdeling (uitschieters aan één kant, zoals inkomens) geeft de mediaan daarom een eerlijker beeld van een 'typische' waarde. "
  "Bij een normale verdeling zonder uitschieters liggen mean en median vrijwel gelijk, dus dan is de mediaan niet informatiever.",
  source=W, ref="L01 slide 35")

Q("W02", "L01-L02", "Visualisatie-valkuilen", "multi",
  "What is wrong in this visualisation?",
  ["It is misleading as the total is shown as another bar, where you would expect the next year to be.",
   "The growth of the company seems to increase every year but this is false since the chart shows a cumulative growth.",
   "The total value of the last bar seems to be incorrect.",
   "There are no y-axis labels"], "AD",
  "De TOTAL-staaf staat op dezelfde as als de jaren, waardoor je hem leest als 'jaar 6' en de jaarlijkse waarden erbij in het niet vallen; dat is misleidend ('parts and sums'). "
  "Daarnaast heeft de y-as geen labels. De jaren zijn gewone, niet-cumulatieve waarden die juist dalen (120 → 10), en het totaal klopt: 120 + 100 + 60 + 35 + 10 = 325.",
  source=W, ref="L02 slide 52 (Parts and sums)", figure=fig.bar_chart_total())

Q("W03", "L03", "Confusion matrix", "calc",
  "What is the recall of the Cat class\n\n" + cm2(["Assigned: Cat", "Assigned: Dog"], ["Truth: Cat", "Truth: Dog"], [[10, 10], [20, 40]]),
  [O("0", 0), O("1/3", 1 / 3), O("1/2", 0.5), O("1", 1)], "B",
  "Recall kijkt naar de kolom van de echte klasse: er zijn 10 + 20 = 30 echte katten, en daarvan zijn er 10 ook als kat herkend. Dus recall = 10/30 = 1/3. "
  "1/2 krijg je als je per ongeluk de rij 'Assigned: Cat' neemt (10 van de 20 kat-voorspellingen klopt): dat is de precision. Let op de oriëntatie: rijen zijn hier 'Assigned', kolommen 'Truth'.",
  source=W, ref="L03 slide 29–33",
  hint="Recall = TP / (TP + FN): van alle échte katten (kolom 'Truth: Cat'), hoeveel zijn gevonden?",
  steps="- TP (assigned Cat, truth Cat) = 10\n- FN (assigned Dog, truth Cat) = 20\n- Recall = 10 / (10 + 20) = **1/3**\n- Ter vergelijking: precision = 10 / (10 + 10) = 1/2 (de rij)",
  check={"kind": "confusion", "matrix": [[10, 10], [20, 40]], "cls": 0, "metrics": ["recall"]})

CM4_M = [[52, 3, 7, 2], [2, 28, 2, 0], [5, 2, 25, 12], [1, 1, 9, 40]]
CM4 = cm2([f"Predicted {i}" for i in range(1, 5)], [f"Expected {i}" for i in range(1, 5)], CM4_M)

Q("W04", "L03", "Confusion matrix", "calc",
  "Given the following confusion matrix, what is the Precision for label 1?\n\n" + CM4,
  [O("Precision = TP / (TP + FP) = 181 / (181 + (3+7+2)) = 0.9378", 0.9378),
   O("Precision = TP / (TP + FN) = 52 / (52 + (2+5+1)) = 0.866", 0.8667),
   O("Precision = TP / (TP + FP) = 52 / (52 + (3+7+2)) = 0.8125", 0.8125, formula="TP / (TP + FP)"),
   O("Precision = TP / (TP + FN) = 52 / (52 + (3+7+2)) = 0.8125", 0.8125, formula="TP / (TP + FN)")], "C",
  "Precision voor label 1 kijkt naar de rij 'Predicted 1': van alle 64 keer dat het model label 1 voorspelde, waren er 52 goed. "
  "Dus TP / (TP + FP) = 52 / (52 + 3 + 7 + 2) = 0.8125. Optie D geeft hetzelfde getal, maar met de formule van recall (TP + FN), dus die klopt niet; "
  "optie B is de recall (de kolom), en optie A gebruikt een getal dat niet bij label 1 hoort (181) als TP.",
  source=W, ref="L03 slide 29, L04 slide 12–13",
  hint="Precision = TP / (TP + FP). FP = de andere cellen in de rij van de voorspelde klasse.",
  steps="- TP = 52\n- FP = 3 + 7 + 2 = 12 (rij Predicted 1)\n- Precision = 52 / 64 = **0.8125**\n- De formule moet TP / (TP + **FP**) zijn: optie D heeft het goede getal met de verkeerde formule",
  check={"kind": "confusion", "matrix": CM4_M, "cls": 0, "metrics": ["precision"], "formula": "TP / (TP + FP)"})

Q("W05", "L03", "Confusion matrix", "calc",
  "Given the following confusion matrix, what is the Recall for label 1?\n\n" + CM4,
  [O("Recall = TP / (TP + FP) = 181 / (181 + (3+7+2)) = 0.9378", 0.9378),
   O("Recall = TP / (TP + FN) = 52 / (52 + (2+5+1)) = 0.866", 0.8667),
   O("Recall = TP / (TP + FP) = 52 / (52 + (3+7+2)) = 0.8125", 0.8125),
   O("Recall = TP / (TP + FN) = 52 / (52 + (3+7+2)) = 0.8125", 0.8125)], "B",
  "Recall voor label 1 kijkt naar de kolom 'Expected 1': van de 60 items die echt label 1 hebben, heeft het model er 52 gevonden. "
  "Dus TP / (TP + FN) = 52 / (52 + 2 + 5 + 1) ≈ 0.866. Optie D noemt de goede formule maar vult de rij in (3+7+2), en optie C is gewoon de precision.",
  source=W, ref="L03 slide 29",
  hint="Recall = TP / (TP + FN). FN = de andere cellen in de kolom van de echte klasse.",
  steps="- TP = 52\n- FN = 2 + 5 + 1 = 8 (kolom Expected 1)\n- Recall = 52 / 60 ≈ **0.867**",
  check={"kind": "confusion", "matrix": CM4_M, "cls": 0, "metrics": ["recall"]})

Q("W06", "L03", "Dataverzameling", "single",
  "What is not an advantage of using benchmark data for training and evaluating machine learning methods?",
  ["Large", "Reusable", "Available for every task", "Allows you to compare results to others"], "C",
  "Benchmarkdata (zoals ImageNet, Kaggle of OpenML) zijn groot, herbruikbaar, goed gedefinieerd en laten je resultaten vergelijken met anderen. "
  "Het nadeel uit de slides is juist dat er niet voor elke specifieke taak een benchmark bestaat; voor een nieuw bedrijfsprobleem moet je vaak zelf data labelen.",
  source=W, ref="L03 slide 57")

Q("W07", "L01-L02", "Datatypes", "multi",
  "What are examples of unstructured data?",
  ["CSV files", "PDF files", "A MySQL database", "X-Ray images", "Sensor data"], "BDE",
  "Volgens de slides is gestructureerde data een database met tabellen en relaties (SQL, dus MySQL), en zijn CSV, JSON en XML semi-gestructureerd. "
  "Ongestructureerd is 'al het andere': tekst (zoals PDF's), beelden (röntgenfoto's), geluid en tijdreeksen/sensordata.",
  source=W, ref="L01 slide 24–29")

Q("W08", "L05", "Feature normalisatie", "multi",
  "What are feature normalisation techniques? (multiple answers)",
  ["Scaling", "t-SNE", "Standardization", "Linear Discriminant Analysis", "All of the above"], "AC",
  "Feature-normalisatie brengt features naar een vergelijkbare schaal: scaling (min-max naar [0, 1]) en standardization (z-score: gemiddelde 0, standaarddeviatie 1). "
  "t-SNE en LDA zijn dimensiereductietechnieken die nieuwe dimensies maken in plaats van bestaande features te herschalen, dus ook 'All of the above' is fout.",
  source=W, ref="L05 slide 49–50")

Q("W09", "L01-L02", "Visualisatie", "single",
  "What do we see in the following image?",
  ["The Simpsons Paradox", "Anscombe's quartet", "Different Visualisation techniques", "An example of PCA"], "B",
  "Anscombe's quartet bestaat uit vier datasets met (bijna) hetzelfde gemiddelde, dezelfde variantie, correlatie (0.816) en regressielijn (y = 3 + 0.5x), maar ze zien er totaal anders uit. "
  "De les: visualiseer altijd je data in plaats van alleen samenvattende statistieken te vertrouwen. Simpson's paradox gaat over een trend die omdraait als je groepen samenvoegt; dat zie je hier niet.",
  source=W, ref="L01 slide 59–60", figure=fig.anscombe())

Q("W10", "L01-L02", "Visualisatiemetaforen", "multi",
  "Which of the following are visualisation metaphors?",
  ["Happy is up", "Bar charts", "3d pie charts", "Categories are containers", "Control is up"], "ADE",
  "Visualisatiemetaforen (Cruz 2016) koppelen een visuele eigenschap aan een betekenis: Important is Big, Happy is Up, More is Up, Categories are Containers, Organization is Physical Structure, Similarity is Closeness en Control is Up. "
  "Bar charts en 3D-taartdiagrammen zijn grafiektypes, geen metaforen.",
  source=W, ref="L01 slide 66")

Q("W11", "L01-L02", "KPI's & dashboards", "single",
  "What is a KPI?",
  ["A measure to validate the performance of a clustering algorithm.", "A technique for dimensionality reduction.",
   "A technique to train a regression model.", "A measure to analyse the performance of (part of) an organisation."], "D",
  "Een KPI (Key Performance Indicator) is een maat om de prestaties van (een deel van) een organisatie te analyseren: strategische doelen worden vertaald naar meetbare variabelen, idealiter SMART. "
  "De andere opties beschrijven ML-technieken (clustering-evaluatie, dimensiereductie, regressie).",
  source=W, ref="L01 slide 70")

Q("W12", "L01-L02", "Taakdefinitie", "single",
  "What kind of task is the prediction of hand-written digits?",
  ["A binary classification task", "A multi-class classification task", "A multi-label classification task", "A regression task"], "B",
  "Elk handgeschreven cijfer krijgt precies één label uit tien klassen (0–9), dus het is multi-class classificatie. "
  "Multi-label zou betekenen dat één afbeelding meerdere labels tegelijk kan hebben, binary heeft maar twee klassen, en regressie voorspelt een continu getal.",
  source=W, ref="L02 slide 72–75")

Q("W13", "L03", "Missing data", "single",
  "What does MCAR mean?",
  ["That a value is missing not completely at random.",
   "That the probability that a value is missing is not dependent on the actual (missing) values.",
   "It is a measure to calculate the mean correct aggregated rank.", "It is one of the latest electric consumer vehicles."], "B",
  "MCAR (Missing Completely At Random) betekent dat de kans dat een waarde ontbreekt nergens van afhangt: niet van andere variabelen en niet van de ontbrekende waarde zelf, zoals bij een muntworp. "
  "Optie A beschrijft juist het tegenovergestelde, en de laatste twee opties zijn verzonnen afkortingen.",
  source=W, ref="L03 slide 5–8")

Q("W14", "L04", "XAI", "single",
  "What distinguishes a global explanation method from a local explanation method in XAI?",
  ["Global methods provide insights into overall model behavior, whereas local methods explain specific predictions.",
   "Local methods are typically faster to compute than global methods.",
   "Global methods can only be applied to linear models, while local methods work with any model.",
   "Local methods offer explanations that are universally applicable across all instances."], "A",
  "Globale XAI-methoden verklaren het gedrag van het hele model (bijvoorbeeld welke features gemiddeld het belangrijkst zijn), lokale methoden zoals LIME verklaren één specifieke voorspelling. "
  "Snelheid is niet het onderscheid, globale methoden werken niet alleen op lineaire modellen, en optie D beschrijft juist een globale uitleg.",
  source=W, ref="L04 slide 32")

Q("W15", "L03", "Evaluatie regressie", "single",
  "Which of the following measures is NOT commonly used to evaluate regression models?",
  ["R² (R-squared)", "RMSE (Root Mean Square Error)", "Precision", "MAE (Mean Absolute Error)"], "C",
  "Precision is een classificatiemaat (TP / (TP + FP)) en zegt niets over hoe ver een voorspeld getal van de echte waarde ligt. "
  "R², RMSE en MAE meten allemaal de 'goodness of fit' van een regressiemodel op basis van de voorspelfout.",
  source=W, ref="L03 slide 37–39")

Q("W16", "L04", "Ethiek & FACT", "single",
  "Which approach enhances the transparency of a machine learning model?",
  ["Using black-box models that are highly accurate.",
   "Providing comprehensive documentation on how the model processes inputs to generate outputs.",
   "Deploying models as quickly as possible to end-users.", "Prioritizing model complexity over understandability."], "B",
  "Transparantie (de T van FACT) betekent dat duidelijk is hoe het model van input naar output komt en hoe data worden gebruikt; documentatie draagt daar direct aan bij. "
  "Black-box modellen, snelle deployment en complexiteit boven begrijpelijkheid maken een model juist minder transparant.",
  source=W, ref="L04 slide 48–52")

Q("W17", "L01-L02", "Taakdefinitie", "single",
  "What kind of task is the prediction of Spam versus No-Spam messages?",
  ["Binary Regression", "Multi-label classification", "Binary Classification", "Multi-class classification", "Regression", "Ranking"], "C",
  "Spam versus geen spam heeft precies twee klassen en elk bericht krijgt er één van: binary classification. "
  "'Binary regression' is geen taaktype, en multi-label of multi-class veronderstellen meerdere labels per item of meer dan twee klassen.",
  source=W, ref="L02 slide 72–73")

Q("W18", "L04", "XAI", "single",
  "What is the key concept behind SHAP (SHapley Additive exPlanations)?",
  ["Visualizing decision trees for easy understanding.",
   "Decomposing a prediction into the contribution of each feature based on game theory.",
   "Generating synthetic data to improve model accuracy.", "Reducing the dimensionality of large datasets."], "B",
  "SHAP gebruikt Shapley values uit de coöperatieve speltheorie: de voorspelling wordt eerlijk verdeeld over de features (de 'spelers') op basis van hun gemiddelde marginale bijdrage over alle combinaties. "
  "Het visualiseert geen beslisbomen, maakt geen synthetische data (dat doet SMOTE) en is geen dimensiereductie.",
  source=EXTRA, ref="L04 slide 36–37")

Q("W19", "L04", "XAI", "multi",
  "Select which of the below are XAI methods",
  ["PCA", "SHAP", "MCAR", "Random Forest Feature Importances", "LIME", "Gaussian Process Regression", "SVM"], "BDE",
  "SHAP en LIME zijn model-agnostische XAI-methoden, en de feature importances van een Random Forest zijn een globale, model-intrinsieke uitleg. "
  "PCA is dimensiereductie, MCAR een type missing data, en Gaussian Process Regression en SVM zijn voorspelmodellen, geen uitlegmethoden.",
  source=W, ref="L04 slide 32–42")

Q("W20", "L01-L02", "Visualisatie-valkuilen", "single",
  "What can you see in this visualization?",
  ["It shows how much data different groups use", "It is misleading as the bars do not start at zero",
   "It is misleading as there is no y-axis and the bars are purely illustrative, not corresponding to numbers",
   "There is nothing wrong in this visualization"], "C",
  "De balken 'No data' tot 'All data' hebben geen as en geen getallen: de lengtes zijn puur illustratief en suggereren een kwantitatieve vergelijking die er niet is. "
  "Optie B gaat niet op, want er is helemaal geen as die ergens zou moeten beginnen.",
  source=EXTRA, ref="L02 slide 36–45", figure=fig.illustrative_bars())

Q("W21", "L01-L02", "Model learning", "single",
  "Which of the below is an Example-based method for classification?",
  ["SVM", "Decision Trees", "kNN", "Random Forest", "ANN", "PCA"], "C",
  "kNN is example-based: het leert geen model, maar bewaart alle trainingsvoorbeelden en classificeert een nieuw punt via de meerderheidsklasse van de k dichtstbijzijnde buren. "
  "SVM, beslisbomen, Random Forest en neurale netwerken (ANN) leren vooraf een model uit de data; PCA is helemaal geen classificatiemethode.",
  source=W, ref="L02 slide 77–80")

Q("W22", "L01-L02", "Model learning", "multi",
  "Which of the below are methods that assume the contiguity hypothesis? (Select all that apply)",
  ["kNN", "Random Forests", "SVM", "Decision Trees", "ANN", "Logistic Regression"], "ACEF",
  "De contiguity hypothesis zegt dat punten van dezelfde klasse een aaneengesloten gebied vormen in de vectorruimte en dat nabijheid gelijkenis betekent. "
  "kNN (buren op afstand), SVM, logistische regressie en neurale netwerken (ANN) werken allemaal in die vectorruimte: ze trekken grenzen tussen aaneengesloten gebieden of kijken naar wie dichtbij ligt, en rekenen er dus op dat zulke gebieden bestaan. "
  "Beslisbomen en Random Forests splitsen op losse drempels per feature en hebben die aanname niet nodig. (Wooclap keurt precies deze vier goed.)",
  source=W, ref="L02 slide 78–81")

Q("W23", "L01-L02", "Regressie", "single",
  "What is a correct assumption underlying the usage of a Linear Regression model?",
  ["There is a non-linear relationship between X and Y", "There is a linear relationship between X and Y",
   "The errors are correlated", "Y must be a discrete value"], "B",
  "Lineaire regressie (Y = βX + b) neemt aan dat er een lineair verband is tussen X en Y, met onafhankelijke (ongecorreleerde) fouten. "
  "Een niet-lineair verband of gecorreleerde fouten schenden juist die aannames, en Y is bij regressie continu, niet discreet.",
  source=EXTRA, ref="L01 slide 39–40")

Q("W24", "L01-L02", "Onderzoeksparadigma's", "multi",
  "Which of the below is a research paradigm? Select all that apply.",
  ["Data-driven research", "Machine Learning-driven research", "Question-driven research", "Curiosity-driven research"], "AC",
  "De slides noemen twee onderzoeksparadigma's: question-driven (eerst hypothese, dan data verzamelen en toetsen) en data-driven (eerst data verkennen, dan de onderzoeksvraag formuleren). "
  "'Machine learning-driven' en 'curiosity-driven' zijn geen paradigma's uit het vak.",
  source=W, ref="L01 slide 9–11")

Q("W25", "L01-L02", "Onderzoeksparadigma's", "single",
  "What is a good example of Data-driven research?",
  ["Formulating a specific hypothesis about customer churn and collecting survey data to test it.",
   "Exploring a large dataset of e-commerce transactions to discover unexpected purchasing patterns without a predefined hypothesis.",
   "Conducting an A/B test to measure the impact of a new website layout on conversion rates.",
   "Interviewing domain experts to understand the root causes of supply chain delays."], "B",
  "Data-driven onderzoek begint bij de data: je verkent een grote dataset en ontdekt patronen zonder vooraf opgestelde hypothese. "
  "Een hypothese toetsen met een survey of A/B-test is question-driven, en interviews met experts zijn kwalitatief onderzoek.",
  source=EXTRA, ref="L01 slide 10–11")

Q("W26", "L01-L02", "Data exploration", "single",
  "What kind of visualization technique can help in finding outliers?",
  ["Histograms", "Line plots", "Boxplots", "Pie charts"], "C",
  "Een boxplot tekent uitschieters expliciet als losse punten buiten de whiskers (meestal 1.5 × IQR), dus daar zie je ze direct. "
  "Een histogram toont vooral de vorm van de verdeling en maakt enkele extreme waarden slecht zichtbaar; lijn- en taartdiagrammen zijn er niet voor bedoeld.",
  source=W, ref="L01 slide 36–37")

Q("W27", "L01-L02", "Visualisatie", "single",
  "What does a dendrogram show?",
  ["The distribution of a single continuous variable.", "The correlation between multiple variables in a matrix.",
   "The hierarchical relationship and arrangement of clusters produced by hierarchical clustering.",
   "The decision boundaries of a classification algorithm."], "C",
  "Een dendrogram is de boomstructuur van hiërarchische clustering: het laat zien welke clusters in welke volgorde en op welke afstand worden samengevoegd. "
  "De verdeling van één variabele zie je in een histogram, correlaties in een heatmap, en beslisgrenzen in een scatterplot van de feature-ruimte.",
  source=EXTRA, ref="L02 (visualisatietypes)")

Q("W28", "L06-L07", "Petri nets", "single",
  "In a Petri net diagram, what do transitions (squares) primarily represent?",
  ["Active elements or events that occur.", "The causal relation between activities.",
   "Passive elements that can hold tokens, such as states, buffers, or conditions.",
   "The flow of control, enabling the firing of the next activity."], "A",
  "Transities (rechthoeken) zijn de actieve elementen: gebeurtenissen, transformaties of transport die plaatsvinden. "
  "Places (cirkels) zijn de passieve elementen die tokens bevatten (toestanden, buffers, condities), en arcs (pijlen) geven de causale relatie aan.",
  source=W, ref="L06 slide 55–58")

Q("W29", "L06-L07", "Petri nets", "single",
  "In a Petri net diagram, when is a transition enabled to fire?",
  ["When at least one of its input places contains a token.", "When all of its output places are empty.",
   "When each of its input places contains at least one token.", "Whenever the process reaches its final state."], "C",
  "Een transitie is enabled als élk van haar input-places minstens één token bevat. "
  "Een token in maar één van de inputs is niet genoeg (de valkuil bij een AND-join), en de output-places hoeven niet leeg te zijn.",
  source=EXTRA, ref="L06 slide 34–35")

Q("W30", "L06-L07", "Process discovery kwaliteit", "single",
  "In process discovery, which requirement relates to preventing underfitting by ensuring the discovered model does not allow for a significant amount of behavior completely unrelated to what was seen in the event log?",
  ["Fitness", "Simplicity", "Generalization", "Precision"], "D",
  "Precision eist dat het model geen gedrag toestaat dat niets te maken heeft met de log; zo voorkom je underfitting (denk aan het flower model). "
  "Fitness gaat over het kunnen afspelen van de log, generalization over het voorkomen van overfitting, en simplicity over een zo eenvoudig mogelijk model.",
  source=W, ref="L07 slide 58")

Q("W31", "L06-L07", "Process mining", "single",
  "Which of the following is NOT one of the three main types of process mining?",
  ["Process Discovery", "Conformance Checking", "Process Enhancement", "Process Automation"], "D",
  "De drie typen process mining zijn discovery (model uit de log afleiden), conformance checking (model en log vergelijken) en enhancement (het model verrijken met informatie uit de log). "
  "Process automation (zoals RPA) is geen type process mining.",
  source=EXTRA, ref="L06 slide 21")

Q("W32", "L06-L07", "Process mining", "single",
  "What is the primary goal of Conformance Checking in process mining?",
  ["To automatically generate a process model from raw event log data.",
   "To compare an existing process model with an event log of the same process to check if reality conforms to the model.",
   "To predict the remaining time of an ongoing process instance.", "To optimize resource allocation in a business process."], "B",
  "Bij conformance checking vergelijk je een bestaand procesmodel met de event log van hetzelfde proces om te zien waar de werkelijkheid afwijkt (bijvoorbeeld via replay). "
  "Een model genereren uit de log is discovery; resttijd voorspellen of resources optimaliseren valt onder enhancement en operational support.",
  source=EXTRA, ref="L06 slide 21, L07 slide 25–26")

Q("W33", "L04", "ML-paradigma's", "single",
  "Which of the following is an example of supervised learning?",
  ["K-means clustering", "Principal Component Analysis (PCA)", "Predicting house prices based on square footage and location",
   "Association rule mining (e.g., market basket analysis)"], "C",
  "Supervised learning leert van gelabelde voorbeelden (input x met bekende output y); huisprijzen voorspellen uit oppervlakte en locatie is regressie met bekende verkoopprijzen als labels. "
  "K-means, PCA en association rule mining gebruiken geen labels en zijn dus unsupervised.",
  source=EXTRA, ref="L04 slide 21, paper Jordan & Mitchell")

Q("W34", "L04", "Evaluatie-opzet", "single",
  "What is the main purpose of cross-validation in machine learning?",
  ["To speed up the training time of complex neural networks.",
   "To assess how the results of a statistical analysis or ML model will generalize to an independent dataset and prevent overfitting.",
   "To automatically select the best features from a high-dimensional dataset.", "To balance imbalanced classes in a classification problem."], "B",
  "Cross-validation schat hoe goed een model generaliseert naar onafhankelijke data, door herhaald te trainen en te testen op wisselende delen (folds) van de data; zo zie je overfitting. "
  "Het versnelt training niet, kiest niet zelf features en lost class imbalance niet op.",
  source=EXTRA, ref="L03 slide 20–22, L04 slide 26")

Q("W35", "L04", "Overfitting", "single",
  "What happens when a machine learning model is overfitted?",
  ["It performs poorly on both the training data and unseen test data.",
   "It captures the underlying trend of the data well and generalizes accurately to new data.",
   "It learns the training data (including noise and outliers) too well, resulting in high training accuracy but poor performance on unseen test data.",
   "It is too simple to capture the complexity of the data."], "C",
  "Een overfit model leert de trainingsdata inclusief ruis en uitschieters uit het hoofd: hoge training-accuracy, maar slechte prestaties op nieuwe testdata. "
  "Slecht op zowel train als test (opties A en D) is juist underfitting, en optie B beschrijft een goed generaliserend model.",
  source=EXTRA, ref="L04 slide 25")

Q("W36", "L05", "Dimensiereductie", "single",
  "Which dimensionality reduction technique finds new orthogonal axes (principal components) that maximize the variance in the data?",
  ["t-SNE", "PCA (Principal Component Analysis)", "K-means", "Decision Trees"], "B",
  "PCA zoekt nieuwe, orthogonale assen (principal components) die achtereenvolgens zoveel mogelijk variantie vangen. "
  "t-SNE is een niet-lineaire methode die lokale buurten bewaart, k-means is clustering en beslisbomen zijn een classificatiemodel.",
  source=EXTRA, ref="L05 slide 54–55")

Q("W37", "L05", "Preprocessing", "single",
  "Why is it important to split data into training and testing sets before applying preprocessing steps like scaling or imputation?",
  ["To reduce the computational memory required for preprocessing.",
   "To prevent data leakage from the test set into the training process, which would lead to overly optimistic performance estimates.",
   "Because scaling algorithms cannot handle large datasets all at once.",
   "To ensure the test set has the exact same mean and variance as the training set."], "B",
  "Als je scaling of imputatie op de hele dataset fit, lekt informatie uit de testset (zoals het gemiddelde) naar het trainingsproces: data leakage. "
  "Daardoor wordt je prestatieschatting te optimistisch. Fit preprocessing dus alleen op de trainset en pas die transformatie daarna toe op de testset.",
  source=EXTRA, ref="L03 slide 20–22, L05 slide 50")

# --- The 13 official Wooclap questions that were missing from the practice file (checked against the
# --- screen recording of the Wooclap quiz, 2026-12-16). Answers follow the slides.
Q("W38", "L05", "Tekst preprocessing", "single",
  "Is text data typically high-dimensional or low-dimensional? Why?",
  ["High-dimensional, because a given document contains only a small portion of all the terms.",
   "Low-dimensional, because each term from the collection becomes a feature.",
   "High-dimensional, because each term from the collection becomes a feature.",
   "Low-dimensional, because a given document contains only a small portion of all the terms."], "C",
  "In een bag-of-words of TF-IDF-representatie wordt elk woord uit de hele collectie een eigen feature, dus je krijgt tienduizenden dimensies: hoog-dimensionaal. "
  "Dat één document maar een klein deel van alle woorden bevat, is de reden dat de matrix sparse is, niet de reden dat hij hoog-dimensionaal is.",
  source=W, ref="L05 slide (text preprocessing, sparse matrices)")

Q("W39", "L05", "Feature normalisatie", "single",
  "Why is normalization/standardization of the values necessary before training a multiple linear regression model?",
  ["To limit the bias of the model.", "To prevent overfitting.",
   "In order to give each feature the same importance before training the model.",
   "In order to use each feature in the regression model."], "C",
  "Features met grote getallen (zoals inkomen in euro's) zouden anders zwaarder lijken te wegen dan features met kleine getallen (zoals leeftijd). "
  "Door te normaliseren of te standaardiseren starten alle features op dezelfde schaal en krijgen ze vooraf hetzelfde gewicht. Het voorkomt geen overfitting en is niet nodig om een feature überhaupt te kunnen gebruiken.",
  source=W, ref="L05 slide 49–50 (feature normalization)")

Q("W40", "L01-L02", "Model learning", "single",
  "Which of the following is an example-based model?",
  ["KNN", "PCA", "Random Forest", "SVM"], "A",
  "kNN is example-based: het bewaart de trainingsvoorbeelden en kijkt pas bij het voorspellen welke buren het dichtst bij liggen. "
  "Random Forest en SVM leren vooraf een model uit de data (bomen of een hyperplane), dus die zijn model-based, en PCA is dimensiereductie, geen model om mee te voorspellen.",
  source=W, ref="L02 slide 77–80")

Q("W41", "L03", "Missing data", "multi",
  "Which of the below are methods to deal with missing values?",
  ["Missing Indicator Variable", "Regression Imputation", "Principle Component Replacement", "Complete Case Analysis", "Random Forest"], "ABD",
  "De slides noemen onder meer Complete Case Analysis (rijen met ontbrekende waarden weglaten), een Missing Indicator Variable (een extra 0/1-kolom 'was missend') en regressie-imputatie (de ontbrekende waarde voorspellen uit de andere features). "
  "'Principle Component Replacement' bestaat niet. Random Forest is een voorspelmodel: je kunt het gebruiken binnen model-gebaseerde imputatie, maar op zich is het geen methode om met missende waarden om te gaan.",
  source=W, ref="L03 slide 10–18 (missing data)")

Q("W42", "L03", "Dataverzameling", "single",
  "What are some common issues associated with using surveys for data collection in market research?",
  ["They provide highly accurate predictions", "They are costly and time-consuming to administer",
   "They can be easily manipulated to give biased results", "They may suffer from low response rates and response biases"], "D",
  "Het bekende probleem van enquêtes is dat lang niet iedereen reageert (lage respons) en dat de mensen die wel reageren of de manier van vragen het antwoord kleuren (response bias). "
  "Enquêtes geven geen 'zeer accurate voorspellingen', en ze zijn juist relatief goedkoop. Dat de vraagstelling resultaten kan sturen valt onder response bias, maar 'makkelijk te manipuleren' is niet het typische probleem.",
  source=W, ref="L03 (data collection); Utts (2003) over survey bias")

Q("W43", "L04", "Ethiek & FACT", "single",
  "What is essential to ensure fairness in machine learning models?",
  ["The model should prioritize accuracy over all other metrics.",
   "The model must use the same number of features for each class.",
   "The model should avoid biases and perform equally well across different demographic groups.",
   "The model should incorporate as many features as possible to avoid underfitting."], "C",
  "Fairness (de F van FACT) betekent dat een model geen groepen benadeelt: het moet vrij zijn van bias en voor verschillende demografische groepen even goed werken. "
  "Alleen op accuracy sturen kan juist een minderheidsgroep benadelen, en het aantal features per klasse of zoveel mogelijk features hebben niets met eerlijkheid te maken.",
  source=W, ref="L04 slide (FACT: fairness)")

Q("W44", "L04", "Ethiek & FACT", "single",
  "How can accountability be ensured in deploying machine learning models?",
  ["By using complex model architectures to enhance performance.",
   "By documenting the decision-making process and maintaining logs of model predictions.",
   "By maximizing the deployment speed of machine learning models.",
   "By deploying models without human oversight."], "B",
  "Accountability betekent dat je achteraf kunt nagaan wie wat besloot en waarom. Daarvoor documenteer je hoe het model tot beslissingen komt en log je de voorspellingen. "
  "Complexere modellen of sneller uitrollen helpen daar niet bij, en zonder menselijk toezicht is er juist niemand verantwoordelijk.",
  source=W, ref="L04 slide (ethics, FACT)")

Q("W45", "L01-L02", "Visualisatie", "single",
  "What is Anscombe's quartet, and why is it important?",
  ["four different visualisation techniques on the same data to show how different ways of visualizing communicates different messages.",
   "four different datasets visualized the same way to show that while their statistical properties are identical, they are actually very different.",
   "four different datasets visualized in different ways to show that while their statistical properties are identical, by visualizing them differently, they look very different.",
   "four different groups in a dataset where each group shows a different trend than the complete data combined."], "B",
  "Anscombe's quartet bestaat uit vier datasets met (bijna) hetzelfde gemiddelde, dezelfde variantie, correlatie en regressielijn, die alle vier op dezelfde manier als scatterplot zijn getekend. "
  "Pas in de grafiek zie je dat ze totaal verschillen: daarom moet je data altijd visualiseren en niet alleen samenvatten. De laatste optie beschrijft Simpson's paradox.",
  source=W, ref="L01 slide 59–60")

Q("W46", "L01-L02", "Datatypes", "single",
  "What kind of data is time-series data?",
  ["Structured", "Semi-structured", "Unstructured"], "C",
  "Volgens de slides is ongestructureerde data 'al het andere' naast databases en semi-gestructureerde formaten, met als voorbeelden beeld, tekst, geluid en tijdreeksen (sensordata). "
  "Een tijdreeks is een lange stroom metingen zonder vaste tabelstructuur met relaties, dus geen structured data.",
  source=W, ref="L01 slide 26")

Q("W47", "L01-L02", "Datatypes", "single",
  "What kind of data is inside a NoSQL database?",
  ["Structured", "Semi-structured", "Unstructured"], "B",
  "De slides noemen NoSQL (zoals ElasticSearch), XML, JSON en CSV als semi-gestructureerde data: er zit wel structuur in (velden, sleutels), maar geen vast schema met tabellen en relaties zoals in SQL. "
  "Structured is een relationele database zoals MySQL; unstructured is bijvoorbeeld beeld, tekst of geluid.",
  source=W, ref="L01 slide 25")

Q("W48", "L06-L07", "Procesmodellen", "multi",
  "What are formal methods to define Business Process Models (Select all that apply)",
  ["Petri Dishes", "Petri Nets", "Social Networks", "BMPN", "Graphs", "Business Graph Notation"], "BD",
  "De slides noemen twee formele talen om bedrijfsprocessen vast te leggen: Petri nets en BPMN (Business Process Model and Notation, in Wooclap gespeld als 'BMPN'). "
  "Petri dishes zijn kweekschaaltjes uit de biologie, social networks en 'gewone' graphs zijn geen procesmodelleertalen, en 'Business Graph Notation' bestaat niet.",
  source=W, ref="L06 slide 11 en 27")

Q("W49", "L06-L07", "Petri nets", "single",
  "In a Petri net diagram, what do places (circles) primarily represent?",
  ["Active elements or events that occur.", "The causal relation between activities.",
   "Passive elements that can hold tokens, such as states, buffers, or conditions.",
   "The flow of control, enabling the firing of the next activity."], "C",
  "Places zijn de passieve elementen van een Petri net: ze bevatten tokens en stellen toestanden, buffers of voorwaarden voor. "
  "De actieve elementen (gebeurtenissen of activiteiten) zijn de transitions (vierkantjes), en de pijlen (arcs) leggen de causale relaties vast.",
  source=W, ref="L06 slide (Petri net elements)")

Q("W50", "L06-L07", "BPMN", "single",
  "In the context of a BPMN process model, what does an AND-split gateway (a diamond with a plus sign) signify?",
  ["A conditional split where exactly one of the outgoing paths will be followed.",
   "The merging of two or more parallel branches into one subsequent activity.",
   "The looping structure allowing an activity to be repeated multiple times.",
   "The creation of parallel paths, where all outgoing flows are activated simultaneously."], "D",
  "Een AND-split (ruit met een plus) start parallelle paden: alle uitgaande takken worden tegelijk geactiveerd, net als een transitie in een Petri net die tokens naar meerdere places stuurt. "
  "Precies één pad kiezen is een XOR-split (ruit met een kruis), het samenvoegen van parallelle takken is een AND-join, en een lus is geen split.",
  source=W, ref="L06 slide (BPMN gateways)")

# Official position (1–37) of every Wooclap question, from the screen recording of the quiz.
WOOCLAP_ORDER = ["W01", "W02", "W03", "W04", "W05", "W06", "W07", "W38", "W08", "W09", "W10", "W11", "W39", "W12",
                 "W40", "W13", "W41", "W14", "W42", "W15", "W43", "W44", "W16", "W19", "W17", "W21", "W22", "W45",
                 "W24", "W46", "W47", "W26", "W48", "W49", "W28", "W50", "W30"]


# ======================================================================================
# 2. New questions — L01 & L02
# ======================================================================================
Q("N01", "L01-L02", "Visualisatie-valkuilen", "single",
  "A news site shows this bar chart of customer satisfaction for two stores (Store A: 34, Store B: 36). What is the main problem?",
  ["The y-axis does not start at zero, so a difference of about 6% looks like a threefold difference.",
   "It should have been a pie chart, because there are only two categories.",
   "The bars should be sorted from high to low.",
   "Nothing is wrong: the axis is zoomed in to show the difference clearly."], "A",
  "Bij een staafdiagram moet de lengte van de staaf evenredig zijn met de waarde. Door de y-as bij 33 te laten beginnen lijkt Store B (36) drie keer zo hoog als Store A (34), terwijl het verschil maar ongeveer 6% is. "
  "Een taartdiagram lost dat niet op en is zelfs slechter leesbaar, en sorteren verandert niets aan de vertekening.",
  ref="L02 slide 45–47 (Axis ranges)", figure=fig.truncated_axis())

Q("N02", "L01-L02", "Visualisatie-valkuilen", "calc",
  "An infographic compares oil production: country X produces twice as much as country Y. The designer draws X's barrel icon twice as tall AND twice as wide as Y's. By what factor is the visual area of X's icon larger than Y's?",
  [O("2×", 2), O("4×", 4), O("8×", 8), O("√2 ≈ 1.41×", 1.41)], "B",
  "Mensen lezen de grootte van een icoon af aan de oppervlakte, niet aan de hoogte. Als je een 2D-icoon in beide richtingen schaalt, groeit de oppervlakte kwadratisch: een waarde die 2× zo groot is, ziet eruit als 4×. "
  "Tufte: de weergave moet direct evenredig zijn met de gemeten getallen, dus schaal alleen de lengte (een gewone staaf). Een 3D-icoon (volume) zou het zelfs tot 8× opblazen.",
  ref="L02 slide 45, 53–56 (2D bars and icons)",
  hint="Oppervlakte = hoogte × breedte.",
  steps="- Hoogte ×2 en breedte ×2\n- Oppervlakte ×2 · 2 = **4×**\n- De data zeggen ×2, het oog ziet ×4: het verschil wordt 2× overdreven.",
  check={"kind": "area", "factor": 2, "dims": 2})

Q("N03", "L01-L02", "Visualisatie-valkuilen", "multi",
  "Which of the following design choices are misleading or make a chart hard to read correctly? (Select all that apply)",
  ["A 3D pie chart, where slices at the front look bigger than equally large slices at the back.",
   "A rainbow colour scale for an ordered variable such as temperature.",
   "A choropleth map of election results per county, where large but sparsely populated counties dominate the picture.",
   "A bar chart whose y-axis starts at zero.",
   "Using the viridis colour map so that colour-blind readers can read the chart."], "ABC",
  "Een 3D-taart vervormt hoeken en oppervlaktes door het perspectief; een regenboogschaal heeft geen natuurlijke volgorde, laat sommige kleuren (geel) eruit springen en is lastig voor kleurenblinden; en bij een choropleth bepaalt de oppervlakte van een regio hoeveel kleur je ziet, niet het aantal mensen (alternatief: cartogram of graduated symbol map). "
  "Een y-as vanaf nul is juist correct, en viridis is een aanbevolen, kleurenblind-vriendelijke kleurenschaal.",
  ref="L02 slide 29, 34, 48–51, 57–58, 63–64")

Q("N04", "L01-L02", "Simpson's paradox", "calc",
  "A hospital compares two treatments for kidney stones (successes / patients). Which conclusion is correct?\n\n"
  "| | Small stones | Large stones | All patients |\n|---|---|---|---|\n"
  "| **Treatment A** | 81 / 87 | 192 / 263 | 273 / 350 |\n| **Treatment B** | 234 / 270 | 55 / 80 | 289 / 350 |",
  [O("A has the higher success rate for small and for large stones, but B has the higher rate overall: this is Simpson's paradox.", claim={"better_all_groups": "A", "better_overall": "B"}),
   O("B has the higher success rate in both groups and overall, so B is simply the better treatment.", claim={"better_all_groups": "B", "better_overall": "B"}),
   O("A has the higher success rate in both groups and also overall.", claim={"better_all_groups": "A", "better_overall": "A"}),
   O("B is better in both groups, but A is better overall.", claim={"better_all_groups": "B", "better_overall": "A"})], "A",
  "Binnen elke subgroep scoort A beter (93% vs 87% bij kleine en 73% vs 69% bij grote stenen), maar opgeteld scoort B beter (83% vs 78%). "
  "Dat komt doordat A vooral de moeilijke gevallen (grote stenen) kreeg: de steengrootte is een confounder. Dit is Simpson's paradox: een trend kan omdraaien als je groepen samenvoegt, dus kijk altijd ook naar subgroepen.",
  ref="L01 slide 61",
  hint="Bereken per cel het slagingspercentage: successen / patiënten.",
  steps="| | Small | Large | All |\n|---|---|---|---|\n| A | 81/87 = 93.1% | 192/263 = 73.0% | 273/350 = 78.0% |\n| B | 234/270 = 86.7% | 55/80 = 68.8% | 289/350 = 82.6% |\n\nA wint in beide groepen, B wint in totaal → **Simpson's paradox**.",
  check={"kind": "simpson", "groups": {"A": [[81, 87], [192, 263]], "B": [[234, 270], [55, 80]]}})

Q("N05", "L01-L02", "Grafiekkeuze", "multi",
  "Which pairings of analysis goal and chart type are appropriate? (Select all that apply)",
  ["Compare the full shape of salary distributions (one has two peaks) across 4 departments → violin plot",
   "Show how website visitors flow from landing page to product page to checkout, with widths proportional to visitor numbers → Sankey diagram",
   "Show disk usage per folder and sub-folder as part of the whole → treemap",
   "Show migration flows in both directions between 8 countries → chord diagram",
   "Precisely compare 12 product categories with similar market shares → pie chart",
   "Show the absolute number of flu cases per municipality, without correcting for population → choropleth map"], "ABCD",
  "Een violin plot toont de hele vorm van een verdeling (een boxplot verbergt twee pieken), een Sankey toont stromen tussen stappen met de breedte als hoeveelheid, een treemap toont hiërarchische deel-van-geheel data als geneste rechthoeken, en een chord diagram toont stromen tussen entiteiten. "
  "Mensen lezen hoeken slecht, dus voor 12 vergelijkbare categorieën is een barplot beter dan een pie chart. Een choropleth met absolute aantallen laat vooral zien waar veel mensen wonen, en grote regio's domineren; normaliseer per inwoner.",
  ref="L02 slide 10–33")

Q("N06", "L01-L02", "KPI's & dashboards", "single",
  "Which KPI is formulated according to SMART (Specific, Measurable, Acceptable, Realistic, Time-sensitive)?",
  ["Improve customer happiness.",
   "Reduce the average helpdesk response time from 8 to 4 hours before 1 July 2027.",
   "Become the best company in the world in customer support.",
   "Answer as many support calls as possible."], "B",
  "Optie B is specifiek (helpdesk-responstijd), meetbaar (uren), acceptabel en realistisch (halveren) en tijdgebonden (vóór 1 juli 2027). "
  "De andere opties missen een meetbare streefwaarde en een deadline, en 'de beste ter wereld' is niet realistisch. Let op: in de slides staat de A voor Acceptable.",
  ref="L01 slide 70–71")

Q("N07", "L01-L02", "kNN", "calc",
  "A new customer must be classified as 'churn' or 'stay'. Its 5 nearest training points are: d = 1.0 churn, d = 1.5 stay, d = 2.0 stay, d = 2.5 churn, d = 3.0 churn. What does 3-NN predict, and what kind of method is kNN?",
  [O("churn; kNN is model-based: it learns a decision function during training", ["churn", "model"]),
   O("stay; kNN is example-based: it stores the training examples and learns no model", ["stay", "example"]),
   O("churn; kNN is example-based: it stores the training examples and learns no model", ["churn", "example"]),
   O("stay; kNN is model-based, just like an SVM", ["stay", "model"])], "B",
  "kNN neemt de meerderheidsklasse van de k dichtstbijzijnde buren; bij k = 3 zijn dat churn, stay en stay, dus 'stay'. "
  "kNN is example-based: het bewaart alle voorbeelden en rekent pas bij het voorspellen, terwijl model-based methoden zoals SVM vooraf een model leren. De keuze van k kan de voorspelling omdraaien: met k = 1 of k = 5 wordt het 'churn'.",
  ref="L02 slide 79–80",
  hint="Sorteer op afstand, neem de k dichtstbijzijnde en kies de meerderheidsklasse.",
  steps="- 3 dichtstbijzijnde: 1.0 churn, 1.5 stay, 2.0 stay\n- Stemmen: stay 2, churn 1 → **stay**\n- (k = 1 → churn; k = 5 → 3× churn, 2× stay → churn)",
  check={"kind": "knn", "neighbors": [[1.0, "churn"], [1.5, "stay"], [2.0, "stay"], [2.5, "churn"], [3.0, "churn"]], "k": 3})

Q("N08", "L01-L02", "SVM", "multi",
  "Which statements about Support Vector Machines are correct? (Select all that apply)",
  ["The SVM chooses the separating boundary with the largest possible margin to the nearest points of each class.",
   "With 3 features, the separating hyperplane is a 2-dimensional plane.",
   "When data is not linearly separable, the kernel trick maps the data to a higher-dimensional space where a linear separation is possible.",
   "An SVM is example-based: it stores all training points and lets the nearest ones vote.",
   "An SVM can only be used when the data is linearly separable in the original feature space."], "ABC",
  "Een SVM is een vectorruimtemodel dat het hyperplane met de grootste marge zoekt; in een n-dimensionale ruimte heeft dat hyperplane n − 1 dimensies (3 features → een 2D-vlak). "
  "Met de kernel trick (bijvoorbeeld een extra dimensie z = x² + y²) kan een SVM ook niet-lineair scheidbare data aan, dus E is fout. D beschrijft kNN, niet SVM.",
  ref="L02 slide 81–84")

Q("N09", "L01-L02", "SVM", "calc",
  "Class A points lie inside a circle around the origin, class B points outside it. Using the kernel trick from the lecture, an extra dimension z = x² + y² is added and the SVM learns the boundary z = 9. How is the point (2, 2) classified?",
  [O("z = 8 < 9 → class A (inside the circle x² + y² = 9)", [8, "A"]),
   O("z = 4 < 9 → class A", [4, "A"]),
   O("z = 8 < 9 → class B", [8, "B"]),
   O("z = 16 > 9 → class B", [16, "B"])], "A",
  "Door z = x² + y² toe te voegen worden punten dicht bij de oorsprong 'laag' en punten ver weg 'hoog', zodat het vlak z = k de klassen lineair scheidt. Terug in de originele ruimte is die grens de cirkel x² + y² = k (hier straal 3). "
  "Optie B vergeet te kwadrateren en optie D kwadrateert de som (2 + 2)² in plaats van de losse termen.",
  ref="L02 slide 82–84",
  hint="z = x² + y². Vergelijk z met de grens k: kleiner → binnen de cirkel.",
  steps="- z = 2² + 2² = 4 + 4 = 8\n- 8 < 9 → binnen de cirkel x² + y² = 9 → **klasse A**",
  check={"kind": "kernel", "point": [2, 2], "k": 9, "inside": "A", "outside": "B"})

Q("N10", "L01-L02", "Neurale netwerken", "calc",
  "A single neural unit has input x = (1, 2), weights w = (0.5, −1) and bias b = 1. What is z, and what is the output with a ReLU and with a sigmoid activation?",
  [O("z = −0.5; ReLU = 0; sigmoid ≈ 0.38", [-0.5, 0, 0.38]),
   O("z = −0.5; ReLU = −0.5; sigmoid ≈ 0.38", [-0.5, -0.5, 0.38]),
   O("z = 0.5; ReLU = 0.5; sigmoid ≈ 0.62", [0.5, 0.5, 0.62]),
   O("z = −1.5; ReLU = 0; sigmoid ≈ 0.18", [-1.5, 0, 0.18])], "A",
  "Een neuron berekent eerst de gewogen som plus bias, z = w·x + b, en past daarna een niet-lineaire activatiefunctie toe. "
  "ReLU zet negatieve waarden op 0 (max(z, 0)); de sigmoid perst elke z tussen 0 en 1, met 0.5 precies bij z = 0 (de beslisgrens van logistische regressie). Optie B vergeet de ReLU toe te passen en optie D vergeet de bias.",
  ref="L01 slide 41–42, L02 slide 86–87",
  hint="z = w·x + b. ReLU(z) = max(z, 0). σ(z) = 1 / (1 + e^(−z)).",
  steps="- z = 0.5·1 + (−1)·2 + 1 = 0.5 − 2 + 1 = **−0.5**\n- ReLU = max(−0.5, 0) = **0**\n- σ(−0.5) = 1 / (1 + e^0.5) = 1 / (1 + 1.649) ≈ **0.38**",
  check={"kind": "neuron", "x": [1, 2], "w": [0.5, -1], "b": 1})

Q("N11", "L01-L02", "Neurale netwerken", "calc",
  "The XOR network from the lecture uses ReLU units: h₁ = ReLU(x₁ + x₂ + 0), h₂ = ReLU(x₁ + x₂ − 1), and output y = 1·h₁ − 2·h₂ + 0. What are the hidden vector h and the output y for the input [1, 1], and why is the hidden layer needed?",
  [O("h = [2, 1], y = 0. The hidden layer maps [0, 1] and [1, 0] to the same point, which makes XOR linearly separable.", [2, 1, 0]),
   O("h = [2, 1], y = 1. XOR of [1, 1] is true.", [2, 1, 1]),
   O("h = [1, 0], y = 1. The hidden layer copies the input.", [1, 0, 1]),
   O("h = [2, 0], y = 2. ReLU sets h₂ to zero.", [2, 0, 2])], "A",
  "XOR is niet lineair scheidbaar: geen rechte lijn scheidt [0,1] en [1,0] (output 1) van [0,0] en [1,1] (output 0), dus één neuron kan het niet. "
  "De verborgen laag maakt een nieuwe representatie waarin [0,1] en [1,0] allebei op [1,0] vallen, waarna de output-unit wél lineair kan scheiden. Voor [1,1] geeft dat h = [2,1] en y = 2 − 2 = 0, precies XOR.",
  ref="L02 slide 88–92",
  hint="Reken eerst elke hidden unit uit (gewogen som + bias, dan ReLU), daarna de output.",
  steps="- h₁ = ReLU(1 + 1 + 0) = 2\n- h₂ = ReLU(1 + 1 − 1) = 1\n- y = 1·2 − 2·1 + 0 = **0**\n- Ter controle: [0,0] → h=[0,0], y=0; [0,1] en [1,0] → h=[1,0], y=1.",
  check={"kind": "xor", "x": [1, 1]})

Q("N12", "L01-L02", "Neurale netwerken", "calc",
  "The output layer of a 3-class network produces the scores z = [3, 1, 0]. What is the softmax probability of the first class?",
  [O("≈ 0.844", 0.844), O("0.75", 0.75), O("≈ 0.333", 0.333), O("3", 3)], "A",
  "Softmax zet de ruwe output-scores om in een kansverdeling: exponentieer elke score en deel door de som van alle exponenten. "
  "Omdat de e-macht grote scores extra versterkt, krijgt klasse 1 ≈ 0.844 en niet 3/(3 + 1 + 0) = 0.75. Alle kansen samen zijn altijd 1.",
  ref="L02 slide 94",
  hint="softmax(zᵢ) = e^(zᵢ) / Σⱼ e^(zⱼ)",
  steps="- e³ ≈ 20.09, e¹ ≈ 2.72, e⁰ = 1\n- Som ≈ 23.80\n- softmax₁ = 20.09 / 23.80 ≈ **0.844** (de andere twee: 0.114 en 0.042)",
  check={"kind": "softmax", "z": [3, 1, 0], "i": 0})

Q("N13", "L01-L02", "Neurale netwerken", "single",
  "How is a feedforward neural network trained in a supervised setting?",
  ["A cross-entropy loss measures the distance between ŷ and y; gradient descent minimises it, and backpropagation computes the weight updates for all layers, even though the loss is only computed at the output.",
   "The weights are always set by hand, as in the XOR example, and backpropagation is only used to make predictions.",
   "The network passes outputs back to earlier layers (cycles), which is what 'feedforward' means.",
   "The softmax function is the loss function, and gradient descent only updates the output layer."], "A",
  "Training zoekt gewichten W en biases b die ŷ zo dicht mogelijk bij de echte y brengen: cross-entropy loss meet het verschil, gradient descent minimaliseert die loss, en backpropagation verdeelt de fout efficiënt terug over alle lagen. "
  "In de XOR-slide waren de gewichten met de hand gekozen, maar normaal worden ze geleerd. 'Feedforward' betekent juist géén cycli, en softmax is de output-functie, niet de loss.",
  ref="L02 slide 93–97")

# ======================================================================================
# L03 — Missing data, evaluation, data collection
# ======================================================================================
Q("N14", "L03", "Missing data", "single",
  "In an online salary survey, people with very high incomes skip the income question much more often than others. Which type of missing data is this?",
  ["MCAR", "MAR", "MNAR", "A monotone missing value pattern"], "C",
  "De kans op een ontbrekende waarde hangt hier af van de ontbrekende waarde zelf (een hoog inkomen), dus Missing Not At Random. "
  "Dat is het lastigste geval: imputatie met het gemiddelde onderschat dan systematisch de inkomens. Bij MAR hangt het ontbreken alleen af van andere, wél gemeten variabelen, en 'monotone' is een patroon, geen mechanisme.",
  ref="L03 slide 5–8")

Q("N15", "L03", "Missing data", "single",
  "Classify these three cases: (1) a lab robot loses 2% of the samples because of random power glitches; (2) in a survey on harassment at work, men and women respond at different rates, but within each gender the response does not depend on the answer; (3) patients drop out of a study because of severe side effects that are not measured.",
  ["(1) MCAR, (2) MAR, (3) MNAR", "(1) MCAR, (2) MNAR, (3) MAR", "(1) MAR, (2) MCAR, (3) MNAR", "(1) MNAR, (2) MAR, (3) MCAR"], "A",
  "MCAR: het ontbreken is puur toeval (muntworp, stroomstoring). MAR: het ontbreken hangt alleen af van een andere gemeten variabele (geslacht), niet van de ontbrekende waarde zelf. "
  "MNAR: het ontbreken hangt af van de waarde zelf of van iets wat niet gemeten is (de bijwerkingen), en dat is het moeilijkst te corrigeren.",
  ref="L03 slide 6–8")

Q("N16", "L03", "Missing data", "single",
  "In a longitudinal study, a participant who drops out in month 3 has missing values for month 3 and all later months, and never returns. Which missing value pattern is this?",
  ["Univariate", "Monotone", "Arbitrary", "MCAR"], "B",
  "Een monotoon patroon ontstaat als, zodra een variabele ontbreekt, alle volgende variabelen ook ontbreken; typisch bij uitval (drop-out). "
  "Univariaat betekent dat er maar in één variabele waarden ontbreken, en alles wat niet univariaat of monotoon is heet arbitrary. MCAR is een mechanisme (waaróm iets ontbreekt), geen patroon.",
  ref="L03 slide 9")

Q("N17", "L03", "Imputatie", "multi",
  "Which statements about imputation methods are correct? (Select all that apply)",
  ["Complete Case Analysis (listwise deletion) is easy, but can throw away a large part of the data.",
   "Replacing missing values by the mean is quick, but introduces artificial bias and shrinks the variance of the feature.",
   "A Missing Indicator Variable keeps the information that a value was missing, at the cost of extra features.",
   "Regression imputation predicts a missing value from the other observed variables, for example with kNN or a Random Forest.",
   "Complete Case Analysis gives unbiased results when the data are MNAR.",
   "Imputing the most frequent value only works for numerical features."], "ABCD",
  "CCA gebruikt alleen rijen zonder missende waarden en verliest dus veel informatie (en geeft bias als data niet MCAR zijn). Mean-, median- of mode-imputatie is simpel maar verlaagt de variantie en voegt kunstmatige bias toe. "
  "MIV voegt een vlag-feature (Xi_miss) toe zodat 'missend zijn' zelf informatie blijft, en regressie-imputatie gebruikt de andere features voor een slimmere schatting. 'Most frequent' (de modus) is juist dé methode voor categorische features.",
  ref="L03 slide 10–14")

Q("N18", "L03", "Hyperparameter tuning", "single",
  "Which hyperparameter tuning approach builds a model of the objective from earlier evaluations and samples the next setting where the expected improvement is highest?",
  ["Grid Search", "Random Search", "Bayesian Optimization", "Cross-validation"], "C",
  "Bayesian Optimization leert van eerdere observaties: het bouwt een (surrogaat)model, kiest het volgende punt waar de expected improvement het hoogst is en werkt het model bij (bijvoorbeeld SMAC3). "
  "Grid search probeert systematisch alle combinaties en random search trekt willekeurige combinaties; beide leren niet van eerdere resultaten. Random search is vaak efficiënter dan grid search, omdat het per belangrijke hyperparameter meer verschillende waarden probeert.",
  ref="L03 slide 23–25")

FRAUD = cm2(["Assigned: fraud", "Assigned: no fraud"], ["Truth: fraud", "Truth: no fraud"], [[30, 20], [10, 940]])

Q("N19", "L03", "Confusion matrix", "calc",
  "A fraud detector is tested on 1,000 transactions. What is the F1-score for the fraud class?\n\n" + FRAUD,
  [O("≈ 0.667", 0.667), O("0.60", 0.60), O("0.75", 0.75), O("0.97", 0.97)], "A",
  "F1 is het harmonisch gemiddelde van precision en recall, en ligt daardoor dichter bij de laagste van de twee. Precision kijkt naar de rij (60% van de fraude-alarmen is terecht), recall naar de kolom (75% van de echte fraude wordt gevonden). "
  "0.97 is de accuracy, die bij deze scheve verdeling vooral door de 940 true negatives komt.",
  ref="L03 slide 29–34",
  hint="Precision = TP/(TP+FP), Recall = TP/(TP+FN), F1 = 2·P·R / (P + R).",
  steps="- Precision = 30 / (30 + 20) = 0.60\n- Recall = 30 / (30 + 10) = 0.75\n- F1 = 2 · 0.60 · 0.75 / (0.60 + 0.75) = 0.90 / 1.35 ≈ **0.667**",
  check={"kind": "confusion", "matrix": [[30, 20], [10, 940]], "cls": 0, "metrics": ["f1"]})

Q("N20", "L03", "Confusion matrix", "calc",
  "A spam filter gives the confusion matrix below. What is the precision for the no spam class?\n\n"
  + cm2(["Assigned: spam", "Assigned: no spam"], ["Truth: spam", "Truth: no spam"], [[40, 10], [20, 130]]),
  [O("≈ 0.867", 0.867), O("≈ 0.929", 0.929), O("0.80", 0.80), O("0.85", 0.85)], "A",
  "Precision voor een klasse = van alles wat het model aan die klasse toewees, welk deel klopt. Voor 'no spam' is dat de rij 'Assigned: no spam': 130 / (20 + 130) ≈ 0.867. "
  "De instinker 130 / (10 + 130) ≈ 0.929 is de recall van 'no spam' (de kolom), 0.80 is de precision van spam en 0.85 de accuracy.",
  ref="L03 slide 30–33",
  hint="Precision(no spam) = TP / (TP + FP), in de rij 'Assigned: no spam'.",
  steps="- TP(no spam) = 130\n- FP(no spam) = 20 (spam die als no spam werd gemarkeerd)\n- Precision = 130 / 150 ≈ **0.867**",
  check={"kind": "confusion", "matrix": [[40, 10], [20, 130]], "cls": 1, "metrics": ["precision"]})

Q("N21", "L03", "Confusion matrix", "calc",
  "For the 3-class confusion matrix below (rows = predicted, columns = actual), what is the recall of class B?\n\n"
  + cm2(["Predicted A", "Predicted B", "Predicted C"], ["Actual A", "Actual B", "Actual C"], [[30, 5, 5], [10, 40, 10], [0, 5, 15]]),
  [O("0.80", 0.80), O("≈ 0.667", 0.667), O("≈ 0.708", 0.708), O("0.50", 0.50)], "A",
  "Recall van B = van alle échte B's (kolom Actual B: 5 + 40 + 5 = 50) heeft het model er 40 als B voorspeld: 40/50 = 0.80. "
  "0.667 is de precision van B (rij Predicted B: 40/60) en 0.708 is de accuracy (diagonaal 85 gedeeld door 120).",
  ref="L04 slide 11–13",
  hint="Recall = TP / (alle échte items van die klasse) = diagonaalcel / kolomsom.",
  steps="- TP(B) = 40\n- Kolom Actual B = 5 + 40 + 5 = 50\n- Recall(B) = 40 / 50 = **0.80**",
  check={"kind": "confusion", "matrix": [[30, 5, 5], [10, 40, 10], [0, 5, 15]], "cls": 1, "metrics": ["recall"]})

Q("N22", "L03", "Class imbalance", "calc",
  "Using the same fraud data (40 real frauds among 1,000 transactions), a dummy model always predicts 'no fraud'. What are its accuracy and its recall for the fraud class?",
  [O("Accuracy = 0.96, recall = 0", [0.96, 0]), O("Accuracy = 0.96, recall = 1", [0.96, 1]),
   O("Accuracy = 0.04, recall = 0", [0.04, 0]), O("Accuracy = 0.50, recall = 0.50", [0.5, 0.5])], "A",
  "Bij class imbalance haalt een model dat altijd de meerderheidsklasse kiest al 96% accuracy, terwijl het geen enkele fraude vindt (recall 0). "
  "Daarom zeggen de slides dat accuracy bij ongebalanceerde klassen vaak geen geschikte maat is: gebruik precision en recall (of F1) per klasse.",
  ref="L03 slide 27",
  hint="Zet de voorspellingen in een confusion matrix: alles komt in de rij 'no fraud'.",
  steps="- TP = 0, FN = 40, FP = 0, TN = 960\n- Accuracy = (0 + 960) / 1000 = **0.96**\n- Recall = 0 / (0 + 40) = **0**",
  check={"kind": "confusion", "matrix": [[0, 0], [40, 960]], "cls": 0, "metrics": ["accuracy", "recall"]})

Q("N23", "L03", "Ranking-evaluatie", "calc",
  "A product search engine is evaluated on 5 queries. Each query has exactly one correct product, which appears at rank 1, 3, 2, not in the top 5, and 1. What are accuracy@1 and success@3?",
  [O("accuracy@1 = 0.4, success@3 = 0.8", [0.4, 0.8]), O("accuracy@1 = 0.4, success@3 = 0.6", [0.4, 0.6]),
   O("accuracy@1 = 0.2, success@3 = 0.8", [0.2, 0.8]), O("accuracy@1 = 0.6, success@3 = 1.0", [0.6, 1.0])], "A",
  "accuracy@1 telt alleen een treffer als het juiste antwoord bovenaan staat; success@n telt een treffer als het juiste antwoord ergens in de top n staat. "
  "Rank 3 telt dus wel mee voor success@3 maar niet voor accuracy@1, en de query zonder treffer in de top 5 telt voor geen van beide.",
  ref="L03 slide 44–46",
  hint="accuracy@1 = aandeel queries met het juiste antwoord op plek 1; success@n = aandeel met het juiste antwoord in de top n.",
  steps="- Op plek 1: query 1 en 5 → 2/5 = **0.4**\n- In de top 3: ranks 1, 3, 2, 1 → 4/5 = **0.8**",
  check={"kind": "rank", "ranks": [1, 3, 2, None, 1], "metrics": ["acc@1", "success@3"]})

Q("N24", "L03", "Ranking-evaluatie", "calc",
  "For the same 5 queries (correct answer at rank 1, 3, 2, not found, 1), what is the Mean Reciprocal Rank (MRR)?",
  [O("≈ 0.567", 0.567), O("≈ 0.708", 0.708), O("0.4", 0.4), O("1.75", 1.75)], "A",
  "Per query is de reciprocal rank 1/R van de positie van het eerste juiste antwoord, en 0 als het niet gevonden is. "
  "MRR is het gemiddelde over álle queries, dus ook over die met RR = 0: (1 + 1/3 + 1/2 + 0 + 1) / 5 ≈ 0.567. De instinker 0.708 laat de gemiste query weg, en 1.75 is de gemiddelde rank.",
  ref="L03 slide 47–49",
  hint="RR = 1/rank (0 als niet gevonden). MRR = gemiddelde RR over alle queries.",
  steps="- RR: 1, 1/3, 1/2, 0, 1\n- Som = 2.833\n- MRR = 2.833 / 5 ≈ **0.567**",
  check={"kind": "rank", "ranks": [1, 3, 2, None, 1], "metrics": ["mrr"]})

Q("N25", "L03", "Dataverzameling", "single",
  "A company wants to train a classifier for 'attractive product photo' and uses Instagram likes as labels. According to the lecture, what are the typical advantages and disadvantages of such labelled user-generated content?",
  ["Potentially large and human-created, but noisy, possibly low-quality and only an indirect signal",
   "High-quality and well-defined, but never large",
   "Reusable and allows comparison with others, but not available for every task",
   "The most reliable source of labels, because users are domain experts"], "A",
  "Gelabelde user-generated content (likes, tags, captions) is potentieel groot en door mensen gemaakt, maar ruisig, inconsistent en een indirect signaal: een like betekent niet precies 'mooie productfoto'. "
  "Optie C beschrijft benchmarkdata, en hoge kwaliteit is het voordeel van expertlabels, die niet altijd beschikbaar zijn.",
  ref="L03 slide 56–59")

Q("N26", "L03", "Cohen's Kappa", "calc",
  "Two annotators labelled the same 100 items. What is Cohen's kappa, and how is it interpreted?\n\n"
  + cm2(["A1: Yes", "A1: No"], ["A2: Yes", "A2: No"], [[30, 10], [10, 50]]),
  [O("κ ≈ 0.58: moderate agreement", [0.583, "moderate"]), O("κ = 0.80: substantial agreement", [0.80, "substantial"]),
   O("κ ≈ 0.58: substantial agreement", [0.583, "substantial"]), O("κ = 0.52: moderate agreement", [0.52, "moderate"])], "A",
  "Kappa corrigeert de gemeten overeenstemming Pr(a) voor de overeenstemming die je puur door toeval zou verwachten, Pr(e). De annotators zijn het in 80% van de gevallen eens, maar een flink deel daarvan is toeval, dus κ ≈ 0.58: moderate agreement (0.41–0.60). "
  "De instinker 0.80 is alleen Pr(a), en 0.52 is Pr(e).",
  ref="L03 slide 65–72",
  hint="κ = (Pr(a) − Pr(e)) / (1 − Pr(e)). Pr(e) = Σ over labels van P(A1 kiest label) · P(A2 kiest label).",
  steps="- Pr(a) = (30 + 50) / 100 = 0.80\n- A1 'yes' = 40/100 = 0.40; A2 'yes' = 40/100 = 0.40\n- Pr(e, yes) = 0.40 · 0.40 = 0.16; Pr(e, no) = 0.60 · 0.60 = 0.36 → Pr(e) = 0.52\n- κ = (0.80 − 0.52) / (1 − 0.52) = 0.28 / 0.48 ≈ **0.58** → moderate",
  check={"kind": "kappa", "table": [[30, 10], [10, 50]], "outputs": ["kappa", "label"]})

Q("N27", "L03", "Cohen's Kappa", "calc",
  "Two annotators label 100 e-mails and agree on 80% of them. What are the chance agreement Pr(e) and κ, and why is κ much lower than 80%?\n\n"
  + cm2(["A1: Spam", "A1: No spam"], ["A2: Spam", "A2: No spam"], [[10, 10], [10, 70]]),
  [O("Pr(e) = 0.68 and κ = 0.375 (fair): most items are 'no spam', so the annotators would often agree by chance alone.", [0.68, 0.375]),
   O("Pr(e) = 0.50 and κ = 0.60 (moderate): chance agreement is always 50% with two labels.", [0.50, 0.60]),
   O("Pr(e) = 0.68 and κ = 0.80: kappa equals the percentage of agreement.", [0.68, 0.80]),
   O("Pr(e) = 0.04 and κ ≈ 0.79: only the spam label counts for chance agreement.", [0.04, 0.79])], "A",
  "Pr(e) is de kans dat de annotators het toevallig eens zijn, berekend uit hoe vaak elk van hen elk label kiest. Omdat beiden in 80% van de gevallen 'no spam' zeggen, is toevallige overeenstemming al 0.68, waardoor κ = (0.80 − 0.68) / (1 − 0.68) = 0.375 (fair). "
  "Optie D telt alleen Pr(e, spam) mee en vergeet Pr(e, no spam); optie B neemt ten onrechte aan dat toeval altijd 50% is.",
  ref="L03 slide 66–72",
  hint="Pr(e) = P(A1 spam)·P(A2 spam) + P(A1 no spam)·P(A2 no spam).",
  steps="- Pr(a) = (10 + 70) / 100 = 0.80\n- A1 spam = 0.20, A2 spam = 0.20\n- Pr(e) = 0.20·0.20 + 0.80·0.80 = 0.04 + 0.64 = **0.68**\n- κ = (0.80 − 0.68) / 0.32 = **0.375** → fair agreement",
  check={"kind": "kappa", "table": [[10, 10], [10, 70]], "outputs": ["pr_e", "kappa"]})

# ======================================================================================
# L04 — Statistical concepts, XAI, ethics
# ======================================================================================
Q("N28", "L04", "Class imbalance", "single",
  "How does SMOTE handle class imbalance?",
  ["It creates synthetic minority-class points close to existing minority points in feature space (between near neighbours).",
   "It duplicates existing minority-class points exactly.",
   "It removes majority-class points at random.",
   "It switches to a classifier that is less sensitive to class imbalance."], "A",
  "SMOTE (Synthetic Minority Over-sampling Technique) is een slimme vorm van oversampling: in plaats van minderheidspunten te kopiëren maakt het nieuwe, synthetische punten tussen bestaande minderheidspunten en hun naaste buren. "
  "Exact dupliceren (B) is naïeve oversampling, C is undersampling van de meerderheidsklasse, en D is de derde strategie uit de slides.",
  ref="L04 slide 19")

Q("N29", "L04", "Hyperparameters", "multi",
  "Which of the following are hyperparameters (chosen before training) rather than model parameters (learned from the data)? (Select all that apply)",
  ["The maximum depth of a decision tree", "The number of epochs of a neural network", "k in k-nearest neighbours",
   "The weights and biases of a neural network", "The learned coefficients β of a linear regression", "The learning rate of gradient descent"], "ABCF",
  "Hyperparameters horen bij de methode en kies je vóór het trainen (diepte van een boom, aantal epochs, k, learning rate); je optimaliseert ze met grid search, random search of Bayesian optimization plus cross-validation. "
  "Gewichten, biases en regressiecoëfficiënten zijn modelparameters: die leert het algoritme zelf uit de trainingsdata.",
  ref="L04 slide 22–23")

Q("N30", "L04", "ML-valkuilen", "single",
  "A team spends two weeks tuning a deep neural network and reports that it beats logistic regression by 8 points. The logistic regression was run once with default settings. Which machine-learning trap is this?",
  ["A weak (un-optimised) baseline, which makes the improvement look bigger than it is",
   "Tuning hyperparameters on the test set", "Data leakage through preprocessing before the split", "Class imbalance"], "A",
  "De slides noemen twee ML-valkuilen: je complexe methode optimaliseren maar de baseline vergeten (zwakke baselines zijn misleidend), en hyperparameters tunen op de testset. "
  "Hier is alleen het neurale netwerk getuned, dus de vergelijking is oneerlijk; tune de baseline met hetzelfde budget.",
  ref="L04 slide 23")

Q("N31", "L04", "ML-valkuilen", "single",
  "A student tries 50 hyperparameter settings, picks the one with the best score on the test set, and reports that score as the final performance. What is wrong, and what should be done instead?",
  ["The reported score is too optimistic, because the test set was used for model selection; tune with cross-validation on the training set and evaluate once on a held-out test set.",
   "Nothing is wrong, as long as the test set is 20% of the data.",
   "The score is too pessimistic, because 50 settings is too few.",
   "They should have reported accuracy instead of F1."], "A",
  "Als je hyperparameters kiest op de testset, is die testset niet meer 'ongezien' en overschat je hoe goed het model generaliseert. "
  "Houd een testset (10–20%) apart, doe hyperparameter-optimalisatie met cross-validation op de trainset (bijvoorbeeld GridSearchCV) en evalueer pas aan het eind één keer op de testset.",
  ref="L03 slide 22, L04 slide 23")

Q("N32", "L04", "Cross-validation", "calc",
  "You have 1,000 labelled instances and use 10-fold cross-validation. How many instances are used for training in each fold, and how many models would leave-one-out cross-validation train?",
  [O("900 training instances per fold; leave-one-out trains 1,000 models", [900, 1000]),
   O("100 training instances per fold; leave-one-out trains 10 models", [100, 10]),
   O("900 training instances per fold; leave-one-out trains 10 models", [900, 10]),
   O("1,000 training instances per fold; leave-one-out trains 1,000 models", [1000, 1000])], "A",
  "Bij k-fold cross-validation splits je de data in k delen; elk deel is één keer testset en de andere k − 1 delen vormen samen de trainset. "
  "Leave-one-out is het extreme geval waarin elk datapunt één keer de testset is, dus evenveel folds (modellen) als datapunten. Cross-validation gebruik je vooral bij kleine datasets en voor hyperparameter-tuning.",
  ref="L03 slide 21, L04 slide 26–27",
  hint="Elke fold is n/k groot; trainen gebeurt op de overige k − 1 folds.",
  steps="- Foldgrootte = 1000 / 10 = 100 (test)\n- Training per fold = 1000 − 100 = **900**\n- Leave-one-out: aantal folds = aantal datapunten = **1000** modellen",
  check={"kind": "cv", "n": 1000, "k": 10})

Q("N33", "L04", "XAI", "single",
  "How is Grad-CAM, which highlights the image regions a CNN used for its prediction, best classified?",
  ["Local and model-intrinsic (model-specific): it explains one prediction using the gradients and layers of the neural network itself",
   "Global and model-agnostic", "Local and model-agnostic, just like LIME",
   "Global and model-intrinsic, like the feature importances of a Random Forest"], "A",
  "Grad-CAM en saliency maps (pixel attribution) verklaren één specifieke voorspelling (lokaal) en gebruiken de interne gradiënten van het neurale netwerk zelf; op de slide 'Types of XAI' staat Grad-CAM daarom in het vak model intrinsic / local. "
  "LIME en SHAP zijn model-agnostisch (ze behandelen het model als black box), terwijl de feature importances van een Random Forest een globale, model-intrinsieke uitleg zijn.",
  ref="L04 slide 32, 41–42")

Q("N34", "L04", "XAI", "single",
  "How does LIME explain a single prediction of a black-box model?",
  ["It perturbs the instance, observes how the black-box prediction changes, and fits a simple (sparse linear) model locally around that instance.",
   "It averages the marginal contribution of each feature over all possible coalitions of features.",
   "It retrains the black-box model without each feature in turn.",
   "It visualises the gradients of the last convolutional layer."], "A",
  "LIME (Local Interpretable Model-agnostic Explanations) maakt kleine variaties van één instantie, kijkt hoe de black box daarop reageert en past daar lokaal een simpel, interpreteerbaar (sparse lineair) model op. "
  "Optie B beschrijft Shapley values (SHAP) en optie D beschrijft Grad-CAM.",
  ref="L04 slide 33–35, 52")

Q("N35", "L04", "Ethiek & FACT", "single",
  "Match each problem to the FACT principle that is violated: (1) a bank rejects a loan and cannot tell the customer why; (2) a hiring model uses postcode as a proxy for ethnicity and rejects one group more often; (3) a hospital dataset with patient names is shared openly.",
  ["(1) Transparency, (2) Fairness, (3) Confidentiality", "(1) Accuracy, (2) Fairness, (3) Transparency",
   "(1) Transparency, (2) Accuracy, (3) Confidentiality", "(1) Fairness, (2) Confidentiality, (3) Transparency"], "A",
  "FACT staat voor Fairness, Accuracy, Confidentiality en Transparency. Niet kunnen uitleggen waarom een lening wordt geweigerd is een transparantieprobleem, en indirecte discriminatie via een proxy-variabele is een fairnessprobleem (bias in data = bias in voorspellingen). "
  "Het openbaar delen van herleidbare patiëntgegevens schendt confidentiality (en de GDPR).",
  ref="L04 slide 45–50")

Q("N129", "L04", "Ethiek & FACT", "single",
  "Which approach supports the Accuracy principle of FACT in responsible data science?",
  ["Avoiding unsupported conclusions by validating results and reporting the uncertainty of predictions.",
   "Maximizing the accuracy score on the test set, even if this requires tuning the model on it.",
   "Making sure the model performs equally well for every demographic group.",
   "Explaining to users how the model processes inputs to generate outputs."], "A",
  "De A van FACT gaat over data science zonder giswerk: conclusies moeten kloppen en je moet eerlijk zijn over hoe zeker ze zijn. Dat betekent resultaten valideren, onzekerheid rapporteren en geen verbanden claimen die de data niet dragen. "
  "Het is dus niet hetzelfde als een zo hoog mogelijke accuracy-score: tunen op de testset levert juist een te mooi en onbetrouwbaar getal op. Even goed presteren voor elke groep is fairness, en uitleggen hoe het model werkt is transparency.",
  ref="L04 slide 48–49 (FACT, responsible data science)")

Q("N130", "L04", "Ethiek & FACT", "single",
  "How can confidentiality be ensured when using personal data for machine learning?",
  ["By anonymizing or pseudonymizing the data and only collecting and storing what is needed for the task.",
   "By sharing the full dataset openly so that the results can be reproduced.",
   "By using a more complex model so that individual records cannot be recognized.",
   "By documenting the decision-making process and maintaining logs of model predictions."], "A",
  "Confidentiality (de C van FACT) betekent vragen beantwoorden zonder geheimen prijs te geven: persoonsgegevens mogen niet naar individuen herleidbaar zijn of uitlekken. "
  "Dat doe je door te anonimiseren of pseudonimiseren en alleen de data te verzamelen en bewaren die je echt nodig hebt (dataminimalisatie, zoals de GDPR vraagt). Openbaar delen is precies het risico, een complexer model beschermt geen data, en logs bijhouden hoort bij accountability en transparency.",
  ref="L04 slide 48–50 (FACT, data privacy, GDPR)")

Q("N36", "L04", "Regelgeving", "single",
  "Which statement about regulation is correct according to the lecture?",
  ["The EU AI Act is one reason why XAI matters: explanations of (high-risk) AI systems are increasingly required by law.",
   "The GDPR is mainly about making machine-learning models more accurate.",
   "The GDPR mainly applies to anonymised open data, such as Westland Infra's energy-consumption data.",
   "Under the EU AI Act, black-box models never need an explanation as long as they are accurate."], "A",
  "De slides noemen XAI 'required by legislation (EU AI Act)': voor AI-systemen met een hoog risico moet je kunnen uitleggen hoe ze tot een beslissing komen. "
  "De GDPR (vernieuwd in 2018) gaat over dataprivacy: hoe persoonsgegevens worden opgeslagen en gebruikt. Echt geanonimiseerde data, zoals de open verbruiksdata van Westland Infra, vallen daar juist buiten.",
  ref="L04 slide 30, 50–51, 55–56")

Q("N37", "L04", "XAI", "calc",
  "A house-price model has an average prediction (base value) of €300,000. For one house, SHAP gives: living area +€45,000, age −€20,000, distance to the centre −€10,000, garden +€5,000. What is the model's prediction for this house?",
  [O("€320,000", 320000), O("€380,000", 380000), O("€350,000", 350000), O("€20,000", 20000)], "A",
  "SHAP is additief: de voorspelling is precies de base value (gemiddelde voorspelling) plus de som van alle SHAP-waarden. Positieve waarden duwen de voorspelling omhoog, negatieve omlaag. "
  "Wie alle bijdragen positief optelt komt op €380.000 en wie de negatieve vergeet op €350.000; €20.000 is alleen de som van de bijdragen.",
  ref="L04 slide 36–40",
  hint="Voorspelling = base value + Σ SHAP-waarden.",
  steps="- Σ SHAP = 45,000 − 20,000 − 10,000 + 5,000 = 20,000\n- Voorspelling = 300,000 + 20,000 = **€320,000**",
  check={"kind": "shap", "base": 300000, "contrib": [45000, -20000, -10000, 5000]})

# ======================================================================================
# L05 — Preprocessing
# ======================================================================================
Q("N38", "L05", "Featurematrices", "single",
  "A term-document matrix has 50,000 columns (one per word), and each document contains on average 120 distinct words. How is this feature matrix best described?",
  ["High-dimensional and sparse", "Low-dimensional and dense", "High-dimensional and dense", "Low-dimensional and sparse"], "A",
  "Elke term is een dimensie, dus 50.000 features is hoog-dimensionaal; en omdat een document maar ongeveer 120 van die woorden bevat, is bijna elke waarde 0: een sparse matrix. "
  "Een handvol handgemaakte features (feature engineering) geeft juist laag-dimensionale, dense data.",
  ref="L05 slide 7–8, 12")

Q("N39", "L05", "Tekstpreprocessing", "single",
  "Which option correctly shows stemming versus lemmatization of 'computers' and 'computing'?",
  ["Stemming: comput, comput. Lemmatization: computer, compute.",
   "Stemming: computer, compute. Lemmatization: comput, comput.",
   "Both give 'computer' for both words.",
   "Stemming removes stopwords; lemmatization lowercases the text."], "A",
  "Stemming hakt woorden met regels af tot een stam die geen bestaand woord hoeft te zijn (computers → comput). Lemmatization zoekt de woordenboekvorm (lemma): computers → computer, computing → compute. "
  "Stopwoorden verwijderen en lowercasing zijn aparte preprocessingstappen.",
  ref="L05 slide 17")

Q("N40", "L05", "Tekstpreprocessing", "multi",
  "Which are standard pre-processing or feature-creation steps for text classification? (Select all that apply)",
  ["Tokenization: splitting the text into words", "Lowercasing", "Removing stopwords (optional)",
   "Adding bigrams such as 'not good' as extra features", "Data augmentation by flipping and cropping",
   "Piecewise Aggregate Approximation (PAA)"], "ABCD",
  "Volgens de slides: tokenizen, (bijna altijd) lowercasen, optioneel stopwoorden verwijderen en stemmen of lemmatiseren, en eventueel frasen (n-grams) toevoegen; daarna term-gewichten zoals tf-idf berekenen. "
  "Bigrams vangen betekenis zoals 'not good', maar zijn sparser en vragen meer data. Flippen en croppen is beeldaugmentatie en PAA hoort bij tijdreeksen (SAX).",
  ref="L05 slide 14–18")

Q("N41", "L05", "TF-IDF", "calc",
  "A collection has 10,000 documents. The term 'refund' appears in 100 of them. In document d, 'refund' occurs 10 times. Using tf = 1 + log₁₀(count) and idf = log₁₀(N / df), what is the tf-idf of 'refund' in d?",
  [O("4", 4), O("20", 20), O("2", 2), O("1,000", 1000)], "A",
  "De log-tf zorgt ervoor dat 10 keer voorkomen niet 10 keer zo belangrijk is als 1 keer, en idf beloont zeldzame termen: hoe minder documenten de term bevatten, hoe hoger het gewicht. "
  "Wie de ruwe telling (10) met idf vermenigvuldigt komt op 20, precies wat de log-frequentie wil voorkomen; 2 is alleen de idf.",
  ref="L05 slide 19–22",
  hint="tf = 1 + log₁₀(count); idf = log₁₀(N / df); tf-idf = tf · idf.",
  steps="- idf = log₁₀(10,000 / 100) = log₁₀(100) = 2\n- tf = 1 + log₁₀(10) = 1 + 1 = 2\n- tf-idf = 2 · 2 = **4**",
  check={"kind": "tfidf", "N": 10000, "terms": [{"df": 100, "tc": 10}]})

Q("N42", "L05", "TF-IDF", "calc",
  "In a collection of 1,000 documents, document d contains 'the' 20 times (the word appears in all 1,000 documents) and 'blockchain' 2 times (it appears in 10 documents). Which tf-idf values are correct?",
  [O("tf-idf(the) = 0 and tf-idf(blockchain) ≈ 2.60", [0, 2.602]),
   O("tf-idf(the) ≈ 2.30 and tf-idf(blockchain) ≈ 1.30", [2.301, 1.301]),
   O("tf-idf(the) = 0 and tf-idf(blockchain) = 4", [0, 4]),
   O("tf-idf(the) = 20 and tf-idf(blockchain) = 2", [20, 2])], "A",
  "Een term die in elk document staat heeft idf = log₁₀(1) = 0 en dus tf-idf 0: hij helpt niet om documenten te onderscheiden, ook al komt hij 20 keer voor. Zeldzame termen krijgen juist een hoog gewicht. "
  "Optie B vergeet de idf, en optie C vermenigvuldigt de ruwe telling (2) met de idf in plaats van de log-tf.",
  ref="L05 slide 19–22",
  hint="Bereken voor elke term eerst de idf; als idf = 0 is de tf-idf altijd 0.",
  steps="- the: idf = log₁₀(1000 / 1000) = 0 → tf-idf = **0**\n- blockchain: idf = log₁₀(1000 / 10) = 2; tf = 1 + log₁₀(2) ≈ 1.301\n- tf-idf ≈ 1.301 · 2 ≈ **2.60**",
  check={"kind": "tfidf", "N": 1000, "terms": [{"df": 1000, "tc": 20}, {"df": 10, "tc": 2}]})

Q("N43", "L05", "CNN's", "calc",
  "A convolutional layer outputs the 4×4 feature map below. What is the result of 2×2 max pooling with stride 2?\n\n"
  "| | | | |\n|---|---|---|---|\n| 1 | 3 | 2 | 0 |\n| 4 | 2 | 1 | 1 |\n| 0 | 1 | 5 | 2 |\n| 2 | 2 | 3 | 4 |",
  [O("[[4, 2], [2, 5]]", [[4, 2], [2, 5]]), O("[[2.5, 1], [1.25, 3.5]]", [[2.5, 1], [1.25, 3.5]]),
   O("[[1, 0], [0, 2]]", [[1, 0], [0, 2]]), O("[[4, 3], [2, 5]]", [[4, 3], [2, 5]])], "A",
  "Max pooling neemt per 2×2-blok de grootste waarde en halveert zo de breedte en hoogte van de feature map; dat maakt het netwerk kleiner en robuuster voor kleine verschuivingen. "
  "Daarvoor schuiven convolutielagen kleine filters (kernels) als sliding window over de pixels; een CNN leert die filters zelf, van simpele patronen (randen) naar complexe (vormen, objecten). Optie B is average pooling en C is min pooling.",
  ref="L05 slide 28–30",
  hint="Verdeel de matrix in vier niet-overlappende 2×2-blokken en neem per blok het maximum.",
  steps="- Linksboven [1, 3, 4, 2] → 4\n- Rechtsboven [2, 0, 1, 1] → 2\n- Linksonder [0, 1, 2, 2] → 2\n- Rechtsonder [5, 2, 3, 4] → 5\n- Resultaat **[[4, 2], [2, 5]]**",
  check={"kind": "maxpool", "matrix": [[1, 3, 2, 0], [4, 2, 1, 1], [0, 1, 5, 2], [2, 2, 3, 4]], "size": 2})

Q("N44", "L05", "Beeldpreprocessing", "multi",
  "Which statements about image preprocessing are correct? (Select all that apply)",
  ["Flipping, slight rotation, random cropping and changing hue or contrast are forms of data augmentation.",
   "Data augmentation makes the classifier more robust and increases the amount of training data.",
   "Adversarial examples add (almost) invisible noise to an image to investigate how robust a model is.",
   "The one-pixel attack shows that changing a single pixel can fool a deep neural network.",
   "You should also augment the test set, to increase the test score.",
   "Adversarial examples are the standard way to enlarge the training set."], "ABCD",
  "Augmentatie voegt kunstmatige variatie toe aan de trainingsdata (een schaap blijft een schaap, ook gespiegeld, gekanteld of donkerder), zodat het model robuuster wordt en meer data heeft. "
  "Adversarial examples en de one-pixel attack zijn bedoeld om de robuustheid van een model te testen: een minieme verandering kan de voorspelling volledig omgooien. De testset augmenteren om de score op te krikken is valsspelen.",
  ref="L05 slide 31–33")

Q("N45", "L05", "Tijdreeksen", "calc",
  "A sensor time series has 100 measurements. You use a sliding window of size 10 with step size 5 and compute the mean, min and max per window. How many windows (rows of features) do you get?",
  [O("19", 19), O("20", 20), O("10", 10), O("91", 91)], "A",
  "Een sliding window loopt met overlap over de reeks (stapgrootte kleiner dan venstergrootte) en berekent per venster features zoals mean, median, min en max. "
  "Het laatste venster moet nog volledig binnen de reeks passen, daarom tel je (n − w)/s + 1 vensters en niet n/s = 20. 10 zou gelden zonder overlap en 91 bij stapgrootte 1.",
  ref="L05 slide 40–41",
  hint="Aantal vensters = ⌊(n − w) / s⌋ + 1.",
  steps="- (100 − 10) / 5 = 18\n- 18 + 1 = **19** vensters (start op 0, 5, 10, …, 90)",
  check={"kind": "windows", "n": 100, "w": 10, "s": 5})

Q("N46", "L05", "Tijdreeksen: SAX", "calc",
  "Apply SAX to the time series [1, 3, 2, 4, 6, 8, 7, 5] with 4 PAA segments and these simplified breakpoints: a if value < 2.5, b if 2.5 ≤ value < 4.5, c if 4.5 ≤ value < 6.5, d if value ≥ 6.5. What is the SAX string?",
  [O("abdc", "abdc"), O("aacd", "aacd"), O("abcd", "abcd"), O("bbdc", "bbdc")], "A",
  "SAX (Symbolic Aggregate approXimation) zet een tijdreeks in twee stappen om naar een string: eerst Piecewise Aggregate Approximation (het gemiddelde per segment), daarna wordt elk segmentgemiddelde via breakpoints een letter. "
  "In echte SAX wordt de reeks eerst z-genormaliseerd en liggen de breakpoints onder een normale verdeling; hier zijn ze vereenvoudigd. 'aacd' krijg je als je losse meetpunten gebruikt in plaats van gemiddelden.",
  ref="L05 slide 44",
  hint="Stap 1 (PAA): gemiddelde per segment van 8/4 = 2 waarden. Stap 2: elk gemiddelde → letter.",
  steps="- PAA: (1+3)/2 = 2, (2+4)/2 = 3, (6+8)/2 = 7, (7+5)/2 = 6 → [2, 3, 7, 6]\n- Letters: 2 → a, 3 → b, 7 → d, 6 → c\n- SAX-string: **abdc**",
  check={"kind": "sax", "series": [1, 3, 2, 4, 6, 8, 7, 5], "segments": 4, "breaks": [2.5, 4.5, 6.5], "alphabet": "abcd"})

Q("N47", "L05", "Tijdreeksen", "single",
  "What are shapelets in time-series analysis?",
  ["Short, informative subsequences of a time series that are characteristic for a class and can be used to classify or transform series",
   "The letters produced by SAX", "Windows of fixed size that always overlap by 50%", "The principal components of a time series"], "A",
  "Shapelets zijn korte stukjes (subsequences) van een tijdreeks die typerend zijn voor een klasse, bijvoorbeeld een specifieke piekvorm bij een defecte machine. "
  "Met de juiste shapelets kun je reeksen classificeren of transformeren voor verdere analyse, maar ze vinden kost veel rekentijd. SAX-letters en sliding windows zijn andere technieken.",
  ref="L05 slide 42–43")

Q("N48", "L05", "Tijdreeksen", "single",
  "Why are recurrent neural networks (RNNs, LSTMs) well suited for time-series data?",
  ["They keep a hidden state that is passed from one time step to the next, so earlier measurements influence later outputs; LSTMs are designed to remember longer-term dependencies.",
   "They slide convolution kernels over pixels, just like a CNN.",
   "They have no cycles, so every time step is processed fully independently.",
   "They convert the time series into a string of letters."], "A",
  "Een RNN verwerkt de reeks stap voor stap en geeft een verborgen toestand (geheugen) door naar de volgende stap; die terugkoppeling is precies het verschil met een feedforward-netwerk. "
  "LSTM-cellen hebben gates waarmee ze informatie langer kunnen onthouden. Een string van letters maken is SAX, en kernels over pixels is een CNN.",
  ref="L05 slide 45")

Q("N49", "L05", "Feature normalisatie", "calc",
  "The feature 'age' has min 20, max 70, mean 40 and standard deviation 10 in the training set. For a customer aged 60, what are the min-max scaled value and the standardized (z-score) value?",
  [O("scaled = 0.8, standardized = 2.0", [0.8, 2.0]), O("scaled ≈ 0.86, standardized = 2.0", [0.857, 2.0]),
   O("scaled = 0.8, standardized = 4.0", [0.8, 4.0]), O("scaled = 0.4, standardized = 2.0", [0.4, 2.0])], "A",
  "Scaling (min-max) zet een feature lineair om naar [0, 1] met (x − min)/(max − min); standardization zet hem om naar gemiddelde 0 en standaarddeviatie 1 met (x − μ)/σ. "
  "Dat is nodig omdat features met grote getallen (vierkante meters) anders features met kleine getallen (aantal badkamers) overschaduwen, bijvoorbeeld bij afstanden in kNN. Optie B deelt door max in plaats van (max − min), en optie C trekt het minimum af in plaats van het gemiddelde.",
  ref="L05 slide 49–50, L01 slide 40",
  hint="Scaling: (x − min) / (max − min). Standardization: (x − μ) / σ.",
  steps="- Scaled = (60 − 20) / (70 − 20) = 40 / 50 = **0.8**\n- Standardized = (60 − 40) / 10 = **2.0**",
  check={"kind": "scale", "x": 60, "min": 20, "max": 70, "mean": 40, "std": 10})

Q("N50", "L05", "Dimensiereductie", "single",
  "Which dimensionality reduction technique is supervised: it uses the class labels and looks for directions that maximise the separation between classes?",
  ["PCA", "LDA (Linear Discriminant Analysis)", "t-SNE", "UMAP", "Autoencoder"], "B",
  "LDA lijkt op PCA, maar zoekt niet de richtingen met de meeste variantie: het gebruikt de labels om de klassen zo goed mogelijk te scheiden, en is dus supervised. "
  "PCA, t-SNE, UMAP en autoencoders gebruiken geen labels. t-SNE en UMAP houden vergelijkbare instanties dicht bij elkaar (vooral voor 2D-visualisatie, UMAP schaalt beter), en een autoencoder comprimeert via een bottleneck-laag.",
  ref="L05 slide 55–58")

Q("N51", "L05", "Dimensiereductie", "multi",
  "Which of the following are feature projection / transformation methods (they create new features), as opposed to feature selection? (Select all that apply)",
  ["PCA", "Non-negative matrix factorization (NMF)", "Autoencoder", "LDA",
   "Selecting the top-k features by mutual information", "Selecting features with a chi-square test"], "ABCD",
  "Bij feature selection hou je een deel van de originele features over (top-k op mutual information of chi-square, of op frequentie). Bij projectie of transformatie maak je nieuwe features als combinaties van de oude: PCA, NMF, LDA, t-SNE/UMAP en de bottleneck van een autoencoder. "
  "Redenen voor dimensiereductie: minder rekencomplexiteit, minder overfitting en visualisatie in 2D of 3D.",
  ref="L04 slide 18, L05 slide 52–58")

# ======================================================================================
# L06 & L07 — Process modelling & process mining
# ======================================================================================
Q("N52", "L06-L07", "Bedrijfsprocessen", "single",
  "A company's recruitment and payroll process is which type of business process?",
  ["Management process", "Operational process", "Supporting process", "Production process"], "C",
  "Supporting processes ondersteunen de kernactiviteiten, zoals HR, recruitment, accounting, klantenservice en ICT-support. "
  "Operational processes vormen de primaire waardestroom (inkoop, productie, marketing en verkoop), en management processes sturen het geheel (corporate governance, strategie).",
  ref="L06 slide 5")

Q("N53", "L06-L07", "Procesmodellen", "single",
  "A consultant draws a process model of how invoices SHOULD be handled under new compliance rules, before the change is implemented. Which function of a process model is this?",
  ["Descriptive", "Prescriptive", "Explanatory", "Conformance checking"], "B",
  "Een prescriptief model schrijft voor wat er zou móeten gebeuren. Een descriptief model beschrijft wat er werkelijk gebeurt (bijvoorbeeld ontdekt met process mining), en een explanatory model legt uit waarom het proces zo is ontworpen. "
  "Conformance checking is een process-miningtaak, geen functie van een model.",
  ref="L06 slide 7")

Q("N54", "L06-L07", "Petri nets", "multi",
  "Which statements about the structure and behaviour of (classical) Petri nets are correct? (Select all that apply)",
  ["Arcs are directed and always connect a place to a transition or a transition to a place.",
   "A place can hold zero or more tokens.",
   "Firing is atomic, and when several transitions are enabled only one fires at a time.",
   "Tokens can represent physical objects, information objects, or the state or condition of a process.",
   "An arc may connect two places directly.",
   "The total number of tokens in a net always stays the same."], "ABCD",
  "Een Petri net is bipartiet: arcs lopen altijd van place naar transitie of andersom, nooit place–place of transitie–transitie. Vuren is atomair en er vuurt telkens één transitie. "
  "Het aantal tokens kán veranderen als een transitie meer of minder output- dan input-places heeft, dus F is fout. Tokens stellen objecten, informatie of een toestand voor; places zijn passief (buffer, locatie, toestand) en transities actief (gebeurtenis, transformatie, transport).",
  ref="L06 slide 32–37, 55–58")

Q("N55", "L06-L07", "Enabling & firing", "calc",
  "In the net below, p1 holds 2 tokens and p2 holds 1 token. Transition t has input places p1 and p2 and output place p3. What is the marking after t fires once, and is t still enabled?",
  [O("[p1, p3]; t is no longer enabled, because p2 is empty", ["p1:1,p3:1", False]),
   O("[p1, p3]; t is still enabled, because p1 still holds a token", ["p1:1,p3:1", True]),
   O("[p1², p2, p3]; t can fire again, because firing does not consume tokens", ["p1:2,p2:1,p3:1", True]),
   O("[p3]; all tokens are consumed", ["p3:1", False])], "A",
  "Een enabled transitie consumeert precies één token uit élke input-place en produceert één token in élke output-place. "
  "Dat p1 daarna nog een token heeft is niet genoeg: voor enabling moet elke input-place een token hebben. Daarom kan t hier maar één keer vuren.",
  ref="L06 slide 34–35",
  hint="Enabled = elke input-place ≥ 1 token. Vuren: −1 uit elke input, +1 in elke output.",
  steps="- t is enabled: p1 = 2 ≥ 1 en p2 = 1 ≥ 1\n- Vuren: p1 2 → 1, p2 1 → 0, p3 0 → 1 → **[p1, p3]**\n- p2 is leeg → t is **niet** meer enabled",
  figure=FIG_FIRE,
  check={"kind": "petri_fire", "net": NET_FIRE, "marking": {"p1": 2, "p2": 1}, "fire": ["t"], "probe": "t"})

Q("N56", "L06-L07", "Netstructuren", "single",
  "Which pattern do transitions A and D form in this Petri net?",
  ["A is an AND-split and D an AND-join: B and C can happen in parallel, in any order",
   "A is an XOR-split and D an XOR-join: either B or C happens",
   "A and D form an iteration (loop)",
   "A and D form a mutual exclusion"], "A",
  "Transitie A heeft twee output-places, dus na het vuren krijgen zowel B als C een token: dat is parallelisme (AND-split). D heeft twee input-places en kan pas vuren als B én C klaar zijn (AND-join). "
  "Bij een XOR-split heeft één place meerdere uitgaande arcs naar verschillende transities, zodat er maar één van die transities kan vuren.",
  ref="L06 slide 59–63", figure=FIG_AND)

Q("N57", "L06-L07", "Netstructuren", "single",
  "In this net, place p1 has two outgoing arcs (to B and to C). What does this construct model, and how is it drawn in BPMN?",
  ["A choice (XOR-split): only one of B or C fires; in BPMN an exclusive gateway (diamond with ×)",
   "Parallelism: both B and C fire; in BPMN a parallel gateway (diamond with +)",
   "A choice (XOR-split); in BPMN a parallel gateway (diamond with +)",
   "An iteration: B and C fire repeatedly"], "A",
  "Het ene token in p1 kan maar door één transitie worden geconsumeerd: B en C concurreren om hetzelfde token, dus er gebeurt precies één van beide (XOR-split); p2 met twee inkomende arcs is de XOR-join. "
  "In BPMN teken je dat met een exclusive gateway (ruit met ×); een AND-split (transitie met meerdere output-places) wordt een parallel gateway (ruit met +).",
  ref="L06 slide 63, L07 slide 4–6", figure=FIG_XOR)

Q("N58", "L06-L07", "Petri net eigenschappen", "multi",
  "Consider the net with places p1, p2, p3 and transitions t1: p1 → p2, t2: p2 → p3 and t3: p3 → p1. Initially p1 holds 2 tokens. Which statements are correct? (Select all that apply)",
  [O("The net is 2-bounded.", claim={"kbound": 2}),
   O("The net is safe.", claim={"safe": True}),
   O("The net is deadlock-free.", claim={"deadlock_free": True}),
   O("Transition t1 is live.", claim={"live": "t1"}),
   O("The net is a WF-net.", claim={"wfnet": True})], "ACD",
  "Beide tokens kunnen tegelijk in dezelfde place staan, dus het net is 2-bounded maar niet safe (safe = 1-bounded). Omdat de tokens rondgaan, is er in elke bereikbare marking een transitie enabled (deadlock-free) en kun je t1 altijd opnieuw enabled maken (live). "
  "Een WF-net heeft één bron-place i zonder inputs en één eind-place o zonder outputs; deze cyclus heeft die niet.",
  ref="L06 slide 71",
  hint="Loop de bereikbare markings door en kijk per marking: max tokens per place, en welke transities enabled zijn.",
  steps="- Bereikbare markings (aantal tokens in p1, p2, p3): (2,0,0), (1,1,0), (1,0,1), (0,2,0), (0,1,1), (0,0,2)\n- Max tokens in één place = 2 → **2-bounded**, niet safe\n- In elke marking is minstens één transitie enabled → **deadlock-free**\n- Vanuit elke marking kan p1 weer een token krijgen → t1 is **live**",
  figure=FIG_CYCLE,
  check={"kind": "petri_props", "net": NET_CYCLE, "marking": {"p1": 2}}, calc=True)

Q("N59", "L06-L07", "Petri net eigenschappen", "multi",
  "Consider the WF-net i → a → p → b → o, with one token in i. Which statements are correct according to the definitions in the lecture? (Select all that apply)",
  [O("The net is safe.", claim={"safe": True}),
   O("The net is sound.", claim={"sound": True}),
   O("The net is deadlock-free.", claim={"deadlock_free": True}),
   O("Transition a is live.", claim={"live": "a"})], "AB",
  "Het net is safe en sound: er staat nooit meer dan één token in een place, vanuit elke marking kun je [o] bereiken, dan is o de enige gemarkeerde place, en elke transitie kan vuren. "
  "Volgens de strikte definitie is het níet deadlock-free: in de eindmarking [o] is geen enkele transitie enabled (een dead state). En a is niet live, want na één keer vuren kan a nooit meer enabled worden.",
  ref="L06 slide 53, 71; L07 slide 53",
  hint="Sound = safe + proper completion + option to complete + geen dode transities. Deadlock-free = in élke bereikbare marking is iets enabled.",
  steps="- Markings: [i] → [p] → [o]\n- Max 1 token per place → safe\n- [o] is altijd bereikbaar, en dan de enige marking → proper completion + option to complete; a en b vuren allebei → sound\n- In [o] is niets enabled → **niet** deadlock-free\n- a kan na [p] nooit meer enabled worden → **niet** live",
  figure=FIG_SEQ,
  check={"kind": "petri_props", "net": NET_SEQ, "marking": {"i": 1}}, calc=True)

Q("N60", "L06-L07", "Soundness", "multi",
  "Which conditions together define a sound WF-net in the lecture? (Select all that apply)",
  ["Safe: places cannot hold multiple tokens at the same time",
   "Proper completion: if the output place is marked, it is the only marked place",
   "Option to complete: from any reachable marking, it is possible to reach the output place",
   "No dead transitions: every transition can fire in some reachable marking",
   "The net must contain at least one loop",
   "Every place holds a token in the initial marking"], "ABCD",
  "Een sound WF-net is safe, heeft proper completion (als o gemarkeerd is, is o de enige gemarkeerde place), heeft de option to complete (je kunt altijd het einde bereiken) en heeft geen dode transities. "
  "Een lus is niet verplicht, en in een WF-net begint alleen de bron-place i met een token.",
  ref="L07 slide 53")

Q("N61", "L06-L07", "Reachability graph", "calc",
  "For the AND-net in the figure (initial marking [p0]), how many different markings does the reachability graph contain, including the initial and the final marking?",
  [O("6", 6), O("5", 5), O("4", 4), O("7", 7)], "A",
  "Een reachability graph heeft één knoop per bereikbare marking en één pijl per transitie die vuurt. Door het parallellisme kunnen B en C in beide volgordes vuren, wat twee tussenmarkings oplevert die samenkomen in [p3, p4]. "
  "Wie maar één volgorde volgt, telt er 5.",
  ref="L06 slide 49–53",
  hint="Begin bij [p0], vuur elke enabled transitie en noteer elke nieuwe marking.",
  steps="- [p0] —A→ [p1, p2]\n- [p1, p2] —B→ [p2, p3] en —C→ [p1, p4]\n- [p2, p3] —C→ [p3, p4] en [p1, p4] —B→ [p3, p4]\n- [p3, p4] —D→ [p5]\n- Markings: [p0], [p1,p2], [p2,p3], [p1,p4], [p3,p4], [p5] = **6** (met 6 pijlen)",
  figure=FIG_AND,
  check={"kind": "reach_count", "net": NET_AND, "marking": {"p0": 1}})

Q("N62", "L06-L07", "Reachability graph", "calc",
  "For the same AND-net (initial marking [p0]), which marking is NOT reachable?",
  [O("[p1, p4]", "p1:1,p4:1"), O("[p2, p3]", "p2:1,p3:1"), O("[p1, p3]", "p1:1,p3:1"), O("[p5]", "p5:1")], "C",
  "p1 en p3 zijn twee toestanden van dezelfde tak (vóór en ná B): als B vuurt, verdwijnt het token uit p1 en verschijnt het in p3, dus ze kunnen nooit tegelijk een token hebben. "
  "De andere markings komen allemaal voor in de reachability graph.",
  ref="L06 slide 49–53",
  hint="Elke tak (p1 → B → p3 en p2 → C → p4) heeft altijd precies één token tot D vuurt.",
  steps="- Bereikbaar: [p0], [p1,p2], [p2,p3], [p1,p4], [p3,p4], [p5]\n- **[p1, p3]** staat er niet bij: dat zou twee tokens in de bovenste tak betekenen.",
  figure=FIG_AND,
  check={"kind": "unreachable", "net": NET_AND, "marking": {"p0": 1}})

Q("N63", "L06-L07", "Reachability graph", "calc",
  "Two traffic lights each have places red, green and orange, with transitions red→green, green→orange and orange→red; both start at red. A shared place x with one token is consumed by each red→green transition and produced by each orange→red transition. How many reachable markings are there with place x, and how many without it?",
  [O("5 with x, 9 without x", [5, 9]), O("3 with x, 6 without x", [3, 6]), O("9 with x, 9 without x", [9, 9]), O("4 with x, 9 without x", [4, 9])], "A",
  "Place x werkt als mutex: een licht kan alleen op groen als het token in x ligt, en geeft het pas terug als het weer op rood springt. Zo sluit je de gevaarlijke toestanden uit waarin beide lichten tegelijk groen of oranje zijn (mutual exclusion). "
  "Zonder x zijn de lichten onafhankelijk: 3 × 3 = 9 combinaties.",
  ref="L06 slide 41–48, 66–67",
  hint="Zonder x: elk licht heeft 3 toestanden. Met x: hooguit één licht tegelijk niet op rood.",
  steps="- Zonder x: 3 · 3 = **9**\n- Met x: (rood, rood), (groen, rood), (oranje, rood), (rood, groen), (rood, oranje) = **5**",
  check={"kind": "reach_pair", "nets": [NET_LIGHTS_MUTEX, NET_LIGHTS_FREE],
         "markings": [{"red1": 1, "red2": 1, "x": 1}, {"red1": 1, "red2": 1}]})

Q("N64", "L06-L07", "BPMN", "multi",
  "Which translations between BPMN and Petri nets are correct? (Select all that apply)",
  ["A BPMN activity (rounded rectangle) becomes a (labelled) transition",
   "A parallel gateway (diamond with +) used as a split becomes a transition with several output places (AND-split)",
   "An exclusive gateway (diamond with ×) used as a split becomes a place with several outgoing arcs (XOR-split)",
   "The start event (thin circle) corresponds to the source place i that holds the initial token",
   "An exclusive gateway becomes a transition with several output places",
   "A sequence flow (solid arrow) becomes a token"], "ABCD",
  "Activiteiten zijn de actieve elementen en worden transities; de start- en eindevents horen bij de bron-place i en eind-place o van een WF-net. "
  "Een AND-gateway is een transitie die tegelijk tokens naar meerdere places stuurt, en een XOR-gateway een place waaruit maar één van meerdere transities het token kan pakken. Een sequence flow wordt een arc (eventueel met een tussenliggende place), geen token.",
  ref="L07 slide 3–7, 13")

Q("N65", "L06-L07", "Play-In / Play-Out / Replay", "single",
  "Match the terms: (1) building a process model from an event log; (2) generating example traces by 'playing' a model, for example in a simulation; (3) running the traces of a real log through a model to check conformance or add frequencies and times.",
  ["(1) Play-In, (2) Play-Out, (3) Replay", "(1) Play-Out, (2) Play-In, (3) Replay",
   "(1) Replay, (2) Play-Out, (3) Play-In", "(1) Play-In, (2) Replay, (3) Play-Out"], "A",
  "Play-In leidt een model af uit voorbeeldgedrag (process discovery), Play-Out genereert gedrag uit een model (simulatie of een workflow-engine), en Replay speelt een echte log af op een model. "
  "Replay gebruik je voor conformance checking, het repareren van modellen, het toevoegen van frequenties en tijden, en voor voorspellingen (operational support).",
  ref="L07 slide 23–26")

Q("N66", "L06-L07", "Event logs & XES", "multi",
  "Which statements about event logs, XES and dotted charts are correct? (Select all that apply)",
  ["Each event relates to precisely one case, and the events within a case are ordered",
   "XES (eXtensible Event Stream) is the IEEE standard format for storing event logs, supported by tools such as ProM",
   "In a dotted chart, the horizontal axis shows time, each row is a case, and the colour indicates the activity",
   "A dotted chart can show absolute or relative time",
   "XES is a process modelling notation, like BPMN",
   "An event log contains negative examples: behaviour that is not allowed"], "ABCD",
  "Een event log groepeert events per case (bijvoorbeeld één klantklacht); elk event hoort bij precies één case en heeft attributen als activiteit, tijd, resource en kosten. XES is het standaard opslagformaat voor zulke logs (IEEE, opvolger van MXML), en een dotted chart zet cases tegen de tijd met kleur per activiteit. "
  "XES is geen modelleertaal, en een event log bevat alleen positieve voorbeelden; dat is juist een van de redenen waarom process mining lastig is.",
  ref="L07 slide 28–42, 93")

ALPHA_STEPS = ("- Directe opvolging (>): a>b, a>c, a>d, b>c, c>b, b>f, c>f, d>e, e>f\n"
               "- Footprint: a→b, a→c, a→d, b→f, c→f, d→e, e→f, **b∥c**, alle andere paren #\n")

Q("N67", "L06-L07", "α-algoritme", "multi",
  f"For the event log {ALPHA_LOG_TXT}, which log-based ordering relations are correct? (Select all that apply)",
  [O("b ∥ c", claim={"x": "b", "y": "c", "rel": "||"}), O("d → e", claim={"x": "d", "y": "e", "rel": "->"}),
   O("b # e", claim={"x": "b", "y": "e", "rel": "#"}), O("a → f", claim={"x": "a", "y": "f", "rel": "->"}),
   O("e → d", claim={"x": "e", "y": "d", "rel": "->"}), O("a > b", claim={"x": "a", "y": "b", "rel": ">"})], "ABCF",
  "Kijk eerst naar directe opvolging (>): b staat direct voor c én c direct voor b, dus b ∥ c. d > e maar nooit e > d, dus d → e (causaal), en b en e volgen elkaar nooit direct op, dus b # e. "
  "a en f staan nooit direct achter elkaar, dus a # f en niet a → f.",
  ref="L07 slide 59–63",
  hint="x → y als x > y en niet y > x; x ∥ y als beide; x # y als geen van beide.",
  steps=ALPHA_STEPS,
  check={"kind": "alpha", "log": ALPHA_LOG}, calc=True)

Q("N68", "L06-L07", "α-algoritme", "calc",
  f"Apply the α-algorithm to the same log {ALPHA_LOG_TXT}. How many places does the resulting Petri net α(L) have, including the input place iL and the output place oL?",
  [O("7", 7), O("5", 5), O("6", 6), O("13", 13)], "A",
  "Elke maximale pair (A, B) in Y_L wordt precies één place, met arcs vanuit alle transities in A en naar alle transities in B; daarna komen er nog een input-place iL en een output-place oL bij. "
  "b en c staan nooit samen in één set omdat ze parallel zijn (b ∥ c). Wie alle niet-maximale pairs uit X_L meetelt komt op 13, en wie iL en oL vergeet op 5.",
  ref="L07 slide 65–73",
  hint="Places = |Y_L| + 2. Y_L = de maximale pairs uit X_L.",
  steps=ALPHA_STEPS + "- T_L = {a, b, c, d, e, f}, T_I = {a}, T_O = {f}\n"
  "- X_L (11 pairs): ({a},{b}), ({a},{c}), ({a},{d}), ({a},{b,d}), ({a},{c,d}), ({b},{f}), ({c},{f}), ({e},{f}), ({b,e},{f}), ({c,e},{f}), ({d},{e})\n"
  "- Y_L (maximaal): ({a},{b,d}), ({a},{c,d}), ({d},{e}), ({b,e},{f}), ({c,e},{f}) → 5\n- Places = 5 + iL + oL = **7**",
  check={"kind": "alpha", "log": ALPHA_LOG, "output": "places"})

Q("N69", "L06-L07", "α-algoritme", "calc",
  f"For the same log {ALPHA_LOG_TXT}, which pair belongs to Y_L (the set of maximal pairs)?",
  [O("({a}, {b, d})", claim={"in_YL": [["a"], ["b", "d"]]}), O("({a}, {b})", claim={"in_YL": [["a"], ["b"]]}),
   O("({a}, {b, c})", claim={"in_YL": [["a"], ["b", "c"]]}), O("({b, c}, {f})", claim={"in_YL": [["b", "c"], ["f"]]})], "A",
  "Een pair (A, B) zit in X_L als elke activiteit in A causaal vóór elke activiteit in B staat, en de activiteiten binnen A en binnen B onderling # zijn. "
  "({a}, {b}) zit wel in X_L, maar is niet maximaal omdat ({a}, {b, d}) groter is; Y_L bevat alleen de maximale pairs. b en c mogen nooit samen in één set, omdat ze parallel (∥) zijn en dus niet #.",
  ref="L07 slide 66–71",
  hint="Check per pair: a → elke b? Binnen A en binnen B alles #? Bestaat er een groter pair dat dit pair bevat?",
  steps=ALPHA_STEPS + "- ({a},{b,d}): a→b, a→d en b#d ✓, en niet uit te breiden → **in Y_L**\n- ({a},{b}) ⊂ ({a},{b,d}) → niet maximaal\n- {b, c}: b∥c, niet # → niet toegestaan",
  check={"kind": "alpha", "log": ALPHA_LOG})

Q("N70", "L06-L07", "Kwaliteit van procesmodellen", "single",
  "Two discovered models for the same event log: model 1 is a 'flower model' that allows any activity in any order; model 2 lists exactly the observed traces as separate paths. Which assessment is correct?",
  ["Model 1 has perfect fitness but very poor precision (underfitting); model 2 has high fitness and precision but poor generalization (overfitting) and is not simple.",
   "Both models have poor fitness.",
   "Model 1 has perfect precision; model 2 has perfect generalization.",
   "Both models are ideal, because they can replay every trace in the log."], "A",
  "Het flower model kan elke trace afspelen (fitness = 1), maar staat ook allerlei gedrag toe dat nooit is gezien, dus de precision is slecht (underfitting). Een model dat alleen exact de geziene traces toestaat is precies maar generaliseert niet naar nieuw, plausibel gedrag (overfitting) en wordt bovendien groot en complex. "
  "Een goed model balanceert de vier eisen: fitness, precision, generalization en simplicity.",
  ref="L07 slide 58, 81–92")

Q("N71", "L06-L07", "Noise & incompleteness", "single",
  "Case A: a few traces show 'pay compensation' before 'register request' because of a logging error. Case B: the log contains only 20 traces, so some valid orderings of parallel activities were never recorded. What are these?",
  ["A = noise, B = incompleteness", "A = incompleteness, B = noise", "Both are noise", "Both are examples of underfitting"], "A",
  "Noise is zeldzaam, niet-representatief gedrag in de log (zoals foutieve registraties) dat je niet in je model wilt. Incompleteness betekent dat de log te weinig gedrag bevat om alle onderliggende structuren te ontdekken; bij parallelle activiteiten groeit het aantal mogelijke volgordes snel. "
  "Discovery-algoritmen nemen aan dat de log een representatieve steekproef is, en beide fenomenen verstoren dat.",
  ref="L07 slide 80")

# ======================================================================================
# Papers — Utts (2003) and Jordan & Mitchell (2015)
# ======================================================================================
P = "Paper"

Q("N72", "Papers", "Utts: oorzaak & gevolg", "single",
  "Headline: 'Coffee drinkers live longer, study of 400,000 adults finds.' The study was observational. Which conclusion is justified?",
  ["Coffee drinking is associated with a longer life, but we cannot conclude that it causes it: confounders such as health, income or lifestyle may explain the link.",
   "Drinking more coffee will make you live longer, because the sample is very large.",
   "The result must be wrong, because observational studies are always biased.",
   "Causation is proven because the effect is statistically significant."], "A",
  "Alleen een (groot) gerandomiseerd experiment laat een causale conclusie toe; bij een observationeel onderzoek kunnen confounding variables zowel het koffiedrinken als de levensduur beïnvloeden. "
  "Een grote steekproef of significantie lost dat niet op. Utts' voorbeeld is 'Prayer can lower blood pressure', waarbij gezondere mensen ook simpelweg vaker naar de kerk kunnen gaan.",
  source=P, ref="Utts (2003) §3")

Q("N73", "Papers", "Utts: praktische significantie", "single",
  "A study of 507,125 military recruits finds a highly significant difference in height between recruits born in spring and in autumn: 0.6 cm. The headline says 'Spring birthday confers height advantage'. What is the main issue?",
  ["With a very large sample even a tiny difference becomes statistically significant; 0.6 cm has little practical importance.",
   "A difference of 0.6 cm can never be statistically significant.",
   "The study had too little power to detect the difference.",
   "This is an example of confusion of the inverse."], "A",
  "Statistische significantie zegt alleen dat een verschil waarschijnlijk niet op toeval berust, niet dat het groot of belangrijk is. Met een half miljoen rekruten wordt zelfs 0.6 cm significant, maar dat is in de praktijk geen 'height advantage'. "
  "Lage power speelt juist bij kleine steekproeven.",
  source=P, ref="Utts (2003) §4")

Q("N74", "Papers", "Utts: lage power", "single",
  "A small pilot study with 40 participants finds no statistically significant effect of a new sales training, and the newspaper writes 'Training has no effect'. What is the problem?",
  ["'No significant effect' is not the same as 'no effect': with a small sample the power is low, so a real effect may be missed; look at the (wide) confidence interval.",
   "The study proves the training is useless, because p > 0.05.",
   "The effect is significant but not practically important.",
   "The study is biased because the questions were badly worded."], "A",
  "Een kleine steekproef heeft weinig power: ook als er een echt effect is, wordt het vaak niet significant. Kijk daarom naar de steekproefgrootte en het betrouwbaarheidsinterval; een breed interval betekent 'we weten het niet', niet 'geen effect'. "
  "Utts' voorbeeld: de mammografie-studie bij vrouwen van 40–49 meldde 'geen reductie', terwijl het interval (0.85–1.39) zowel winst als verlies toeliet.",
  source=P, ref="Utts (2003) §5")

Q("N75", "Papers", "Utts: survey bias", "single",
  "A Gallup poll found 68% in favour of teaching creationism 'ALONG WITH evolution' but only 40% 'INSTEAD OF evolution'. In another survey, asking about dating frequency before 'How happy are you with life in general?' made the two answers strongly related. What do these examples show?",
  ["The wording and the order of survey questions can strongly bias the results.",
   "The sample sizes were too small.",
   "Coincidences are more common than people think.",
   "Average is not the same as normal."], "A",
  "Kleine verschillen in formulering ('along with' versus 'instead of') geven totaal andere percentages, die elk kamp naar zijn hand kan zetten. En de volgorde van vragen beïnvloedt hoe mensen een latere vraag interpreteren ('gegeven wat je net over daten zei, hoe gelukkig ben je?'). "
  "Andere bronnen van bias zijn volunteer response en sociaal wenselijke antwoorden.",
  source=P, ref="Utts (2003) §6")

Q("N76", "Papers", "Utts: toevalligheden", "calc",
  "An event has a one-in-a-million chance of happening to a given person on a given day. With about 6 billion people in the world, roughly how many people experience it every day?",
  [O("About 6,000", 6000), O("About 1", 1), O("About 6", 6), O("About 600,000", 600000)], "A",
  "Een gebeurtenis die voor één persoon extreem onwaarschijnlijk is, gebeurt bij zoveel mensen toch dagelijks duizenden keren. De vraag 'wat is de kans dat dit precies mij overkomt' is de verkeerde; relevant is 'wat is de kans dat iets vergelijkbaars ergens iemand overkomt'. "
  "Zo is de kans dat iemand in de VS binnen zeven jaar twee keer een staatsloterij wint ongeveer fifty-fifty.",
  source=P, ref="Utts (2003) §7",
  hint="Verwacht aantal = n · p.",
  steps="- n · p = 6,000,000,000 × 1/1,000,000 = **6,000** mensen per dag",
  check={"kind": "expected", "n": 6_000_000_000, "p": 1e-6})

Q("N77", "Papers", "Utts: confusion of the inverse", "calc",
  "A disease affects 2% of a population. A test detects 90% of sick people and gives a false positive for 5% of healthy people. A random person tests positive. What is the probability that this person actually has the disease?",
  [O("≈ 27%", 0.269), O("90%", 0.90), O("95%", 0.95), O("2%", 0.02)], "A",
  "Veel mensen (en artsen) verwarren P(ziek | positief) met P(positief | ziek) = 90%: dat is confusion of the inverse. Omdat de ziekte zeldzaam is, zijn er veel meer gezonde mensen, en hun 5% vals-positieven (490) is groter dan het aantal zieken met een positieve test (180). "
  "In Utts' mammografievoorbeeld was het juiste antwoord maar 7.5%, terwijl de meeste artsen ongeveer 75% gokten.",
  source=P, ref="Utts (2003) §8",
  hint="Maak een 'hypothetical hundred thousand'-tabel (hier 10,000 mensen) en deel echt-positief door alle positieven.",
  steps="| | Test + | Test − | Totaal |\n|---|---|---|---|\n| Ziek | 180 | 20 | 200 |\n| Gezond | 490 | 9,310 | 9,800 |\n| Totaal | 670 | 9,330 | 10,000 |\n\n"
  "P(ziek | +) = 180 / 670 ≈ **0.269 ≈ 27%**",
  check={"kind": "bayes", "prevalence": 0.02, "sensitivity": 0.90, "fpr": 0.05})

Q("N78", "Papers", "Utts: gemiddeld vs. normaal", "single",
  "A company blames an odour problem on 'abnormal' rainfall: 170% of the average. Over 1951–1997, the five-number summary of yearly rainfall (in inches) is 6.1, 12.1, 16.7, 25.4, 37.4, and this year had 29.7 inches. What is the flaw in the reasoning?",
  ["Average is not the same as normal: rainfall naturally varies a lot, and 29.7 inches is well within the normal range.",
   "29.7 inches is an outlier, so the rainfall was indeed abnormal.",
   "The median should have been used instead of the five-number summary.",
   "The data are observational, so no conclusion at all is possible."], "A",
  "Natuurlijke variabiliteit hoort bij 'normaal': 29.7 inch ligt tussen het derde kwartiel (25.4) en het maximum (37.4) van de afgelopen decennia. "
  "Dat het 170% van het gemiddelde is, maakt het nog niet abnormaal; 'gemiddeld' is één getal, 'normaal' is een bereik.",
  source=P, ref="Utts (2003) §9")

Q("N79", "Papers", "Jordan & Mitchell: paradigma's", "single",
  "A system learns to play a video game. It is never told the correct move; it only receives a reward or penalty after its actions. Which machine-learning paradigm is this?",
  ["Supervised learning", "Unsupervised learning", "Reinforcement learning", "Semi-supervised learning"], "C",
  "Bij reinforcement learning zit de informatie tussen supervised en unsupervised in: het systeem krijgt alleen een signaal of een actie goed of fout was, niet wat de juiste actie was. "
  "Supervised learning heeft voor elke input het juiste antwoord (label), unsupervised learning heeft geen labels, en semi-supervised combineert gelabelde met ongelabelde data.",
  source=P, ref="Jordan & Mitchell (2015)")

Q("N80", "Papers", "Jordan & Mitchell: paradigma's", "single",
  "A model for classifying medical images may choose which unlabelled images it sends to a radiologist for labelling, so that it learns the most from as few labels as possible. Which learning setting is this?",
  ["Semi-supervised learning", "Active learning", "Reinforcement learning", "Unsupervised learning"], "B",
  "Bij active learning mag het algoritme zelf datapunten kiezen en de 'trainer' (hier de radioloog) gericht om het label vragen. "
  "Semi-supervised learning gebruikt gelabelde én ongelabelde data samen, maar kiest niet zelf wat er gelabeld wordt; reinforcement learning leert van beloningen voor acties.",
  source=P, ref="Jordan & Mitchell (2015)")

Q("N81", "Papers", "Jordan & Mitchell: causaliteit & privacy", "single",
  "According to Jordan & Mitchell, what do causal modeling and differential privacy aim at?",
  ["Causal modeling goes beyond predictive relations to find which variables causally influence others; differential privacy ensures an observer of the output cannot reliably infer whether a particular individual supplied data.",
   "Causal modeling finds as many correlations as possible; differential privacy encrypts all data.",
   "Causal modeling maximises predictive accuracy; differential privacy removes names from the data.",
   "Both are methods to make recommendation systems faster."], "A",
  "Causal modeling probeert verder te gaan dan voorspellende verbanden: welke variabelen beïnvloeden andere écht? Differential privacy definieert een probabilistisch kanaal tussen data en buitenwereld, zodat je uit de output niet betrouwbaar kunt afleiden of een specifiek persoon in de data zat. "
  "Dat levert een afweging op tussen privacy en nauwkeurigheid; alleen namen weghalen is géén differential privacy.",
  source=P, ref="Jordan & Mitchell (2015)")

Q("N82", "Papers", "Jordan & Mitchell: PAC learning", "single",
  "What does the 'probably approximately correct' (PAC) learning framework study?",
  ["How error rates, training-set size and other parameters of a learning algorithm relate when the computation must run in polynomial time",
   "A method to collect labels through crowdsourcing",
   "A clustering algorithm for unlabelled data",
   "A visualisation method for high-dimensional data"], "A",
  "PAC learning is een theoretisch kader dat statistische grootheden (foutkans, aantal datapunten, complexiteit van de hypotheseklasse) koppelt aan rekenkracht: wat kun je leren binnen een polynomiaal tijdsbudget? "
  "'Probably' slaat op een hoge kans en 'approximately correct' op een kleine fout. Het is geen algoritme, labelmethode of visualisatie.",
  source=P, ref="Jordan & Mitchell (2015)")

Q("N83", "Papers", "Jordan & Mitchell: recommenders", "single",
  "Which description of a recommendation system matches the paper?",
  ["A machine-learning system based on data that link users to items (purchases, ratings, clicks), which predicts which other items a user will like, for example with collaborative filtering",
   "A reinforcement-learning agent that plays games against users",
   "A rule-based expert system that works without any data",
   "A system that ranks users by their privacy risk"], "A",
  "Een recommender systeem leert uit gegevens die gebruikers koppelen aan items (aankopen, ratings, kliks) en voorspelt welke andere items een gebruiker waarschijnlijk interessant vindt, vaak door patronen van vergelijkbare gebruikers te benutten (collaborative filtering). "
  "Netflix en Amazon zijn klassieke voorbeelden; het is een datagedreven ML-systeem, geen regelsysteem.",
  source=P, ref="Jordan & Mitchell (2015)")


# --------------------------------------------------------------------------------------
MODULE_ORDER = ["L01-L02", "L03", "L04", "L05", "L06-L07", "Papers"]
MODULE_NAME = {"L01-L02": "L01–L02 · Visual Analytics & Model Learning 1", "L03": "L03 · Missing Data, Evaluation & Data Collection",
               "L04": "L04 · Statistical Concepts, XAI & Ethics", "L05": "L05 · Preprocessing",
               "L06-L07": "L06–L07 · Process Modelling & Process Mining", "Papers": "Papers · Utts (2003) & Jordan & Mitchell (2015)"}


def write_md(qs):
    out = ["# BA Coach — alle vragen\n",
           f"{len(qs)} vragen: {sum(q['source'] == 'Wooclap' for q in qs)} officiële Wooclap-vragen en "
           f"{sum(q['source'] != 'Wooclap' for q in qs)} nieuwe vragen uit de slides en papers. "
           "Gegenereerd door `scripts/build_questions.py`; de rekenvragen zijn gecontroleerd met `verify_math.py`.\n"]
    groups = [("Wooclap — de 37 officiële oefenvragen", [q for q in qs if q["source"] == "Wooclap"])]
    groups += [(MODULE_NAME[m], [q for q in qs if q["source"] != "Wooclap" and q["module"] == m]) for m in MODULE_ORDER]
    for title, items in groups:
        out.append(f"\n## {title}\n")
        for q in items:
            kind = {"single": "1 antwoord", "multi": "meerdere antwoorden mogelijk", "calc": "rekenvraag"}[q["type"]]
            out.append(f"\n### {q['id']} · {q['topic']} *({kind})*\n")
            out.append(q["question"] + "\n")
            if q["figure"]:
                out.append("\n" + q["figure"] + "\n")
            out.append("")
            for o in q["options"]:
                mark = "✅" if o["id"] in q["correct"] else "▫️"
                out.append(f"- {mark} **{o['id']}.** {o['text']}  \n  *{q['option_feedback'][o['id']]}*")
            out.append(f"\n**Antwoord:** {', '.join(q['correct'])}\n")
            out.append(f"**Uitleg:** {q['explanation']}\n")
            out.append(f"**Simpel gezegd:** {q['simple_example']}\n")
            if q["steps"]:
                out.append("**Berekening:**\n\n" + q["steps"] + "\n")
            if q["ref"]:
                out.append(f"*Bron: {q['ref']}*\n")
    return "\n".join(out)


def enrich():
    """Merge the static per-option feedback and simple examples from enrichment.py."""
    from enrichment import E
    missing = [q["id"] for q in QUESTIONS if q["id"] not in E]
    assert not missing, f"no enrichment for {missing}"
    for q in QUESTIONS:
        en = E[q["id"]]
        assert len(en["fb"]) == len(q["options"]), f"{q['id']}: {len(en['fb'])} feedback lines for {len(q['options'])} options"
        q["option_feedback"] = {o["id"]: fb for o, fb in zip(q["options"], en["fb"])}
        for o in q["options"]:
            ok = o["id"] in q["correct"]
            starts = q["option_feedback"][o["id"]].split(":")[0]
            assert starts == ("Goed" if ok else "Fout"), f"{q['id']} {o['id']}: feedback says {starts!r} but option is {'correct' if ok else 'wrong'}"
        q["simple_example"] = en["ex"]
        if en["steps"] and not q["steps"]:
            q["steps"] = en["steps"]


from course_meta import NO_LETTER_REMAP  # noqa: E402


def shuffle_options():
    """New questions were written with the answer mostly first; shuffle them once, deterministically.
    Wooclap questions keep their official order. Letter references in the explanation move along."""
    import random
    import re
    for q in QUESTIONS:
        if q["source"] == "Wooclap":
            continue
        opts = q["options"][:]
        random.Random(q["id"]).shuffle(opts)
        remap = {o["id"]: LETTERS[i] for i, o in enumerate(opts)}
        q["option_feedback"] = {remap[k]: v for k, v in q["option_feedback"].items()}
        q["option_feedback"] = dict(sorted(q["option_feedback"].items()))
        q["correct"] = sorted(remap[c] for c in q["correct"])
        for i, o in enumerate(opts):
            o["id"] = LETTERS[i]
        q["options"] = opts
        if q["id"] not in NO_LETTER_REMAP:
            # One pass, so a letter is never remapped twice.
            pat = r"\b[Oo]pties? ([A-F])\b|\b([A-F])(?= (?:is|beschrijft)\b)|\(([A-F])\)"

            def sub(m):
                s = m.group(0)
                letter = next(g for g in m.groups() if g)
                i = s.index(letter, len(s) - 2 if s.endswith(")") else len(s) - 1)
                return s[:i] + remap[letter] + s[i + 1:]
            q["explanation"] = re.sub(pat, sub, q["explanation"])


def main():
    import coverage_questions
    import blindspot_questions
    import course_meta
    from collections import Counter
    coverage_questions.add(Q, O, fig, {"NET_SEQ": NET_SEQ, "FIG_SEQ": FIG_SEQ})
    blindspot_questions.add(Q, O)
    ids = [q["id"] for q in QUESTIONS]
    assert len(ids) == len(set(ids)), "duplicate ids"
    enrich()
    shuffle_options()
    import re
    for q in QUESTIONS:  # lecture tag for per-lecture reporting
        m = re.search(r"\bL0(\d)", q["ref"])
        q["lecture"] = f"L0{m.group(1)}" if m else q["module"]
    woo = [q["id"] for q in QUESTIONS if q["source"] == "Wooclap"]
    assert sorted(woo) == sorted(WOOCLAP_ORDER) and len(WOOCLAP_ORDER) == 37, "Wooclap set must be exactly the 37 official questions"
    pos = {qid: i + 1 for i, qid in enumerate(WOOCLAP_ORDER)}
    for q in QUESTIONS:
        if q["id"] in pos:
            q["wooclap_no"] = pos[q["id"]]
    QUESTIONS.sort(key=lambda q: (0, q["wooclap_no"]) if q["source"] == "Wooclap" else (1, 0))  # stable for the rest
    legacy = course_meta.annotate(QUESTIONS)
    course = {
        "id": "business-analytics", "title": "Business Analytics (Leiden, 2026-2027)", "version": 3,
        "exam_hint": "Donderdag 12:00", "modules": MODULE_ORDER, "module_names": MODULE_NAME,
        "clusters": course_meta.CLUSTERS, "legacy_ids": legacy, "renamed_ids": course_meta.RENAMED, "questions": QUESTIONS,
    }
    out = ROOT / "public" / "courses"
    out.mkdir(parents=True, exist_ok=True)
    (out / "ba-course.json").write_text(json.dumps(course, ensure_ascii=False, indent=1), encoding="utf-8")
    (out / "index.json").write_text(json.dumps([{"id": "business-analytics", "title": course["title"], "file": "ba-course.json"}],
                                               ensure_ascii=False, indent=1), encoding="utf-8")
    (ROOT / "data" / "ba_alle_vragen.md").write_text(write_md(QUESTIONS), encoding="utf-8")
    print(f"{len(QUESTIONS)} questions -> public/courses/ba-course.json + data/ba_alle_vragen.md")
    print("  per module:", dict(Counter(q["module"] for q in QUESTIONS)))
    print("  per type:  ", dict(Counter(q["type"] for q in QUESTIONS)), "| with check:", sum(bool(q["check"]) for q in QUESTIONS))
    print("  clusters:  ", dict(Counter(q["cluster"] for q in QUESTIONS if q["cluster"])))
    print("  options with a concept:", sum(bool(o["concept"]) for q in QUESTIONS for o in q["options"]), "of", sum(len(q["options"]) for q in QUESTIONS))


if __name__ == "__main__":
    main()
