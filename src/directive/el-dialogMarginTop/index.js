export default {
  inserted(el, binding) {
    el.firstElementChild.style.marginTop = binding.value.marginTop
  }
}