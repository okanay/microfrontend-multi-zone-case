import { ExampleComponent } from '@repo/ui/components/example'

export default function Home() {
  return (
    <main className="text-zinc-900 bg-background">
      <section className="max-w-5xl p-4 bg-white mx-auto min-h-dvh">
        <h1>Hi</h1>
        <ExampleComponent className="bg-red-400 text-red-950">Test</ExampleComponent>
      </section>
    </main>
  )
}
