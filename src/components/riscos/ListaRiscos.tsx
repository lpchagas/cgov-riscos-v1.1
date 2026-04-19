import {
  DataGrid, DataGridHeader, DataGridRow, DataGridHeaderCell,
  DataGridBody, DataGridCell, TableColumnDefinition, createTableColumn,
  Badge, Button, Text,
} from '@fluentui/react-components'
import { AddRegular, EditRegular } from '@fluentui/react-icons'
import { Risco } from '@/types/risco.types'
import { NivelRisco } from '@/types/enums'
import { useAuth } from '@/hooks/useAuth'

const COR_BADGE: Record<NivelRisco, 'success' | 'warning' | 'severe' | 'danger'> = {
  [NivelRisco.Baixo]:   'success',
  [NivelRisco.Medio]:   'warning',
  [NivelRisco.Alto]:    'severe',
  [NivelRisco.Critico]: 'danger',
}

interface Props {
  riscos: Risco[]
  onNovo?: () => void
  onEditar?: (risco: Risco) => void
  onDetalhar?: (risco: Risco) => void
}

export function ListaRiscos({ riscos, onNovo, onEditar, onDetalhar }: Props) {
  const { podeEditar } = useAuth()

  const colunas: TableColumnDefinition<Risco>[] = [
    createTableColumn<Risco>({ columnId: 'nome', renderHeaderCell: () => 'Risco', renderCell: (r) => <Button appearance="transparent" onClick={() => onDetalhar?.(r)}>{r.nome}</Button> }),
    createTableColumn<Risco>({ columnId: 'categoria', renderHeaderCell: () => 'Categoria', renderCell: (r) => <Text>{r.categoria}</Text> }),
    createTableColumn<Risco>({ columnId: 'unidade', renderHeaderCell: () => 'Unidade', renderCell: (r) => <Text>{r.unidadeNome}</Text> }),
    createTableColumn<Risco>({ columnId: 'nivel', renderHeaderCell: () => 'Nível', renderCell: (r) => <Badge color={COR_BADGE[r.nivelInerente]}>{r.nivelInerente}</Badge> }),
    createTableColumn<Risco>({ columnId: 'status', renderHeaderCell: () => 'Status', renderCell: (r) => <Text>{r.status}</Text> }),
    createTableColumn<Risco>({ columnId: 'acoes', renderHeaderCell: () => '', renderCell: (r) => podeEditar ? <Button icon={<EditRegular />} appearance="subtle" onClick={() => onEditar?.(r)} /> : null }),
  ]

  return (
    <div>
      {podeEditar && onNovo && (
        <Button icon={<AddRegular />} appearance="primary" onClick={onNovo} style={{ marginBottom: '16px' }}>
          Novo Risco
        </Button>
      )}
      <DataGrid items={riscos} columns={colunas} getRowId={(r) => String(r.id)}>
        <DataGridHeader><DataGridRow>{({ renderHeaderCell }) => <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>}</DataGridRow></DataGridHeader>
        <DataGridBody<Risco>>{({ item, rowId }) => <DataGridRow<Risco> key={rowId}>{({ renderCell }) => <DataGridCell>{renderCell(item)}</DataGridCell>}</DataGridRow>}</DataGridBody>
      </DataGrid>
    </div>
  )
}
