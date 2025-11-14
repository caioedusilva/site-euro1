"use client";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { useState } from "react";
import Image from "next/image";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    try {
      console.log('[v0] Admin Login: Iniciando autenticação para:', email)
      
      const { data: { user }, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (signInError) {
        console.error('[v0] Admin Login: Erro de autenticação:', signInError.message)
        throw signInError
      }
      
      if (!user) {
        console.error('[v0] Admin Login: Usuário não encontrado após autenticação')
        setError("Erro ao autenticar. Tente novamente.");
        return;
      }

      console.log('[v0] Admin Login: Usuário autenticado:', user.id)

      const { data: adminUser, error: adminError } = await supabase
        .from('admin_users')
        .select('role')
        .eq('id', user.id)
        .single();

      if (adminError || !adminUser) {
        console.error('[v0] Admin Login: Usuário não é administrador')
        await supabase.auth.signOut();
        setError("Você não tem permissão de administrador");
        return;
      }

      if (adminUser.role !== 'admin' && adminUser.role !== 'manager') {
        console.error('[v0] Admin Login: Role inválida:', adminUser.role)
        await supabase.auth.signOut();
        setError("Você não tem permissão de administrador");
        return;
      }

      console.log('[v0] Admin Login: Autenticação bem-sucedida, redirecionando para /admin')
      
      router.push("/admin")
    } catch (error: unknown) {
      console.error('[v0] Admin Login: Erro geral:', error)
      const errorMsg = error instanceof Error ? error.message : "Um erro ocorreu. Tente novamente.";
      setError(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10 bg-gradient-to-br from-background via-background to-secondary/30">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          {/* Logo and Title */}
          <div className="text-center mb-4">
            <h1 className="text-3xl font-bold text-neon mb-2">EUROTREINO</h1>
            <p className="text-sm text-muted-foreground">Painel de Administração</p>
          </div>

          <Card className="border-primary/20 bg-secondary/50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Login Admin</CardTitle>
              <CardDescription>Acesse o painel administrativo</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin}>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email de Administrador</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="admin_teste@eurotreino.test"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-primary/30"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Teste: admin_teste@eurotreino.test
                    </p>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="password">Senha</Label>
                    <Input
                      id="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-primary/30"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Teste: Euro@1234
                    </p>
                  </div>
                  {error && (
                    <div className="bg-destructive/10 border border-destructive/30 rounded-md p-3">
                      <p className="text-sm text-destructive">{error}</p>
                    </div>
                  )}
                  <Button 
                    type="submit" 
                    className="w-full bg-neon text-neon-foreground hover:bg-neon/90"
                    disabled={isLoading}
                  >
                    {isLoading ? "Autenticando..." : "Entrar no Painel"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="text-center text-sm text-muted-foreground">
            <Link 
              href="/" 
              className="text-primary hover:text-primary/80 underline underline-offset-4"
            >
              Voltar para página inicial
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
