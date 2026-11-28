/**
 * Panelde olumsuz işlemlerin tarayıcının `confirm()` kutusuyla onaylanmamasını güvenceye alır.
 *
 * NEDEN VAR: `confirm()` buton sırasını ve ilk odağı işletim sistemine bırakır; buton
 * yerleşimi kuralı (Vazgeç solda ve ilk odakta, onaylayan sağda) ancak sayfa içi pencereyle
 * (components/admin/OnayPenceresi.tsx → useOnay) sağlanır. Silme, temizleme, pasife alma
 * onayları oraya taşındı.
 *
 * İstisna: kaydedilmemiş değişiklikle formu kapatma uyarısı (KAYDEDILMEMIS_UYARISI) bir kayda
 * dokunmaz; kuralın "arada kalan işlem" sınıfındadır ve kullanıcı kararıyla `confirm()` kalır.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const KOK = path.resolve(__dirname, '..');

function tsxDosyalari(dizin: string): string[] {
  return fs.readdirSync(dizin, { withFileTypes: true }).flatMap((g) => {
    const tam = path.join(dizin, g.name);
    if (g.isDirectory()) return tsxDosyalari(tam);
    return g.name.endsWith('.tsx') ? [tam] : [];
  });
}

test('panelde olumsuz işlem onayı confirm() ile yapılmaz', () => {
  const ihlaller: string[] = [];
  for (const dosya of [...tsxDosyalari(path.join(KOK, 'app/admin')), ...tsxDosyalari(path.join(KOK, 'components/admin'))]) {
    fs.readFileSync(dosya, 'utf8').split('\n').forEach((satir, i) => {
      const yorum = /^\s*(\/\/|\*|\/\*)/.test(satir);
      if (!yorum && /\bconfirm\(/.test(satir) && !satir.includes('KAYDEDILMEMIS_UYARISI')) {
        ihlaller.push(`${path.relative(KOK, dosya)}:${i + 1}`);
      }
    });
  }
  assert.deepEqual(ihlaller, [], `confirm() yerine useOnay kullanın:\n${ihlaller.join('\n')}`);
});
