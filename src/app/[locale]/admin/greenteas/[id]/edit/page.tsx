import Link from "next/link";
import { notFound } from "next/navigation";
import GreenteaForm from "@/components/admin/GreenteaForm";
import { getGenres } from "@/lib/api";
import { getErrorStatus } from "@/lib/api";
import { getAdminGreentea } from "@/lib/api/admin/greenteas";
import { auth } from "@/lib/auth";
import SessionExpired from "@/components/admin/SessionExpired";

export default async function EditGreenteaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const session = await auth();
  if (!session?.railsJwt) {
    return <SessionExpired callbackUrl={`/admin/greenteas/${id}/edit`} />;
  }

  const genresPromise = getGenres();
  // 401 の判定前に getGenres() が失敗しても、ログアウトの画面は出せるようにする。
  // 失敗そのものは、下で await したときに投げ直される。
  genresPromise.catch(() => {});
  const greenteaResult = await getAdminGreentea(Number(id), session.railsJwt).catch((e: unknown) => {
    const status = getErrorStatus(e);
    if (status === 404) return null;
    if (status === 401) return "expired" as const;
    throw e;
  });

  if (greenteaResult === "expired") {
    return <SessionExpired callbackUrl={`/admin/greenteas/${id}/edit`} />;
  }
  if (!greenteaResult) notFound();
  const { greentea } = greenteaResult;
  const { genres } = await genresPromise;

  return (
    <div>
      <div className="mb-6">
        <Link
          href="/admin/greenteas"
          className="font-sans-jp text-xs tracking-[0.1em] text-muted hover:text-olive"
        >
          ← 抹茶店の管理へ戻る
        </Link>
        <h1 className="mt-2 font-mincho text-xl tracking-[0.1em] text-ink">
          抹茶店を編集
        </h1>
      </div>
      <GreenteaForm genres={genres} mode="edit" initial={greentea} />
    </div>
  );
}
