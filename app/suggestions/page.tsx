'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/header';
import Footer from '@/components/footer';
import SuggestionsForm from '@/components/suggestions-form';
import SuggestionsHistory from '@/components/suggestions-history';
import { createClient } from '@/lib/supabase/client';

export default function SuggestionsPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/auth/login?redirect=/suggestions');
        return;
      }
      setUser(user);
      setLoading(false);
    };

    checkAuth();
  }, []);

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-neon mx-auto mb-4"></div>
            <p>Carregando...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen py-12 px-4 bg-background">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">
              Nos Ajude a <span className="text-neon">Melhorar</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Sua opinião é importante! Envie sugestões para melhorarmos nosso site e nossas roupas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <SuggestionsForm />
            </div>
            <div className="md:col-span-1">
              <SuggestionsHistory />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
