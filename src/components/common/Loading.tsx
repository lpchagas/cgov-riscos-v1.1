import { Spinner, makeStyles } from '@fluentui/react-components'

const useStyles = makeStyles({
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '48px 0' },
})

interface Props { mensagem?: string }

export function Loading({ mensagem = 'Carregando...' }: Props) {
  const styles = useStyles()
  return (
    <div className={styles.container}>
      <Spinner label={mensagem} size="medium" />
    </div>
  )
}
