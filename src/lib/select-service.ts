import { SELECT_SERVICE_EVENT } from "./site";

/**
 * Tell the estimate form to pre-select a service. Called from service links
 * (nav dropdown, service tiles) that jump to #estimate. Client-side only.
 */
export function selectService(name: string) {
  window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: name }));
}
