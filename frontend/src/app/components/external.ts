// Links that leave the site open in a new tab. noopener keeps the new page from
// controlling this one; noreferrer also withholds the referrer.
export const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;
