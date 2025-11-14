'use client';

import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import WorkoutGenerator from '@/components/workout-generator';
import DietGenerator from '@/components/diet-generator';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function PersonalizedTrainingPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        redirect('/auth/login?redirect=/personalized-training');
      }
      setUser(user);
      setLoading(false);
    };

    checkAuth();
  }, [supabase]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-6 md:p-10 flex items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            <span className="text-neon">Treino Personalizado</span>
          </h1>
          <p className="text-muted-foreground">
            Crie seu treino e dieta personalizados com IA, baseados em suas características
          </p>
        </div>

        <Tabs defaultValue="characteristics" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="characteristics">Minhas Características</TabsTrigger>
            <TabsTrigger value="workout">Gerar Treino</TabsTrigger>
            <TabsTrigger value="diet">Gerar Dieta</TabsTrigger>
          </TabsList>

          {/* Tab 1: User Characteristics */}
          <TabsContent value="characteristics">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Minhas Características Pessoais</CardTitle>
                <CardDescription>
                  Essas informações são usadas para personalizar seu treino e dieta
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground">Idade</p>
                    <p className="text-lg font-semibold">Carregando...</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Peso</p>
                    <p className="text-lg font-semibold">Carregando...</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Gênero</p>
                    <p className="text-lg font-semibold">Carregando...</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-lg font-semibold">{user?.email}</p>
                  </div>
                </div>
                <Link href="/dashboard/profile">
                  <Button className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
                    Atualizar Características
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 2: Workout Generator */}
          <TabsContent value="workout">
            <WorkoutGenerator userId={user?.id} />
          </TabsContent>

          {/* Tab 3: Diet Generator */}
          <TabsContent value="diet">
            <DietGenerator userId={user?.id} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
