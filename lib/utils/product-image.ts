/**
 * Centralized product image utility for consistent handling across the app
 * Validates URLs and returns appropriate fallback with descriptive query
 */

export function getProductImageUrl(
  product: { id: string; name: string; image_url?: string | null },
  size: 'small' | 'medium' | 'large' = 'medium'
): string {
  const sizes = {
    small: { width: 200, height: 200 },
    medium: { width: 400, height: 400 },
    large: { width: 600, height: 600 },
  }

  const { width, height } = sizes[size]

  // If product has a valid image URL, use it
  if (product.image_url && product.image_url.trim()) {
    try {
      // Validate URL
      new URL(product.image_url)
      return product.image_url
    } catch {
      console.warn(`[v0] Invalid image URL for product ${product.id}:`, product.image_url)
    }
  }

  // Generate descriptive placeholder
  const query = encodeURIComponent(`${product.name} vestuário fitness eurotreino`)
  return `/placeholder.svg?height=${height}&width=${width}&query=${query}`
}

export function getCategoryImageUrl(
  imageUrl?: string | null,
  categoryName: string = 'Categoria',
  size: 'small' | 'medium' | 'large' = 'medium'
): string {
  const sizes = {
    small: { width: 200, height: 200 },
    medium: { width: 400, height: 400 },
    large: { width: 600, height: 600 },
  }

  const { width, height } = sizes[size]

  if (imageUrl && imageUrl.trim()) {
    try {
      new URL(imageUrl)
      return imageUrl
    } catch {
      console.warn('[v0] Invalid category image URL:', imageUrl)
    }
  }

  const query = encodeURIComponent(`${categoryName} categoria fitness eurotreino`)
  return `/placeholder.svg?height=${height}&width=${width}&query=${query}`
}

export function getArticleImageUrl(
  imageUrl?: string | null,
  articleTitle: string = 'Artigo',
  size: 'small' | 'medium' | 'large' = 'medium'
): string {
  const sizes = {
    small: { width: 200, height: 200 },
    medium: { width: 400, height: 400 },
    large: { width: 600, height: 600 },
  }

  const { width, height } = sizes[size]

  if (imageUrl && imageUrl.trim()) {
    try {
      new URL(imageUrl)
      return imageUrl
    } catch {
      console.warn('[v0] Invalid article image URL:', imageUrl)
    }
  }

  const query = encodeURIComponent(`${articleTitle} fitness blog eurotreino`)
  return `/placeholder.svg?height=${height}&width=${width}&query=${query}`
}
