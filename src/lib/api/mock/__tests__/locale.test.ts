import { beforeEach, describe, expect, it } from "vitest";
import type {
  AreaListResponse,
  GreenteaDetailResponse,
  GreenteaListResponse,
  NearbyResponse,
  RouteDetailResponse,
} from "@/types";
import { mockClient } from "..";
import { resetMockStore } from "../state";

const admin = { headers: { Authorization: "Bearer mock:mock-admin" } };

beforeEach(() => resetMockStore());

describe("モックの ?locale=en", () => {
  it("スポットとジャンル名が英語になり、*_en キーは出ない", async () => {
    const { greentea } = await mockClient<GreenteaDetailResponse>(
      "/greenteas/1?locale=en",
    );
    expect(greentea.name).toBe("Saryo Tsujiri");
    expect(greentea.holiday).toBe("Irregular");
    expect(greentea.genres[0].name).toBe("Parfait");
    expect(greentea.nearby_temples[0].name).toMatch(/^[\x20-\x7e]+$/);
    expect(JSON.stringify(greentea)).not.toContain("_en");
  });

  it("locale が無ければ日本語のままで、*_en キーは出ない", async () => {
    const res = await mockClient<GreenteaListResponse>("/greenteas");
    expect(res.greenteas[0].name).toBe("茶寮都路里");
    expect(JSON.stringify(res)).not.toContain("_en");
  });

  it("エリア・現在地検索・モデルコースも英語になる", async () => {
    const { areas } = await mockClient<AreaListResponse>("/areas?locale=en");
    expect(areas[0]).toEqual({ id: 1, name: "Higashiyama-ku" });

    const nearby = await mockClient<NearbyResponse>(
      "/nearby?lat=35.0036&lng=135.7785&locale=en",
    );
    expect(nearby.temples[0].name).toBe("Yasaka Shrine");

    const { data } = await mockClient<RouteDetailResponse>("/routes", {
      ...admin,
      method: "POST",
      body: JSON.stringify({
        route: { name: "r", spots: [{ spot_type: "temple", spot_id: 1 }] },
      }),
    });
    const shown = await mockClient<RouteDetailResponse>(
      `/routes/${data.id}?locale=en`,
      admin,
    );
    expect(shown.data.spots[0].name).toBe("Kennin-ji");
  });

  it("名前検索は実 API と同じく日本語名で引く", async () => {
    const search = (term: string) =>
      mockClient<GreenteaListResponse>(
        `/greenteas?q[name_cont]=${encodeURIComponent(term)}&locale=en`,
      );
    expect((await search("都路里")).greenteas[0].name).toBe("Saryo Tsujiri");
    expect((await search("Tsujiri")).greenteas).toEqual([]);
  });

  it("空白だけの訳は日本語に戻る", async () => {
    await mockClient("/admin/greenteas/1", {
      ...admin,
      method: "PATCH",
      body: JSON.stringify({ name_en: " \u3000 " }),
    });
    const res = await mockClient<GreenteaDetailResponse>(
      "/greenteas/1?locale=en",
    );
    expect(res.greentea.name).toBe("茶寮都路里");
  });

  it("管理 API は英語の列を返し、空にした項目は公開側で日本語に戻る", async () => {
    const before = await mockClient<{ greentea: { name_en?: string } }>(
      "/admin/greenteas/1",
      admin,
    );
    expect(before.greentea.name_en).toBe("Saryo Tsujiri");

    await mockClient("/admin/greenteas/1", {
      ...admin,
      method: "PATCH",
      body: JSON.stringify({ name_en: "" }),
    });
    const res = await mockClient<GreenteaDetailResponse>(
      "/greenteas/1?locale=en",
    );
    expect(res.greentea.name).toBe("茶寮都路里");
  });
});
