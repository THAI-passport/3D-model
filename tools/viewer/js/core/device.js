// core/device.js - what kind of screen this is. The phone query is the same one css/viewer.css uses for its phone layout.
import { EXTENSIONS } from '../../../buildpack/formats.mjs';
const mq = (q) => typeof matchMedia === 'function' && matchMedia(q).matches;
export const isPhone = () => mq('(max-width: 700px), (max-height: 480px)');
export const isTouch = () => mq('(pointer: coarse)');
/** the file picker's filter. Phones get none: their pickers know few file types and grey out .3mf (the reader checks the bytes anyway) */
export const fileFilter = () => (isTouch() ? null : EXTENSIONS.map((x) => '.' + x).join() + ',application/zip,model/3mf,model/stl,model/step,model/gltf-binary,model/obj');
