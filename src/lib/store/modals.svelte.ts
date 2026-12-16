import type { Component } from "svelte";
import type { SeverityTypes, UnpluginIcon } from '../types/ui.js';

// Define Modal type with defaults for optional properties
export type Modal = {
  title: string;
  description?: string | undefined;
  icon?: UnpluginIcon | undefined;
  onClose?: () => void;
  onConfirm?: () => void | Promise<void>;
  /** Second confirm in a button group next to `onConfirm` (create vs create-and-open). */
  onSecondaryConfirm?: (() => void | Promise<void>) | undefined;
  /** When false, the dialog stays open until `onConfirm` closes it (long-running publish). */
  closeOnConfirm?: boolean | undefined;
  confirmLabel?: string | undefined;
  secondaryConfirmLabel?: string | undefined;
  cancelLabel?: string | undefined;
  confirmIcon?: UnpluginIcon | undefined;
  secondaryConfirmIcon?: UnpluginIcon | undefined;
  confirmSeverity?: SeverityTypes | undefined;
  cancelSeverity?: SeverityTypes | undefined;
  confirmDisabled?: boolean | (() => boolean);
  cancelIcon?: UnpluginIcon | undefined;
  clickOutsideToClose?: boolean | undefined;
  /** Render a component in the modal body (required for interactive forms in the global modal). */
  Body?: Component<Record<string, unknown>>;
  bodyProps?: Record<string, unknown>;
  message?: string | undefined;
  hideActions?: boolean | undefined;
  hideCancel?: boolean | undefined;
  helpDocId?: string | undefined;
  helpHash?: string | undefined;
};

// Modal store using $state
class ModalStore {
  #modalState = $state.raw<Modal | null>(null);

  open(modal: Modal) {
    this.#modalState = {
      clickOutsideToClose: true,
      cancelLabel: "Cancel",
      confirmLabel: "Confirm",
      ...modal,
    };
  }

  close() {
    this.#modalState = null;
  }

  get state() {
    return this.#modalState;
  }
}

export const modals = new ModalStore();
