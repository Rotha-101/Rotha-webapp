// The single cache tag on everything the public site reads from the CMS.
// One tag, not one per entity: the site is one page, so any edit re-renders
// all of it anyway, and a single tag cannot be forgotten in a new mutation.
export const CMS_TAG = "cms";
