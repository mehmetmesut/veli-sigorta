'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

/**
 * Olumsuz işlemler (sil, temizle, pasife al) için sayfa içi onay penceresi.
 *
 * Tarayıcının `confirm()` kutusu buton sırasını ve ilk odağı işletim sistemine bırakıyordu;
 * buton yerleşimi kuralı gereği onay burada kurulur: `Vazgeç` solda ve ilk odakta, işlemi
 * adıyla taşıyan onay butonu sağda. Esc vazgeçer, pencere dışına tıklamak işlem yapmaz.
 */
export interface OnaySecenekleri {
  /** Neyin etkileneceğini adıyla söyler: "“Mart raporu” silinsin mi?" */
  baslik: string;
  /** Sonucu söyler: "Kayıt kalıcı olarak silinir, geri alınamaz." */
  aciklama: string;
  /** Eylemi adıyla taşır: "Evet, sil". Yalnız "Tamam" yazılmaz. */
  onayEtiketi: string;
}

type Onayla = (secenekler: OnaySecenekleri) => Promise<boolean>;

const OnayBaglami = createContext<Onayla | null>(null);

export function useOnay(): Onayla {
  const onayla = useContext(OnayBaglami);
  if (!onayla) throw new Error('useOnay yalnız OnaySaglayici içinde kullanılabilir.');
  return onayla;
}

type Istek = OnaySecenekleri & { coz: (sonuc: boolean) => void };

export function OnaySaglayici({ children }: { children: React.ReactNode }) {
  const [istek, setIstek] = useState<Istek | null>(null);
  const pencere = useRef<HTMLDialogElement>(null);
  // Pencere açıkken gelen ikinci istek (ör. sayfanın Esc dinleyicisinden) vazgeçilmiş sayılır;
  // yoksa ilk isteğin sözü hiç çözülmez ve pencere yanlış kayda bağlanırdı.
  const acikRef = useRef(false);

  const onayla = useCallback<Onayla>((secenekler) => {
    if (acikRef.current) return Promise.resolve(false);
    acikRef.current = true;
    return new Promise<boolean>((coz) => setIstek({ ...secenekler, coz }));
  }, []);

  // showModal: arka plan etkisizleşir, odak pencerede kalır ve ilk düğmeye (Vazgeç) gider.
  useEffect(() => {
    const d = pencere.current;
    if (istek && d && !d.open) d.showModal();
  }, [istek]);

  const kapat = (sonuc: boolean) => {
    if (!istek) return;
    acikRef.current = false;
    istek.coz(sonuc);
    setIstek(null);
    pencere.current?.close();
  };

  return (
    <OnayBaglami.Provider value={onayla}>
      {children}
      <dialog
        ref={pencere}
        role="alertdialog"
        aria-labelledby="onay-baslik"
        aria-describedby="onay-aciklama"
        // Esc: işlem yapmadan kapanır. Varsayılan kapanış engellenir ki durum da birlikte sıfırlansın.
        onCancel={(e) => {
          e.preventDefault();
          kapat(false);
        }}
        // Esc yalnız bu pencereyi kapatır: sayfaların `window` Esc dinleyicisine ulaşırsa
        // arkadaki formu (ör. poliçe formu) da kapatıyordu.
        onKeyDown={(e) => {
          if (e.key === 'Escape') e.stopPropagation();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-6 text-slate-800 shadow-2xl backdrop:bg-slate-900/50"
      >
        {istek && (
          <div className="space-y-5">
            <div className="space-y-2">
              <h2 id="onay-baslik" className="text-base font-bold text-slate-900">
                {istek.baslik}
              </h2>
              <p id="onay-aciklama" className="text-sm text-slate-600">
                {istek.aciklama}
              </p>
            </div>
            {/* Kaynak sırası ekran sırasıdır: önce Vazgeç (ilk odak), en sonda onaylayan. */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => kapat(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
              >
                Vazgeç
              </button>
              <button
                type="button"
                onClick={() => kapat(true)}
                className="ms-auto px-4 py-2.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white font-bold text-sm"
              >
                {istek.onayEtiketi}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </OnayBaglami.Provider>
  );
}
