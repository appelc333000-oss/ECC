(function exposeSessionApi(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.FamilyCareSession = api;
  }
})(typeof globalThis === 'object' ? globalThis : this, () => {
  const allowedCapabilities = new Set([
    'screen-share-preview',
    'guidance',
  ]);

  const createSession = () => ({
    phase: 'idle',
    requestedBy: null,
    capabilities: [],
  });

  const requirePhase = (session, expected, action) => {
    if (session.phase !== expected) {
      throw new Error(`Cannot ${action} while session is ${session.phase}`);
    }
  };

  const transitionSession = (session, action) => {
    switch (action.type) {
      case 'request': {
        requirePhase(session, 'idle', 'request access');
        if (typeof action.requestedBy !== 'string' || !action.requestedBy.trim()) {
          throw new Error('Requester name is required');
        }
        if (
          !Array.isArray(action.capabilities)
          || action.capabilities.length === 0
          || action.capabilities.some((capability) => !allowedCapabilities.has(capability))
        ) {
          throw new Error('Unsupported capability');
        }
        return {
          phase: 'requested',
          requestedBy: action.requestedBy.trim(),
          capabilities: [...new Set(action.capabilities)],
        };
      }
      case 'approve':
        requirePhase(session, 'requested', 'approve access');
        return { ...session, phase: 'active' };
      case 'decline':
        requirePhase(session, 'requested', 'decline access');
        return createSession();
      case 'end':
        requirePhase(session, 'active', 'end session');
        return createSession();
      default:
        throw new Error('Unknown session action');
    }
  };

  return { createSession, transitionSession };
});
