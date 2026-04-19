import {
  Dialog, DialogSurface, DialogTitle, DialogBody,
  DialogContent, DialogActions, Button,
} from '@fluentui/react-components'

interface Props {
  aberto: boolean
  titulo: string
  mensagem: string
  rotuloConfirmar?: string
  rotuloCancel?: string
  intencao?: 'primary' | 'danger'
  onConfirmar: () => void
  onCancelar: () => void
}

export function ConfirmDialog({
  aberto, titulo, mensagem,
  rotuloConfirmar = 'Confirmar',
  rotuloCancel = 'Cancelar',
  intencao = 'primary',
  onConfirmar, onCancelar,
}: Props) {
  return (
    <Dialog open={aberto} onOpenChange={(_, { open }) => !open && onCancelar()}>
      <DialogSurface>
        <DialogTitle>{titulo}</DialogTitle>
        <DialogBody>
          <DialogContent>{mensagem}</DialogContent>
          <DialogActions>
            <Button appearance="secondary" onClick={onCancelar}>{rotuloCancel}</Button>
            <Button
              appearance={intencao === 'danger' ? 'primary' : 'primary'}
              onClick={onConfirmar}
            >
              {rotuloConfirmar}
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  )
}
