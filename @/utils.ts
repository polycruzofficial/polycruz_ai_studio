/**
 * Ensure that an Ethereum address does not overflow
 * by removing the middle characters
 * @param address An Ethereum address
 * @param shrinkIndicator Visual indicator to show address is only
 * partially displayed
 * @returns A shrinked version of the Ethereum address
 * with the middle characters removed.
 */
export function truncateAddress(address?: string, shrinkIndicator?: string) {
  if (!address) {
    return '';
  }
  return address.slice(0, 4) + (shrinkIndicator || '…') + address.slice(-4);
}

/**
 * Ensure the ENS names do not overflow by removing the
 * middle characters
 * @param ensName An ENS name
 * @param shrinkIndicator Visual indicator to show address is only
 * partially displayed
 * @returns A shrinked version of the ENS name if and
 * and only if the ENS name is longer than 24 characters
 * such that the displayed string does not overflow
 */
export function truncateEns(ensName: string, shrinkIndicator?: string) {
  if (ensName.length < 24) return ensName;

  return ensName.slice(0, 20) + (shrinkIndicator || '…') + ensName.slice(-3);
}
