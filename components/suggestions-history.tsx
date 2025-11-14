'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { createClient } from '@/lib/supabase/client';

interface Suggestion {
  id: string;
  suggestion_type: string;
  title: string;
  status: string;
  created_at: string;
}

export default function SuggestionsHistory() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const response = await fetch('/api/suggestions');
        if (response.ok) {
          const { data } = await response.json();
          setSuggestions(data || []);
        }
      } catch (error) {
        console.error('[v0] Erro ao buscar sugestões:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSuggestions();
  }, []);

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending: 'Pendente',
      reviewed: 'Revisado',
      implemented: 'Implementado',
    };
    return labels[status] || status;
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-500/20 text-yellow-300',
      reviewed: 'bg-blue-500/20 text-blue-300',
      implemented: 'bg-neon/20 text-neon',
    };
    return colors[status] || 'bg-gray-500/20 text-gray-300';
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">Suas Sugestões</CardTitle>
        <CardDescription>
          Total: {suggestions.length}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p className="text-sm text-muted-foreground">Carregando...</p>
        ) : suggestions.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhuma sugestão enviada ainda</p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {suggestions.map((suggestion) => (
              <div key={suggestion.id} className="p-3 bg-card rounded border border-border">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="text-sm font-medium line-clamp-2">{suggestion.title}</p>
                    <div className="flex gap-2 mt-2 flex-wrap">
                      <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded">
                        {suggestion.suggestion_type === 'website' ? '🌐 Site' : '👕 Roupas'}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${getStatusColor(suggestion.status)}`}>
                        {getStatusLabel(suggestion.status)}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {new Date(suggestion.created_at).toLocaleDateString('pt-BR')}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
