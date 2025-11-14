export interface EurotreinoProduct {
  id: string
  name: string
  description: string
  priceInCents: number
  image?: string
  category: 'mens' | 'womens' | 'unisex'
}

export const PRODUCTS: EurotreinoProduct[] = [
  {
    id: 'camiseta-oversized-homem',
    name: 'Camiseta Oversized Masculina',
    description: 'Camiseta oversized preta com logo ET branco - Conforto e estilo',
    priceInCents: 6999, // R$ 69.99
    category: 'mens',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_20251113_142720-NubAOCLFnIEua8G2iz3fGAxnfLDRYI.png',
  },
  {
    id: 'top-feminino',
    name: 'Top Feminino Fitness',
    description: 'Top esportivo feminino preto com logo ET branco - Performance e conforto',
    priceInCents: 7999, // R$ 79.99
    category: 'womens',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1763052946258.jpg-da3b01se2ykwzbDiNQNp7pNunJva0W.png',
  },
  {
    id: 'macaquinho-feminino',
    name: 'Macaquinho Feminino Fitness',
    description: 'Macaquinho fitness preto com logo ET branco - Perfeito para treinos',
    priceInCents: 9999, // R$ 99.99
    category: 'womens',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1763052205805.jpg-x4tWAtbdGbPxIkJLubTKsP8spRzayn.png',
  },
  {
    id: 'camiseta-estampa',
    name: 'Camiseta Estampada',
    description: 'Camiseta com estampa de levantamento de peso - Ideal para fãs de musculação',
    priceInCents: 7499, // R$ 74.99
    category: 'unisex',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_20251113_142720-NubAOCLFnIEua8G2iz3fGAxnfLDRYI.png',
  },
  {
    id: 'camiseta-feminina-oversized',
    name: 'Camiseta Oversized Feminina',
    description: 'Camiseta oversized preta com logo ET branco - Conforto para treinos',
    priceInCents: 6999, // R$ 69.99
    category: 'womens',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1763053067113.jpg-n0mZSNjbmUQsatQc9jph3vpy9vkNDR.png',
  },
]

export function getProductById(id: string): EurotreinoProduct | undefined {
  return PRODUCTS.find(p => p.id === id)
}
