import { useState } from 'react'

export function usePaginacao(tamanhoPaginaInicial = 50) {
  const [pagina, setPagina] = useState(1)
  const [tamanhoPagina] = useState(tamanhoPaginaInicial)

  function irParaPagina(novaPagina: number) {
    setPagina(novaPagina)
  }

  function proximaPagina() {
    setPagina((p) => p + 1)
  }

  function paginaAnterior() {
    setPagina((p) => Math.max(1, p - 1))
  }

  function resetar() {
    setPagina(1)
  }

  return { pagina, tamanhoPagina, irParaPagina, proximaPagina, paginaAnterior, resetar }
}
