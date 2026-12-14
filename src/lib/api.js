async function post(url, body) {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json();
  if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`);
  return j;
}

export const grade = (item, answer) =>
  post("/api/grade", {
    question: item.question,
    short_answer: item.short_answer,
    model_answer: item.model_answer,
    keywords: item.keywords,
    red_text: item.red,
    answer,
  });

export const explain = (item, message, history) =>
  post("/api/explain", { question: item.question, short_answer: item.short_answer, model_answer: item.model_answer, keywords: item.keywords, message, history });
