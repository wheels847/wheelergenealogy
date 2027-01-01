---
title: "Contact"
description: "Corrections, record leads, and family connections are welcome."
---

If you have corrections, family photos, documents, or record leads, I’d love to hear from you.

## Email
**Bill Wheeler**  
📧 **[bill@wheelergenealogy.com](mailto:bill@wheelergenealogy.com)**

## Elsewhere
- X: https://x.com/wheels847
- LinkedIn: https://www.linkedin.com/in/wheels/


## What to include (so I can help fast)
- Names involved (include maiden names if known)
- Dates/places (even approximate)
- Links or source citations (Ancestry, FamilySearch, newspapers, etc.)
- Photos/scans (a phone snapshot is fine)

## About me
I’m Bill Wheeler. By day, I work as a **Senior Cloud Architect** (Azure infrastructure, automation, and security). Outside of work, I’m deeply involved in genealogical and lineage-society research and service.

### Sons of the American Revolution (SAR)
I’m active in the **Sons of the American Revolution**, where I support lineage documentation and genealogical standards, and I serve in leadership roles—including as **Illinois State President**.

### McHenry County Illinois Genealogical Society (MCIGS)
I’m also active with the **McHenry County Illinois Genealogical Society (MCIGS)**, helping preserve local history and expand member access to records and indexes.

## Mailing list

Receive occasional notes about new stories, newly analyzed records, and genealogy discoveries. Your email will be stored separately from my general correspondence and used only for this mailing list.

<div class="mailing-list-card">
  <form id="mailing-list-form">
    <label for="mailing-list-email">Email address</label>
    <div class="mailing-list-controls">
      <input id="mailing-list-email" name="email" type="email" autocomplete="email" required maxlength="254" placeholder="you@example.com">
      <button type="submit">Join the mailing list</button>
    </div>
    <label class="mailing-list-consent">
      <input name="consent" type="checkbox" required>
      I agree to receive email updates from Wheeler Genealogy.
    </label>
    <input class="mailing-list-honeypot" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p id="mailing-list-status" class="mailing-list-status" role="status" aria-live="polite"></p>
  </form>
</div>

<script>
(function () {
  const form = document.getElementById('mailing-list-form');
  const status = document.getElementById('mailing-list-status');
  if (!form || !status) return;

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const data = new FormData(form);

    button.disabled = true;
    status.textContent = 'Joining…';

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.get('email'),
          consent: data.get('consent') === 'on',
          website: data.get('website')
        })
      });
      const result = await response.json().catch(function () { return {}; });

      if (!response.ok) {
        throw new Error(result.error || 'Signup could not be completed.');
      }

      form.reset();
      status.textContent = 'You’re on the mailing list. Thank you.';
    } catch (error) {
      status.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });
})();
</script>

## Notes
- I’m happy to credit contributors if you want to be acknowledged.
- If you prefer privacy, tell me what you’re comfortable sharing publicly.


