// Cream (#F2E7D3) placeholder shown while product photos load, so the layout never jumps.
export const BLUR_PLACEHOLDER =
  "data:image/svg+xml;base64," +
  Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8" fill="#F2E7D3"/></svg>',
  ).toString("base64");
