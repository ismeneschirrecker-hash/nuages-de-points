/* ===========================================================================
   STUDY SETTINGS — the only file you need to edit.

   Small on purpose: GitHub's web editor refuses files over about 1 MB, and
   index.html is 3.8 MB. This one you can edit straight in the browser
   (open it in the repo, click the pencil, change, Commit changes).

   PILOT MODE (both null, as shipped)
     You pick a version, nothing is saved, and your accuracy is reported at
     the end. Use this for testing and for showing your supervisor.

   LIVE MODE (both filled in)
     Versions are assigned round-robin, data goes to OSF, and participants are
     returned to Prolific at the end.
   =========================================================================== */
window.STUDY_CONFIG = {

  // 1. DataPipe experiment ID. https://pipe.jspsych.org
  //    Needs an OSF account, a PUBLIC component, and an OSF token.
  //    Set "Number of conditions" to 4 — that assigns your four versions
  //    evenly. Random assignment across 4 cells at n=154 comes out uneven.
  DATAPIPE_ID: null,              // e.g. "a1B2c3D4e5F6"

  // 2. Prolific completion URL, from your Prolific study page
  //    ("I'll redirect them using a URL").
  PROLIFIC_COMPLETION_URL: null,  // e.g. "https://app.prolific.com/submissions/complete?cc=ABCD1234"

  // Timings, in milliseconds. Change only with a reason.
  FIX_MS:   600,
  ARRAY_MS: 2000,
};
