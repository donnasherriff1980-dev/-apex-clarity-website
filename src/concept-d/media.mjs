// Replaceable media slots for the Concept D home page. Nothing here is shown until a FINAL,
// approved asset is listed. Temporary or draft assets must not be listed.
//
// Lucy's voice: when Lucy's permanent voice is approved, put one MP3 per line in
// public/concept-d/voice/<key>.mp3 and list it here as  key: 'the exact line Lucy types'.
// "Hear Lucy" appears in the top bar automatically once at least one line is listed.
// Lines Lucy types are the data-say text on each screen (tags removed), her greeting,
// the role lines and the tour lines in runtime.mjs.
export const VOICE_BASE = '/concept-d/voice/';
export const VOICE = {
  // hello: "Good morning. I'm Lucy. ...",
};

// The Kenvio film on "Watch & see". Leave src null until the final cut is approved.
export const FILM = { src: null, poster: null };

// Platform demonstration recordings on "Watch & see", shown in this order once src is set.
// needs: release flags the recording depends on (see features.mjs), e.g. 'r14' or 'dashboard'.
export const RECORDINGS = [
  { title: "Lucy's Brief", src: null, poster: null },
  { title: 'Health & safety controls', src: null, poster: null },
  { title: 'Commercial', src: null, poster: null },
  { title: 'Win work: pipeline to quote', src: null, poster: null, needs: 'r14' },
  { title: 'Control Room', src: null, poster: null, needs: 'dashboard' },
  { title: 'Connected Timeline', src: null, poster: null, needs: 'dashboard' },
];
