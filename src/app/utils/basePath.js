// next/image does not add basePath to plain string paths, so files in
// /public must be referenced with it. Keep in sync with next.config.js.
export const BASE_PATH = "/Portfolio";

export const asset = (path) => `${BASE_PATH}${path}`;
