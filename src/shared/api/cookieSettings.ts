const tenMinutes = 60 * 10;
const month = 60 * 60 * 24 * 30;

export const cookieSettings = { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: month } as const;
export const tokenSettings = { ...cookieSettings, maxAge: tenMinutes };
