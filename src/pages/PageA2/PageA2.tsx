import { Sidebar } from '@app/components/Sidebar/Sidebar'

export function PageA2() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-semibold">Página A2</h1>
        <p className="mt-2 text-muted-foreground">Conteúdo da Página A2.</p>
      </main>
    </div>
  )
}
