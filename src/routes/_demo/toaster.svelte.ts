/** Shared settings for the one <Toaster /> mounted in the root layout. */
type Position = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';

export const toasterSettings = $state<{ position: Position }>({ position: 'bottom-right' });
