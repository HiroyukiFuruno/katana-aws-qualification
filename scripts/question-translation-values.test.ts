import { expect, test } from 'bun:test';
import { checkValues } from './question-translation-values';

test('翻訳後も設問に元画像の幅と高さが必要になる', () => {
  const ja = '幅 640、高さ 480 の検査画像を 224 四方に収める。';
  for (const wrong of ['224 × 224', '640 × 224', '1640 × 480', '640 × 4800']) {
    expect(() => checkValues(ja, wrong, 'prompt')).toThrow('寸法の欠落');
  }
  checkValues(ja, 'Resize a 640 × 480 image to fit a 224-pixel square.', 'prompt');
  checkValues('幅６４０画素、高さ４８０画素', '宽 640 像素、高 480 像素', 'prompt');
});

test('金額の桁の表記を変えても日本円を別の通貨に置き換えない', () => {
  const ja = '年額 160 万円';
  for (const wrong of ['$1.6 million', '1,600,000 USD', '1.6 million dollars']) {
    expect(() => checkValues(ja, wrong, 'A')).toThrow('円とドル');
  }
  expect(() => checkValues('60 円を $.amount に入れる', 'Set $.amount to $60', 'A')).toThrow('円とドル');
  expect(() => checkValues(ja, '160 万円 per year', 'A')).toThrow('単位が未翻訳');
  checkValues(ja, '¥1,600,000', 'A');
  checkValues('100 円と 1 ドルを比較する', 'Compare ¥100 and $1.', 'prompt');
  checkValues('料金は 60 円。入力は $.amount。', 'Cost ¥60. Input $.amount.', 'prompt');
});
