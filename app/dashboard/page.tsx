import { createClient } from "@/lib/supabase/server";
import { redirect } from 'next/navigation';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <div className="min-h-screen bg-background p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Bem-vindo, {profile?.first_name || user.email}!
          </h1>
          <p className="text-muted-foreground">
            Gerencie sua conta e visualize seus pedidos
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Meu Perfil</CardTitle>
              <CardDescription>
                Informações pessoais e de contato
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Nome Completo</p>
                  <p className="font-medium">
                    {profile?.first_name} {profile?.last_name || "Não configurado"}
                  </p>
                </div>
                <Link href="/dashboard/profile">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Editar Perfil
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Meus Pedidos</CardTitle>
              <CardDescription>
                Histórico de compras e status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Você ainda não fez nenhum pedido
              </p>
              <Link href="/shop">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Ver Produtos
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8">
          <form action="/auth/logout" method="POST">
            <Button
              type="submit"
              variant="outline"
              className="border-primary/20 text-primary hover:bg-primary/10"
            >
              Sair da Conta
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
