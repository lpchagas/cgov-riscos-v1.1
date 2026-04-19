import {
  Field, Input, Textarea, Combobox, Option,
  Button, makeStyles, tokens,
} from '@fluentui/react-components'
import { useForm, Controller } from 'react-hook-form'
import { RiscoFormData } from '@/types/risco.types'
import { CategoriaRisco, StatusRisco, FrequenciaRevisao } from '@/types/enums'

const useStyles = makeStyles({
  form: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', padding: '16px' },
  fullWidth: { gridColumn: '1 / -1' },
  acoes: { gridColumn: '1 / -1', display: 'flex', gap: '8px', justifyContent: 'flex-end', borderTop: `1px solid ${tokens.colorNeutralStroke1}`, paddingTop: '16px' },
})

interface Props {
  dadosIniciais?: Partial<RiscoFormData>
  onSalvar: (dados: RiscoFormData) => Promise<void>
  onCancelar: () => void
  salvando?: boolean
}

export function FormRisco({ dadosIniciais, onSalvar, onCancelar, salvando }: Props) {
  const styles = useStyles()
  const { control, handleSubmit, formState: { errors } } = useForm<RiscoFormData>({
    defaultValues: {
      status: StatusRisco.Rascunho,
      probabilidadeInerente: 1,
      impactoInerente: 1,
      ...dadosIniciais,
    },
  })

  return (
    <form onSubmit={handleSubmit(onSalvar)} className={styles.form}>
      <Field label="Nome do Risco *" validationMessage={errors.nome?.message} className={styles.fullWidth}>
        <Controller name="nome" control={control} rules={{ required: 'Obrigatório' }}
          render={({ field }) => <Input {...field} />} />
      </Field>

      <Field label="Descrição *" validationMessage={errors.descricao?.message} className={styles.fullWidth}>
        <Controller name="descricao" control={control} rules={{ required: 'Obrigatório' }}
          render={({ field }) => <Textarea {...field} rows={3} />} />
      </Field>

      <Field label="Categoria *" validationMessage={errors.categoria?.message}>
        <Controller name="categoria" control={control} rules={{ required: 'Obrigatório' }}
          render={({ field }) => (
            <Combobox value={field.value ?? ''} onOptionSelect={(_, d) => field.onChange(d.optionValue)}>
              {Object.values(CategoriaRisco).map((c) => <Option key={c} value={c}>{c}</Option>)}
            </Combobox>
          )} />
      </Field>

      <Field label="Frequência de Revisão">
        <Controller name="frequenciaRevisao" control={control}
          render={({ field }) => (
            <Combobox value={field.value ?? ''} onOptionSelect={(_, d) => field.onChange(d.optionValue)}>
              {Object.values(FrequenciaRevisao).map((f) => <Option key={f} value={f}>{f}</Option>)}
            </Combobox>
          )} />
      </Field>

      <Field label="Causas *" validationMessage={errors.causas?.message} className={styles.fullWidth}>
        <Controller name="causas" control={control} rules={{ required: 'Obrigatório' }}
          render={({ field }) => <Textarea {...field} rows={2} />} />
      </Field>

      <Field label="Consequências *" validationMessage={errors.consequencias?.message} className={styles.fullWidth}>
        <Controller name="consequencias" control={control} rules={{ required: 'Obrigatório' }}
          render={({ field }) => <Textarea {...field} rows={2} />} />
      </Field>

      <Field label="Probabilidade Inerente (1–5) *">
        <Controller name="probabilidadeInerente" control={control} rules={{ required: 'Obrigatório', min: 1, max: 5 }}
          render={({ field }) => <Input type="number" min={1} max={5} {...field} onChange={(e) => field.onChange(Number(e.target.value))} />} />
      </Field>

      <Field label="Impacto Inerente (1–5) *">
        <Controller name="impactoInerente" control={control} rules={{ required: 'Obrigatório', min: 1, max: 5 }}
          render={({ field }) => <Input type="number" min={1} max={5} {...field} onChange={(e) => field.onChange(Number(e.target.value))} />} />
      </Field>

      <div className={styles.acoes}>
        <Button appearance="secondary" onClick={onCancelar} disabled={salvando}>Cancelar</Button>
        <Button appearance="primary" type="submit" disabled={salvando}>{salvando ? 'Salvando...' : 'Salvar'}</Button>
      </div>
    </form>
  )
}
