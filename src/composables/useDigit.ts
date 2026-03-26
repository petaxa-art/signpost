import { computed, onScopeDispose, ref, toValue, watch, type MaybeRefOrGetter, type Ref } from 'vue'

export function useDigit(
  digitList: readonly string[],
  speed: number,
): (value: MaybeRefOrGetter<number | string>, position: number) => Ref<string> {
  const fn = (value: MaybeRefOrGetter<number | string>, position: number) => {
    const index = ref(0)

    const intervalMs = computed(() => {
      const d = getDigitAt(toValue(value), position)
      return speed / (d + 1)
    })

    let timerId: number | null = null

    const startTimer = () => {
      if (timerId !== null) clearInterval(timerId)
      timerId = window.setInterval(() => {
        index.value = (index.value + 1) % digitList.length
      }, intervalMs.value)
    }

    watch(intervalMs, startTimer, { immediate: true })

    onScopeDispose(() => {
      if (timerId !== null) clearInterval(timerId)
    })
    return computed(() => digitList[index.value] ?? '')
  }

  return fn
}
function getDigitAt(value: number | string, position: number): number {
  const digit = Number(String(value)[position])
  return Number.isNaN(digit) ? 0 : digit
}
