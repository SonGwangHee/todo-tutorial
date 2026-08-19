import { TodoList } from "@/components/todo-list"
import { AppHeader } from "@/components/app-header"

export default function Page() {
  return (
    <div className="flex min-h-svh justify-center p-6">
      <div className="flex w-full max-w-md min-w-0 flex-col gap-6">
        <AppHeader />
        <TodoList />
      </div>
    </div>
  )
}
