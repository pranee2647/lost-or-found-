import {
  ChevronLeft,
  MessageSquare,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import PageHeader from '../components/layout/PageHeader'
import Button from '../components/ui/Button'
import {
  EmptyState,
  ErrorState,
  LoadingState,
  ViewStateToolbar,
} from '../components/ui/StateView'
import { SAMPLE_CONVERSATIONS } from '../data/mockData'

export default function ChatPage() {
  const [viewState, setViewState] = useState('loaded')
  const [conversations, setConversations] = useState(SAMPLE_CONVERSATIONS)
  const [activeId, setActiveId] = useState(SAMPLE_CONVERSATIONS[0].id)
  const [mobileThreadOpen, setMobileThreadOpen] = useState(false)
  const [draft, setDraft] = useState('')

  const activeThread =
    conversations.find((thread) => thread.id === activeId) ?? conversations[0]

  const selectConversation = (id) => {
    setActiveId(id)
    setMobileThreadOpen(true)
  }

  const handleSend = (event) => {
    event.preventDefault()
    const trimmed = draft.trim()
    if (!trimmed || !activeThread) return

    const newMessage = {
      id: `m-${Date.now()}`,
      sender: 'me',
      text: trimmed,
      time: 'Just now',
    }

    setConversations((prev) =>
      prev.map((thread) =>
        thread.id === activeThread.id
          ? {
              ...thread,
              lastMessage: trimmed,
              time: 'Just now',
              messages: [...thread.messages, newMessage],
            }
          : thread,
      ),
    )
    setDraft('')
  }

  return (
    <div>
      <PageHeader
        eyebrow="Protected Verification"
        title="Chat"
        description="Verify hidden ownership details and coordinate a safe public handover without sharing personal phone numbers."
        actions={<ViewStateToolbar state={viewState} onChange={setViewState} />}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {viewState === 'loading' && (
          <LoadingState
            title="Loading encrypted verification threads..."
            description="Retrieving active match conversations and handover status."
            rows={3}
          />
        )}

        {viewState === 'error' && (
          <ErrorState
            title="Unable to connect to verification chat"
            description="Realtime messaging is simulated in this frontend foundation. Click retry to restore the sample chat threads."
            onRetry={() => setViewState('loaded')}
          />
        )}

        {viewState === 'empty' && (
          <EmptyState
            icon={MessageSquare}
            title="No active handover chats"
            description="Once you select an AI match candidate and request verification, your conversation will appear here."
            actionLabel="Explore AI Matches"
            actionTo="/matches"
          />
        )}

        {viewState === 'loaded' && activeThread && (
          <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs md:grid-cols-12">
            {/* Conversations sidebar */}
            <aside
              className={`border-b border-slate-200 md:col-span-4 md:border-r md:border-b-0 ${
                mobileThreadOpen ? 'hidden md:block' : 'block'
              }`}
            >
              <div className="border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-bold text-navy-900">Active Match Threads</h2>
              </div>

              <ul className="divide-y divide-slate-100">
                {conversations.map((thread) => {
                  const selected = thread.id === activeThread.id
                  return (
                    <li key={thread.id}>
                      <button
                        type="button"
                        onClick={() => selectConversation(thread.id)}
                        className={`w-full cursor-pointer px-5 py-4 text-left transition ${
                          selected ? 'bg-navy-50/80' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-navy-900">
                            {thread.participant}
                          </span>
                          <span className="text-xs text-slate-400">{thread.time}</span>
                        </div>
                        <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-purple-700">
                          <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                          {thread.itemTitle} ({thread.confidence}%)
                        </p>
                        <p className="mt-1.5 truncate text-xs text-slate-600">
                          {thread.lastMessage}
                        </p>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </aside>

            {/* Active thread */}
            <section
              className={`flex min-h-[480px] flex-col md:col-span-8 ${
                mobileThreadOpen ? 'flex' : 'hidden md:flex'
              }`}
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMobileThreadOpen(false)}
                    aria-label="Back to conversations"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 md:hidden cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <div>
                    <h2 className="text-sm font-bold text-navy-900">
                      {activeThread.participant}
                    </h2>
                    <p className="text-xs text-slate-500">{activeThread.itemTitle}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeThread.confidence}% Demo Score
                </span>
              </div>

              <div className="border-b border-purple-100 bg-purple-50/60 px-5 py-2.5 text-xs text-purple-900">
                Safety tip: Ask for one private detail before meeting and choose a staffed
                public location for handover.
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/50 p-5">
                {activeThread.messages.map((message) => {
                  const isMe = message.sender === 'me'
                  return (
                    <div
                      key={message.id}
                      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-md rounded-2xl px-4 py-2.5 text-sm shadow-2xs ${
                          isMe
                            ? 'bg-navy-900 text-white'
                            : 'border border-slate-200 bg-white text-slate-800'
                        }`}
                      >
                        {message.text}
                      </div>
                      <span className="mt-1 px-1 text-[11px] text-slate-400">
                        {message.time}
                      </span>
                    </div>
                  )
                })}
              </div>

              <form
                onSubmit={handleSend}
                className="flex items-center gap-2.5 border-t border-slate-200 bg-white p-4"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Write a verification message..."
                  aria-label="Write a verification message"
                  className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  rightIcon={Send}
                  disabled={!draft.trim()}
                >
                  Send
                </Button>
              </form>
            </section>
          </div>
        )}
      </div>
    </div>
  )
}

