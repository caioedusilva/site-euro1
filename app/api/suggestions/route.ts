import { createClient } from '@/lib/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Verificar se o usuário está autenticado
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json(
        { error: 'Você precisa estar logado para enviar sugestões' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { suggestion_type, title, content } = body;

    // Validações
    if (!suggestion_type || !['website', 'clothing'].includes(suggestion_type)) {
      return NextResponse.json(
        { error: 'Tipo de sugestão inválido' },
        { status: 400 }
      );
    }

    if (!title || title.trim().length < 5) {
      return NextResponse.json(
        { error: 'Título deve ter pelo menos 5 caracteres' },
        { status: 400 }
      );
    }

    if (!content || content.trim().length < 10) {
      return NextResponse.json(
        { error: 'Conteúdo deve ter pelo menos 10 caracteres' },
        { status: 400 }
      );
    }

    // Obter perfil do usuário para pegar o nome
    const { data: profile } = await supabase
      .from('profiles')
      .select('first_name, last_name, email')
      .eq('id', user.id)
      .single();

    const name = profile
      ? `${profile.first_name || ''} ${profile.last_name || ''}`.trim()
      : user.email;

    // Inserir sugestão no banco
    const { data, error } = await supabase
      .from('suggestions')
      .insert({
        user_id: user.id,
        email: user.email,
        name,
        suggestion_type,
        title: title.trim(),
        content: content.trim(),
      })
      .select()
      .single();

    if (error) {
      console.error('[v0] Erro ao inserir sugestão:', error);
      return NextResponse.json(
        { error: 'Erro ao salvar sugestão' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Sugestão enviada com sucesso!',
        data,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] Erro na API de sugestões:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Verificar se o usuário está autenticado
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json(
        { error: 'Você precisa estar logado' },
        { status: 401 }
      );
    }

    // Obter sugestões do usuário
    const { data, error } = await supabase
      .from('suggestions')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('[v0] Erro ao buscar sugestões:', error);
      return NextResponse.json(
        { error: 'Erro ao buscar sugestões' },
        { status: 500 }
      );
    }

    return NextResponse.json({ data });
  } catch (error) {
    console.error('[v0] Erro na API de sugestões:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
