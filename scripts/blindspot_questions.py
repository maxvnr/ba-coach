"""Blind spots from the research report (§4.3): Molnar ch. 3 (L04 homework), the
Data-to-Viz caveats linked in L02, and confusion matrices in both orientations
(L03/L04 slides: Predicted on the rows; sklearn: True label on the rows)."""
from enrichment import e


def add(Q, O):
    # ------------------------------------------------------------ Molnar, Interpretable ML, ch. 3
    Q("M01", "L04", "Interpretability (Molnar H3)", "single",
      "According to Molnar (Interpretable Machine Learning, ch. 3), interpretability is not a goal in itself but serves three goals. Which three?",
      ["Improving the model (including control), justifying the model and its predictions, and discovering insights",
       "Raising test accuracy, shortening training time, and compressing the size of the model",
       "Cleaning the data, choosing hyperparameters, and visualising the learned features",
       "Fairness, accountability and confidentiality of the data that was used"], "A",
      "Molnar baseert zich op Adadi & Berrada (2018): interpreteerbaarheid dient om het model te verbeteren (debuggen, shortcuts vinden; 'control' valt hieronder), om het model en zijn voorspellingen te rechtvaardigen tegenover anderen, en om nieuwe inzichten over de data of het domein te ontdekken. "
      "Accuracy of trainingstijd verbeteren is geen doel van interpreteerbaarheid zelf, en optie D lijkt op FACT, wat een ander kader is.",
      ref="L04 slide 59 (homework: Molnar ch. 3)")
    e("M01", ["Goed: improve (incl. control), justify en discover insights zijn de drie doelen.",
              "Fout: dit zijn prestatiedoelen van het model, geen doelen van uitleggen.",
              "Fout: dit zijn preprocessing- en tuningstappen, geen doelen van interpreteerbaarheid.",
              "Fout: dit lijkt op FACT (responsible data science), niet op Molnars drie doelen."],
      "Een garage legt uit wat er mis was met je auto om (1) de reparatie te verbeteren, (2) de rekening te rechtvaardigen, en (3) jou iets te leren over je auto. Zo dient uitleg bij AI ook verbeteren, rechtvaardigen en ontdekken.")

    Q("M02", "L04", "Interpretability (Molnar H3)", "single",
      "A husky-versus-wolf image classifier reaches a high test accuracy, but LIME shows it mainly uses the snow in the background. What is this an example of?",
      ["A Clever Hans predictor: the model learned a non-causal shortcut that the test metrics do not reveal",
       "The Rashomon effect: several equally accurate models use different features",
       "Data leakage: test images were accidentally used to train the model",
       "Class imbalance: there were many more husky images than wolf images"], "A",
      "Een Clever Hans-predictor (naar het 'rekenende' paard dat eigenlijk op zijn baasje lette) gebruikt een shortcut die niets met de taak te maken heeft, zoals sneeuw voor 'wolf'. Omdat de testset dezelfde shortcut bevat, dalen de testscores niet en kunnen ze zelfs stijgen: de performance paradox. "
      "Alleen een uitlegmethode zoals LIME maakt dit zichtbaar; het is dus een reden om te 'improve' via interpretability.",
      ref="Molnar ch. 3; Ribeiro et al. (2016)")
    e("M02", ["Goed: het model leerde 'sneeuw = wolf', een shortcut die de testscore niet verraadt.",
              "Fout: het Rashomon-effect gaat over meerdere even goede modellen met verschillende features, niet over één shortcut.",
              "Fout: er is geen aanwijzing dat testdata in de training zat; de testset bevat gewoon dezelfde shortcut.",
              "Fout: het probleem is een misleidend achtergrondkenmerk, niet een scheve klasseverdeling."],
      "Het paard Clever Hans leek te kunnen rekenen, maar stampte gewoon tot zijn baasje onbewust knikte. Een AI die wolven 'herkent' aan sneeuw doet hetzelfde: het juiste antwoord om de verkeerde reden.")

    Q("M03", "L04", "Interpretability (Molnar H3)", "single",
      "In a pneumonia study (Caruana et al., 2015) an accurate model predicted that patients with asthma have a LOWER risk of dying. What explains this, and what does it show?",
      ["Asthma patients were sent to intensive care and treated aggressively, so the treatment was a missing feature; an accurate model can still give dangerous advice",
       "Asthma genuinely protects the lungs against pneumonia, so the model learned a true causal effect",
       "There were too few asthma patients in the data, so the model could not learn anything about them",
       "The model overfitted on noisy labels, which is why it performed badly on the test set"], "A",
      "In de data hadden astmapatiënten een lager sterfterisico omdat artsen hen direct agressiever behandelden; die behandeling zat niet in de features. Het model was accuraat op de testdata (performance paradox), maar zou astmapatiënten naar huis sturen. "
      "Dit is Molnars kernvoorbeeld waarom je een model moet kunnen rechtvaardigen en verbeteren: hoge accuracy is geen garantie voor veilige beslissingen.",
      ref="Molnar ch. 3; Caruana et al. (2015)")
    e("M03", ["Goed: de behandeling ontbrak als feature, waardoor een schijnverband ontstond dat gevaarlijk advies oplevert.",
              "Fout: astma beschermt niet; het lage risico kwam door de intensievere behandeling.",
              "Fout: het model leerde wel iets, alleen een verband dat door de behandeling verklaard wordt.",
              "Fout: het model scoorde juist goed op de testset; het probleem zit in het geleerde verband."],
      "Patiënten in het ziekenhuis sterven vaker dan mensen thuis. Dat betekent niet dat het ziekenhuis gevaarlijk is: wie ziek is, gaat erheen. Een model ziet alleen het verband, niet de reden.")

    Q("M04", "L04", "Interpretability (Molnar H3)", "single",
      "In the stakeholder roles of Tomsett et al. (2018), a loan applicant who is rejected by a credit model and wants to contest the decision is a…",
      ["Decision subject, who needs an explanation to have recourse", "Operator, who provides the model's inputs and receives its outputs",
       "Executor, who makes the final decision based on the model's output", "Data subject, whose personal data was used to train the model"], "A",
      "Tomsett et al. onderscheiden zes rollen: creators (bouwen het systeem), operators (geven input en krijgen output), executors (nemen beslissingen met de output, zoals de bankmedewerker), decision subjects (worden door de beslissing geraakt), data subjects (hun data zat in de training) en examiners/auditors (controleren het systeem). "
      "De afgewezen aanvrager is decision subject: hij heeft uitleg nodig voor recourse, oftewel om de beslissing aan te vechten of te weten wat hij moet veranderen.",
      ref="Molnar ch. 3; Tomsett et al. (2018)")
    e("M04", ["Goed: de aanvrager wordt geraakt door de beslissing en heeft uitleg nodig voor recourse.",
              "Fout: een operator bedient het systeem (input geven, output lezen), zoals een medewerker achter de computer.",
              "Fout: de executor is de bankmedewerker die de beslissing neemt, niet de aanvrager.",
              "Fout: data subjects zijn mensen wier data in de trainingsset zat; dat hoeft de aanvrager niet te zijn."],
      "Bij een afgewezen lening: de ontwikkelaar is creator, de baliemedewerker die de score opvraagt operator, de manager die beslist executor, jij als aanvrager decision subject, de klanten in de oude data data subjects, en de toezichthouder auditor.")

    Q("M05", "L04", "Interpretability (Molnar H3)", "multi",
      "Molnar uses Miller (2017) to describe what makes a good, human-friendly explanation. Which of these properties belong to that list? (Select all that apply)",
      ["Contrastive: it explains why this prediction instead of another one", "Selective: it gives one to three main reasons rather than every cause",
       "Social: it is adapted to the audience and their prior knowledge", "It focuses on abnormal causes that were unlikely but happened",
       "Exhaustive: it lists every feature that influenced the prediction", "Model-specific: it can only be produced for linear models"], "ABCD",
      "Mensen willen een uitleg die contrastief is ('waarom A en niet B?'), selectief (een paar hoofdoorzaken), sociaal (afgestemd op wie het hoort) en gericht op abnormale oorzaken (het onverwachte dat het verschil maakte). "
      "Een uitputtende lijst van alle features is juist geen goede menselijke uitleg, en goede uitleg is niet beperkt tot lineaire modellen.",
      ref="Molnar ch. 3; Miller (2017)")
    e("M05", ["Goed: mensen vragen 'waarom dit en niet dat?', dus een goede uitleg is contrastief.",
              "Goed: een goede uitleg kiest een paar hoofdoorzaken in plaats van alles op te sommen.",
              "Goed: uitleg is sociaal en wordt afgestemd op het publiek.",
              "Goed: opvallende, onwaarschijnlijke oorzaken krijgen de voorkeur in een goede uitleg.",
              "Fout: alle features opsommen maakt de uitleg juist onbruikbaar.",
              "Fout: goede uitleg is een eigenschap van de uitleg, niet van een lineair model."],
      "Waarom kwam je te laat? 'Er lag een boom op het spoor' is een goede uitleg: contrastief (anders was je op tijd), selectief (één oorzaak), sociaal (je baas begrijpt het) en abnormaal (dat gebeurt zelden). 'De trein reed, ik stond op, het regende…' is dat niet.")

    Q("M06", "L04", "Interpretability (Molnar H3)", "multi",
      "Which statements about evaluating explanations are correct? (Select all that apply)",
      ["Fidelity: how well the explanation approximates the prediction of the black-box model",
       "Stability: similar instances get similar explanations from the same model",
       "Consistency: different models that predict similarly get similar explanations",
       "Rashomon effect: several models with similar accuracy can rely on different features, so their explanations can differ",
       "Fidelity: how accurate the black-box model is on the test set",
       "Stability: the accuracy of the model stays the same across cross-validation folds"], "ABCD",
      "Fidelity meet hoe trouw de uitleg (bijvoorbeeld een LIME-surrogaat) de black box nabootst, stability of vergelijkbare instanties een vergelijkbare uitleg krijgen, en consistency of verschillende modellen voor dezelfde taak een vergelijkbare uitleg krijgen. "
      "Het Rashomon-effect laat zien waarom consistency lastig is: even goede modellen kunnen op verschillende features steunen. Testaccuracy en stabiliteit over folds zijn eigenschappen van het model, niet van de uitleg.",
      ref="Molnar ch. 3 / evaluation of interpretability")
    e("M06", ["Goed: fidelity is hoe goed de uitleg de voorspelling van het model volgt.",
              "Goed: stability betekent dat kleine verschillen in input geen totaal andere uitleg geven.",
              "Goed: consistency vergelijkt uitleg tussen verschillende modellen voor dezelfde taak.",
              "Goed: het Rashomon-effect: meerdere even goede 'verhalen' over dezelfde data.",
              "Fout: dit is de accuracy van het model, niet de fidelity van de uitleg.",
              "Fout: dit gaat over de stabiliteit van modelprestaties, niet van uitleg."],
      "Vier getuigen van een ongeluk vertellen elk een ander, even geloofwaardig verhaal: dat is het Rashomon-effect. Fidelity is of een getuige klopt met wat er gebeurde, stability of hij morgen hetzelfde vertelt.")

    # ------------------------------------------------------------ Data-to-Viz caveats (L02 link)
    Q("V01", "L01-L02", "Data-to-Viz caveats", "single",
      "Two groups have almost identical boxplots. Group A has 8 observations; group B has 800 observations with two clear peaks. What does the boxplot hide, and what is a better choice?",
      ["The sample size and the shape (two peaks) of the distribution; add jittered points or use a violin plot",
       "Nothing; a boxplot shows the full distribution, including the number of observations",
       "Only the mean; replace the median line by the mean to fix it",
       "Only the outliers; remove them first and the boxplot becomes reliable"], "A",
      "Een boxplot vat elke groep samen in vijf getallen, waardoor je niet ziet hoeveel waarnemingen erachter zitten en of de verdeling meerdere pieken heeft. Data-to-Viz raadt aan om de individuele punten (jitter) toe te voegen of een violin plot te gebruiken. "
      "Het gemiddelde of het weghalen van outliers lost die verborgen vorm en steekproefgrootte niet op.",
      ref="L02 slide 67: data-to-viz.com/caveats")
    e("V01", ["Goed: n en bimodaliteit zijn onzichtbaar in een boxplot; jitter of een violin plot laat ze zien.",
              "Fout: een boxplot toont alleen kwartielen en whiskers, niet de vorm of n.",
              "Fout: het gemiddelde toevoegen laat de twee pieken nog steeds niet zien.",
              "Fout: outliers weghalen verbergt nog meer informatie en lost het echte probleem niet op."],
      "Twee klassen met dezelfde boxplot voor cijfers: in de ene klas haalde iedereen een 6 of 7, in de andere de helft een 3 en de helft een 9. De boxplot ziet er gelijk uit, de klassen totaal niet.")

    Q("V02", "L01-L02", "Data-to-Viz caveats", "single",
      "In a bubble chart, country X has twice the value of country Y. How should X's bubble be drawn so that the chart is not misleading?",
      ["Area twice as large, so the radius is √2 ≈ 1.41 times larger", "Radius twice as large, so the area becomes four times larger",
       "Diameter twice as large, because the diameter is what readers measure", "Volume twice as large, by drawing the bubbles as 3D spheres"], "A",
      "Lezers vergelijken bubbels op hun oppervlakte. Schaal je de straal mee met de waarde, dan groeit de oppervlakte kwadratisch en lijkt een verdubbeling een verviervoudiging. "
      "Daarom schaal je de oppervlakte, wat betekent dat de straal met de wortel van de factor groeit (√2 ≈ 1.41). Diameter is hetzelfde probleem als straal, en 3D maakt het nog erger.",
      ref="L02 slide 53–56; data-to-viz.com/caveats")
    e("V02", ["Goed: oppervlakte ×2 betekent straal ×√2, en dan is de vergelijking eerlijk.",
              "Fout: straal ×2 geeft oppervlakte ×4, dus een overdreven verschil.",
              "Fout: diameter ×2 is hetzelfde als straal ×2 en geeft ook oppervlakte ×4.",
              "Fout: 3D-volume is nog moeilijker te schatten en vergroot de vertekening."],
      "Een pizza van 30 cm is niet 'twee keer zo groot' als een van 15 cm, maar vier keer. Wil je een eerlijke 'dubbele' bubbel, dan wordt de straal maar ongeveer 1,4 keer zo groot.")

    Q("V03", "L01-L02", "Data-to-Viz caveats", "multi",
      "Which of these are visualisation caveats described on data-to-viz.com? (Select all that apply)",
      ["Dual y-axes let you suggest almost any relationship by choosing the two scales",
       "A bar chart with error bars hides the underlying distribution of the data",
       "A spaghetti chart with too many lines is unreadable; highlight one group instead",
       "Radar charts depend strongly on the order of the axes and are hard to compare",
       "A pie chart is the best choice when you compare many similar categories",
       "A truncated y-axis is always fine for bar charts, as long as it is labelled"], "ABCD",
      "Data-to-Viz waarschuwt voor dubbele y-assen (met twee schalen kun je elk gewenst verband suggereren), staafdiagrammen met error bars (verbergen de verdeling; toon de punten), spaghetti-grafieken (te veel lijnen; markeer er één) en radar charts (asvolgorde bepaalt de vorm). "
      "Taartdiagrammen zijn juist slecht voor veel vergelijkbare categorieën, en bij staven moet de as bij nul beginnen.",
      ref="L02 slide 15, 45–47, 67; data-to-viz.com/caveats")
    e("V03", ["Goed: met twee vrij gekozen schalen kun je lijnen elk gewenst verband laten tonen.",
              "Goed: error bars op staven verbergen hoe de data echt verdeeld zijn.",
              "Goed: te veel lijnen maken een spaghetti-grafiek; markeer één groep.",
              "Goed: de volgorde van de assen verandert de hele vorm van een radar chart.",
              "Fout: hoeken zijn slecht te vergelijken, dus taarten zijn ongeschikt voor veel categorieën.",
              "Fout: bij staven is een afgekapte as misleidend, ook als hij gelabeld is."],
      "Met twee y-assen kun je 'ijsverkoop' en 'haaienaanvallen' precies over elkaar leggen, zodat het lijkt alsof ze elkaar veroorzaken. Dat is precies het trucje waar Data-to-Viz voor waarschuwt.")

    Q("V04", "L01-L02", "Data-to-Viz caveats", "single",
      "Stock P rises from €10 to €20 and stock Q from €100 to €200 in the same period. How do the two rises look on a logarithmic y-axis?",
      ["Equally steep, because both are a +100% change and a log scale shows relative change",
       "Q rises ten times as steeply, because its absolute increase is ten times larger",
       "P rises more steeply, because it starts from a lower value",
       "Both lines are flat, because a log scale removes all trends"], "A",
      "Op een logaritmische as is de afstand tussen 10 en 20 gelijk aan die tussen 100 en 200, want log(20) − log(10) = log(200) − log(100) = log(2). Gelijke procentuele veranderingen zien er dus even steil uit. "
      "Op een lineaire as lijkt Q tien keer zo hard te stijgen, wat misleidt als je in procenten wilt vergelijken; dat is waarom Data-to-Viz voor procentuele veranderingen een log-schaal aanraadt.",
      ref="L02 slide 67: data-to-viz.com/caveats")
    e("V04", ["Goed: beide verdubbelen, en een log-schaal toont gelijke verhoudingen als gelijke afstanden.",
              "Fout: dat geldt op een lineaire as; een log-schaal kijkt naar verhoudingen.",
              "Fout: de startwaarde maakt niet uit; beide stijgen met dezelfde factor 2.",
              "Fout: een log-schaal haalt trends niet weg, hij zet ze om naar relatieve verandering."],
      "Je salaris gaat van €1.000 naar €2.000 en dat van een CEO van €100.000 naar €200.000. Op een log-schaal is dat dezelfde sprong: allebei verdubbeld.")

    # ------------------------------------------------------------ confusion matrices in both orientations
    def table(rows, cols, m, corner=""):
        head = f"| {corner} | " + " | ".join(cols) + " |\n|---|" + "---|" * len(cols) + "\n"
        return head + "\n".join(f"| **{r}** | " + " | ".join(str(v) for v in row) + " |" for r, row in zip(rows, m))

    Q("S01", "L04", "Confusion matrix (oriëntatie)", "calc",
      "The L04 slide shows this confusion matrix (rows = Predicted, columns = Actual, as on the slide). What are the precision and recall of Class1?\n\n"
      + table(["Predicted Class1", "Predicted Class2"], ["Actual Class1", "Actual Class2"], [[183, 141], [13, 663]]),
      [O("Precision ≈ 0.565, recall ≈ 0.934", [0.565, 0.934]), O("Precision ≈ 0.934, recall ≈ 0.565", [0.934, 0.565]),
       O("Precision = recall = 0.846", [0.846, 0.846]), O("Precision ≈ 0.565, recall = 0.846", [0.565, 0.846])], "A",
      "Precision kijkt naar alles wat als Class1 werd voorspeld (de rij): 183 van 183 + 141 = 324 is goed, dus 0.565. Recall kijkt naar alle echte Class1-items (de kolom): 183 van 183 + 13 = 196 gevonden, dus 0.934. "
      "Wie de rijen en kolommen verwisselt, draait precision en recall precies om; 0.846 is de accuracy.",
      ref="L04 slide 12",
      hint="Check eerst wat de rijen zijn. Precision = TP / (alles wat als die klasse voorspeld is); recall = TP / (alles wat echt die klasse is).",
      steps="- Rijen = Predicted, kolommen = Actual\n- TP = 183; FP = 141 (voorspeld Class1, echt Class2); FN = 13 (echt Class1, voorspeld Class2)\n"
            "- Precision = 183 / (183 + 141) = 183 / 324 ≈ **0.565**\n- Recall = 183 / (183 + 13) = 183 / 196 ≈ **0.934**\n- (Accuracy = (183 + 663) / 1000 = 0.846)",
      check={"kind": "confusion", "matrix": [[183, 141], [13, 663]], "cls": 0, "metrics": ["precision", "recall"], "orientation": "rows_predicted"})
    e("S01", ["Goed: rij voor precision (183/324), kolom voor recall (183/196).",
              "Fout: dit zijn precision en recall omgedraaid, de klassieke oriëntatiefout.",
              "Fout: 0.846 is de accuracy over beide klassen, geen klassemaat.",
              "Fout: de precision klopt, maar 0.846 is de accuracy, niet de recall."],
      "Precision: 'als het model Class1 roept, hoe vaak klopt dat?' Recall: 'van alle echte Class1, hoeveel vond het model?' Zoek altijd eerst het woord Predicted en het woord Actual bij de assen.")

    Q("S02", "L04", "Confusion matrix (oriëntatie)", "calc",
      "scikit-learn's `confusion_matrix(y_true, y_pred)` puts the TRUE labels on the rows and the PREDICTED labels on the columns. For the matrix below, what is the precision of class A?\n\n"
      + table(["True A", "True B"], ["Predicted A", "Predicted B"], [[50, 10], [30, 110]]),
      [O("0.625", 0.625), O("≈ 0.833", 0.833), O("0.80", 0.80), O("0.50", 0.50)], "A",
      "In de sklearn-oriëntatie is de kolom 'Predicted A' alles wat als A werd voorspeld: 50 goed en 30 fout, dus precision = 50 / 80 = 0.625. "
      "De rij 'True A' geeft de recall: 50 / 60 ≈ 0.833. Dat is precies omgekeerd aan de L03-matrices, waar de rijen de voorspellingen waren; 0.80 is de accuracy.",
      ref="L04 slide 13 (True label on the rows); sklearn",
      hint="Bij sklearn: rij = echte klasse, kolom = voorspelde klasse. Precision zit dus in de kolom.",
      steps="- Rijen = True, kolommen = Predicted\n- TP(A) = 50; FP(A) = 30 (echt B, voorspeld A); FN(A) = 10\n- Precision = 50 / (50 + 30) = **0.625**\n- (Recall = 50 / 60 ≈ 0.833; accuracy = 160 / 200 = 0.80)",
      check={"kind": "confusion", "matrix": [[50, 10], [30, 110]], "cls": 0, "metrics": ["precision"], "orientation": "rows_actual"})
    e("S02", ["Goed: de kolom 'Predicted A' bevat 50 goed en 30 fout, dus 50/80.",
              "Fout: 50/60 is de recall (de rij 'True A'), omdat de rijen hier de echte klasse zijn.",
              "Fout: 0.80 is de accuracy over alle 200 items.",
              "Fout: 0.50 volgt uit geen correcte formule voor deze matrix."],
      "Draai je hoofd een kwartslag: in sklearn staan de echte antwoorden links en de gokken van het model bovenaan. Precision lees je dan van boven naar beneden.")

    Q("S03", "L04", "Confusion matrix (oriëntatie)", "calc",
      "A 3-class confusion matrix from scikit-learn (rows = true label, columns = predicted label). What is the recall of class B?\n\n"
      + table(["True A", "True B", "True C"], ["Predicted A", "Predicted B", "Predicted C"], [[40, 5, 5], [10, 30, 10], [0, 10, 40]]),
      [O("0.60", 0.60), O("≈ 0.667", 0.667), O("≈ 0.733", 0.733), O("0.75", 0.75)], "A",
      "Recall van B = van alle items die echt B zijn (de rij 'True B': 10 + 30 + 10 = 50), hoeveel als B voorspeld zijn: 30 / 50 = 0.60. "
      "De kolom 'Predicted B' (5 + 30 + 10 = 45) geeft de precision, 30 / 45 ≈ 0.667, en 0.733 is de accuracy (110 / 150).",
      ref="L04 slide 13; sklearn",
      hint="Recall = diagonaalcel / som van de rij van de echte klasse (in sklearn-oriëntatie).",
      steps="- TP(B) = 30\n- Rij True B = 10 + 30 + 10 = 50 → recall = 30 / 50 = **0.60**\n- (Kolom Predicted B = 45 → precision ≈ 0.667; accuracy = (40 + 30 + 40) / 150 ≈ 0.733)",
      check={"kind": "confusion", "matrix": [[40, 5, 5], [10, 30, 10], [0, 10, 40]], "cls": 1, "metrics": ["recall"], "orientation": "rows_actual"})
    e("S03", ["Goed: de rij 'True B' telt 50 echte B's, waarvan 30 gevonden.",
              "Fout: 30/45 is de precision (de kolom), want hier staan de echte labels op de rijen.",
              "Fout: 110/150 is de accuracy over alle klassen.",
              "Fout: 0.75 volgt uit geen correcte combinatie van cellen."],
      "Recall is 'hoeveel van de echte B-dossiers heb je teruggevonden?'. In sklearn staan alle echte B-dossiers in één rij, dus tel je die rij op.")

    Q("S04", "L04", "Confusion matrix (oriëntatie)", "calc",
      "A fraud model evaluated with scikit-learn gives the matrix below (rows = true label, columns = predicted label, labels ordered [fraud, legit]). What are the recall and the F1-score of the fraud class?\n\n"
      + table(["True fraud", "True legit"], ["Predicted fraud", "Predicted legit"], [[90, 10], [30, 870]]),
      [O("Recall = 0.90, F1 ≈ 0.818", [0.90, 0.818]), O("Recall = 0.75, F1 ≈ 0.818", [0.75, 0.818]),
       O("Recall = 0.96, F1 ≈ 0.96", [0.96, 0.96]), O("Recall = 0.90, F1 = 0.825", [0.90, 0.825])], "A",
      "In sklearn-oriëntatie is de rij 'True fraud' de basis voor recall: 90 van de 100 echte fraudegevallen gevonden, dus 0.90. Precision staat in de kolom: 90 / (90 + 30) = 0.75. "
      "F1 is het harmonisch gemiddelde: 2 · 0.75 · 0.90 / 1.65 ≈ 0.818, niet het gewone gemiddelde 0.825. Optie B draait recall en precision om, en 0.96 is de accuracy.",
      ref="L03 slide 34; L04 slide 13; sklearn",
      hint="Recall uit de rij van de echte klasse, precision uit de kolom; F1 = 2PR / (P + R).",
      steps="- TP = 90, FN = 10 (rij), FP = 30 (kolom)\n- Recall = 90 / 100 = **0.90**; precision = 90 / 120 = 0.75\n- F1 = 2 · 0.75 · 0.90 / (0.75 + 0.90) = 1.35 / 1.65 ≈ **0.818**",
      check={"kind": "confusion", "matrix": [[90, 10], [30, 870]], "cls": 0, "metrics": ["recall", "f1"], "orientation": "rows_actual"})
    e("S04", ["Goed: recall 90/100 uit de rij, en F1 met precision 0.75 geeft 0.818.",
              "Fout: 0.75 is de precision (kolom); recall en precision zijn omgedraaid.",
              "Fout: 0.96 is de accuracy (960/1000), geen maat voor de fraudeklasse.",
              "Fout: 0.825 is het gewone gemiddelde van 0.75 en 0.90, niet het harmonische."],
      "F1 werkt als een ketting: zo sterk als de zwakste schakel. Met precision 0.75 en recall 0.90 kom je daardoor net onder het gewone gemiddelde uit.")
