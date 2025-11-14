'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { createClient } from '@/lib/supabase/client'

interface DietGeneratorProps {
  userId: string
  onSuccess?: (diet: any) => void
}

export default function DietGenerator({ userId, onSuccess }: DietGeneratorProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [dietData, setDietData] = useState<any>(null)
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    objective: 'ganho_massa',
    calories: '2500',
    ingredients: 'Frango, Arroz, Brócolis, Ovos, Frutas',
  })

  const handleGenerate = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch('/api/diets/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          objective: {
            ganho_massa: 'Ganho de Massa Muscular',
            perda_peso: 'Perda de Peso',
            manutencao: 'Manutenção',
          }[formData.objective],
          calories: parseInt(formData.calories),
          ingredients: formData.ingredients.split(',').map(i => i.trim()),
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Erro ao gerar dieta')
      }

      const data = await response.json()
      setDietData(data.diet)

      toast({
        title: 'Dieta gerada!',
        description: 'Sua dieta personalizada foi gerada com sucesso',
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao gerar dieta'
      setError(message)
      console.error('[v0] Generation Error:', err)
      toast({
        title: 'Erro',
        description: message,
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!dietData) return
    try {
      setSaving(true)
      const supabase = createClient()

      const title = `Dieta ${formData.objective} - ${new Date().toLocaleDateString('pt-BR')}`
      
      const { error } = await supabase
        .from('user_diets')
        .insert({
          user_id: userId,
          title,
          objective: formData.objective,
          calories: parseInt(formData.calories),
          ingredients: formData.ingredients.split(',').map(i => i.trim()),
          content: dietData,
        })

      if (error) throw error

      toast({
        title: 'Dieta salva!',
        description: 'Sua dieta foi salva com sucesso',
      })

      if (onSuccess) onSuccess(dietData)
      setDietData(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao salvar dieta'
      setError(message)
      toast({
        title: 'Erro',
        description: message,
        variant: 'destructive',
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      {!dietData ? (
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Gerar Dieta Personalizada com IA</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="objective">Objetivo</Label>
                <Select value={formData.objective} onValueChange={(value) => setFormData(prev => ({ ...prev, objective: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ganho_massa">Ganho de Massa</SelectItem>
                    <SelectItem value="perda_peso">Perda de Peso</SelectItem>
                    <SelectItem value="manutencao">Manutenção</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="calories">Calorias Diárias</Label>
                <Input
                  type="number"
                  value={formData.calories}
                  onChange={(e) => setFormData(prev => ({ ...prev, calories: e.target.value }))}
                  className="border-primary/30"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="ingredients">Ingredientes Disponíveis (separados por vírgula)</Label>
              <Textarea
                value={formData.ingredients}
                onChange={(e) => setFormData(prev => ({ ...prev, ingredients: e.target.value }))}
                placeholder="Ex: Frango, Arroz, Brócolis, Ovos, Frutas..."
                className="border-primary/30 min-h-20"
              />
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <Button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {loading ? 'Gerando Dieta...' : 'Gerar Dieta com IA'}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Sua Dieta Gerada</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-secondary/50 p-4 rounded-lg max-h-96 overflow-y-auto">
              <pre className="text-xs whitespace-pre-wrap text-foreground font-mono">
                {JSON.stringify(dietData, null, 2)}
              </pre>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {saving ? 'Salvando...' : 'Salvar Dieta'}
              </Button>
              <Button
                onClick={() => {
                  setDietData(null)
                  setError(null)
                }}
                variant="outline"
                className="flex-1"
              >
                Gerar Outra
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
