'use client'

import {
  Editor,
  type SidebarTab,
  ViewerToolbarLeft,
  ViewerToolbarRight,
} from '@pascal-app/editor'

const SIDEBAR_TABS: (SidebarTab & { component: React.ComponentType })[] = [
  {
    id: 'site',
    label: 'Scene',
    component: () => null, // Built-in SitePanel handles this
  },
]

export default function Home() {
  return (
    <div className="h-screen w-screen">
      <Editor
        layoutVersion="v2"
        projectId="local-editor"
        sidebarTabs={SIDEBAR_TABS}
        viewerToolbarLeft={<ViewerToolbarLeft />}
        viewerToolbarRight={<ViewerToolbarRight />}
      />
      {/* MIT License attribution — required by the original Pascal Editor license */}
      <a
        className="fixed bottom-2 right-2 z-50 rounded bg-black/40 px-2 py-0.5 font-mono text-[10px] text-white/60 transition-opacity hover:text-white/90 hover:opacity-100 opacity-60"
        href="https://github.com/pascalorg/editor"
        rel="noopener noreferrer"
        target="_blank"
        title="Based on Pascal Editor – MIT License"
      >
        Based on Pascal Editor (MIT)
      </a>
    </div>
  )
}

