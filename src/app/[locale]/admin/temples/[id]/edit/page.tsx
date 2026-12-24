import Link from "next/link";
import { notFound } from "next/navigation";
import TempleForm from "@/components/admin/TempleForm";
import { getAreas } from "@/lib/api";
import { getErrorStatus } from "@/lib/api";
import { getAdminTemple } from "@/lib/api/admin/temples";
import { auth } from "@/lib/auth";
import SessionExpired from "@/components/admin/SessionExpired";

export default async function EditTemplePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const templeId = Number(id);
  if (!Number.isInteger(templeId) || templeId <= 0) {
    notFound();
  }

  const session = await auth();
  if (!session?.railsJwt) {
    return <SessionExpired callbackUrl={`/admin/temples/${id}/edit`} />;
  }

  const areasPromise = getAreas();
  // 401 の判定前に getAreas() が失敗しても、ログアウトの画面は出せるようにする。
  // 失敗そのものは、下で await したときに投げ直される。
  areasPromise.catch(() => {});
  const templeResult = await getAdminTemple(templeId, session.railsJwt).catch((e: unknown) => {
    const status = getErrorStatus(e);
    if (status === 404) return null;
    if (status === 401) return "expired" as const;
    throw e;
  });

  if (templeResult === "expired") {
    return <SessionExpired callbackUrl={`/admin/temples/${id}/edit`} />;
  }
  if (!templeResult) notFound();
  const { temple } = templeResult;
  const { areas } = await areasPromise;

  return (
    <div>
      <div className="mb-6">
        <Link
          href="/admin/temples"
          className="font-sans-jp text-xs tracking-[0.1em] text-muted hover:text-olive"
        >
          ← 神社・仏閣の管理へ戻る
        </Link>
        <h1 className="mt-2 font-mincho text-xl tracking-[0.1em] text-ink">
          神社・仏閣を編集
        </h1>
      </div>
      <TempleForm areas={areas} mode="edit" initial={temple} />
    </div>
  );
}
