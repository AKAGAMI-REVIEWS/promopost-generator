export default function PromoPostGenerator() {
  const [productLink, setProductLink] = React.useState("");
  const [productName, setProductName] = React.useState("");
  const [productPrice, setProductPrice] = React.useState("");
  const [productImage, setProductImage] = React.useState("");
  const [generatedPost, setGeneratedPost] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const generatePromo = async () => {
    if (!productLink) return;

    setLoading(true);

    // Estrutura inicial — conectar APIs/scraping real para múltiplas lojas (Amazon, AliExpress, Shopee, Mercado Livre)
    setTimeout(() => {
      const mockName = "Produto Detectado Automaticamente";
      const mockPrice = "R$89,90";
      const mockImage = "https://via.placeholder.com/300x300.png?text=Imagem+Automatica";

      setProductName(mockName);
      setProductPrice(mockPrice);
      setProductImage(mockImage);

      const promoText = `🔥 OFERTA IMPERDÍVEL! 🔥\n\n🛍️ ${mockName}\n💰 Apenas ${mockPrice}\n\n👉 Compre agora: ${productLink}`;
      setGeneratedPost(promoText);
      setLoading(false);
    }, 1200);
  };

  const copyPost = async () => {
    try {
      await navigator.clipboard.writeText(generatedPost);
      alert("Texto copiado com sucesso!");
    } catch {
      alert("Erro ao copiar texto.");
    }
  };

  const downloadImage = async () => {
    if (!productImage) return;
    const response = await fetch(productImage);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "produto-promocional.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">PromoPost Generator</h1>
          <p className="text-gray-600 mt-2">
            Gere promoções automaticamente com suporte futuro para múltiplas lojas como Amazon, AliExpress, Shopee e Mercado Livre.
          </p>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Cole aqui seu link afiliado do produto"
            value={productLink}
            onChange={(e) => setProductLink(e.target.value)}
            className="w-full border rounded-xl p-3"
          />

          <button
            onClick={generatePromo}
            className="w-full bg-black text-white rounded-xl p-3 font-semibold hover:opacity-90"
          >
            {loading ? "Gerando..." : "Gerar Promoção"}
          </button>
        </div>

        {generatedPost && (
          <div className="grid md:grid-cols-2 gap-6 pt-4">
            <div className="space-y-4">
              <img
                src={productImage}
                alt={productName}
                className="w-full rounded-2xl border"
              />
              <button
                onClick={downloadImage}
                className="w-full border rounded-xl p-3 font-medium"
              >
                Baixar Imagem
              </button>
            </div>

            <div className="space-y-4">
              <textarea
                value={generatedPost}
                readOnly
                className="w-full h-64 border rounded-xl p-4 resize-none"
              />

              <button
                onClick={copyPost}
                className="w-full bg-green-600 text-white rounded-xl p-3 font-semibold hover:opacity-90"
              >
                Copiar Texto Promocional
              </button>
            </div>
          </div>
        )}

        <div className="text-sm text-gray-500 pt-4 border-t">
          <p>
            Próximas melhorias implementáveis: captura automática real de nome, preço e imagem de múltiplas lojas (Amazon, AliExpress, Shopee, Mercado Livre), suporte a links afiliados diversos, templates premium personalizados para diferentes grupos de promoção, histórico inteligente de ofertas e integração otimizada com WhatsApp Web.
          </p>
        </div>
      </div>
    </div>
  );
}
