/**
 * General course-delivery constants.
 *
 * `types/content.ts` derives `DeliveryMode` from these keys, so this file stays
 * in the shared constants package. Course-specific strings (RTO disclaimer,
 * accreditations) live in `content/lms/accreditation.ts`.
 */
export const deliveryModes = {
  online: {
    description: "Online: training conducted online from any location",
  },
  faceToFace: {
    description: "Face-to-Face: training conducted in person at a specific location",
  },
  hybrid: {
    description: "Hybrid: a combination of online and face-to-face training",
  },
  workplace: {
    description:
      "Workplace: courses conducted in the workplace benefit from contextualised scenarios",
  },
} as const;

export type DeliveryMode = keyof typeof deliveryModes;
