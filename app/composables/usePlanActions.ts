import { updateBoxValue, acknowledgeBox } from '#shared/domain/links'
import { addOffer, deleteOffer, renameOffer } from '#shared/domain/offers'
import type { BoxLocation, Plan } from '#shared/types/plan'

/** Every user edit goes through here so that it is always auto-saved. */
export function usePlanActions() {
  const { plan } = useStoredPlan()
  const { markChanged } = useAutoSave()
  const { selectedOfferId } = useSelectedOffer()

  function change(mutate: (current: Plan) => void): void {
    if (!plan.value) return
    mutate(plan.value)
    markChanged()
  }

  return {
    setBusinessName: (name: string) => change((current) => {
      current.businessName = name
    }),
    setBoxValue: (location: BoxLocation, value: string) => change(current => updateBoxValue(current, location, value)),
    dismissAlert: (location: BoxLocation) => change(current => acknowledgeBox(current, location)),
    createOffer: (name: string) => change((current) => {
      const offer = addOffer(current, crypto.randomUUID(), name)
      if (offer) selectedOfferId.value = offer.id
    }),
    renameOffer: (offerId: string, name: string) => change(current => renameOffer(current, offerId, name)),
    removeOffer: (offerId: string) => change(current => deleteOffer(current, offerId)),
  }
}
