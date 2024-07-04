import { LongUserProfile } from './user/LongUserProfile'
import { LongTaskManager } from './task/LongTaskManager'

export default function App() {
  return (
    <main>
      <LongUserProfile userId="1" />
      <hr />
      <LongTaskManager />
    </main>
  )
}
