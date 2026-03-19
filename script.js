const samplePreset = {
  service: "Homepage rewrite plus 14-day conversion sprint",
  client: "Workflow SaaS with a self-serve trial",
  problem:
    "Traffic was growing, but homepage clarity and trial-to-demo conversion were underperforming.",
  changes: "Reworked the hero, tightened the signup path, and simplified conversion messaging",
  outcome: "Trial-to-demo conversion increased by 18%",
  timeframe: "within 5 weeks",
  metricOne: "+18% trial-to-demo conversion",
  metricTwo: "Sharper homepage promise above the fold",
  quote:
    "The rewrite made the value prop instantly clearer and improved the quality of demo requests.",
  speaker: "Growth lead",
  tone: "clear"
};

const toneMap = {
  clear: {
    angle: "Show the shift from messy starting point to tangible outcome.",
    opener: "The proof should be easy to scan and hard to dismiss"
  },
  sharp: {
    angle: "Lead with the strongest result and compress the story around it.",
    opener: "The proof asset should make the win feel commercial"
  },
  credible: {
    angle: "Keep the case grounded in specifics so it reads like evidence, not hype.",
    opener: "The best proof is concrete and restrained"
  },
  sales: {
    angle: "Write the case so it can be reused directly in pitches and proposals.",
    opener: "This should work like proof-driven sales copy"
  }
};

const form = document.getElementById("caseForm");
const sampleButton = document.getElementById("sampleButton");
const resetButton = document.getElementById("resetButton");
const copyButton = document.getElementById("copyButton");
const walletButton = document.getElementById("walletButton");
const walletAddress = document.getElementById("walletAddress");

const angle = document.getElementById("angle");
const headline = document.getElementById("headline");
const beforeAfter = document.getElementById("beforeAfter");
const metricStrip = document.getElementById("metricStrip");
const testimonialCard = document.getElementById("testimonialCard");
const websiteBlock = document.getElementById("websiteBlock");
const outboundSnippet = document.getElementById("outboundSnippet");

function clean(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function setMuted(element, text) {
  element.textContent = text;
  element.classList.add("muted");
}

function setActive(element, text) {
  element.textContent = text;
  element.classList.remove("muted");
}

function getValues() {
  const data = new FormData(form);
  return {
    service: clean(data.get("service")),
    client: clean(data.get("client")),
    problem: clean(data.get("problem")),
    changes: clean(data.get("changes")),
    outcome: clean(data.get("outcome")),
    timeframe: clean(data.get("timeframe")),
    metricOne: clean(data.get("metricOne")),
    metricTwo: clean(data.get("metricTwo")),
    quote: clean(data.get("quote")),
    speaker: clean(data.get("speaker")),
    tone: clean(data.get("tone"))
  };
}

function buildHeadline(data) {
  return `How ${data.service.toLowerCase()} helped a ${data.client.toLowerCase()} achieve ${data.outcome.toLowerCase()} ${data.timeframe.toLowerCase()}.`;
}

function buildBeforeAfter(data) {
  const lines = [
    `Before`,
    `${data.problem}.`,
    ``,
    `What changed`,
    `${data.changes}.`,
    ``,
    `After`,
    `${data.outcome} ${data.timeframe}.`
  ];

  return lines.join("\n");
}

function buildMetricStrip(data) {
  return `${data.metricOne} | ${data.metricTwo}`;
}

function buildTestimonialCard(data) {
  return `"${data.quote}" - ${data.speaker}`;
}

function buildWebsiteBlock(data, tone) {
  const lines = [
    `${tone.opener}.`,
    ``,
    `${data.client} came in with this problem: ${data.problem.toLowerCase()}.`,
    ``,
    `We changed ${data.changes.toLowerCase()}.`,
    ``,
    `Result: ${data.outcome} ${data.timeframe}.`,
    `Supporting proof: ${data.metricOne}; ${data.metricTwo}.`
  ];

  return lines.join("\n");
}

function buildOutboundSnippet(data) {
  return `Recent proof: I helped a ${data.client.toLowerCase()} go from ${data.problem.toLowerCase()} to ${data.outcome.toLowerCase()} ${data.timeframe.toLowerCase()}.`;
}

function render() {
  const data = getValues();
  const tone = toneMap[data.tone];

  setActive(angle, tone.angle);
  setActive(headline, buildHeadline(data));
  setActive(beforeAfter, buildBeforeAfter(data));
  setActive(metricStrip, buildMetricStrip(data));
  setActive(testimonialCard, buildTestimonialCard(data));
  setActive(websiteBlock, buildWebsiteBlock(data, tone));
  setActive(outboundSnippet, buildOutboundSnippet(data));
}

function resetOutput() {
  setMuted(angle, "A sharper case-study angle will appear here.");
  setMuted(headline, "Your case headline will appear here.");
  setMuted(beforeAfter, "The before-and-after block will appear here.");
  setMuted(metricStrip, "A metric strip will appear here.");
  setMuted(testimonialCard, "A testimonial card will appear here.");
  setMuted(websiteBlock, "A website proof block will appear here.");
  setMuted(outboundSnippet, "A short proof snippet will appear here.");
}

function fillSample() {
  Object.entries(samplePreset).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);
    if (field) {
      field.value = value;
    }
  });

  render();
}

async function copyText(value, button, idleLabel, successLabel) {
  try {
    await navigator.clipboard.writeText(value);
    button.textContent = successLabel;
  } catch (error) {
    button.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    button.textContent = idleLabel;
  }, 1400);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});

resetButton.addEventListener("click", () => {
  window.setTimeout(resetOutput, 0);
});

sampleButton.addEventListener("click", fillSample);

copyButton.addEventListener("click", () => {
  const payload = [
    "CaseProof Lab",
    "",
    `Proof angle: ${angle.textContent}`,
    "",
    `Case headline: ${headline.textContent}`,
    "",
    "Before / after block:",
    beforeAfter.textContent,
    "",
    `Metric strip: ${metricStrip.textContent}`,
    "",
    `Testimonial card: ${testimonialCard.textContent}`,
    "",
    "Website proof block:",
    websiteBlock.textContent,
    "",
    `Outbound proof snippet: ${outboundSnippet.textContent}`
  ].join("\n");

  copyText(payload, copyButton, "Copy all", "Copied");
});

walletButton.addEventListener("click", () => {
  copyText(walletAddress.textContent.trim(), walletButton, "Copy wallet", "Copied");
});

fillSample();
