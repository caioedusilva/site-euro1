'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { createClient } from '@/lib/supabase/client'

interface WorkoutGeneratorProps {
  userId: string
  onSuccess?: (workout: any) => void
}

const EQUIPMENT_OPTIONS = [
  'Halteres',
  'Barras',
  'Máquinas',
  'Peso Corporal',
  'Elásticos',
  'Bola Suíça',
  'TRX',
  'Esteira',
]

export default function WorkoutGenerator({ userId, onSuccess }: WorkoutGeneratorProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [workoutData, setWorkoutData] = useState<any>(null)
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    objective: 'ganho_massa',
    experience: 'intermediario',
    age: '25',
    weight: '75',
    gender: 'masculino',
    days: '4',
    equipment: ['Halteres', 'Barras'],
  })

  const handleEquipmentChange = (item: string) => {
    setFormData(prev => ({
      ...prev,
      equipment: prev.equipment.includes(item)
        ? prev.equipment.filter(e => e !== item)
        : [...prev.equipment, item],
    }))
  }

  const handleGenerate = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch('/api/workouts/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          objective: {
            ganho_massa: 'Ganho de Massa Muscular',
            perda_peso: 'Perda de Peso',
            definicao: 'Definição Muscular',
            forca: 'Ganho de Força',
            resistencia: 'Resistência',
          }[formData.objective],
          experience: {
            iniciante: 'Iniciante',
            intermediario: 'Intermediário',
            avancado: 'Avançado',
          }[formData.experience],
          age: parseInt(formData.age),
          weight: parseFloat(formData.weight),
          gender: formData.gender === 'masculino' ? 'Masculino' : 'Feminino',
          days: parseInt(formData.days),
          equipment: formData.equipment,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Erro ao gerar treino')
      }

      const data = await response.json()
      setWorkoutData(data.workout)

      toast({
        title: 'Treino gerado!',
        description: 'Seu treino personalizado foi gerado com sucesso',
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao gerar treino'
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
    if (!workoutData) return
    try {
      setSaving(true)
      const supabase = createClient()

      const title = `Treino ${formData.objective} - ${new Date().toLocaleDateString('pt-BR')}`
      
      const { error } = await supabase
        .from('user_workouts')
        .insert({
          user_id: userId,
          title,
          objective: formData.objective,
          experience: formData.experience,
          age: parseInt(formData.age),
          weight: parseFloat(formData.weight),
          gender: formData.gender,
          training_days: parseInt(formData.days),
          equipment: formData.equipment,
          content: workoutData,
        })

      if (error) throw error

      toast({
        title: 'Treino salvo!',
        description: 'Seu treino foi salvo com sucesso',
      })

      if (onSuccess) onSuccess(workoutData)
      setWorkoutData(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao salvar treino'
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
      {!workoutData ? (
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Gerar Treino Personalizado com IA</CardTitle>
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
                    <SelectItem value="definicao">Definição</SelectItem>
                    <SelectItem value="forca">Força</SelectItem>
                    <SelectItem value="resistencia">Resistência</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="experience">Experiência</Label>
                <Select value={formData.experience} onValueChange={(value) => setFormData(prev => ({ ...prev, experience: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="iniciante">Iniciante</SelectItem>
                    <SelectItem value="intermediario">Intermediário</SelectItem>
                    <SelectItem value="avancado">Avançado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="age">Idade</Label>
                <Input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                  className="border-primary/30"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="weight">Peso (kg)</Label>
                <Input
                  type="number"
                  value={formData.weight}
                  onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                  className="border-primary/30"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="gender">Gênero</Label>
                <Select value={formData.gender} onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="masculino">Masculino</SelectItem>
                    <SelectItem value="feminino">Feminino</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="days">Dias de Treino por Semana</Label>
              <Select value={formData.days} onValueChange={(value) => setFormData(prev => ({ ...prev, days: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[2, 3, 4, 5, 6].map(d => (
                    <SelectItem key={d} value={String(d)}>{d} dias</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-3">
              <Label>Equipamentos Disponíveis</Label>
              <div className="grid grid-cols-2 gap-3">
                {EQUIPMENT_OPTIONS.map(item => (
                  <div key={item} className="flex items-center space-x-2">
                    <Checkbox
                      id={item}
                      checked={formData.equipment.includes(item)}
                      onCheckedChange={() => handleEquipmentChange(item)}
                    />
                    <Label htmlFor={item} className="text-sm cursor-pointer">{item}</Label>
                  </div>
                ))}
              </div>
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <Button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {loading ? 'Gerando Treino...' : 'Gerar Treino com IA'}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Seu Treino Gerado</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-secondary/50 p-4 rounded-lg max-h-96 overflow-y-auto">
              <pre className="text-xs whitespace-pre-wrap text-foreground font-mono">
                {JSON.stringify(workoutData, null, 2)}
              </pre>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {saving ? 'Salvando...' : 'Salvar Treino'}
              </Button>
              <Button
                onClick={() => {
                  setWorkoutData(null)
                  setError(null)
                }}
                variant="outline"
                className="flex-1"
              >
                Gerar Outro
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
