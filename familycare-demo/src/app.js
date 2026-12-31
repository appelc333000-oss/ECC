(() => {
  const { createSession, transitionSession } = window.FamilyCareSession;
  const capabilityLabels = {
    'screen-share-preview': 'Bildschirmfreigabe (Demo-Vorschau)',
    guidance: 'Schritt-für-Schritt-Hinweise',
  };
  const elements = {
    form: document.querySelector('#request-form'),
    status: document.querySelector('#session-status'),
    targetActions: document.querySelector('#target-actions'),
    requestSummary: document.querySelector('#request-summary'),
    activePanel: document.querySelector('#active-panel'),
    consentBadge: document.querySelector('#consent-badge'),
  };
  let session = createSession();

  const showError = (error) => {
    elements.status.textContent = error.message;
    elements.status.dataset.kind = 'error';
  };

  const updateView = () => {
    const isRequested = session.phase === 'requested';
    const isActive = session.phase === 'active';
    elements.targetActions.hidden = !isRequested;
    elements.activePanel.hidden = !isActive;
    elements.consentBadge.textContent = isActive ? 'Freigegeben' : 'Zustimmung erforderlich';
    elements.consentBadge.classList.toggle('is-active', isActive);

    if (isRequested) {
      const requestedItems = session.capabilities
        .map((capability) => capabilityLabels[capability])
        .join(' · ');
      elements.requestSummary.textContent =
        `${session.requestedBy} fragt an: ${requestedItems}`;
      elements.status.textContent =
        'Warte auf die Bestätigung am Familiengerät. Es wurde noch keine Sitzung gestartet.';
      elements.status.dataset.kind = 'pending';
    }

    if (isActive) {
      elements.status.textContent =
        'Demo-Sitzung aktiv. Es werden keine Geräteinhalte übertragen oder verändert.';
      elements.status.dataset.kind = 'active';
    }

    if (session.phase === 'idle') {
      elements.status.textContent =
        'Keine Sitzung aktiv. Jede Anfrage benötigt eine Bestätigung am Familiengerät.';
      elements.status.dataset.kind = 'idle';
    }
  };

  elements.form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(elements.form);
    const capabilities = formData.getAll('capability');
    try {
      session = transitionSession(session, {
        type: 'request',
        requestedBy: formData.get('requester'),
        capabilities,
      });
      updateView();
    } catch (error) {
      showError(error);
    }
  });

  document.querySelector('#approve-request').addEventListener('click', () => {
    try {
      session = transitionSession(session, { type: 'approve' });
      updateView();
    } catch (error) {
      showError(error);
    }
  });

  document.querySelector('#decline-request').addEventListener('click', () => {
    try {
      session = transitionSession(session, { type: 'decline' });
      updateView();
    } catch (error) {
      showError(error);
    }
  });

  document.querySelector('#end-session').addEventListener('click', () => {
    try {
      session = transitionSession(session, { type: 'end' });
      updateView();
    } catch (error) {
      showError(error);
    }
  });

  updateView();
})();
