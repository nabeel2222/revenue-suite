declare namespace chrome {
  namespace sidePanel {
    function setPanelBehavior(behavior: { openPanelOnActionClick?: boolean }): Promise<void>;
    function open(options: { windowId?: number; tabId?: number }): Promise<void>;
  }

  namespace storage {
    interface StorageArea {
      get(keys?: string | string[] | Record<string, unknown> | null): Promise<Record<string, any>>;
      set(items: Record<string, unknown>): Promise<void>;
    }
    const local: StorageArea;
  }

  namespace runtime {
    interface Event<T extends (...args: any[]) => any> {
      addListener(callback: T): void;
    }
    const onInstalled: Event<(details: { reason: string }) => void>;
    const onStartup: Event<() => void>;
  }
}
