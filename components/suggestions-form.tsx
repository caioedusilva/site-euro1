'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

type SuggestionType = 'website' | 'clothing';

export default function SuggestionsForm() {
  const [type, setType] = useState<SuggestionType>('website');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/suggestions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          suggestion_type: type,
          title,
          content,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        toast({
          title: 'Erro',
          description: result.error || 'Erro ao enviar sugestão',
          variant: 'destructive',
        });
        return;
      }

      toast({
        title: 'Sucesso!',
        description: 'Sua sugestão foi enviada com sucesso. Obrigado!',
        variant: 'default',
      });

      // Limpar formulário
      setTitle('');
      setContent('');
      setType('website');
    } catch (error) {
      console.error('[v0] Erro ao enviar sugestão:', error);
      toast({
        title: 'Erro',
        description: 'Erro ao conectar com o servidor',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Envie Sua Sugestão</CardTitle>
        <CardDescription>
          Ajude-nos a melhorar! Compartilhe suas ideias sobre o site ou nossas roupas.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Tipo de Sugestão</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="website"
                  checked={type === 'website'}
                  onChange={(e) => setType(e.target.value as SuggestionType)}
                  className="w-4 h-4"
                />
                <span>Site</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="clothing"
                  checked={type === 'clothing'}
                  onChange={(e) => setType(e.target.value as SuggestionType)}
                  className="w-4 h-4"
                />
                <span>Roupas</span>
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium">
              Título da Sugestão
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Adicionar modo noturno, Nova cor de camiseta..."
              className="w-full px-3 py-2 bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-neon"
              maxLength={100}
              required
            />
            <p className="text-xs text-muted-foreground">{title.length}/100</p>
          </div>

          <div className="space-y-2">
            <label htmlFor="content" className="text-sm font-medium">
              Descreva Sua Sugestão
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Conte-nos mais sobre sua ideia..."
              className="w-full px-3 py-2 bg-input border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-neon min-h-32 resize-vertical"
              maxLength={1000}
              required
            />
            <p className="text-xs text-muted-foreground">{content.length}/1000</p>
          </div>

          <Button
            type="submit"
            disabled={loading || !title.trim() || !content.trim()}
            className="w-full bg-neon text-black hover:bg-neon-bright font-semibold"
          >
            {loading ? 'Enviando...' : 'Enviar Sugestão'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
