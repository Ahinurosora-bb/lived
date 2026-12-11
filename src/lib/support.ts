// Clear signals only, so an ordinary bad day doesn't trigger it.
const SIGNALS =
  /\b(suicid(e|al)|kill(ing)? myself|end(ing)? my (own )?life|self[- ]?harm(ing)?|(hurt|hurting|cut|cutting) myself|want(ed)? to die|wish i (was|were) dead|(don['’]?t|do not) want to (live|be alive|exist)|no reason to live|better off without me)\b/i;

export const needsSupport = (text: string) => SIGNALS.test(text);
