export {}

declare module 'vue-router' {
  interface RouteMeta {
    /** Fragment de titre affiché dans l’onglet du navigateur. */
    title: string
  }
}
