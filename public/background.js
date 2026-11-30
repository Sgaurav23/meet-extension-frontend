const chromeApi = globalThis.chrome;
const CAPTURE_KEY = 'meetCapture';

function getSavedCapture() {
  return new Promise((resolve, reject) => {
    chromeApi.storage.local.get(CAPTURE_KEY, (stored) => {
      const error = chromeApi.runtime.lastError;
      if (error) reject(new Error(error.message));
      else resolve(stored[CAPTURE_KEY]);
    });
  });
}

function persistCapture(capture) {
  return new Promise((resolve, reject) => {
    chromeApi.storage.local.set({ [CAPTURE_KEY]: capture }, () => {
      const error = chromeApi.runtime.lastError;
      if (error) reject(new Error(error.message));
      else resolve(capture);
    });
  });
}

async function ensureOffscreenDocument() {
  if (await chromeApi.offscreen.hasDocument()) return;

  await chromeApi.offscreen.createDocument({
    url: 'offscreen.html',
    reasons: ['USER_MEDIA'],
    justification: 'Keep Google Meet audio recording while the extension popup is closed.',
  });
}

function sendToOffscreen(message) {
  return new Promise((resolve, reject) => {
    chromeApi.runtime.sendMessage({ ...message, target: 'offscreen' }, (response) => {
      const error = chromeApi.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
      } else if (response?.error) {
        reject(new Error(response.error));
      } else {
        resolve(response);
      }
    });
  });
}

chromeApi.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.target === 'background' && request.action === 'save_capture') {
    if (!request.capture || typeof request.capture !== 'object') {
      sendResponse({ error: 'The audio capture state is invalid.' });
      return false;
    }

    persistCapture(request.capture)
      .then((capture) => sendResponse({ capture }))
      .catch((error) => sendResponse({ error: error.message }));
    return true;
  }

  if (request.target || ![
    'start_audio_capture',
    'stop_audio_capture',
    'retry_audio_summary',
  ].includes(request.action)) {
    return false;
  }

  (async () => {
    if (request.action === 'start_audio_capture') {
      const savedCapture = await getSavedCapture();
      const streamId = await new Promise((resolve, reject) => {
        chromeApi.tabCapture.getMediaStreamId({ targetTabId: request.tabId }, (id) => {
          const error = chromeApi.runtime.lastError;
          if (error) reject(new Error(error.message));
          else resolve(id);
        });
      });
      await ensureOffscreenDocument();
      return sendToOffscreen({
        action: 'start_audio_capture',
        streamId,
        savedCapture,
        title: request.title,
        tabId: request.tabId,
        summaryEndpoint: request.summaryEndpoint,
      });
    }

    const savedCapture = request.action === 'retry_audio_summary'
      ? await getSavedCapture()
      : undefined;
    return sendToOffscreen({ action: request.action, savedCapture });
  })()
    .then(sendResponse)
    .catch((error) => sendResponse({ error: error.message }));

  return true;
});
