import { useState } from "react";
import { Btn, Md } from "../components/ui.jsx";
import { QUESTIONS } from "../lib/store.js";
import { riskQuestions } from "../lib/analytics.js";
import { CLUSTER_CONTRAST } from "../lib/contrasts.js";

const SHEET_FORMULAS = [
  "**Precision** TP/(TP+FP) · **Recall** TP/(TP+FN) · **F1** 2PR/(P+R) · **Acc** diag/totaal — check eerst welke as *Predicted* is",
  "**κ** = (Pr(a) − Pr(e))/(1 − Pr(e)), Pr(e) = ja·ja + nee·nee · ≤.20 slight · ≤.40 fair · ≤.60 moderate · ≤.80 substantial",
  "**RR** = 1/rank (gemist = 0) · **MRR** = gemiddelde over álle queries · **success@n** = in top n",
  "**tf** = 1 + log₁₀(count) · **idf** = log₁₀(N/df) · tf-idf = tf·idf",
  "**Scaling** (x − min)/(max − min) · **Standardization** (x − μ)/σ — fit op train",
  "**Neuron** z = w·x + b · ReLU max(z, 0) · σ(z) = 1/(1 + e^−z) · softmax e^zᵢ/Σe^zⱼ",
  "**Petri** enabled = élke input ≥ 1 token · safe = 1-bounded · sound = safe + proper completion + option to complete + geen dode transities",
  "**α** x > y direct · → één kant · ∥ beide · # nooit · places = |Y_L| + 2",
  "**Utts** P(ziek|+) = TP/(TP+FP) via tabel van 100.000 · observationeel ≠ causaal · significant ≠ belangrijk",
];

/** One printable A4 page with only your own risk questions, plus the fixed formulas and contrast rules. */
function WeakPointsSheet({ state }) {
  const risks = riskQuestions(QUESTIONS, state.items, state.examAt).slice(0, 16);
  return (
    <section className="print-sheet mt-8 rounded-[var(--radius-card)] bg-surface p-6 ring-1 ring-line">
      <h2 className="text-[20px] font-semibold tracking-tight">Mijn zwakke punten · BA-tentamen</h2>
      <p className="text-[12px] text-fg-3">Gemaakt {new Date().toLocaleString("nl-NL", { weekday: "long", hour: "2-digit", minute: "2-digit" })} · vragen met R̂(tentamen) &lt; 0,80, ≥ 2× fout of een stellige fout</p>
      {!risks.length ? <p className="mt-3 text-[14px] text-fg-2">Nog geen risicovragen. Oefen eerst een ronde in Leren.</p> : (
        <ol className="sheet-list mt-3 space-y-2 text-[12.5px] leading-snug">
          {risks.map(({ q, p, R }) => {
            const right = q.options.filter((o) => q.correct.includes(o.id)).map((o) => o.text).join(" · ");
            return (
              <li key={q.id}>
                <b>{q.question.split("\n")[0].replace(/\*\*/g, "")}</b>{" "}
                <span className="text-fg-3">({Math.round(R * 100)}%{p.lapseCount ? `, ${p.lapseCount}× fout` : ""}{p.highConfidenceError ? ", stellig fout" : ""})</span>
                <div>→ {right}</div>
                <div className="text-fg-2">{q.explanation.split(/(?<=[.!?])\s/)[0]}</div>
              </li>
            );
          })}
        </ol>
      )}
      <h3 className="mt-4 text-[13px] font-semibold">Formules</h3>
      <ul className="mt-1 space-y-0.5 text-[12px]">{SHEET_FORMULAS.map((f) => <li key={f}><Md text={f} /></li>)}</ul>
      <h3 className="mt-3 text-[13px] font-semibold">Contrastregels</h3>
      <ul className="mt-1 space-y-1 text-[12px]">{Object.values(CLUSTER_CONTRAST).map((c) => <li key={c}><Md text={c} /></li>)}</ul>
    </section>
  );
}

