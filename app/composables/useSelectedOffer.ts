export function useSelectedOffer() {
  const { plan } = useStoredPlan()
  const selectedOfferId = useState<string | null>('selected-offer', () => null)

  /** Falls back to the first offer when nothing valid is selected, e.g. after a deletion. */
  const selectedOffer = computed(() => {
    const offers = plan.value?.offers ?? []
    return offers.find(offer => offer.id === selectedOfferId.value) ?? offers[0] ?? null
  })

  return { selectedOffer, selectedOfferId }
}
