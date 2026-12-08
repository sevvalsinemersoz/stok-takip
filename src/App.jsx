import { useState, useEffect } from "react";

const ORNEK_URUNLER = [
  { id: 1, ad: "Karton Koli (Buyuk)", kategori: "Ambalaj", miktar: 120, minStok: 50 },
  { id: 2, ad: "Strec Film", kategori: "Ambalaj", miktar: 15, minStok: 20 },
  { id: 3, ad: "Transpalet", kategori: "Ekipman", miktar: 4, minStok: 2 },
  { id: 4, ad: "Barkod Etiketi (Rulo)", kategori: "Sarf Malzeme", miktar: 8, minStok: 10 },
];

const BOS_FORM = { ad: "", kategori: "Ambalaj", miktar: "", minStok: "" };

function App() {
  const [urunler, setUrunler] = useState(() => {
    const kayitli = localStorage.getItem("urunler");
    return kayitli ? JSON.parse(kayitli) : ORNEK_URUNLER;
  });
  const [form, setForm] = useState(BOS_FORM);
  const [duzenlenenId, setDuzenlenenId] = useState(null);
  const [arama, setArama] = useState("");

  useEffect(() => {
    localStorage.setItem("urunler", JSON.stringify(urunler));
  }, [urunler]);

  function formDegisti(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function kaydet(e) {
    e.preventDefault();
    if (!form.ad.trim() || form.miktar === "" || form.minStok === "") {
      alert("Lutfen tum alanlari doldurun.");
      return;
    }
    const urun = {
      ad: form.ad.trim(),
      kategori: form.kategori,
      miktar: Number(form.miktar),
      minStok: Number(form.minStok),
    };
    if (duzenlenenId) {
      setUrunler(urunler.map((u) => (u.id === duzenlenenId ? { ...urun, id: duzenlenenId } : u)));
      setDuzenlenenId(null);
    } else {
      setUrunler([...urunler, { ...urun, id: Date.now() }]);
    }
    setForm(BOS_FORM);
  }

  function duzenle(urun) {
    setForm({ ad: urun.ad, kategori: urun.kategori, miktar: urun.miktar, minStok: urun.minStok });
    setDuzenlenenId(urun.id);
  }

  function iptal() {
    setForm(BOS_FORM);
    setDuzenlenenId(null);
  }

  function sil(id) {
    if (window.confirm("Bu urunu silmek istediginize emin misiniz?")) {
      setUrunler(urunler.filter((u) => u.id !== id));
      if (duzenlenenId === id) iptal();
    }
  }

  function miktarDegistir(id, fark) {
    setUrunler(urunler.map((u) => (u.id === id ? { ...u, miktar: Math.max(0, u.miktar + fark) } : u)));
  }

  const gosterilenler = urunler.filter((u) =>
    u.ad.toLowerCase().includes(arama.toLowerCase())
  );

  const toplamStok = urunler.reduce((toplam, u) => toplam + u.miktar, 0);
  const kritikSayisi = urunler.filter((u) => u.miktar <= u.minStok).length;

  return (
    <div className="container py-4">
      <h1 className="mb-1">Stok Takip</h1>
      <p className="text-muted mb-4">Depodaki urunleri ekleyin, guncelleyin ve kritik stoklari takip edin.</p>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card text-center shadow-sm">
            <div className="card-body">
              <div className="text-muted">Toplam urun cesidi</div>
              <div className="fs-2 fw-bold">{urunler.length}</div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center shadow-sm">
            <div className="card-body">
              <div className="text-muted">Toplam stok adedi</div>
              <div className="fs-2 fw-bold">{toplamStok}</div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center shadow-sm border-danger">
            <div className="card-body">
              <div className="text-muted">Kritik stoktaki urun</div>
              <div className="fs-2 fw-bold text-danger">{kritikSayisi}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title">{duzenlenenId ? "Urunu Duzenle" : "Yeni Urun Ekle"}</h5>
          <form onSubmit={kaydet} className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Urun adi</label>
              <input name="ad" value={form.ad} onChange={formDegisti} className="form-control" placeholder="orn. Karton Koli" />
            </div>
            <div className="col-md-3">
              <label className="form-label">Kategori</label>
              <select name="kategori" value={form.kategori} onChange={formDegisti} className="form-select">
                <option>Ambalaj</option>
                <option>Ekipman</option>
                <option>Sarf Malzeme</option>
                <option>Diger</option>
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label">Miktar</label>
              <input name="miktar" type="number" min="0" value={form.miktar} onChange={formDegisti} className="form-control" />
            </div>
            <div className="col-md-2">
              <label className="form-label">Min. stok</label>
              <input name="minStok" type="number" min="0" value={form.minStok} onChange={formDegisti} className="form-control" />
            </div>
            <div className="col-md-1 d-flex align-items-end">
              <button type="submit" className="btn btn-primary w-100">{duzenlenenId ? "Kaydet" : "Ekle"}</button>
            </div>
            {duzenlenenId && (
              <div className="col-12">
                <button type="button" onClick={iptal} className="btn btn-outline-secondary btn-sm">Vazgec</button>
              </div>
            )}
          </form>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="card-title mb-0">Urunler</h5>
            <input value={arama} onChange={(e) => setArama(e.target.value)} className="form-control w-auto" placeholder="Urun ara..." />
          </div>
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Urun</th>
                <th>Kategori</th>
                <th>Miktar</th>
                <th>Durum</th>
                <th className="text-end">Islemler</th>
              </tr>
            </thead>
            <tbody>
              {gosterilenler.map((u) => (
                <tr key={u.id}>
                  <td>{u.ad}</td>
                  <td>{u.kategori}</td>
                  <td>
                    <button onClick={() => miktarDegistir(u.id, -1)} className="btn btn-sm btn-outline-secondary me-2">-</button>
                    <b>{u.miktar}</b>
                    <button onClick={() => miktarDegistir(u.id, 1)} className="btn btn-sm btn-outline-secondary ms-2">+</button>
                  </td>
                  <td>
                    {u.miktar <= u.minStok ? (
                      <span className="badge bg-danger">Kritik stok</span>
                    ) : (
                      <span className="badge bg-success">Yeterli</span>
                    )}
                  </td>
                  <td className="text-end">
                    <button onClick={() => duzenle(u)} className="btn btn-sm btn-outline-primary me-2">Duzenle</button>
                    <button onClick={() => sil(u.id)} className="btn btn-sm btn-outline-danger">Sil</button>
                  </td>
                </tr>
              ))}
              {gosterilenler.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted">Urun bulunamadi.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;