const SECTIONS = [
  ["Confusion matrix (classificatie)", `
| Maat | Formule | Lees af in |
|---|---|---|
| Accuracy | (TP + TN) / totaal | diagonaal |
| Precision | TP / (TP + FP) | **rij** van de voorspelde klasse |
| Recall | TP / (TP + FN) | **kolom** van de echte klasse |
| F1 | 2·P·R / (P + R) | harmonisch gemiddelde |

**Instinkers:** check eerst wat rijen en kolommen zijn (Assigned/Predicted vs Truth/Actual). Bij class imbalance is accuracy misleidend: 'altijd nee' haalt 96% accuracy met recall 0. Multi-class: per klasse rekenen, TP is de diagonaalcel.`],
  ["Ranking", `
- **accuracy@1** = aandeel queries met het juiste antwoord op plek 1
- **success@n** = aandeel queries met het juiste antwoord in de top n
- **RR** = 1 / rank (niet gevonden → 0)
- **MRR** = gemiddelde RR over **alle** queries

**Instinker:** een query zonder treffer telt mee als 0; niet weglaten. Gemiddelde rank ≠ MRR.`],
  ["Cohen's Kappa", `
κ = (Pr(a) − Pr(e)) / (1 − Pr(e))

- Pr(a) = (aantal eens) / totaal
- Pr(e) = P(A1 ja)·P(A2 ja) + P(A1 nee)·P(A2 nee)

| κ | betekenis |
|---|---|
| < 0 | disagreement |
| 0–0.20 | slight |
| 0.21–0.40 | fair |
| 0.41–0.60 | moderate |
| 0.61–0.80 | substantial |
| 0.81–1 | almost perfect |

**Instinker:** Pr(a) is niet kappa; vergeet Pr(e, nee) niet. κ = 0 als overeenstemming = toeval.`],
  ["Regressie-evaluatie", `
- MSE = gemiddelde van (ŷ − y)²; RMSE = √MSE
- MAE = gemiddelde van |ŷ − y|
- R² = deel van de variantie dat het model verklaart

**Instinker:** precision/recall zijn classificatiematen, geen regressiematen.`],
  ["TF-IDF", `
- tf = 1 + log₁₀(count) (0 als count = 0)
- idf = log₁₀(N / df)
- tf-idf = tf · idf

Voorbeeld slides: N = 1,000,000, df = 100 → idf = 4; count 3 → tf = 1.48; tf-idf = 5.91.

**Instinkers:** ruwe count × idf is fout. Term in alle documenten → idf = 0 → tf-idf = 0.`],
  ["Neurale netwerken", `
- Neuron: z = w·x + b
- Sigmoid: σ(z) = 1 / (1 + e^(−z)); σ(0) = 0.5 (beslisgrens logistische regressie)
- ReLU: max(z, 0)
- Softmax: e^(zᵢ) / Σ e^(zⱼ) (kansen tellen op tot 1)
- Training: **cross-entropy loss** + **gradient descent**, gewichten in alle lagen via **backpropagation**
- XOR (slides): h₁ = ReLU(x₁ + x₂), h₂ = ReLU(x₁ + x₂ − 1), y = h₁ − 2h₂. De hidden layer zet [0,1] en [1,0] op hetzelfde punt → lineair scheidbaar.

**Instinkers:** bias vergeten; ReLU niet toepassen; feedforward = géén cycli.`],
  ["kNN & SVM", `
- kNN: meerderheid van de k dichtstbijzijnde buren; **example-based** (geen model, lazy)
- Contiguity hypothesis: klassen vormen aaneengesloten gebieden; nabij = vergelijkbaar (kNN, SVM)
- SVM: **maximum margin**; hyperplane in n dimensies is **n − 1**-dimensionaal
- Kernel trick: extra dimensie, bijv. z = x² + y²; grens z = k ⇔ cirkel x² + y² = k`],
  ["Normalisatie & dimensiereductie", `
- Scaling (min-max): (x − min) / (max − min) → [0, 1]
- Standardization (z-score): (x − μ) / σ → gemiddelde 0, sd 1
- Fit op de **trainset**, toepassen op de testset (anders data leakage)

| Methode | Labels? | Doel |
|---|---|---|
| PCA | nee | max. variantie, orthogonale assen |
| LDA | **ja** | max. scheiding van klassen |
| t-SNE / UMAP | nee | buren dicht bij elkaar, visualisatie (UMAP schaalt beter) |
| Autoencoder | nee | compressie via bottleneck |
| Chi², mutual information | ja | **selectie** van bestaande features |`],
  ["Tijdreeksen & beelden", `
- Sliding window: aantal vensters = ⌊(n − w) / s⌋ + 1; features per venster (mean, min, max…)
- **SAX** = 1) PAA (gemiddelde per segment) → 2) gemiddelde → letter via breakpoints
- Shapelets: korte, typerende subsequences. RNN/LSTM: hidden state als geheugen.
- CNN: kernels schuiven over pixels (geleerd); max pooling = max per blok
- Augmentatie: flip, tilt, crop, hue/contrast (alleen trainset). Adversarial / one-pixel attack: test robuustheid.`],
  ["Missing data", `
| Type | Ontbreken hangt af van | Voorbeeld |
|---|---|---|
| MCAR | niets (puur toeval) | muntworp, stroomstoring |
| MAR | andere **gemeten** variabele | mannen/vrouwen antwoorden anders |
| MNAR | de ontbrekende **waarde zelf** | hoge inkomens zwijgen; bijwerkingen |

Patronen: univariate · monotone (drop-out) · arbitrary.
Imputatie: CCA (simpel, veel verlies) · mean/median/mode (bias, minder variantie) · MIV (houdt 'was missend' vast, extra features) · regressie-imputatie (kNN/RF op andere features).`],
  ["Petri nets", `
- Place = passief (cirkel) · transitie = actief (rechthoek) · arc = causale relatie · token = object/toestand
- **Enabled**: élke input-place ≥ 1 token. **Firing**: −1 uit elke input, +1 in elke output
- **k-bounded**: nooit > k tokens in een place; **safe** = 1-bounded
- **Deadlock-free**: in élke bereikbare marking is iets enabled (eindmarking [o] telt mee!)
- **Live** (transitie t): vanuit elke bereikbare marking kan t ooit weer enabled worden
- **WF-net**: één bron i (geen inputs), één eind o (geen outputs)
- **Sound**: safe + proper completion + option to complete + geen dode transities
- AND-split = transitie met meerdere output-places · XOR-split = place met meerdere uitgaande arcs`],
  ["α-algoritme", `
- **x > y**: y volgt ergens direct op x
- **x → y**: x > y en niet y > x
- **x ∥ y**: x > y en y > x
- **x # y**: geen van beide

Stappen: T_L (alle activiteiten) · T_I (eerste) · T_O (laatste) · X_L = pairs (A, B) met a → b voor alle a, b en binnen A en binnen B alles # · Y_L = maximale pairs · places = |Y_L| + 2 (iL, oL).

**Instinker:** parallelle activiteiten (∥) mogen nooit samen in één set.`],
  ["Process mining", `
- Typen: **discovery**, **conformance checking**, **enhancement**
- Play-In (log → model) · Play-Out (model → gedrag) · Replay (log op model)
- Kwaliteit: **fitness** (log afspeelbaar) · **precision** (geen onzin-gedrag, tegen underfitting) · **generalization** (tegen overfitting) · **simplicity**
- Flower model: fitness 1, precision slecht. Alle traces apart: precies maar overfit.
- Noise = rare foute registraties · incompleteness = te weinig traces
- Event log: case → events (geordend, attributen). XES = IEEE-standaard. Dotted chart: tijd × cases, kleur = activiteit.
- BPMN: × = exclusive (XOR) · + = parallel (AND) · afgeronde rechthoek = activiteit`],
  ["XAI & ethiek", `
| Methode | Lokaal/globaal | Model |
|---|---|---|
| LIME | lokaal | agnostisch (lokaal lineair surrogaat) |
| SHAP | lokaal + globaal | agnostisch (Shapley, additief: base + Σ) |
| RF feature importance | globaal | intrinsiek |
| Grad-CAM / saliency | lokaal | specifiek (neurale netten) |

**FACT** = Fairness · Accuracy · Confidentiality · Transparency. GDPR = privacy (2018). EU AI Act = uitlegbaarheid verplicht bij hoog risico.
ML-valkuilen: zwakke baseline · tunen op de testset. SMOTE = synthetische minderheidspunten.`],
  ["Papers", `
**Utts – 7 valkuilen**
1. Observationeel ≠ causaal (confounders); alleen gerandomiseerd experiment
2. Statistisch significant ≠ praktisch belangrijk (grote n)
3. Geen significant effect ≠ geen effect (lage power, kleine n)
4. Survey bias: formulering en volgorde van vragen
5. Toevalligheden zijn niet zeldzaam (n · p is groot)
6. Confusion of the inverse: P(A|B) ≠ P(B|A) → maak een tabel van 10,000
7. Gemiddeld ≠ normaal (natuurlijke variatie)

**Jordan & Mitchell**: supervised (labels) · unsupervised (geen labels) · reinforcement (alleen beloning) · semi-supervised (gelabeld + ongelabeld) · active learning (model kiest wat gelabeld wordt) · causal modeling · differential privacy · PAC learning · recommenders (collaborative filtering).`],
  ["Visualisatie-valkuilen", `
- Afgekapte y-as bij staven · 2D-iconen (oppervlakte ×4 bij ×2) · 3D-taarten · regenboogkleuren
- Choropleth: oppervlakte ≠ aantal mensen (cartogram/graduated symbols als alternatief)
- Totaal als extra staaf · balken zonder as of getallen
- Anscombe's quartet: zelfde statistieken, ander plaatje · Simpson's paradox: trend draait om bij samenvoegen
- Keuze: verdeling → histogram/boxplot/violin · flow → Sankey/chord · deel-van-geheel → treemap · geo → choropleth
- KPI = SMART: Specific, Measurable, **Acceptable**, Realistic, Time-sensitive`],
];

