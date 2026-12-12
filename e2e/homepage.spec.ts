import { expect, test } from '@playwright/test'

test.describe('Homepage', () => {
  test('should return HTTP 200 and display key content', async ({ page }) => {
    const response = await page.goto('/')
    expect(response?.status()).toBe(200)

    // IWDD Logo
    await expect(page.getByAltText('IWDD Logo')).toBeVisible()

    // 主要コンテンツ（お題やキーワードに同じ語が含まれても一致しないよう完全一致で探す）
    for (const label of [
      '会場',
      '開催日',
      '参加費',
      '社会人',
      '学生',
      '今月のお題',
      '参加申し込み',
    ]) {
      await expect(page.getByText(label, { exact: true })).toBeVisible()
    }

    // 最近話題に出たキーワード
    await expect(
      page.getByRole('heading', { name: '最近話題に出たキーワード' }),
    ).toBeVisible()
  })

  test('申し込み欄に申し込み先のリンクか「未定」を表示する', async ({
    page,
  }) => {
    await page.goto('/')

    // data.json に今後のイベントが無くなっても CI が落ちないよう、未定の表示も受け付ける
    const application = page.locator('dt:text-is("参加申し込み") + dd')
    const link = application.getByRole('link', {
      name: /^https:\/\/iwdd\.connpass\.com\/event\/\d+\/$/,
    })
    const undecided = application.getByText('未定', { exact: true })

    await expect(link.or(undecided)).toBeVisible()
  })
})
