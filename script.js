
(function () {
  const $ = (sel) => document.querySelector(sel);

  const trackingDisplay = $('#trackingNumberDisplay');
  const copyBtn = $('#copyTracking');
  const latestUpdate = $('#latestUpdate');
  const deliveredSub = $('#deliveredSub');
  const deliveredLoc = $('#deliveredLoc');
  const deliveredTime = $('#deliveredTime');

  const anotherInput = $('#anotherTracking');
  const anotherGo = $('#anotherGo');

  function getParam(name) {
    try {
      const url = new URL(window.location.href);
      return url.searchParams.get(name);
    } catch {
      return null;
    }
  }

  function formatDate(date, withTime = true) {
    try {
      return new Intl.DateTimeFormat(undefined, {
        dateStyle: 'long',
        timeStyle: withTime ? 'short' : undefined
      }).format(date);
    } catch {
      return date.toLocaleString();
    }
  }

  function sampleDelivered(number) {
    const delivered = new Date(Date.UTC(2025, 9, 24, 19, 26)); // Oct 24, 2025 12:26 pm PT
    return {
      number,
      latest: 'Your item was picked up at the post office at 12:26 pm on October 24, 2025 in SAN RAFAEL, CA 94915.',
      sub: 'Delivered, Individual Picked Up at Post Office',
      loc: 'SAN RAFAEL, CA 94915',
      ts: delivered
    };
  }

  function render(data) {
    if (trackingDisplay) trackingDisplay.textContent = data.number || '—';
    if (latestUpdate) latestUpdate.textContent = data.latest;
    if (deliveredSub) deliveredSub.textContent = data.sub;
    if (deliveredLoc) deliveredLoc.textContent = data.loc;
    if (deliveredTime) deliveredTime.textContent = `${formatDate(data.ts)}${''}`;
  }

  function prefill() {
    const track = getParam('tLabels') || getParam('tracking');
    const num = track || '9214490240609301091916';
    render(sampleDelivered(num));
  }

  function copyTracking() {
    const text = trackingDisplay?.textContent?.trim();
    if (!text) return;
    navigator.clipboard?.writeText(text).then(() => {
      copyBtn.innerHTML = '<i class="bi bi-clipboard-check"></i> Copied';
      setTimeout(() => (copyBtn.innerHTML = '<i class="bi bi-clipboard"></i> Copy'), 1500);
    }).catch(() => {
      // Fallback
      const tmp = document.createElement('textarea');
      tmp.value = text;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
    });
  }

  function trackAnother() {
    const val = anotherInput?.value?.trim();
    if (!val) return;
    render(sampleDelivered(val));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  
  prefill();
  copyBtn?.addEventListener('click', copyTracking);
  anotherGo?.addEventListener('click', trackAnother);
  anotherInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      trackAnother();
    }
  });
})();
