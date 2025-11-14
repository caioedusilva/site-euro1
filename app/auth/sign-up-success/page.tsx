"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Card className="border-primary/20 bg-secondary/50">
          <CardHeader>
            <CardTitle className="text-2xl">Verifique seu Email</CardTitle>
            <CardDescription>
              Enviamos um link de confirmação para seu email
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <p className="text-sm text-muted-foreground">
                Clique no link de confirmação no seu email para ativar sua conta EUROTREINO.
              </p>
              <Link href="/">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Voltar para Home
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
