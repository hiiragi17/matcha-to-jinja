import { notFound } from "next/navigation";

// どのページにも一致しない URL を [locale]/not-found.tsx に流し、表示中のロケールの
// 404 画面にする。これが無いと app/not-found.tsx（ja 固定）が使われる。
export default function UnmatchedPage() {
  notFound();
}
