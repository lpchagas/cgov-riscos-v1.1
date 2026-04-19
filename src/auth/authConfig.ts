import { Configuration, PopupRequest } from '@azure/msal-browser'

export const msalConfig: Configuration = {
  auth: {
    clientId: import.meta.env.VITE_CLIENT_ID as string,
    authority: `https://login.microsoftonline.com/${import.meta.env.VITE_TENANT_ID}`,
    redirectUri: import.meta.env.VITE_REDIRECT_URI as string,
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
}

export const graphScopes = [
  'User.Read',
  'Sites.Selected',
  'GroupMember.Read.All',
]

export const loginRequest: PopupRequest = {
  scopes: graphScopes,
}

export const graphTokenRequest = {
  scopes: graphScopes,
}

export const GRAPH_BASE_URL = 'https://graph.microsoft.com/v1.0'

export const SHAREPOINT_SITE_URL = import.meta.env.VITE_SHAREPOINT_SITE_URL as string
export const SHAREPOINT_SITE_ID  = import.meta.env.VITE_SHAREPOINT_SITE_ID as string

export const ENTRA_GROUP_IDS = {
  admins:   'cgov-riscos-admins',
  diretores:'cgov-riscos-diretores',
  lideres:  'cgov-riscos-lideres',
  gestores: 'cgov-riscos-gestores',
}
