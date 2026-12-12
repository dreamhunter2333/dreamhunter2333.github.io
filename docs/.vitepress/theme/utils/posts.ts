export const homePostLimit = 6

export function postDate(value: string | Date) {
  return value instanceof Date ? value.toISOString().slice(0, 19).replace('T', ' ') : value
}

export function comparePosts(aDate: string | Date, aPath: string, bDate: string | Date, bPath: string) {
  const order = postDate(bDate).localeCompare(postDate(aDate))
  if (order || aPath === bPath) return order
  return aPath < bPath ? -1 : 1
}
