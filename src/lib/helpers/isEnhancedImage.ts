import type { Picture } from '../types/imagetools.js';

import type { ImageSource } from '../types/configs.js';

/** True when an `ImageSource` came from a `?enhanced` import and can feed `<enhanced:img>`. */
export function isEnhancedImage(image: ImageSource | undefined): image is Picture {
  return (
    typeof image === "object" &&
    image !== null &&
    "sources" in image &&
    image.sources !== undefined
  );
}
