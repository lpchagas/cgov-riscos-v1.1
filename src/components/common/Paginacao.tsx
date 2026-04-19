import { Button, Text, makeStyles } from '@fluentui/react-components'
import { ChevronLeftRegular, ChevronRightRegular } from '@fluentui/react-icons'

const useStyles = makeStyles({
  container: { display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', padding: '16px 0' },
})

interface Props {
  pagina: number
  total: number
  tamanhoPagina: number
  onPaginaAnterior: () => void
  onProximaPagina: () => void
}

export function Paginacao({ pagina, total, tamanhoPagina, onPaginaAnterior, onProximaPagina }: Props) {
  const styles = useStyles()
  const totalPaginas = Math.ceil(total / tamanhoPagina)

  return (
    <div className={styles.container}>
      <Button icon={<ChevronLeftRegular />} disabled={pagina <= 1} onClick={onPaginaAnterior} appearance="subtle" />
      <Text>{`Página ${pagina} de ${totalPaginas} (${total} itens)`}</Text>
      <Button icon={<ChevronRightRegular />} disabled={pagina >= totalPaginas} onClick={onProximaPagina} appearance="subtle" />
    </div>
  )
}