export default function Formulas({ state }) {
  const [sheet, setSheet] = useState(false);
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-10">
        <h1 className="text-[34px] font-semibold tracking-tight">Formules & spiekbriefje</h1>
        <p className="mt-2 text-[15px] text-fg-2">Alle formules en de bekendste instinkers op één pagina. Printen kan met Ctrl + P.</p>
        <div className="mt-4 flex flex-wrap gap-2 print:hidden">
          <Btn onClick={() => setSheet(true)}>Mijn zwakke punten (printbaar A4)</Btn>
          {sheet && <Btn variant="secondary" onClick={() => setTimeout(() => window.print(), 50)}>Afdrukken</Btn>}
          {sheet && <Btn variant="subtle" onClick={() => setSheet(false)}>Sluiten</Btn>}
        </div>
        {sheet && <WeakPointsSheet state={state} />}
        <div className="mt-8 columns-1 gap-5 lg:columns-2 print:columns-2">
          {SECTIONS.map(([title, md]) => (
            <section key={title} className="mb-5 break-inside-avoid rounded-[var(--radius-card)] bg-surface p-5 ring-1 ring-line">
              <h2 className="mb-2 text-[17px] font-semibold tracking-tight">{title}</h2>
              <Md text={md.trim()} className="text-[14px] [&_li]:my-1 [&_table]:my-2" />
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
