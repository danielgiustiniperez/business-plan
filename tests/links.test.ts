import { describe, expect, it } from 'vitest'
import { canvasNeedsAttention } from '#shared/domain/attention'
import { findBox } from '#shared/domain/boxes'
import { acknowledgeBox, needsAttention, updateBoxValue } from '#shared/domain/links'
import { addOffer, deleteOffer } from '#shared/domain/offers'
import { createEmptyPlan } from '#shared/domain/plan'
import type { BoxLink } from '#shared/types/config'
import type { BoxLocation } from '#shared/types/plan'
import { parseBoxLinks } from '#shared/utils/boxLinks'

const links: BoxLink[] = [
  { when: 'model.customers', check: 'desirability.customer' },
  { when: 'desirability.customer', check: 'model.customers' },
  { when: 'model.channels', check: 'offer.customer' },
  { when: 'offer.customer', check: 'model.channels' },
]
const customers: BoxLocation = { canvasId: 'model', boxId: 'customers' }
const persona: BoxLocation = { canvasId: 'desirability', boxId: 'customer' }
const channels: BoxLocation = { canvasId: 'model', boxId: 'channels' }
const offerCustomer = (offerId: string): BoxLocation => ({ canvasId: 'offer', offerId, boxId: 'customer' })

/** Blank boxes never alert, so most cases start with content that is already acknowledged. */
function createFilledPlan() {
  const plan = createEmptyPlan('first')
  addOffer(plan, 'second', 'Second')
  const locations = [customers, persona, channels, offerCustomer('first'), offerCustomer('second')]
  for (const location of locations) findBox(plan, location)!.value = 'Draft'
  for (const location of locations) acknowledgeBox(plan, location, links)
  return plan
}

describe('box linking', () => {
  it('raises no alert on an empty plan', () => {
    const plan = createEmptyPlan('first')
    expect(needsAttention(plan, customers, links)).toBe(false)
    expect(needsAttention(plan, offerCustomer('first'), links)).toBe(false)
  })

  it('alerts the other box, not the edited one, when linked both ways', () => {
    const plan = createFilledPlan()
    updateBoxValue(plan, customers, 'Founders', links)
    expect(needsAttention(plan, customers, links)).toBe(false)
    expect(needsAttention(plan, persona, links)).toBe(true)

    updateBoxValue(plan, persona, 'Solo founders', links)
    expect(needsAttention(plan, persona, links)).toBe(false)
    expect(needsAttention(plan, customers, links)).toBe(true)
  })

  it('clears an alert when dismissed', () => {
    const plan = createFilledPlan()
    updateBoxValue(plan, customers, 'Founders', links)
    acknowledgeBox(plan, persona, links)
    expect(needsAttention(plan, persona, links)).toBe(false)
  })

  it('clears an alert when the linked value is reverted', () => {
    const plan = createFilledPlan()
    updateBoxValue(plan, customers, 'Founders', links)
    updateBoxValue(plan, customers, 'Draft', links)
    expect(needsAttention(plan, persona, links)).toBe(false)
  })

  it('ignores whitespace around a linked value', () => {
    const plan = createFilledPlan()
    updateBoxValue(plan, customers, ' Draft\n', links)
    expect(needsAttention(plan, persona, links)).toBe(false)
  })

  it('connects a link to every offer canvas', () => {
    const plan = createFilledPlan()
    updateBoxValue(plan, channels, 'Newsletter', links)
    expect(needsAttention(plan, offerCustomer('first'), links)).toBe(true)
    expect(needsAttention(plan, offerCustomer('second'), links)).toBe(true)
    expect(canvasNeedsAttention(plan, 'offer', links)).toBe(true)
  })

  it('tracks the concatenation of all offers, which new empty offers leave unchanged', () => {
    const plan = createFilledPlan()

    addOffer(plan, 'third', 'Third')
    expect(needsAttention(plan, channels, links)).toBe(false)

    updateBoxValue(plan, offerCustomer('third'), 'Freelancers', links)
    expect(needsAttention(plan, channels, links)).toBe(true)

    acknowledgeBox(plan, channels, links)
    deleteOffer(plan, 'third')
    expect(needsAttention(plan, channels, links)).toBe(true)
  })

  it('keeps a link between two offer boxes within the same offer', () => {
    const withinOffer: BoxLink[] = [{ when: 'offer.customer', check: 'offer.price' }]
    const price = (offerId: string): BoxLocation => ({ canvasId: 'offer', offerId, boxId: 'price' })
    const plan = createFilledPlan()
    for (const offerId of ['first', 'second']) updateBoxValue(plan, price(offerId), '10', withinOffer)

    updateBoxValue(plan, offerCustomer('first'), 'Founders', withinOffer)
    expect(needsAttention(plan, price('first'), withinOffer)).toBe(true)
    expect(needsAttention(plan, price('second'), withinOffer)).toBe(false)

    acknowledgeBox(plan, price('first'), withinOffer)
    expect(needsAttention(plan, price('first'), withinOffer)).toBe(false)
  })

  it('alerts the margin when the configured revenue per unit changes', () => {
    const revenue: BoxLocation = { canvasId: 'viability', boxId: 'revenue-per-unit' }
    const margin: BoxLocation = { canvasId: 'viability', boxId: 'margin-per-unit' }
    const plan = createEmptyPlan('first')
    updateBoxValue(plan, revenue, '50')
    updateBoxValue(plan, margin, '20')

    updateBoxValue(plan, revenue, '60')
    expect(needsAttention(plan, margin)).toBe(true)
  })

  it('only alerts in the direction of the link', () => {
    const oneWay: BoxLink[] = [{ when: 'model.customers', check: 'desirability.customer' }]
    const plan = createEmptyPlan('first')

    updateBoxValue(plan, customers, 'Draft', oneWay)
    updateBoxValue(plan, persona, 'Solo founders', oneWay)
    expect(needsAttention(plan, customers, oneWay)).toBe(false)

    updateBoxValue(plan, customers, 'Founders', oneWay)
    expect(needsAttention(plan, persona, oneWay)).toBe(true)
  })

  it('raises no alert on a blank box', () => {
    const plan = createEmptyPlan('first')
    updateBoxValue(plan, customers, 'Founders', links)
    expect(needsAttention(plan, persona, links)).toBe(false)
    expect(canvasNeedsAttention(plan, 'desirability', links)).toBe(false)
  })

  it('rejects links to unknown boxes or with misspelled keys', () => {
    expect(() => parseBoxLinks([{ when: 'model.customers', check: 'model.nothing' }])).toThrow()
    expect(() => parseBoxLinks([{ when: 'model.customers', chek: 'model.channels' }])).toThrow()
  })
})
