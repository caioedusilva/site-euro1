import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { latitude, longitude } = await request.json();

    if (!latitude || !longitude) {
      return NextResponse.json(
        { error: 'Latitude e longitude obrigatórias' },
        { status: 400 }
      );
    }

    console.log('[v0] Geolocation received:', { latitude, longitude });

    // Could be extended to get city/state info from coordinates
    // For now, just acknowledge receipt
    return NextResponse.json({
      success: true,
      location: { latitude, longitude },
      message: 'Localização registrada para cálculo de frete'
    });
  } catch (error) {
    console.error('[v0] Geolocation error:', error);
    return NextResponse.json(
      { error: 'Erro ao processar localização' },
      { status: 500 }
    );
  }
}
