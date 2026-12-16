// Contrast rules for high-interference concept clusters (report §2.3 / §4.2). Shown with
// leech questions and on the printable weak-points sheet.
export const CLUSTER_CONTRAST = {
  missing: "**MCAR** = ontbreken hangt nergens van af (muntworp). **MAR** = hangt af van een ándere, gemeten variabele. **MNAR** = hangt af van de ontbrekende waarde zelf. **CCA** gooit rijen weg · **mean** verlaagt de variantie · **MIV** voegt een vlag-feature toe · **regressie-imputatie** voorspelt uit de andere features.",
  metrics: "**Precision** = TP / alles wat als die klasse *voorspeld* is. **Recall** = TP / alles wat *echt* die klasse is. Kijk eerst welke as Predicted is: L03/L04-slides = voorspeld op de rijen, sklearn = echt op de rijen. **Accuracy** = diagonaal / totaal · **F1** = harmonisch gemiddelde · **MRR** telt een gemiste query als 0.",
  dimred: "**PCA** = maximale variantie, zonder labels. **LDA** = maximale klassenscheiding, mét labels. **t-SNE/UMAP** = buren dicht bij elkaar voor visualisatie (UMAP schaalt beter). **NMF** = niet-negatieve componenten. **Selectie** (MI, chi²) houdt bestaande features over.",
  xai: "**LIME** = lokaal, model-agnostisch, lineair surrogaat via verstoorde voorbeelden. **SHAP** = Shapley-waarden, additief (base + Σ), lokaal én globaal. **MDI / feature importance** = globaal, model-intrinsiek (bomen). **Grad-CAM** = lokaal, gradiënten van het CNN zelf.",
  pm: "**Fitness** = de log is afspeelbaar. **Precision** = geen gedrag dat niets met de log te maken heeft (flower model faalt hier). **Generalization** = niet overfitten op de geziene traces. **Simplicity** = zo klein mogelijk. **Discovery** log→model · **Conformance** model↔log · **Enhancement** model verrijken.",
};

export const GROUP_CONTRAST = {
  "petri-nets": "**Enabled** = élke input-place ≥ 1 token. **Vuren** = −1 uit elke input, +1 in elke output. Transitie = actief, place = passief, arc = causale relatie.",
  "petri-net-eigenschappen": "**Safe** = nooit > 1 token in een place. **Deadlock-free** = in élke marking iets enabled (ook de eindmarking!). **Live** = een transitie kan altijd wéér enabled worden. **Sound** = safe + proper completion + option to complete + geen dode transities.",
  "cohens-kappa": "κ = (Pr(a) − Pr(e)) / (1 − Pr(e)). Pr(e) = P(ja)·P(ja) + P(nee)·P(nee). κ = 0: zo goed als toeval · κ < 0: slechter dan toeval.",
  "tf-idf": "tf = 1 + log₁₀(count) · idf = log₁₀(N/df) · tf-idf = tf · idf. Term in alle documenten → idf = 0.",
  "alpha-algoritme": "x > y: y volgt direct op x. x → y: alleen die kant op. x ∥ y: beide kanten. x # y: nooit naast elkaar. Parallelle activiteiten mogen nooit samen in één set van Y_L.",
  "interpretability-molnar-h3": "Molnar: **improve** (incl. control) · **justify** · **discover**. Clever Hans = shortcut die de testscore niet verraadt. Decision subject → recourse.",
};

export function contrastFor(q) {
  return GROUP_CONTRAST[q.conceptGroup] ?? (q.cluster ? CLUSTER_CONTRAST[q.cluster] : null);
}
