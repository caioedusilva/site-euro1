import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const productImages = [
  {
    id: 'camiseta-fitness-estampa-peso',
    image_url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_20251113_142720-NubAOCLFnIEua8G2iz3fGAxnfLDRYI.png'
  },
  {
    id: 'top-feminino-fitness',
    image_url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1763052946258.jpg-da3b01se2ykwzbDiNQNp7pNunJva0W.png'
  },
  {
    id: 'macaquinho-feminino',
    image_url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1763052205805.jpg-x4tWAtbdGbPxIkJLubTKsP8spRzayn.png'
  },
  {
    id: 'camiseta-oversized-masculina',
    image_url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_20251113_142720-NubAOCLFnIEua8G2iz3fGAxnfLDRYI.png'
  },
  {
    id: 'camiseta-oversized-feminina',
    image_url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1763053067113.jpg-n0mZSNjbmUQsatQc9jph3vpy9vkNDR.png'
  }
]

async function syncProductImages() {
  const supabase = createClient(supabaseUrl, supabaseKey)

  console.log('[v0] Iniciando sincronização de imagens de produtos...')

  for (const product of productImages) {
    console.log(`[v0] Atualizando imagem do produto: ${product.id}`)

    const { error } = await supabase
      .from('products')
      .update({ image_url: product.image_url })
      .eq('id', product.id)

    if (error) {
      console.error(`[v0] Erro ao atualizar ${product.id}:`, error)
    } else {
      console.log(`[v0] Imagem atualizada com sucesso: ${product.id}`)
    }
  }

  // Verificar se todas as imagens foram atualizadas
  const { data: products, error: fetchError } = await supabase
    .from('products')
    .select('id, name, image_url')
    .limit(10)

  if (fetchError) {
    console.error('[v0] Erro ao verificar produtos:', fetchError)
  } else {
    console.log('[v0] Produtos após sincronização:')
    products?.forEach(p => {
      const imageStatus = p.image_url && p.image_url.trim() ? '✓' : '✗'
      console.log(`  ${imageStatus} ${p.name}: ${p.image_url || 'SEM IMAGEM'}`)
    })
  }

  console.log('[v0] Sincronização concluída!')
}

syncProductImages().catch(console.error)
