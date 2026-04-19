import { MessageBar, MessageBarBody, MessageBarTitle, Button } from '@fluentui/react-components'

interface Props {
  titulo?: string
  mensagem: string
  onTentarNovamente?: () => void
}

export function ErrorMessage({ titulo = 'Ocorreu um erro', mensagem, onTentarNovamente }: Props) {
  return (
    <MessageBar intent="error">
      <MessageBarBody>
        <MessageBarTitle>{titulo}</MessageBarTitle>
        {mensagem}
      </MessageBarBody>
      {onTentarNovamente && (
        <Button appearance="subtle" onClick={onTentarNovamente}>
          Tentar novamente
        </Button>
      )}
    </MessageBar>
  )
}
