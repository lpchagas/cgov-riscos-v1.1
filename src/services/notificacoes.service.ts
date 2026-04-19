import { graphClient } from './graphClient'

interface NotificacaoTeams {
  destinatarioEmail: string
  titulo: string
  mensagem: string
  urlAcao?: string
  rotuloAcao?: string
}

export async function enviarNotificacaoChat(notif: NotificacaoTeams): Promise<void> {
  const card = {
    type: 'message',
    attachments: [
      {
        contentType: 'application/vnd.microsoft.card.adaptive',
        content: {
          type: 'AdaptiveCard',
          version: '1.4',
          body: [
            { type: 'TextBlock', size: 'Medium', weight: 'Bolder', text: notif.titulo },
            { type: 'TextBlock', text: notif.mensagem, wrap: true },
          ],
          actions: notif.urlAcao
            ? [{ type: 'Action.OpenUrl', title: notif.rotuloAcao ?? 'Ver detalhes', url: notif.urlAcao }]
            : [],
        },
      },
    ],
  }

  const chatUrl = `https://graph.microsoft.com/v1.0/users/${notif.destinatarioEmail}/chats`
  const chatsData = await graphClient.get<{ value: Array<{ id: string }> }>(chatUrl)

  if (chatsData.value.length === 0) return

  await graphClient.post(
    `https://graph.microsoft.com/v1.0/chats/${chatsData.value[0].id}/messages`,
    card
  )
}
