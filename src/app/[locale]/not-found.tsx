import NotFoundContent from "@/components/common/NotFoundContent";

// ロケール配下のページが notFound() を呼んだとき（例: 存在しない詳細ページ）。
export default function LocaleNotFound() {
  return <NotFoundContent />;
}
