/** 10 to 15 digits, with spaces, dashes, brackets or a leading plus allowed. */
export const isPhone = (value: string) => /^\+?(?:[\s()-]*[0-9]){10,15}[\s)]*$/.test(value);
