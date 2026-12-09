document.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-kat-template]");
  if (!button) return;
  const select = document.getElementById(button.dataset.select);
  const template = JSON.parse(button.dataset.katTemplate)[select.value];
  if (!template) { select.focus(); return; }
  const subject = document.getElementById(button.dataset.subject);
  const body = document.getElementById(button.dataset.body);
  if (!subject.value.trim()) subject.value = template.subject;
  body.setRangeText(template.body, body.selectionStart, body.selectionEnd, "end");
  body.focus();
  body.dispatchEvent(new Event("input", { bubbles: true }));
});
