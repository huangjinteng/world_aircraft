import fs from "node:fs";
import { expect, test } from "@playwright/test";

const aircraftIndex = JSON.parse(
  fs.readFileSync("src/generated/aircraft-index.json", "utf8"),
) as Array<{ categoryId: string }>;
const fighterCount = aircraftIndex.filter((entry) => entry.categoryId === "fighter").length;

test.describe("世界飞机大全", () => {
  test("home exposes the archive and category entry points", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/世界飞机大全/);
    await expect(page.getByRole("heading", { level: 1, name: /世界飞机\s*技术档案/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /战斗机/ }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /浏览全部机型/ })).toBeVisible();
  });

  test("global search resolves aliases and variant names", async ({ page }) => {
    await page.goto("/browse?q=%E8%87%AD%E9%BC%AC");
    await expect(page).toHaveURL(/q=/);
    await expect(page.getByRole("link", { name: "查看 F-22A“猛禽” 的完整档案" })).toBeVisible();
    await expect(page.getByRole("link", { name: "查看 F-35A“闪电II” 的完整档案" })).toBeVisible();

    await page.getByRole("searchbox", { name: "在图鉴中搜索" }).fill("图波列夫");
    await expect(page).toHaveURL(/q=/);
    await expect(page.getByRole("link", { name: /查看 图-160M/ })).toBeVisible();
  });

  test("search input keeps IME composition intact and commits it once", async ({ page }) => {
    await page.goto("/browse");
    const input = page.getByRole("searchbox", { name: "在图鉴中搜索" });
    await input.focus();
    const client = await page.context().newCDPSession(page);

    for (const text of ["l", "li", "lie", "lie'", "lie'b", "lie'ba", "lie'bao"]) {
      await client.send("Input.imeSetComposition", {
        text,
        selectionStart: text.length,
        selectionEnd: text.length,
      });
      await page.waitForTimeout(20);
    }

    await expect(page).not.toHaveURL(/q=/);
    await client.send("Input.insertText", { text: "猎豹" });
    await expect(input).toHaveValue("猎豹");
    await expect
      .poll(() => new URL(page.url()).searchParams.get("q"))
      .toBe("猎豹");
  });

  test("sidebar filters update the URL and result set", async ({ page }) => {
    await page.goto("/browse");
    const sidebar = page.locator("aside").first();
    await sidebar.locator("label").filter({ hasText: "战斗机" }).first().click();
    await expect(page).toHaveURL(/cat=fighter/);
    await expect(page.getByText(new RegExp(`共 ${fighterCount} 款`))).toBeVisible();

    await sidebar.locator("label").filter({ hasText: "中国" }).first().click();
    await expect(page).toHaveURL(/country=cn/);
    const activeChips = page.locator("button", { hasText: "中国" });
    await expect(activeChips.first()).toBeVisible();
  });

  test("selecting a manufacturer keeps sidebar and page scroll positions", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/browse");

    const before = await page.evaluate(() => {
      const outer = document.querySelector<HTMLElement>("aside > div");
      const list = document.querySelector<HTMLElement>("aside .hide-scrollbar");
      if (!outer || !list) throw new Error("filter sidebar not found");
      outer.scrollTop =
        list.getBoundingClientRect().top - outer.getBoundingClientRect().top + outer.scrollTop - 40;
      list.scrollTop = 600;
      const viewport = list.getBoundingClientRect();
      for (const label of list.querySelectorAll<HTMLElement>("label")) {
        const rect = label.getBoundingClientRect();
        if (rect.top > viewport.top + 20 && rect.bottom < viewport.bottom - 20) {
          return {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
            pageTop: window.scrollY,
            sidebarTop: outer.scrollTop,
            listTop: list.scrollTop,
          };
        }
      }
      throw new Error("no visible manufacturer row");
    });

    await page.mouse.click(before.x, before.y);
    await expect(page).toHaveURL(/org=/);

    const readScroll = () =>
      page.evaluate(() => {
        const outer = document.querySelector<HTMLElement>("aside > div");
        const list = document.querySelector<HTMLElement>("aside .hide-scrollbar");
        return {
          pageTop: window.scrollY,
          sidebarTop: outer?.scrollTop ?? -1,
          listTop: list?.scrollTop ?? -1,
        };
      });

    await expect.poll(readScroll).toEqual({
      pageTop: before.pageTop,
      sidebarTop: before.sidebarTop,
      listTop: before.listTop,
    });
  });

  test("aircraft detail renders performance, lineage and sources", async ({ page }) => {
    await page.goto("/aircraft/f-22a");
    await expect(page.getByRole("heading", { level: 1, name: "F-22A“猛禽”" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "性能与飞行包线" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "武器系统" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "图集与图纸" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "型号沿革" })).toBeVisible();
    await expect(page.getByText("AIM-120 AMRAAM").first()).toBeVisible();
    await page.locator("#gallery").scrollIntoViewIfNeeded();
    await expect(page.locator("#gallery").locator("img").first()).toBeVisible();
  });

  test("family page collects the whole iteration timeline", async ({ page }) => {
    await page.goto("/family/y-20-family");
    await expect(page.getByRole("heading", { level: 1, name: "运-20“鲲鹏”系列" })).toBeVisible();
    await expect(page.getByText("运-20B").first()).toBeVisible();
    await expect(page.getByText("空警-3000").first()).toBeVisible();
  });

  test("category, country and organisation landing pages work", async ({ page }) => {
    await page.goto("/category/fighter");
    await expect(page.getByRole("heading", { level: 1, name: "战斗机" })).toBeVisible();
    await expect(page.getByRole("link", { name: /查看 F-22A/ }).first()).toBeVisible();

    await page.goto("/country/cn");
    await expect(page.getByRole("heading", { level: 1, name: "中国" })).toBeVisible();
    await expect(page.getByRole("link", { name: /查看 歼-20S/ }).first()).toBeVisible();

    await page.goto("/manufacturer/lockheed-martin-skunk-works");
    await expect(page.getByRole("heading", { level: 1, name: "洛克希德·马丁臭鼬工厂" })).toBeVisible();
    await expect(page.getByRole("link", { name: /查看 F-35A/ }).first()).toBeVisible();
  });

  test("expanded families and historical records are browsable", async ({ page }) => {
    await page.goto("/aircraft/bf-109e-3");
    await expect(
      page.getByRole("heading", { level: 1, name: /Bf 109E-3/ }),
    ).toBeVisible();

    await page.goto("/aircraft/c-5m");
    await expect(page.getByRole("heading", { level: 1, name: /C-5M/ })).toBeVisible();

    await page.goto("/family/737-family");
    await expect(
      page.getByRole("heading", { level: 1, name: "波音 737 系列" }),
    ).toBeVisible();
    await expect(page.getByText("737-800").first()).toBeVisible();

    await page.goto("/family/flanker-family");
    await expect(
      page.getByRole("heading", { level: 1, name: /歼-11 \/ 歼-15 \/ 歼-16/ }),
    ).toBeVisible();
    await expect(page.getByText("歼-16D").first()).toBeVisible();
  });

  test("Antonov manufacturer page and heavy transport family are present", async ({ page }) => {
    await page.goto("/manufacturer/antonov");
    await expect(page.getByRole("heading", { level: 1, name: "安东诺夫" })).toBeVisible();
    await expect(page.getByRole("link", { name: /查看 安-225/ }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /查看 安-2\b/ }).first()).toBeVisible();

    await page.goto("/aircraft/an-225");
    await expect(page.getByRole("heading", { level: 1, name: /安-225/ })).toBeVisible();

    await page.goto("/family/an-124-family");
    await expect(
      page.getByRole("heading", { level: 1, name: /安-124 \/ 安-225/ }),
    ).toBeVisible();
  });

  test("MiG lineage spans early fighters through modern variants", async ({ page }) => {
    await page.goto("/manufacturer/mikoyan-gurevich");
    await expect(page.getByRole("heading", { level: 1, name: "米高扬-格列维奇" })).toBeVisible();
    await expect(page.getByRole("link", { name: /查看 .*MiG-3/ }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /查看 .*米格-31BM/ }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /查看 .*MiG-35/ }).first()).toBeVisible();

    await page.goto("/family/mig-1-family");
    await expect(
      page.getByRole("heading", { level: 1, name: "米格-1 / 米格-3 系列" }),
    ).toBeVisible();

    await page.goto("/family/mig-25-family");
    await expect(
      page.getByRole("heading", { level: 1, name: "米格-25 / 米格-31 系列" }),
    ).toBeVisible();

    await page.goto("/aircraft/mig-3");
    await expect(page.getByRole("heading", { level: 1, name: /MiG-3/ })).toBeVisible();
  });

  test("v0.4 Soviet, Swedish, French, British and German additions are browsable", async ({ page }) => {
    await page.goto("/manufacturer/saab");
    await expect(page.getByRole("heading", { level: 1, name: "萨博" })).toBeVisible();
    await expect(page.getByRole("link", { name: /查看 Saab JAS 39C/ }).first()).toBeVisible();

    await page.goto("/aircraft/mirage-2000-5");
    await expect(page.getByRole("heading", { level: 1, name: /幻影.*2000-5/ })).toBeVisible();

    await page.goto("/aircraft/fw-190a-8");
    await expect(page.getByRole("heading", { level: 1, name: /Fw 190A-8/ })).toBeVisible();

    await page.goto("/family/harrier-family");
    await expect(page.getByRole("heading", { level: 1, name: /鹞.*系列/ })).toBeVisible();

    await page.goto("/aircraft/avro-vulcan-b2");
    await expect(page.getByRole("heading", { level: 1, name: /火神.*B\.2/ })).toBeVisible();
  });

  test("JH-7 and China/Pakistan coverage additions are browsable", async ({ page }) => {
    await page.goto("/manufacturer/xian-aircraft");
    await expect(page.getByRole("link", { name: /查看 歼轰-7A/ }).first()).toBeVisible();

    await page.goto("/aircraft/jh-7a");
    await expect(page.getByRole("heading", { level: 1, name: /歼轰-7A/ })).toBeVisible();

    await page.goto("/family/jh-7-family");
    await expect(
      page.getByRole("heading", { level: 1, name: "歼轰-7“飞豹”系列" }),
    ).toBeVisible();

    await page.goto("/browse?q=枭龙");
    await expect(page.getByRole("link", { name: /查看 JF-17 Block 3/ }).first()).toBeVisible();

    await page.goto("/aircraft/ag600m");
    await expect(page.getByRole("heading", { level: 1, name: /AG600M/ })).toBeVisible();

    await page.goto("/aircraft/ch-5");
    await expect(page.getByRole("heading", { level: 1, name: "彩虹-5" })).toBeVisible();
  });

  test("mobile filter dialog works", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/browse");
    await page.getByRole("button", { name: /筛选/ }).click();
    const dialog = page.getByRole("dialog", { name: "筛选机型" });
    await expect(dialog).toBeVisible();
    await dialog.locator("label").filter({ hasText: "客机" }).first().click();
    await page.getByRole("button", { name: /查看 .* 款结果/ }).click();
    await expect(page).toHaveURL(/cat=airliner/);
    await expect(page.getByRole("link", { name: /查看 C919/ }).first()).toBeVisible();
  });

  test("v0.6 Soviet design bureau additions are browsable", async ({ page }) => {
    await page.goto("/aircraft/su-24m");
    await expect(page.getByRole("heading", { level: 1, name: /苏-24M/ })).toBeVisible();

    await page.goto("/aircraft/tu-128");
    await expect(page.getByRole("heading", { level: 1, name: /图-128/ })).toBeVisible();

    await page.goto("/family/m-4-family");
    await expect(
      page.getByRole("heading", { level: 1, name: /米亚西舍夫 M-4\/3M 系列/ }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /3M/ }).first()).toBeVisible();

    await page.goto("/browse?org=beriev");
    await expect(page.getByRole("link", { name: /查看 别里耶夫 Be-200 牵牛星/ }).first()).toBeVisible();
  });

  test("v0.7 country additions are browsable", async ({ page }) => {
    await page.goto("/aircraft/a-10c");
    await expect(page.getByRole("heading", { level: 1, name: /A-10C/ })).toBeVisible();

    await page.goto("/aircraft/hal-tejas");
    await expect(page.getByRole("heading", { level: 1, name: /Tejas|光辉/ })).toBeVisible();

    await page.goto("/country/in");
    await expect(page.getByRole("heading", { level: 1, name: /印度/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /查看 HAL 光辉/ }).first()).toBeVisible();

    await page.goto("/family/saab-j-35-family");
    await expect(page.getByRole("heading", { level: 1, name: /J 35|Draken|龙/ })).toBeVisible();
  });
});
