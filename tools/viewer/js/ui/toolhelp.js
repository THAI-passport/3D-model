// ui/toolhelp.js - one plain sentence for every tool, by id: shown under the name in the tooltip, in the widened rail, and in the phone's
// Tools panel after "What do these do?". A tool without one fails test/frontend.test.mjs.
export const TOOL_HELP = {
  auto: 'Moves the camera to each step for you. Turning the model yourself switches it off.',
  fit: 'Brings the whole model back into view.',
  views: 'Look straight from the front, back, top or a side.',
  vis: 'Hide parts, or make them see-through, to reach what is behind.',
  xray: 'Makes the parts see-through so you can look inside.',
  ghost: 'Shows the parts of the next step as faint shapes.',
  edges: 'Draws a line along the sharp edges.',
  explode: 'Pulls the parts away from each other.',
  section: 'Cuts the model open. Move the cut, type its place, or keep the other half.',
  measure: 'Distances, the size across any shape, and areas.',
  check: 'Marks steep overhangs, thin walls and gaps before you print.',
  shot: 'Saves what you see now as an image.',
  link: 'Copies a link to this view. A file of your own is not in it, only on this device.',
  printer: 'Pick your printer to see whether the model fits it.',
  about: 'What was read from the file, and any warnings.',
  files: 'Files you opened before, kept in this browser.',
  help: 'Gestures and shortcuts for the viewer.',
  top: 'Look straight down on the print plate.',
  iso: 'Look at the print plate from a corner.',
};
