import { cn } from '../lib/cn'

export function ExampleComponent({ className, children, ...props }: React.ComponentProps<'button'>) {
  return (
    <button className={cn('ui:px-8 ui:py-10 ui:text-teal-500', className)} {...props}>
      {children}
    </button>
  )
}

export function ExampleComponentFixed({ className, children, ...props }: React.ComponentProps<'button'>) {
  return (
    <button className="ui:px-8 ui:py-10 ui:text-teal-500" {...props}>
      {children}
    </button>
  )
}
