export type Article = {
  title: string;
  tags: string[];
  date: string;
  url: string;
  likes: number;
};
export function filter(items: Article[], q: string, tag: string, sort: string) {
  return items
    .filter(
      (a) =>
        (!tag || a.tags.includes(tag)) &&
        [a.title, ...a.tags]
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort === "likes"
        ? b.likes - a.likes
        : Date.parse(b.date) - Date.parse(a.date),
    );
}
