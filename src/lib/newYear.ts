/** True only on 1 January 2027, by the visitor's own clock. */
export const isNewYear2027 = (now: Date) => now.getFullYear() === 2027 && now.getMonth() === 0 && now.getDate() === 1
