export const formatPrice = (price: number) => {
  // 実行環境の既定ロケールに左右されないよう、区切り文字は日本の書式に固定する
  return price === 0 ? '無料' : `${price.toLocaleString('ja-JP')}円`
}
