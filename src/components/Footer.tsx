export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Zuhal Müzik</h3>
            <p className="text-sm">
              Müzik aletleri ve ekipmanlarında Türkiye'nin önde gelen mağazası.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Kategoriler</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/kategori/gitarlar" className="hover:text-white transition-colors">
                  Gitarlar
                </a>
              </li>
              <li>
                <a href="/kategori/piyanolar" className="hover:text-white transition-colors">
                  Piyanolar
                </a>
              </li>
              <li>
                <a href="/kategori/davullar" className="hover:text-white transition-colors">
                  Davullar
                </a>
              </li>
              <li>
                <a href="/kategori/viyolinler" className="hover:text-white transition-colors">
                  Viyolinler
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Hesabım</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/kayit" className="hover:text-white transition-colors">
                  Üye Ol
                </a>
              </li>
              <li>
                <a href="/giris" className="hover:text-white transition-colors">
                  Giriş Yap
                </a>
              </li>
              <li>
                <a href="/profil" className="hover:text-white transition-colors">
                  Hesabım
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">İletişim</h4>
            <ul className="space-y-2 text-sm">
              <li>Tel: (212) 123 45 67</li>
              <li>Email: info@zuhalmuzik.com</li>
              <li>Adres: İstanbul, Türkiye</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2025 Zuhal Müzik. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
};

