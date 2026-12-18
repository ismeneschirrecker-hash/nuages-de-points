/* ===========================================================================
   STUDY SETTINGS — the only file you need to edit.

   Small on purpose: GitHub's web editor refuses files over about 1 MB, and
   index.html is 2.5 MB. This one you can edit straight in the browser
   (open it in the repo, click the pencil, change, Commit changes).

   PILOT MODE (PROLIFIC_COMPLETION_URL null)
     Data is still saved to DataPipe, but you are not redirected to Prolific
     at the end — your accuracy is reported on screen instead. Use this for
     testing and for showing your supervisor.

   LIVE MODE (both filled in)
     Versions are assigned in rotation by DataPipe, data goes to your Google
     Drive, and participants are returned to Prolific at the end.
   =========================================================================== */
window.STUDY_CONFIG = {

  // 1. DataPipe experiment ID. https://pipe.jspsych.org
  //    Storage is Google Drive; "How many conditions?" is set to 4, which
  //    assigns the four versions in rotation (1, 2, 3, 4, 1, 2, ...).
  //    Random assignment across 4 cells at n = 154 comes out uneven.
  DATAPIPE_ID: "ADuxywM2qZ45",

  // 2. Prolific completion URL, from your Prolific study page
  //    ("I'll redirect them using a URL"). Leave null until the study exists:
  //    with it null you stay on the summary screen at the end, which is what
  //    you want while piloting.
  PROLIFIC_COMPLETION_URL: null,

  // 3. Prolific completion code. Shown on the final screen so a participant
  //    always has a code even if the redirect fails. A ?cc= in the URL
  //    overrides this; with it set here, the URL does not need one.
  PROLIFIC_COMPLETION_CODE: "CV5VHPU3",

  // Timings, in milliseconds. Change only with a reason.
  FIX_MS:   600,
  ARRAY_MS: 2000,
};
